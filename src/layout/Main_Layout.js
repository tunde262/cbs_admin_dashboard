import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

// Firebase
import { functions } from '../config/firebase-config';
import {
    httpsCallable,
  } from "firebase/functions";

// Redux
import { connect } from 'react-redux';

// Actions

// Routing
import { Link, useHistory, useLocation } from 'react-router-dom';

// Components - imported
import DefaultAvatar from 'react-avatar';
import Button from '@mui/material/Button';

// Icons - material UI
import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';

const Main_Layout = ({ 
    children, 
    auth, 
    nav: {
        page
    },
    sideNav, 
    handleSlideMenu, 
    handleScroll,
    handleSave
}) => {
    // Screen Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Toggle Dropdwon
    const [profileDropdown, setProfileDropdown] = useState(false);

    // Determine if the window is in mobile or tablet view
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;
    const notFullScreen = windowWidth <= 1170;

    useEffect(() => {
        // Add an event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up the event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    // Update the window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Apply CSS classes to the feed header based on the value of "sideNav" and "isMobile"
    useEffect(() => {
        if(!isMobile) {
            if(sideNav) {
                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.remove("active");
                    return;
                }
            } else {
                if(document.getElementById('feed-header') !== null) {
                    setTimeout(() => {
                        document.getElementById('feed-header').classList.add("active");
                    }, 700)
                }
            }
        } else {
            if(document.getElementById('feed-header') !== null) {
                document.getElementById('feed-header').classList.remove("active");
                return;
            }
        }

        if(!isTablet) {
            if(profileDropdown) setProfileDropdown(false);
        }
    }, [sideNav, isMobile, isTablet])

    const callFirebase = async () => {

        try {
            const sayHello = httpsCallable(functions, 'sayHello');
            const response = await sayHello();
            console.log(response.data);
          } catch (error) {
            console.error('Error calling sayHello function:', error);
          }

    }


    return (
        <div className="feed__container">
            <div onScroll={handleScroll} className="feed">
                {/**Header */}
                <div className="feed__header" id="feed-header">
                        
                    {/*
                        Display a menu icon for mobile devices and handle slide menu if clicked
                    */}

                    {page === 'schools' && (
                        <Fragment>
                            <div style={{ marginRight: '20px', marginLeft: '20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', flexGrow: '1'}}>
                                {/* Header with menu icon and header text */}
                                <h2 style={{display:'flex', fontSize:'20px'}} onClick={isTablet ? handleSlideMenu : undefined}>
                                
                                    {/* Menu Icon: displayed if mobile */}
                                    {isMobile && (
                                        <div style={{marginRight:'15px'}}>
                                            <MenuIcon />
                                        </div>
                                    )}

                                    {/* Header text */}
                                    Schools

                                </h2>
                                
                                <Button
                                    onClick={() => window.location = '/add-school'}
                                    variant="outlined" 
                                    className="sidebar__tweet noMargin height_40"
                                >
                                    <div style={{height: '40px', width: '40px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '64px', position: 'relative'}}>
                                        <div style={{fontSize: '24px', marginTop: '5px', color: '#fff'}}>
                                            <AddIcon />
                                        </div>
                                    </div>
                                    <div style={{color: '#fff', fontWeight: 'bold', lineHeight: '23.8px', fontSize: '15px'}}>
                                        Add School
                                    </div>
                                </Button>
                                
                            </div>
                            
                        </Fragment>
                    )}

                    {page === 'posts' && (
                        <Fragment>
                            <div style={{ marginRight: '20px', marginLeft: '20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', flexGrow: '1'}}>
                                {/* Header with menu icon and header text */}
                                <h2 style={{display:'flex', fontSize:'20px'}} onClick={isTablet ? handleSlideMenu : undefined}>
                                
                                    {/* Menu Icon: displayed if mobile */}
                                    {isMobile && (
                                        <div style={{marginRight:'15px'}}>
                                            <MenuIcon />
                                        </div>
                                    )}

                                    {/* Header text */}
                                    Posts

                                </h2>
                                
                            </div>
                            
                        </Fragment>
                    )}

                    {page === 'users' && (
                        <Fragment>
                            <div style={{ marginRight: '20px', marginLeft: '20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', flexGrow: '1'}}>
                                {/* Header with menu icon and header text */}
                                <h2 style={{display:'flex', fontSize:'20px'}} onClick={isTablet ? handleSlideMenu : undefined}>
                                
                                    {/* Menu Icon: displayed if mobile */}
                                    {isMobile && (
                                        <div style={{marginRight:'15px'}}>
                                            <MenuIcon />
                                        </div>
                                    )}

                                    {/* Header text */}
                                    Users

                                </h2>
                            </div>
                            
                        </Fragment>
                    )}

                    {page === 'searches' && (
                        <Fragment>
                            <div style={{ marginRight: '20px', marginLeft: '20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', flexGrow: '1'}}>
                                {/* Header with menu icon and header text */}
                                <h2 style={{display:'flex', fontSize:'20px'}} onClick={isTablet ? handleSlideMenu : undefined}>
                                
                                    {/* Menu Icon: displayed if mobile */}
                                    {isMobile && (
                                        <div style={{marginRight:'15px'}}>
                                            <MenuIcon />
                                        </div>
                                    )}

                                    {/* Header text */}
                                    Searches

                                </h2>
                            </div>
                            
                        </Fragment>
                    )}

                    {page === 'add school' && (
                        <Fragment>
                            <div style={{ marginRight: '20px', marginLeft: '20px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', flexGrow: '1'}}>
                                {/* Header with menu icon and header text */}
                                <h2 style={{display:'flex', fontSize:'20px'}} onClick={isTablet ? handleSlideMenu : undefined}>
                                
                                    {/* Menu Icon: displayed if mobile */}
                                    {isMobile && (
                                        <div style={{marginRight:'15px'}}>
                                            <MenuIcon />
                                        </div>
                                    )}

                                    {/* Header text */}
                                    Add School

                                </h2>
                                
                                <Button
                                    onClick={(e) => handleSave(e)}
                                    variant="outlined" 
                                    className="sidebar__tweet black noMargin height_40"
                                >
                                    <div style={{color: '#fff', fontWeight: 'bold', lineHeight: '23.8px', fontSize: '15px'}}>
                                        Add
                                    </div>
                                </Button>
                                
                            </div>
                            
                        </Fragment>
                    )}
                </div>

                {/* Display Layout content (posts, notifications, etc.) */}
                {children}
            </div>

        </div>
    )
}

Main_Layout.propTypes = {
    // Prop type validation for authentication
    auth: PropTypes.object.isRequired,
    nav: PropTypes.object.isRequired
}

const mapStateToProps = state => ({
    // Mapping the authentication state
    auth: state.auth,
    nav: state.nav,
})

export default connect(mapStateToProps, {
    
    // Connecting actions to the component

})(Main_Layout);
