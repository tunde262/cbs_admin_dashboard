import React, { Fragment, useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { format, parseISO, fromUnixTime, formatDistanceToNow } from 'date-fns';

// Firebase
import { db, functions } from '../../config/firebase-config';
import { collection, getDocs, getDoc, addDoc, updateDoc, doc, setDoc, deleteDoc, query, where, onSnapshot, orderBy, startAfter, limit } from 'firebase/firestore';

// Redux
import { connect } from 'react-redux';

// Actions
import { getUserById } from '../../actions/authActions';
import { toggleAuthModal } from '../../actions/navActions';
import { setAlert } from '../../actions/alertActions';

// components - imported
import { Avatar, Button } from '@mui/material';
import ImageBlock from '../common/ImageBlock';
import DefaultAvatar from 'react-avatar';
import Verification_Badge from '../common/Verification_Badge';
import Tag from '../common/Tag';

// Icons - imported
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import RepeatIcon from '@mui/icons-material/Repeat';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ShareIcon from '@mui/icons-material/Share';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LinkIcon from '@mui/icons-material/Link';
import CheckIcon from '@mui/icons-material/Check';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import LinkOutlinedIcon from '@mui/icons-material/LinkOutlined';
import MailIcon from '@mui/icons-material/Mail';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

// Modal
import Modal from '../modal/Modal';
import ModalContainer from '../modal/ModalContainer';

// DraftJS
import { EditorState, convertToRaw, convertFromRaw } from "draft-js";

import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import draftToHtml from "draftjs-to-html";

const Post = ({ 
    postDoc, 
    auth, 
    post: {
        hiddenComments
    },
    nav: {
        campus_id,
        campus_name,
        campus_url,
        loading
    },
    getUserById, 
    parentPost, 
    setAlert, 
    toggleAuthModal,
    executeScroll,
    history,
    isPreview,
    show_pro_tools
}) => {

    // Window Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Tracks the like status of post
    const [liked, setLiked] = useState(false);

    // --- Convert DraftJS text to HTML text

    // Tracks whether the text has been converted
    const [gotText, setGotText] = useState(false);
    // Stores the converted text
    const [textState, setTextState] = useState(null);
    const [rawTextState, setRawTextState] = useState(null);

    // Check if post has image - for font size reasons
    const [hasImg, setHasImg] = useState(false);
    // Flag for checking if hasImg is properly updated
    const [checkHasImg, setCheckHasImg] = useState(false);
    const [imgHeight, setImgHeight] = useState(200);

    // Toggle Dropdwon
    const [dropdown, setDropdown] = useState(false);
    const [shareDropdown, setShareDropdown] = useState(false);

    // Stores the height of a toggle menu
    const [menuHeight, setMenuHeight] = useState(null);

    // Toggle 'start convo' modal
    const [messageModal, setMessageModal] = useState(false);

    // Tracks the status of copying
    const [copied, setCopied] = useState(false);

    // Controls the visibility of a copied modal
    const [copiedModal, setCopiedModal] = useState(false);

    // Get parent post for like page purposes and displaying the 'replying to'
    const [gotParentPost, setGotParentPost] = useState(false);

    const [replyToPost, setReplyToPost] = useState(null);

    const [postCampus, setPostCampus] = useState(null);

    // -- Text Truncation Functions ---

    // is text expanded?
    const [isExpanded, setIsExpanded] = useState(false);
    const CHARACTER_LIMIT = 200;
    const [shouldTruncate, setShouldTruncate] = useState(false);

    // -- END: Text Truncation Functions ---
    

    useEffect(() => {

        // Add an event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up the event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    useEffect(() => {
        if(postDoc && campus_id) {
            if(postDoc?.campus_id !== campus_id) {
                getPostCampus();
            }
        }
    }, [campus_id]);

    // Clears the copied modal after a delay
    useEffect(() => {
        setTimeout(() => {
            setCopiedModal(false);
        }, 2000);
    }, [copiedModal]);

    // Resets the share dropdown and copied status after a delay
    useEffect(() => {
        setTimeout(() => {
            setShareDropdown(false);
            setCopied(false);
        }, 1000);
    }, [copied]);

    const getPostCampus = async () => {
        if(postDoc.campus_id) {
            const campusRef = doc(db, 'campuses', postDoc.campus_id);
            const campusData = await getDoc(campusRef);
            if(campusData.exists()) {
                setPostCampus({ ...campusData.data(), _id: postDoc.campus_id });
            }
        }
    }

    const getParentPost = async () => {
        const docRef = doc(db, 'posts', postDoc.post_commented_on);
        const postData = await getDoc(docRef);
        setReplyToPost({ ...postData.data(), _id: postData.id });
    }

    if(!gotParentPost && parentPost) {
        if(!parentPost?.user) {
            getParentPost();
        } else {
            setReplyToPost(parentPost)
        }

        setGotParentPost(true);
    }

    // Update the window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Determine window size breakpoints
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    const handleExternalLink = (url_link) => {
        console.log('About to Redirect..');

        window.open(url_link, "_blank");
    }

    const handleProfileVisit = async () => {
        if(!isPreview) {

            console.log('About to Visit Profile..');

            window.location.href = `/${postDoc.user.username}`;
        }
    }

    // -- Text Truncation Functions ---
    
    // Helper function
    const getPlainText = (html) => {
        const div = document.createElement('div');
        div.innerHTML = html;
        return div.textContent || div.innerText || '';
    };

    // -- END: Text Truncation Functions ---

    // Function to Capitalize the first letter of a string
    const capitalizeFirstLetter =(string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    const detect_Links_phoneNumbers_Addresses =(string) => {
        // Regex to match URLs
        const urlRegex = /(?<![@\w])(?:https?:\/\/|www\.)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s<]*)?(?![\w@])/gi;
        
        // Regex for phone numbers (basic US-style, adjust if needed)
        // Matches formats like: 123-456-7890, (123) 456-7890, 1234567890, +1 123 456 7890
        const phoneRegex = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?){1,2}\d{4}/g;

        // Regex for addresses (US-style)
        // Matches things like: 123 Main St | 456 Elm Street, Springfield | 789 Broadway Ave, Apt 5, New York
        // TODO: Use a location keyword list to improve detection (i.e. city names, states, countries)
        const addressRegex = /\d{1,5}\s[\w\s]{1,30}\s(?:Street|St|Avenue|Ave|Boulevard|Blvd|Road|Rd|Lane|Ln|Drive|Dr|Court|Ct|Way|Wy|Plaza|Circle|Ct|Terrace|Ter|Trail|Trl)\b(?:,\s?[\w\s]+)*/gi;

        // 1st wrap URLs with <a> tags
        let temp_result = string.replace(urlRegex, (url) => {

            // If the URL already starts with http:// or https://, leave it
            // Otherwise, prepend http://
            // (purpose: makes sure the link redirects properly)
            const safe_url = /^(https?:\/\/)/i.test(url) ? url : `http://${url}`;

            return `<a href="${safe_url}" class='hoverable_link' target="_blank" rel="noopener noreferrer">${url}</a>`;
        });

        // 2nd replace phone numbers
        temp_result = temp_result.replace(phoneRegex, (phone) => {
            // Remove spaces/dashes for href
            const tel = phone.replace(/[-.\s()]/g, "");
            return `<a href="sms:${tel}" class='hoverable_link'>${phone}</a>`;
        });

        // 3rd replace addresses with Google Maps links
        temp_result = temp_result.replace(addressRegex, (address) => {
            const href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
            return `<a href="${href}" class='hoverable_link' target="_blank" rel="noopener noreferrer">${address}</a>`;
        });

        return temp_result;
    }

    // Converts the DraftJS text to HTML and sets the converted text
    if (postDoc && !gotText) {
        // console.log('TEXT BLOCK')

        let unRawState;

        if(postDoc.text) {
            unRawState = EditorState.createWithContent(
                convertFromRaw(JSON.parse(postDoc.text))
            );
            
            let unRawDescription = draftToHtml(convertToRaw(unRawState.getCurrentContent()));

            // -- Detect URLs & Phone #'s in text ---

            unRawDescription = detect_Links_phoneNumbers_Addresses(unRawDescription);
            
            // -- END: Detect URLs & Phone #'s in text ---

            // -- Text Truncation Functions ---

            // Check if truncation is needed
            const plainText = getPlainText(unRawDescription);
            const shouldTruncate_temp = plainText.length > CHARACTER_LIMIT;
            const truncated_text = plainText.substring(0, CHARACTER_LIMIT) + '...';
            setShouldTruncate(shouldTruncate_temp);

            // -- END: Text Truncation Functions ---

            setRawTextState(unRawDescription);

            setTextState(detect_Links_phoneNumbers_Addresses(truncated_text));
        }

        // Marks that the text conversion has been performed
        setGotText(true)
    }

    let optimized_profile_img_path;

    if(postDoc.user.img) {

        // --- ImageKit (img optimization service) ---
   
        // Replace the firebase URL with ImageKit.io URL-endpoint
        optimized_profile_img_path = postDoc.user.img.replace("https://firebasestorage.googleapis.com","https://ik.imagekit.io/pba3w2st28/");
    }

    // -- Switch Post Type FOR DISPLAY ---

    // User has joined the community post
    if(postDoc?.type?.toLowerCase() === "new user") return (
        <div style={{background: '#f5f8fa', padding: '8px 20px', fontSize: '15px'}}>
            <a href={`/${postDoc.user.username}`} style={{fontWeight: 500, color: '#000', textDecoration: 'none'}} className='hover_underline'>{capitalizeFirstLetter(postDoc.username)}</a> has joined the community.
        </div>
    )
    
    return (
        <Fragment>
            {/* Render the post component */}
            <div style={(hiddenComments?.length > 0 && hiddenComments?.includes(postDoc._id)) ? {display: 'none'} : {}} className={!(postDoc.commentsOfComments?.length > 0) ? "post" : "post hasPostContainer"}>

                {/* Avatar - left side 3;7 */}
                <div style={{display:'flex', flexDirection:'column'}}>
                    <div className="post__avatar" onClick={handleProfileVisit}>
                        {postDoc.user.img ? (
                            <Avatar src={optimized_profile_img_path && optimized_profile_img_path} />
                        ) : (
                            <DefaultAvatar name={`${postDoc.user.first_name} ${postDoc.user.last_name}`} />
                        )}
                    </div>
                    
                    {postDoc.commentsOfComments?.length > 0 && (
                        <div className='post_thread_indicator'></div>
                    )}
                </div>

                {/* Post Main Body - right side 3:7 */}
                <div className="post__body">

                    {/* More Button */}
                    <div style={{display: 'flex'}}>
                        
                        <div onClick={() => !isPreview && setDropdown(!dropdown)} className="post__moreBtn">
                            <MoreHorizIcon />
                        </div>

                        {postDoc.isSponsored && (
                            <span className='post__adLabel icon_16'>
                                Boosted
                                <span style={{width: '3px'}}></span>
                                <TrendingUpIcon />
                            </span>
                        )}
                    </div>

                    {/* Dropdown Menu */}
                    <div className={dropdown ? "edit-dropdown active" : "edit-dropdown"} style={{height: menuHeight}}>
                        <div className="menu">

                            {/* Copy Link Menu Item */}
                            <div className="menu-item">
                                <LinkIcon />
                                Copy link
                            </div>

                            <div className="menu-item">
                                <MailIcon />
                                Send Message
                            </div>
                        </div>
                    </div>

                    {/* Hidden Overlay for dropdown */}
                    <div
                        className={`hidden-overlay ${dropdown ? "show" : ""}`}
                        onClick={() => setDropdown(!dropdown)}
                    />

                    {/* Post Header */}
                    <div className="post__header">
                        <div className="post__headerText">
                            <h3 className={parentPost ? 'isReply' : ''}>

                                {/* Post Author name */}
                                <span onClick={handleProfileVisit} className='hover_underline'>
                                    <span>{postDoc.username ? capitalizeFirstLetter(postDoc.username) : null} {' '}</span>
                                    <Verification_Badge user={postDoc.user} /> <span>{/*TODO: GET RID OF THIS SPAN for some reason it makes the username bold*/}</span> 
                                </span>

                                {/* Post Timestamp */}
                                <span className="post__headerSpecial">
                                    <a href={!isPreview ? `/post/${postDoc._id}` : '#'}>
                                        {formatDistanceToNow(postDoc.date)} ago
                                    </a>
                                </span>
                            </h3>
                            
                            <div style={{display: 'flex', alignItems: 'center'}}>
                                {(postDoc.price) && (
                                    <Tag text={postDoc.price} classes={"margin_bottom margin_right"} price_tag />
                                )}

                                {(postCampus) && (
                                    <Tag text={postCampus.campus_short_name} icon={<PeopleAltIcon fontSize="small" />} classes={"margin_bottom margin_right"} />
                                )}
                            </div>

                            {(replyToPost && replyToPost.user?.username)&& (
                                <div className='replying_to_title'>
                                    Replying to {' '}
        
                                    <a href={`/${replyToPost.user.username}`}>
                                        {replyToPost.user.first_name} {replyToPost.user.last_name && ' ' + replyToPost.user.last_name}
                                    </a>
                                </div>
                            )}
                        </div>

                        {/* Post Text */}
                        {textState !== null && (
                            <div className={`post__headerDescription ${hasImg ? 'withImgs' : ''}`}>

                                {!isExpanded && shouldTruncate 
                                    ? <div dangerouslySetInnerHTML={{__html: textState}} /> 
                                    : <div dangerouslySetInnerHTML={{__html: rawTextState}} />}

                                {shouldTruncate && (
                                    <span 
                                        onClick={() => setIsExpanded(!isExpanded)}
                                        className='post_see_more_btn'
                                    >
                                        {isExpanded ? 'See less' : 'See more'}
                                    </span>
                                )}
                            </div>
                        )}
                        
                    </div>

                    {/* Post Images */}
                    <ImageBlock 
                        detailPost={postDoc} 
                        setHasImg={setHasImg} 
                        setCheckHasImg={setCheckHasImg} 
                        checkHasImg={checkHasImg} 
                        executeScroll={executeScroll} 
                        redirect_on_click={!isPreview}
                        setImgHeight={setImgHeight}
                        isPreview={isPreview}
                    />

                    {/* Spacer, b/w post images and footer, becuase imageBlock is position:absolute  */}
                    {hasImg && (
                        <div style={{height: `${imgHeight}px`}}/>
                    )}

                    {postDoc.isSponsored && (
                        <Fragment>
                            {postDoc.cta.type === "website" && (
                                <Button onClick={() => handleExternalLink(postDoc.cta.url)} variant="outlined" className="sidebar__tweet cta_btn black" style={{zIndex: 10, position: 'relative'}} fullWidth>
                                    {postDoc.cta.label}
                                    {postDoc.cta.label.toLowerCase() === 'shop now' && (
                                        <Fragment>
                                            <span style={{width: '5px'}}></span>
                                            <LocalMallOutlinedIcon />
                                        </Fragment>
                                    )}
                                    {postDoc.cta.label.toLowerCase() === 'visit website' && (
                                        <Fragment>
                                            <span style={{width: '5px'}}></span>
                                            <LinkOutlinedIcon />
                                        </Fragment>
                                    )}
                                </Button>
                            )}

                            {postDoc.cta.type === "message" && (
                                <Button variant="outlined" className="sidebar__tweet cta_btn icon_18" style={{zIndex: 10}} fullWidth>
                                    Send Message
                                    <span style={{width: '5px'}}></span>
                                    <MailIcon />
                                </Button>
                            )}
                        </Fragment>

                    )} 
                    
                    {/* Post Actions */}
                    <div className={`post__footer ${postDoc.isSponsored && (postDoc.cta.type === "website" || postDoc.cta.type === "message") ? 'cta_btn' : ''} ${hasImg ? 'hasImg' : ''}`}>

                        {/* Comment Button */}
                        <div>
                            <button 
                                disabled={isPreview}
                                onClick={() => window.location.href = `/post/${postDoc._id}`}
                                className="secondaryBtn post"
                            >
                                <div>
                                    {/* Icon */}
                                    <ChatBubbleOutlineIcon fontSize="small" />

                                    {/* Button Text */}
                                    <span>Comment</span>
                                </div>
                            </button>
                        </div>

                        {/* Like Button */}

                        <div className={liked ? "active" : "" }>
                            {!isPreview ? (
                                <button className={liked ? "secondaryBtn post active like" : "secondaryBtn post like" }>
                                    <div>
                                        {/* Icon */}
                                        {liked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}

                                        {/* Button Text & like count */}
                                        <span>{liked ? 'Saved!' : 'Save'} {postDoc.likes.length > 0 && (
                                            <span style={liked ? {display:'none'}: {fontSize:'11px'}}>({postDoc.likes.length})</span>
                                        )}</span>
                                    </div>
                                </button>
                            ) : (
                                <button className="secondaryBtn post like">
                                    <div>
                                        {/* Icon */}
                                        <FavoriteBorderIcon fontSize="small" />

                                        {/* Button Text & like count */}
                                        <span>Save</span>
                                    </div>
                                </button>
                            )}
                        </div>

                        {/* Share Button */}
                        <div style={{position: 'relative'}}>
                            <button disabled={isPreview} onClick={() => setShareDropdown(!shareDropdown)} className="secondaryBtn post share">
                                <div>
                                    {/* Icon */}
                                    <ShareIcon fontSize="small" />

                                    {/* Button Text */}
                                    <span>Share</span>
                                </div>
                            </button>

                            {/* Share Dropdown */}
                            <div className={shareDropdown ? "edit-dropdown active" : "edit-dropdown"} style={{height: menuHeight}}>
                                <div className="menu">

                                    <div className="menu-item">
                                        <LinkIcon />
                                        Copy link
                                    </div>
                                </div>
                            </div>

                            {/* Hidden Overlay for share dropdown */}
                            <div
                                className={`hidden-overlay ${shareDropdown ? "show" : ""}`}
                                onClick={() => setShareDropdown(!shareDropdown)}
                            />
                        </div>
                    
                    </div>
                </div>

                {/* Post Overlay to detect when clicked and redirect to postPage */}
                <div 
                    className="post__overlay" 
                    onClick={() => !isPreview && (window.location.href = `/post/${postDoc._id}`)}
                ></div>
            </div>
        </Fragment>
    )
}

Post.propTypes = {
    getUserById: PropTypes.func.isRequired, // Required prop: Function to get user by ID
    auth: PropTypes.object.isRequired, // Required prop: Object representing the authenticated user
    post: PropTypes.object.isRequired,
    nav: PropTypes.object.isRequired,
    setAlert: PropTypes.func.isRequired, // Required prop: Function to set an alert
    toggleAuthModal: PropTypes.func.isRequired // Required prop: Function to toggle the authentication modal
}

const mapStateToProps = state => ({
    // Mapping the auth state from the Redux store to the 'auth' prop
    auth: state.auth,
    post: state.post,
    nav: state.nav
});

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component
    getUserById,  
    setAlert, 
    toggleAuthModal 
})(Post);
