import React, { Fragment, useState } from 'react'
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Icons
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

const Header_MenuPage = ({
    onCreateMenuPage,
}) => { 

    return (
        <Fragment>
            <a style={{textDecoration:'none'}} href="">
                <div style={{display:'flex', color:'#ff4b2b', width:'100%', padding:'10px 0', fontSize:'0.8rem', justifyContent:'flex-start', alignItems:'center'}}>
                    <KeyboardBackspaceIcon />
                    <p style={{margin:'0 10px'}}>  Back to store</p>
                </div>
            </a>
            <div style={{width:'100%', display:'flex', justifyContent:'space-between'}}>
                <h3>Add Menu</h3>
                <button onClick={(e) => onCreateMenuPage(e)} style={{boxShadow: '0 1px 2px 0 rgba(0,0,0,.1)', background: '#0098d3', width: '300px'}} className="secondaryBtn">
                    <span style={{width: '100%', margin: '0 auto', color: '#fff'}}>
                        Save
                    </span>
                </button>
            </div>
        </Fragment>
    )
}

Header_MenuPage.propTypes = {

}

const mapStateToProps = state => ({

});

export default connect(mapStateToProps)(Header_MenuPage);
