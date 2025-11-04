import React, { Fragment, useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

// CSS - controlled by /scss
import './scss/main.css';

// Firebase 
import { functions } from './config/firebase-config';
import {
  connectFunctionsEmulator
  
} from "firebase/functions";


// Redux
import { Provider } from 'react-redux';
import store from './store';

// Actions
import { loadUser } from './actions/authActions';

// Components
import Body from './Body';
import AlertContainer from './components/common/Alerts/AlertContainer';

// Pages
import Login from './pages/auth/Login';
import Logout from './pages/auth/Logout';

const App = () => {

  useEffect(() => {

    // Dispatching the action to load the user
    store.dispatch(loadUser());
  }, []);

  if (process.env.REACT_APP_ENV === "development") {
    connectFunctionsEmulator(functions, "localhost", 5001);
  }

  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/logout"
            element={<Logout />}
          />

            <Route
              path="*"
              element={<Body />}
            />
        </Routes>
        {/* <div className="body_container">
          <SideDrawer /> */}
        {/* </div> */}
        {/* <AlertContainer /> */}
      </Router>
    </Provider>
  );
}

export default App;
