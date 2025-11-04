import React, { Fragment, useState } from 'react'
import PropTypes from 'prop-types';

// Reduc
import { connect } from 'react-redux';

const Header_Detail = ({
    onAddProduct,
}) => { 

    return (
        <Fragment>
            <a style={{textDecoration:'none'}} href="">
                <div style={{display:'flex', color:'#ff4b2b', width:'100%', padding:'10px 0', fontSize:'0.8rem', justifyContent:'flex-start', alignItems:'center'}}>
                    <i class="fas fa-long-arrow-alt-left"></i>
                    <p style={{margin:'0 10px'}}>  Back to store</p>
                </div>
            </a>
            <div style={{width:'100%', display:'flex', justifyContent:'space-between'}}>
                <h3>Add Item</h3>
                <button onClick={(e) => onAddProduct(e)} style={{boxShadow: '0 1px 2px 0 rgba(0,0,0,.1)', background: '#0098d3', width: '300px'}} className="secondaryBtn">
                    <span style={{width: '100%', margin: '0 auto', color: '#fff'}}>
                        Save
                    </span>
                </button>
            </div>
        </Fragment>
    )
}

Header_Detail.propTypes = {

}

const mapStateToProps = state => ({

});

export default connect(mapStateToProps)(Header_Detail);
