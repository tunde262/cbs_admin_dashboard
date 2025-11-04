import React from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

import campus_logo from '../../utils/imgs/campusbuysell_logo.png';
import ou_logo from '../../utils/imgs/ou_logo.png';
import ut_logo from '../../utils/imgs/ut_logo.png';
import smu_logo from '../../utils/imgs/smu_logo.png';
import uf_logo from '../../utils/imgs/uf_logo.png';
import ucla_logo from '../../utils/imgs/ucla_logo.png';
import stanford_logo from '../../utils/imgs/stanford_logo.png';
import duke_logo from '../../utils/imgs/duke_logo.png';
import okstate_logo from '../../utils/imgs/okstate_logo.png';
import tamu_logo from '../../utils/imgs/tamu_logo.png';
import mit_logo from '../../utils/imgs/mit_logo.png';
import harvard_logo from '../../utils/imgs/harvard_logo.png';
import unt_logo from '../../utils/imgs/unt_logo.png';
import ucf_logo from '../../utils/imgs/ucf_logo.png';
import fsu_logo from '../../utils/imgs/fsu_logo.png';

// A functional component representing a logo
const Logo = ({
    nav: {
        campus_name
    }
}) => {

    // --- Campus Logic ----

    let app_logo;

    if(campus_name.toLowerCase() === 'campus') {
            
        app_logo = campus_logo
    }
    else if(campus_name.toLowerCase() === 'ou') {
            
        app_logo = ou_logo
    }
    else if(campus_name.toLowerCase() === 'ut') {
        app_logo = ut_logo
    }
    else if(campus_name.toLowerCase() === 'smu') {
        app_logo = smu_logo
    } 
    else if(campus_name.toLowerCase() === 'uf') {
        app_logo = uf_logo
    } else if(campus_name.toLowerCase() === 'ucla') {
            
        app_logo = ucla_logo
    }
    else if(campus_name.toLowerCase() === 'stanford') {
        app_logo = stanford_logo
    }
    else if(campus_name.toLowerCase() === 'duke') {
        app_logo = duke_logo
    } 
    else if(campus_name.toLowerCase() === 'okstate') {
        app_logo = okstate_logo
    } else if(campus_name.toLowerCase() === 'tamu') {
        app_logo = tamu_logo
    } 
    else if(campus_name.toLowerCase() === 'mit') {
        app_logo = mit_logo
    } else if(campus_name.toLowerCase() === 'harvard') {
            
        app_logo = harvard_logo
    }
    else if(campus_name.toLowerCase() === 'ucf') {
        app_logo = ucf_logo
    }
    else if(campus_name.toLowerCase() === 'fsu') {
        app_logo = fsu_logo
    } 
    else if(campus_name.toLowerCase() === 'unt') {
        app_logo = unt_logo
    } 
    else {
        app_logo = ou_logo
    }

    // --- END: Campus Logic ----

     // Render an image element with the logo
    return <img className="modal__twitterIcon" src={app_logo} style={{maxHeight: '40px'}} alt="logo" />;
}

Logo.propTypes = {
    nav: PropTypes.object.isRequired,
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    nav: state.nav
});

export default connect(mapStateToProps, null)(Logo);
