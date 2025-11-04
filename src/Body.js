import React, { Fragment, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Route } from 'react-router-dom';
import { use100vh } from 'react-div-100vh';

// ALGOLIA SEARCH
import algoliasearch from 'algoliasearch';

// Redux
import { connect } from 'react-redux';

// Routing
import Routing from './components/routes/Routing';

// Actions
import { toggleSideNav } from './actions/navActions';

// Components - imported
import Button from '@mui/material/Button';
import SidebarMobile from './components/sidebar/SidebarMobile';
import Sidebar from './components/sidebar/Sidebar';
import Backdrop from './components/common/Backdrop';
import Avatar from '@mui/material/Avatar';
import DefaultAvatar from 'react-avatar';

// Icons
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';

// Modal
import ModalContainer from './components/modals/ModalContainer';
import UserModal from './components/modals/UserModal';


const Body = ({ 
    auth,
    toggleSideNav,
    nav: { 
        sideNav,
        page,
        loading
    },
}) => {

    // Window width state
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // SideNav and Overlay should disappear if not isMobile
    const [resetSideNav, setResetSideNav] = useState(false);

    // State to determine highlighted mobile navbar option - bottom of screen
    const [navHighlight, setNavHighlight] = useState(null);

    // Get URL parameters
    const url_filter = (window.location.href);
    const url = new URL(url_filter);
    const showProfileModal = url.searchParams.get("setUp");

    // Algoia Search
    const searchUsersClient = algoliasearch('H8YQ3RB3ZI', 'b797e6858550b93ae143de5b4941f4e9');
    const usersIndex = searchUsersClient.initIndex('users');

    // Listen for window resize
    useEffect(() => {
        window.addEventListener('resize', () => handleWindowSizeChange());
    
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    // SideNav and Overlay should disappear if not isMobile
    useEffect(() => {
        if(resetSideNav) {
            toggleSideNav();
            setResetSideNav(false);
        }
    }, [resetSideNav]);

    // --- Set the navigation highlight based on the current page
    useEffect(() => {
        if(page === 'home') {
            setNavHighlight('home');
        }
        if(page === 'orders') {
            setNavHighlight('orders');
        }
        if(page === 'products') {
            setNavHighlight('products');
        }

        if(page === 'collections') {
            setNavHighlight('collections');
        }

        if(page === 'customers') {
            setNavHighlight('customers');
        }

        if(page === 'menus') {
            setNavHighlight('menus');
        }

        if(page === 'finances') {
            setNavHighlight('finances');
        }

        if(page === 'discounts') {
            setNavHighlight('discounts');
        }

    }, [page]);
    
    // Update window width on resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };



    // Determine window size breakpoints
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1170;

    const pageHeight = use100vh();

    let backdrop;

    // Create a backdrop component if the sideNav is open
    if (sideNav) {
        backdrop = <Backdrop click={toggleSideNav} />;
    }

    // SideNav and Overlay should disappear if not isMobile
    if (sideNav && !isMobile && !resetSideNav) {

        // If the sideNav is open, the device is not a mobile device,
        // and the resetSideNav state is not set, set the resetSideNav state to true
        // to show the sideNav and overlay again.
        setResetSideNav(true);
    }

    if (sideNav && isMobile && resetSideNav) {

        // If the sideNav is open, the device is a mobile device,
        // and the resetSideNav state is set, set the resetSideNav state to false
        // to hide the sideNav and overlay.
        setResetSideNav(false);
    }

    if (showProfileModal === 'true' && auth.user && auth.user.profile_set_up && page === 'profile') {

        // If the showProfileModal query parameter is 'true', the user is authenticated,
        // their profile is set up, and page is set to 'profile' 
        // (meaning they just completed their profile),
        // --> redirect the user to the profile page.
        window.location.href = "/profile";
    }

    return (
        <Fragment>
            
            {/* Main App */}
            <div className={sideNav ? "app open": "app"} style={{ height: pageHeight }}>

                {/* Sidebar */}
                {!isMobile ? <Sidebar isMobile={isMobile} isTablet={isTablet} /> : <SidebarMobile slideMenu={sideNav} handleSlideMenu={toggleSideNav} /> }

                {backdrop}

                {/* Routes => Different Pages */}
                <Routing />

            </div>
            {/* Sliding Edit Profile Modal */}
            {/* <ModalContainer show={profileModal} onClose={toggleProfileModal}>
                <BigModal>
                    <ProfileForm />
                </BigModal>
            </ModalContainer> */}

        </Fragment>
    )
}



Body.propTypes = {
    // Props for navigation
    nav: PropTypes.object.isRequired,
    // Props for authentication
    auth: PropTypes.object.isRequired,
    // Function to toggle the side navigation
    toggleSideNav: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({
    // Mapping the navigation state
    nav: state.nav,
    // Mapping the authentication state
    auth: state.auth,
})

export default connect(mapStateToProps, { 
    // Connecting actions to the component
    toggleSideNav, 
})(Body);
