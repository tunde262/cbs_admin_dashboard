import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// Firebase
import { db, functions } from '../config/firebase-config';
import { collection, getDocs, getDoc, addDoc, updateDoc, doc, setDoc, deleteDoc, query, where, onSnapshot, orderBy, startAfter, limit } from 'firebase/firestore';

// Redux
import { connect } from 'react-redux';

// Actions
import { toggleSideNav, setPage } from '../actions/navActions';
import { setPosts } from '../actions/postActions';

// Layout Wrapper
import Main_Layout from '../layout/Main_Layout';

// Components
import Spinner from '../components/common/Spinner';
import { Button } from '@mui/material';
import Post from '../components/Post/Post';

// Icons
import RoomOutlinedIcon from '@mui/icons-material/RoomOutlined';

const PostsPage = ({
    setPosts,
    toggleSideNav, 
    setPage, 
    auth, 
    nav: { 
        sideNav, 
        page, 
        postModal,
        campus_id,
        campus_name,
        campus_loading,
        campus_privacy
    },
    history
}) => {

    // Window width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Scroll direction - for displaying top nav bar
    const [oldScrollY, setOldScrollY] = useState(window.scrollY);

    // Posts
    const [posts, setFeedPosts] = useState([]);
    const [gotPosts, setGotPosts] = useState(false);

    // Inifite scroll
    const [lastPageDoc, setLastPageDoc] = useState(null);
    const [noMorePosts, setNoMorePosts] = useState(false);
    const [showBottomSpinner, setShowBottomSpinner] = useState(false)

    // Determine window size breakpoints
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    // Firebase collection ref
    const postsCollectionRef = collection(db, "posts");
    let q;
    // Construct a new query starting at the last visible document and fetch the next 3 posts.
    let nextQuery;
    
    q = query(postsCollectionRef, where("post_commented_on", "==", null), orderBy('lastModified', 'desc'), limit(15));
    nextQuery = query(postsCollectionRef, where("post_commented_on", "==", null), orderBy('lastModified', 'desc'), startAfter(lastPageDoc || 0), limit(15));
    
    // Listen for window resize event and update window width state
    useEffect(() => {

        setPage('posts');

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up by removing event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    // Update window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Handle top nav bar display
    const handleScroll = (e) => {
        const { offsetHeight, scrollTop, scrollHeight} = e.target

        const newScrollY = offsetHeight + scrollTop;

        // --- Handle top nav bar display
        if(isMobile) {
            if(oldScrollY < newScrollY){

                // scrolling down - hide top nav

                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.remove("active");
                }
                
            } else {

                // scrolling up - show top nav

                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.add("active");
                }
            }
        }
        // --- END Handle top nav bar display

        // update the scroll position for future comparison
        setOldScrollY(newScrollY);

        // Check if the user has scrolled to the bottom of the content and conditions for loading more posts are met
        if (newScrollY >= scrollHeight - 1 && !showBottomSpinner && !noMorePosts && gotPosts) {
            console.log('scrolling');
            loadMore();
        }
    }

    if(!gotPosts) {
        // Fetch initial posts
        onSnapshot(q, async (snapshot) => {
            console.log('UPDATING POSTS...');
            const tempPostList = snapshot.docs.map((doc) => ({...doc.data(), _id: doc.id}));

            // Recursively fetch comments of comments
            const fetchCommentsOfComments = async (comments) => {
                for (let i = 0; i < comments.length; i++) {
                const comment = comments[i];
                
                // Create a query to retrieve comments where the post_commented_on field matches the comment ID, ordered by creation date in descending order
                const commentOfCommentQuery = query(postsCollectionRef, where("post_commented_on", "==", comment._id), orderBy('createdAt', 'asc'));
                
                // Execute the query and retrieve the query snapshot
                const commentOfCommentSnapshot = await getDocs(commentOfCommentQuery);
                
                // Map through the document snapshots in the query snapshot and extract the data and ID for each comment of comment
                const commentsOfComments = commentOfCommentSnapshot.docs.map((doc) => ({...doc.data(), _id: doc.id}));
                
                // Append the comments of comments to the current comment
                comment.commentsOfComments = commentsOfComments;
                
                // Recursively fetch comments of comments for the current comment
                await fetchCommentsOfComments(commentsOfComments);
                }
            };
            
            // Fetch comments of comments for the initial set of comments
            await fetchCommentsOfComments(tempPostList);

            setFeedPosts(tempPostList);
            setPosts(tempPostList);
            
            setGotPosts(true);

            // Get the last visible document for infinite scroll
            setLastPageDoc(snapshot.docs[snapshot.docs.length - 1]);
        })
    }

    // Function to load more paginated posts
    const loadMore = () => {
        console.log("last", lastPageDoc);

        // Show spinner
        setShowBottomSpinner(true);

        // Fetch the next set of posts
        onSnapshot(nextQuery, async (snapshot) => {
            // If there are no more documents in the database to load
            if(snapshot.docs.length < 2) {
                setNoMorePosts(true);
            } else {

                console.log('UPDATING POSTS...');
                
                const tempPostList = [...snapshot.docs.map((doc) => ({...doc.data(), _id: doc.id}))];

                // Recursively fetch comments of comments
                const fetchCommentsOfComments = async (comments) => {
                    for (let i = 0; i < comments.length; i++) {
                    const comment = comments[i];
                    
                    // Create a query to retrieve comments where the post_commented_on field matches the comment ID, ordered by creation date in descending order
                    const commentOfCommentQuery = query(postsCollectionRef, where("post_commented_on", "==", comment._id), orderBy('createdAt', 'asc'));
                    
                    // Execute the query and retrieve the query snapshot
                    const commentOfCommentSnapshot = await getDocs(commentOfCommentQuery);
                    
                    // Map through the document snapshots in the query snapshot and extract the data and ID for each comment of comment
                    const commentsOfComments = commentOfCommentSnapshot.docs.map((doc) => ({...doc.data(), _id: doc.id}));
                    
                    // Append the comments of comments to the current comment
                    comment.commentsOfComments = commentsOfComments;
                    
                    // Recursively fetch comments of comments for the current comment
                    await fetchCommentsOfComments(commentsOfComments);
                    }
                };
                
                // Fetch comments of comments for the initial set of comments
                await fetchCommentsOfComments(tempPostList);

                // Update the posts state with the new posts
                setFeedPosts([...posts, ...tempPostList]);
    
                // Get the last visible document for the next load
                setLastPageDoc(snapshot.docs[snapshot.docs.length - 1]);
    
                // Hide the loading spinner
                setShowBottomSpinner(false);
            }

        })
    }

    let postList;

    // Check if posts are null or not yet fetched
    if(posts === null || !gotPosts) {
        postList = <Spinner />;
    }
    else {
        if(posts.length > 0) {

            // Iterate through the posts array and render each post component
            postList = posts.map(post => {

                const renderPostRecursive = (postComments, parentPost) => {
                    
                    const lastComment = postComments[postComments.length - 1]; // Get the last comment

                    return (
                        <Fragment>
                            <Post key={lastComment._id} postDoc={lastComment} parentPost={parentPost} history={history} />

                            {/* Recursive call to render comments of comments */}
                            {lastComment.commentsOfComments && lastComment.commentsOfComments.length > 0 && (
                                <div className="comments-of-comments">
                                {renderPostRecursive(lastComment.commentsOfComments, lastComment)}
                                </div>
                            )}
                        </Fragment>
                    );

                };

                if(post.commentsOfComments && post.commentsOfComments.length > 0) {
                    return (
                        <div className='post_container'>
                            <Post key={post._id} postDoc={post} history={history} />

                            {renderPostRecursive(post.commentsOfComments, post)}
                        </div>
                    )
                } else {
                    return (
                        <Post key={post._id} postDoc={post} show_pro_tools={!post.isSponsored} history={history} />
                    )
                }
                      

                    // return (
                    //     <Post key={post._id} post={post} />
                    // )

            })
        }
        else {
            // Display a message when there are no posts
            postList = (
                <div className="no-rides">
                    <h1 className='placeholder_title'>Be the first...</h1>
                    <p className='placeholder_text'>...to create a post, it's so easy!</p>
                    
                </div>
            );
        }
    }

  return (

    <Fragment>
        <Main_Layout handleScroll={handleScroll} sideNav={sideNav} handleSlideMenu={toggleSideNav} page="posts">
            {/* Render the postList */}
            {postList}

            {/* Render a spinner at the bottom if there are more posts to load */}
            {showBottomSpinner && !noMorePosts && <Spinner />}
            {/* <button onClick={loadMore}>More Posts</button> */}
            
            {/* Display a message when there are no more posts */}
            <div className="no-rides">{(noMorePosts && posts.length !== 0) && "You've reached the end."}</div>
        </Main_Layout>
    </Fragment>
  )
}

PostsPage.propTypes = {
    setPosts: PropTypes.func.isRequired,
    toggleSideNav: PropTypes.func.isRequired,
    setPage: PropTypes.func.isRequired, // Function prop to set the current page in the navigation
    post: PropTypes.object.isRequired,
    nav: PropTypes.object.isRequired,
    auth: PropTypes.object.isRequired, // Object prop representing the authentication state of the user
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    post: state.post,
    nav: state.nav,
    auth: state.auth
});

export default connect(mapStateToProps, { 

    // Connecting actions to the component
    setPosts,
    toggleSideNav, 
    setPage, 
})(PostsPage);