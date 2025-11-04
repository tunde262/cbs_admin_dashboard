import React, { Fragment, useState, useEffect } from 'react';
import PropTypes from 'prop-types'
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import Div100vh, { use100vh } from 'react-div-100vh'

// Redux
import { connect } from 'react-redux';

// Actions
import { toggleSideNav, setPage, goBack, toggleUserModal } from '../actions/navActions';
import { getAllChats, createChat, getChatById } from '../actions/chatActions';

// Components - imported
import ChatBox from '../components/ChatBox/ChatBox';
import Message from '../components/Message/Message';
import { Button } from '@mui/material';
import Spinner from '../components/common/Spinner';

// Icons - material UI
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';

const initialState = {
    username: '',
    phone: '',
    email: '',
    password: '',
    password2: ''
};

const Messages = ({ 
    toggleSideNav, 
    toggleUserModal, 
    setPage, 
    goBack,
    getAllChats, 
    createChat, 
    getChatById, 
    auth, 
    chat, 
    nav: { 
        sideNav, 
        page 
    }, 
    notification, 
    location, 
    match, 
    history 
}) => {

    // Analytics 
    const [sentMixpanel, setSentMixpanel] = useState(false);

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Scroll direction - for displaying top nav bar
    const [scrollDirection, setScrollDirection] = useState("up");
    const [oldScrollY, setOldScrollY] = useState(window.scrollY);

    // Check if user is verified
    const [checkedVerification_schoolEmail, setCheckedVerification_schoolEmail] = useState(false);

    // Input field data
    const [ name, setName ] = useState('');
    const [ room, setRoom ] = useState('');

    // Determine mobile and tablet screen sizes
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    // Get the current URL and extract the "redirect" parameter
    const url_filter = (window.location.href);
    const url = new URL(url_filter);
    const hostname = window.location.hostname;

    const { id: url_id } = useParams();

    useEffect(() => {
        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Set the current page to 'messages'
        setPage('messages');

        // Fetch chat data if chat ID is provided in the URL params
        if(url_id) {
            console.log('SHOULE BE GETTING CHAT BY ID')
            getChatById(url_id)
        }

        console.log('LOGGING URL PARAM ID HERE 142: ', url_id)

        let tempName;
        let tempRoom;

        // Set the chat name if authenticated
        if(auth.user) {
            tempName = auth.user.first_name + ' ' + auth.user.last_name;
            setName(tempName);

            // Fetch user chats
            // getAllChats();
        }
        // Fetch user chats
            getAllChats();
    
        // Set the room ID if provided in the URL params
        if(url_id) {
            tempRoom = url_id;
            setRoom(tempRoom);
        }

        // Cleanup the event listener when the component unmounts
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, [auth.user, url_id]);

 

    // Update window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Handle top nav bar display
    const handleScroll = (e) => {
        const { offsetHeight, scrollTop } = e.target

        const newScrollY = offsetHeight + scrollTop;

        // --- Handle top nav bar display
        if(isMobile) {
            if(oldScrollY < newScrollY){

                // scrolling down - hide top nav
                setScrollDirection("down");
    
                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.remove("active");
                }
                
            } else {
    
                // scrolling up - show top nav
                setScrollDirection("up");
    
                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.add("active");
                }
            }
        }
        // --- END Handle top nav bar display

        // update the scroll position for future comparison
        setOldScrollY(newScrollY)
    }

    // --- ImageKit (img optimization service) ---

    let user_name;

    if(!auth.loading && auth.isAuthenticated) {
        user_name = `${auth.user.first_name} ${auth.user.last_name && auth.user.last_name}`
    }
    
    let optimized_profile_img_path;

    if(auth.user && auth.user.img) {
   
        // Replace the firebase URL with ImageKit.io URL-endpoint
        optimized_profile_img_path = auth.user.img.replace("https://firebasestorage.googleapis.com","https://ik.imagekit.io/pba3w2st28/");
    }

    // --- END: ImageKit (img optimization service) ---

    let chatList;

    if(chat.chats === null || chat.loading) {

        // Display a spinner while loading chat data
        chatList = <Spinner />;
    }
    else {
        if(chat.chats.length > 0) {

            // Render the list of chats
            chatList = chat.chats.map(chat => {
                if(chat) {
                    return (
                        <Message
                            key={chat._id}
                            auth={auth}
                            chat={chat}
                            getChatById={getChatById}
                            history={history}
                            text={chat.last_message ? chat.last_message : '...'}
                        />
                    )
                }
            })
        }
        else {

            // Display a message if there are no chats
            chatList = (
                <div className="no-chats">
                    <h1>Send a message, get a message</h1>
                    <p>Direct Messages are private conversations between you and other people.</p>
                </div>
            );
        }
    }
    

    // Chatbox

    let chatBox;

    if(name === '' || room === '') {

        // Display a message when no chat is selected
        chatBox = (
            <div className="no-chats-container">
                <div className="no-chats">
                    <h1>You don’t have a message selected</h1>
                    <p>Choose one from your existing messages, or start a new one.</p>
                </div>
            </div>
        );
    } else {
        if(chat.loading || !auth.user) {

            // Display a spinner while loading chat data or user is not authenticated
            chatBox = <Spinner />;
        }
        else {
            if(chat.chat === null) {

                // Set the current page to 'messages'
                if(page !== 'messages') setPage('messages');
                
                // Display a message when the selected chat does not exist
                chatBox = (
                    <Fragment>
                        <div className="chatBox" style={{height:'100vh'}}>

                            {/* ChatBox Header */}
                            <div className="chatBox__header not_found">

                                {/* Render back button for tablets */}
                                <div className="chatBox__btnContainer">
                                    <MenuOutlinedIcon />
                                </div>

                                <h2>
                                    Messages
                                </h2>
                                
                            </div>

                            <div className="no-chats-container">
                                <div className="no-chats">
                                    <h1>This conversation doesn’t exist</h1>
                                    <p>Something seems to have gone wrong...</p>
                                </div>
                            </div>
                        </div>
                    </Fragment>
                );
            } else {

                // Render the chat box with messages and input field
                chatBox =  (
                    <ChatBox
                        match={match}
                        auth={auth}
                        chat={chat}
                        name={name}
                        room={room}
                        history={history}
                    />
                );
            }
        }
    }   

    return (
        <Fragment>
            <div className="inbox__container">

                {/* Check if it's not a tablet - desktop only */}
                {!isTablet && (
                    <div onScroll={handleScroll} className="feed">

                        {/* Header */}
                        <div className="feed__header" id="feed-header">

                            {/* Title and toggle button for side navigation */}
                            <h2 style={{display:'flex', alignItems: 'center'}}>

                                <div style={{display:'flex', alignItems: 'center'}}>
                                    {isMobile && (
                                        <Fragment>
                                            <div className="profile__btnContainer">
                                                <MenuOutlinedIcon />
                                            </div>
                                        </Fragment>
                                    )}

                                    Messages
                                </div>
                                
                            </h2>
                        </div>

                        {/* List of chat messages */}
                        {chatList}

                        {/* Add space to the bottom of page */}
                        <div className="no-rides" />
                        
                    </div>
                )}
                
                {chatBox}
                
            </div>
        </Fragment>
    )
}

Messages.propTypes = {
    toggleSideNav: PropTypes.func.isRequired,
    toggleUserModal: PropTypes.func.isRequired,
    setPage: PropTypes.func.isRequired,
    goBack: PropTypes.func.isRequired,
    getAllChats: PropTypes.func.isRequired,
    createChat: PropTypes.func.isRequired,
    getChatById: PropTypes.func.isRequired,
    nav: PropTypes.object.isRequired,
    auth: PropTypes.object.isRequired,
    chat: PropTypes.object.isRequired,
    notification: PropTypes.object.isRequired,
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    nav: state.nav,
    auth: state.auth,
    chat: state.chat,
    notification: state.notification
});

export default connect(
    mapStateToProps, { 

        // Connecting actions from redux to the component
        toggleSideNav, 
        toggleUserModal, 
        setPage, 
        goBack,
        getAllChats, 
        createChat, 
        getChatById 
    }
)(Messages);
