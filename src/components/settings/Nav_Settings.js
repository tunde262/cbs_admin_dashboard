import React, { useState, useEffect, Fragment } from 'react';

// Actions

// Components - imported

// Icons - material UI
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

const Nav_Settings = ({ 
    sideNav, 
    handleSlideMenu, 
    page
}) => {

    // Analytics 
    const [sentMixpanel, setSentMixpanel] = useState(false);

    // Screen Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Toggle Dropdwon
    const [profileDropdown, setProfileDropdown] = useState(false);
    const [authDropdown, setAuthDropdown] = useState(false);

    // Notification Badge
    const [badgeValue, setBadgeValue] = useState(0);

    useEffect(() => {

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());
        
        // Cleanup the event listener when the component unmounts
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, [window.location]);
    
    // Update window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    useEffect(() => {

        // Update the header animation based on the sideNav state
        if(sideNav) {
            document.getElementById('feed-header').classList.remove("active");
            return "feed__header";
        } else {
            setTimeout(() => {
                document.getElementById('feed-header').classList.add("active");
            }, 700)
        }
    }, [sideNav])

    // Extract the current path from the window location
    let previousURL = window.location.pathname;
    // Split the path into an array based on '/'
    var pathArray = previousURL.split( '/' );

    console.log('HELLO PATH ARRAY');
    console.log(pathArray);
    console.log('FORTH PATH');

    // Check if the third path element exists
    if(pathArray[2]) {
        console.log(pathArray[2]);
    }

    // Determine mobile and tablet screen sizes
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;
    const notFullScreen = windowWidth <= 1170;

    return (
        <div className="feed">

            {/* Nav Header */}
            <div className="feed__header" id="feed-header">
                
                {/* Icon & Text */}
                <h2 style={{display:'flex'}}>

                    <div style={{display:'flex'}} onClick={handleSlideMenu}>
                        {isMobile && (
                            <div style={{marginRight:'15px'}}>
                                <MenuIcon />
                            </div>
                        )}

                        Settings
                    </div>
                        
                </h2>

            </div>
            

            {/* Account Edit  */}
            <div style={{background: '#f5f8fa', color: 'grey', fontSize: '13px', fontWeight: 'bold', padding: '5px 10px'}}>
                <span>Store Info</span>
            </div>
            <a style={{textDecoration:'none'}} href="/settings/store">
                <div className={`settings__item pictogram ${pathArray[2] && pathArray[2].toLowerCase().includes("account") ? 'active' : null}`}>
                    <span style={{display: 'flex'}}>
                        <span style={{marginRight: '5px'}}>
                            <AccountCircleOutlinedIcon />
                        </span>
                        Store Settings
                    </span>
                    <ChevronRightIcon />
                </div>
            </a>
            <a style={{textDecoration:'none'}} href="/settings/delivery_zones">
                <div className={`settings__item pictogram ${pathArray[2] && pathArray[2].toLowerCase().includes("account") ? 'active' : null}`}>
                    <span style={{display: 'flex'}}>
                        <span style={{marginRight: '5px'}}>
                            <LocalShippingOutlinedIcon />
                        </span>
                        Delivery Zones
                    </span>
                    <ChevronRightIcon />
                </div>
            </a>

            {/* Add space to the bottom of the page, due to the bottom nav */}
            <div style={{height: '100px'}}></div>
        </div>
    )
}

export default Nav_Settings;
