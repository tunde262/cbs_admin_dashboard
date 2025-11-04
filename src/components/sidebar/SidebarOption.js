import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import axios from 'axios';

// Redux
import { connect } from 'react-redux';

import { Link } from 'react-router-dom';


const SidebarOption = ({ 
    active, 
    toggle, 
    handleSlideMenu, 
    text, 
    Icon, 
    link, 
}) => {

    return (
        <a href={link} onClick={toggle && handleSlideMenu} style={{textDecoration:'none'}}>
            <div className={`sidebarOption ${active && 'sidebarOption--active'}`}>
                
                {/* Icon & Badge value */}
                <div className="sidebarOption__icon">
                    {Icon && <Icon />}
                </div>

                {/* SidebarOption Text */}
                <h2>{text}</h2>
                
            </div>
        </a>
    )
}

SidebarOption.propTypes = {
    auth: PropTypes.object.isRequired, // Object prop representing the authentication data for the user
    nav: PropTypes.object.isRequired, // Prop: Object representing navigation state
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    auth: state.auth,
    nav: state.nav,
})

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component

})(SidebarOption);
