import React, { useState } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Actions
import { logout } from '../../actions/authActions';

// Layout Wrapper
import ModalPage from '../../layout/ModalPage';

// Components - imported
import Button from '@mui/material/Button';


const Logout = ({
    auth: { 
        isAuthenticated,
        loading
    },
    logout,
}) => {

    // Cancel Logout and redirect to home page
    const cancelLink = () => {
        // history.push('/home')
        window.location.href = "/";
    }

    return (
        // Empty page that looks like it has a modal
        <ModalPage>
            {/* Tilte */}
            <div>
                <h2>Log Out</h2>
            </div>
            {/* Description */}
            <p>Are you sure you want to logout?</p>
            {/* Actions */}
            <Button 
                onClick={logout}
                variant="outlined" 
                className="sidebar__tweet black"
                fullWidth
            >
                Log out
            </Button>
            <Button 
                onClick={cancelLink}
                variant="outlined" 
                className="sidebar__tweet ghost blackText"
                fullWidth
            >
                Cancel
            </Button>
        </ModalPage>
    );
}

Logout.propTypes = {
    auth: PropTypes.object.isRequired,
    logout: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    auth: state.auth
});

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component
    logout 
})(Logout);
