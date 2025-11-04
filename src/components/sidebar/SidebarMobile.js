import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types'

// Redux
import { connect } from 'react-redux';

// Actions
import { toggleSideNav } from '../../actions/navActions';

// Components - imported
// import { Avatar } from '@mui/material';

// Icons -imported
import HomeIcon from '@mui/icons-material/Home';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import SubdirectoryArrowRightOutlinedIcon from '@mui/icons-material/SubdirectoryArrowRightOutlined';
import PersonIcon from '@mui/icons-material/Person';
import PhotoSizeSelectActualOutlinedIcon from '@mui/icons-material/PhotoSizeSelectActualOutlined';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import VerifiedIcon from '@mui/icons-material/Verified';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

import SidebarOption from './SidebarOption';

// Icons - material UI
import CloseIcon from '@mui/icons-material/Close';

import logo from '../../utils/imgs/ce_logo.png';

const SidebarMobile = ({ 
    slideMenu, 
    handleSlideMenu, 
    auth: { 
        user,
        loading,
        isAuthenticated
    },
    nav: { 
        page
    }
}) => {

    // State to determine highlighted sidebar option
    const [navHighlight, setNavHighlight] = useState(null);

    // --- Update the navHighlight based on the current page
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
        /* --- Stucture --- */

        /* Twitter logo or icon */
        /* Sidebar options */
        /* Display additional options if user is authenticated */
        /* Sidebar options */

        /* Close button */

        /* --- */

        <div className={slideMenu ? "nav open": "nav"}>
            <div className="sidebar-mobile" style={{display:'flex', height:'100vh', flexDirection:'column'}}>

                <div>
                    <img className="sidebar__twitterIcon" src={logo} style={{maxHeight: '50px'}} alt="logo" />
                </div>

                {/* --- Sidebar options */}

                <SidebarOption toggle active={navHighlight === "home"} Icon={navHighlight === "home" ? HomeIcon : HomeOutlinedIcon} text="Buy/Sell" link="/home" handleSlideMenu={handleSlideMenu} />
                <SidebarOption toggle active={navHighlight === "orders"} Icon={ReceiptLongIcon} text="Orders" link="/orders" handleSlideMenu={handleSlideMenu} />
                <SidebarOption toggle active={navHighlight === "products"} Icon={LocalOfferOutlinedIcon} text="Products" link="/products" handleSlideMenu={handleSlideMenu} />
                <SidebarOption toggle active={navHighlight === "collections"} Icon={SubdirectoryArrowRightOutlinedIcon} text="Collections" link="/collections" handleSlideMenu={handleSlideMenu} />
                <SidebarOption toggle active={navHighlight === "menus"} Icon={MenuOpenIcon} text="Menus" link="/menus" handleSlideMenu={handleSlideMenu} />
                {/* <SidebarOption toggle active={navHighlight === "customers"} Icon={PersonIcon} text="Customers" link="/customers" handleSlideMenu={handleSlideMenu} /> */}
                {/* <SidebarOption toggle active={navHighlight === "finances"} Icon={AccountBalanceIcon} text="Finances" link="/finances" handleSlideMenu={handleSlideMenu} /> */}
                {/* <SidebarOption toggle active={navHighlight === "discounts"} Icon={VerifiedIcon} text="Discounts" link="/discounts" handleSlideMenu={handleSlideMenu} /> */}

                
                {!loading && isAuthenticated ? (
                    <div className='sidebar__profile__container' onClick={() => window.location = '/settings/account'}>
                        <div className='sidebar__profile mobileMenu'>
                            <div className="post__avatar mobileMenu">
                                {/* <Avatar src={user && user.img} /> */}
                            </div>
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
                        </div>
                    </div>
                ) : null}
            </div>
            <a href="#" className="close" onClick={handleSlideMenu}>
                <CloseIcon />
            </a>
        </div>
    );
}

SidebarMobile.propTypes = {
    auth: PropTypes.object.isRequired, // Object prop representing the authentication data for the user
    nav: PropTypes.object.isRequired, // Prop: Object representing navigation state
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    auth: state.auth,
    nav: state.nav
})

// Connect the SidebarMobile component to the Redux store and export it
export default connect(mapStateToProps, null)(SidebarMobile);
