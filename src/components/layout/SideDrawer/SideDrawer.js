import React from 'react';

import { connect } from 'react-redux';
import PropTypes from 'prop-types';

// Icons
import HomeIcon from '@mui/icons-material/Home';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import SubdirectoryArrowRightOutlinedIcon from '@mui/icons-material/SubdirectoryArrowRightOutlined';
import PersonIcon from '@mui/icons-material/Person';
import PhotoSizeSelectActualOutlinedIcon from '@mui/icons-material/PhotoSizeSelectActualOutlined';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import VerifiedIcon from '@mui/icons-material/Verified';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';

const SideDrawer = () => {

    return (
        <nav className='sideDrawer'>
            <ul className='sideDrawer_navigation'>
                <li>
                    <a className='sideDrawer_navigation_li' href="#">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <HomeIcon />
                            </span>
                        </div>
                        <span>
                            Home
                        </span>
                    </a>
                </li>
                <li>
                    <a className='sideDrawer_navigation_li' href="/orders">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <ReceiptLongIcon />
                            </span>
                        </div>
                        <span>
                            Orders
                        </span>
                    </a>
                </li>
                <li className='active'>
                    <a className='sideDrawer_navigation_li' style={{width: '100%'}} href="/">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <LocalOfferOutlinedIcon />
                            </span>
                        </div>
                        <span>
                            Products
                        </span>
                    </a>
                    <ul className='sideDrawer_sub_navigation'>
                        <li>
                            <a className='sideDrawer_navigation_li' href="/collections">
                                <div className='sideDrawer_navigation_icon'>
                                    <span>
                                        <SubdirectoryArrowRightOutlinedIcon />
                                    </span>
                                </div>
                                <span>
                                    Collections
                                </span>
                            </a>
                        </li>
                        <li>
                            <a className='sideDrawer_navigation_li' href="#">
                                <div className='sideDrawer_navigation_icon'>
                                    <span>
                                        <SubdirectoryArrowRightOutlinedIcon />
                                    </span>
                                </div>
                                <span>
                                    Inventory
                                </span>
                            </a>
                        </li>
                    </ul>
                </li>
                <li>
                    <a className='sideDrawer_navigation_li' href="#">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <PersonIcon />
                            </span>
                        </div>
                        <span>
                            Customers
                        </span>
                    </a>
                </li>
                <li>
                    <a className='sideDrawer_navigation_li' href="/menus">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <MenuOpenIcon />
                            </span>
                        </div>
                        <span>
                            Menus
                        </span>
                    </a>
                </li>
                <li>
                    <a className='sideDrawer_navigation_li' href="#">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <AccountBalanceIcon />
                            </span>
                        </div>
                        <span>
                            Finances
                        </span>
                    </a>
                </li>
                <li>
                    <a className='sideDrawer_navigation_li' href="#">
                        <div className='sideDrawer_navigation_icon'>
                            <span>
                                <VerifiedIcon />
                            </span>
                        </div>
                        <span>
                            Discounts
                        </span>
                    </a>
                </li>
            </ul>
        </nav>
    )
}

SideDrawer.propTypes = {

}

const mapStateToProps = state => ({

});

export default connect(mapStateToProps, { })(SideDrawer);
