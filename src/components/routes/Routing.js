import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types'

// Routing
import { Route, Routes, Navigate } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';

// Redux
import { connect } from 'react-redux';

// Pages
import Default from './Default';
import SchoolsPage from '../../pages/SchoolsPage';
import Messages from '../../pages/Messages';
import Add_School from '../../pages/create/Add_School';
import PostsPage from '../../pages/PostsPage';
import UsersPage from '../../pages/UsersPage';
import SearchesPage from '../../pages/SearchesPage';

const Routing = ({ auth: { user, isAuthenticated, loading }}) => {

  // Screen Width
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {

    // Add event listener for window resize
    window.addEventListener('resize', () => handleWindowSizeChange());
      
    // Clean up by removing event listener on component unmount
    return () => window.removeEventListener('resize', () => handleWindowSizeChange());
  }, [window.location]);

  // Handle window size change
  const handleWindowSizeChange = () => {
      setWindowWidth(window.innerWidth);
  };

  // Determine if the current screen width is mobile or tablet
  const isMobile = windowWidth <= 769;
  const isTablet = windowWidth <= 1000;

  return (
    <Fragment>
        <Routes>

            {/* Home page */}

            <Route
                path="/"
                element={<SchoolsPage />}
            />
            <Route
                path="/ads"
                element={<SchoolsPage />}
            />
            <Route
                path="/schools"
                element={<SchoolsPage />}
            />
            <Route
                path="/users"
                element={<UsersPage />}
            />
            {/* Messages */}
            <Route exact path="/messages" element={<Messages/>} />

            <Route
                path="/posts"
                element={<PostsPage />}
            />
            <Route
                path="/searches"
                element={<SearchesPage />}
            />
            <Route
                path="/add-school"
                element={<Add_School />}
            />

            {/* ChatBox Page */}
            {/* <Route element={<PrivateRoute />}>
                <Route exact path="/messages/:id" element={<Messages/>} />
            </Route> */}
            <Route exact path="/messages/:id" element={<Messages/>} />

            {/* Page not found */}
            <Route element={<Default />} />

        </Routes>
    </Fragment>
  );
};

Routing.propTypes = {
    auth: PropTypes.object.isRequired, // Object prop representing the authentication data for the user
  }
  
  const mapStateToProps = state => ({
  
    // Mapping the states from the Redux store to the below props
    auth: state.auth
  })
  
  // Connect the SidebarMobile component to the Redux store and export it
  export default connect(mapStateToProps, null)(Routing);
