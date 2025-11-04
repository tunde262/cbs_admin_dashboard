import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types'

// Redux
import { connect } from 'react-redux';

// Actions
import { setPage } from '../../actions/navActions';

// Components - imported
import DefaultAvatar from 'react-avatar';

// Icons -imported
import HomeIcon from '@mui/icons-material/Home';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import SubdirectoryArrowRightOutlinedIcon from '@mui/icons-material/SubdirectoryArrowRightOutlined';
import PersonIcon from '@mui/icons-material/Person';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import VerifiedIcon from '@mui/icons-material/Verified';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import SettingsIcon from '@mui/icons-material/Settings';
import ExploreOffOutlinedIcon from '@mui/icons-material/ExploreOffOutlined';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GroupIcon from '@mui/icons-material/Group';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SchoolIcon from '@mui/icons-material/School';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import ForumIcon from '@mui/icons-material/Forum';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import NotificationAddIcon from '@mui/icons-material/NotificationAdd';
import NotificationAddOutlinedIcon from '@mui/icons-material/NotificationAddOutlined';
import FindInPageIcon from '@mui/icons-material/FindInPage';
import FindInPageOutlinedIcon from '@mui/icons-material/FindInPageOutlined';

import SidebarOption from './SidebarOption';

import logo from '../../utils/imgs/ce_logo.png';

const Sidebar = ({
    setPage,
    auth: { 
        user, 
        isAuthenticated, 
        loading 
    }, 
    nav: { 
        page,
    },
    isMobile,
    isTablet
}) => {

    // State to determine highlighted sidebar option
    const [navHighlight, setNavHighlight] = useState(null);

    // Toggle Dropdwon
    const [profileDropdown, setProfileDropdown] = useState(false);

    // --- Set the navigation highlight based on the current page
    useEffect(() => {
        if(page === 'home') {
            setNavHighlight('home');
        }
        if(page === 'ads') {
            setNavHighlight('ads');
        }
        if(page === 'schools') {
            setNavHighlight('schools');
        }

        if(page === 'users') {
            setNavHighlight('users');
        }

        if(page === 'messages') {
            setNavHighlight('messages');
        }

        if(page === 'posts') {
            setNavHighlight('posts');
        }

        if(page === 'searches') {
            setNavHighlight('searches');
        }

    }, [page]);

    // Handle navigation to a specific page
    const todo = (page) => {
        setNavHighlight(page);
        setPage(page);
    }

    // Get User info
    let username = null;

    // Check if the user is logged in and set the username
    if(user) {
        username = user.username;
    }

    let user_name;

    if(!loading && isAuthenticated) {
        user_name = `${user.first_name} ${user.last_name && user.last_name}`
    }

    return (
        <div className="sidebar" style={{display:'flex', position:'relative', flexDirection: 'column'}}>
            {/* <TwitterIcon className="sidebar__twitterIcon" /> */}
            <div>
                 <img className="sidebar__twitterIcon" src={logo} style={{maxHeight: '50px'}} alt="logo" />
            </div>

            {/* --- Sidebar options */}

            {/* The active option is determined by comparing the current navHighlight with the option */}
            <SidebarOption toggle active={navHighlight === "ads"} Icon={TrendingUpIcon} text="Ads" link="/ads" />
            <SidebarOption toggle active={navHighlight === "schools"} Icon={SchoolOutlinedIcon} text="Schools" link="/schools" />
            <SidebarOption toggle active={navHighlight === "users"} Icon={PeopleAltOutlinedIcon} text="Users" link="/users" />
            <SidebarOption toggle active={navHighlight === "messages"} Icon={ForumOutlinedIcon} text="Chats" link="/messages" />
            <SidebarOption toggle active={navHighlight === "posts"} Icon={NotificationAddOutlinedIcon} text="Posts" link="/posts" />
            <SidebarOption toggle active={navHighlight === "searches"} Icon={FindInPageOutlinedIcon} text="Searches" link="/searches" />

            {/* Conditional rendering for create post button */}
            {!loading && isAuthenticated ? (
                !isMobile && (
                    <Fragment>

                        {/* Quick Profile Button */}
                        <div className='sidebar__profile__container' onClick={() => setProfileDropdown(!profileDropdown)}>
                            <div className='sidebar__profile'>
                                <div className="post__avatar layoutSide">

                                    <DefaultAvatar name={user_name} />
                                </div>
                                {!isTablet && (
                                    <Fragment>
                                        <div  className='sidebar__profile__text__container'>
                                            <div className='sidebar__profile__text'>
                                                <div style={{maxWidth:'130px', wordBreak:'break-word', textOverflow:'ellipsis', overflow:'hidden', whiteSpace:'nowrap'}}>
                                                    <span>
                                                        {user_name}
                                                    </span>
                                                </div>
                                                {user && (
                                                    <div>
                                                        <div style={{maxWidth:'130px', wordBreak:'break-word', textOverflow:'ellipsis', overflow:'hidden', whiteSpace:'nowrap'}}>
                                                            <span>@{user.username}</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className='sidebar__profile__btn'>
                                            <MoreHorizOutlinedIcon />
                                        </div>
                                    </Fragment>
                                )}
                            </div>
                        </div>

                        {/* Dropdown Menu */}
                        <div className={profileDropdown ? "profile-dropdown-sidebar active" : "profile-dropdown-sidebar"}>
                            <div className="menu">
                                    <div style={{height: '1px', width: '100%', backgroundColor: 'rgb(239, 243, 244)'}} />

                                    <div onClick={() => window.location = `/${user.username}`} className="menu-item">
                                        View Profile
                                    </div>

                                    <div onClick={() => window.location = '/settings/account'} className="menu-item">
                                        Account Settings
                                    </div>

                                    <div onClick={() => window.location = '/logout'} className="menu-item danger">
                                        Log Out
                                    </div>
                            </div>
                        </div>

                        {/* Hidden Overlay for dropdown */}
                        <div
                            className={`hidden-overlay ${profileDropdown ? "show" : ""}`}
                            onClick={() => setProfileDropdown(!profileDropdown)}
                        />
                    </Fragment>
                )
            ) : null}
        </div>
    )
}

Sidebar.propTypes = {
    auth: PropTypes.object.isRequired, // Object prop representing the authentication data for the user
    nav: PropTypes.object.isRequired, // Prop: Object representing navigation state
    setPage: PropTypes.func.isRequired, // Function prop to set the current page
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    auth: state.auth,
    nav: state.nav
})

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component
    setPage, 
})(Sidebar);
