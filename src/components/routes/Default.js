import React from 'react';

import logo from '../../utils/imgs/ce_logo.png';

const Default = (props) => {
  return (
    <div className="no-post">

      {/* Logo image */}
      <img onClick={() => window.location = '/home'} className="modal__twitterIcon" src={logo} style={{maxHeight: '80px', cursor:'pointer'}} alt="logo" />
      
      <h1>This page doesn’t exist. </h1>

    </div>
  );
};

export default Default;