import React, { Fragment, useEffect, useState } from 'react';

// Icons - material UI
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const Main_Settings = ({
    handleSlideMenu,
    history
}) => {


    // Screen Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Listen for window resize event and update window width state
    useEffect(() => {

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up by removing event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    // Update window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Go back to main settings page
    const goBack = () => {
        window.location.href = '/settings';
    }

    // Determine mobile and tablet screen sizes
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    return (
        <div className="settings">
            {/* Settings Header */}
            <div className="settings__header">
                {isTablet && (

                    // Back Button & Badge Value
                    (<div onClick={goBack} className="profile__btnContainer">
                        <ArrowBackIcon />
                    </div>)
                )}

                {/* Title */}
                <div onClick={handleSlideMenu} className="settings__headerText">
                    <h3>
                        Store settings
                    </h3>
                </div>
            </div>
            <div className="settings__body">

                <a style={{textDecoration:'none'}} href="/settings/store/order_fee">
                    <div className="settings__item">
                        <div>
                            <div style={{fontSize:'15px', fontWeight:'500', lineHeight:'20px', overflowWrap:'break-word'}}>
                                <span>Order Fee</span>
                            </div>
                        </div>
                        <ChevronRightIcon />
                    </div>
                </a>

                <a style={{textDecoration:'none'}} href="/settings/store/order_fee">
                    <div className="settings__item">
                        <div>
                            <div style={{fontSize:'15px', fontWeight:'500', lineHeight:'20px', overflowWrap:'break-word'}}>
                                <span>Delivery Fee</span>
                            </div>
                        </div>
                        <ChevronRightIcon />
                    </div>
                </a>

                <a style={{textDecoration:'none'}} href="/settings/store/order_fee">
                    <div className="settings__item">
                        <div>
                            <div style={{fontSize:'15px', fontWeight:'500', lineHeight:'20px', overflowWrap:'break-word'}}>
                                <span>Taxes</span>
                            </div>
                        </div>
                        <ChevronRightIcon />
                    </div>
                </a>
            </div>
        </div>
    );
}

export default Main_Settings;
