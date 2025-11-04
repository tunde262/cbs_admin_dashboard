import React, { Fragment, useState } from 'react'
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Icons
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

const Delivery_Header = () => { 

    return (
        <Fragment>
            <div style={{width:'100%', display:'flex', justifyContent:'space-between'}}>
                <h3>Deliver 3 items</h3>
                {/* <button onClick={(e) => onAddCollection(e)} style={{boxShadow: '0 1px 2px 0 rgba(0,0,0,.1)', background: '#0098d3', width: '300px'}} className="secondaryBtn">
                    <span style={{width: '100%', margin: '0 auto', color: '#fff'}}>
                        Save
                    </span>
                </button> */}
            </div>
        </Fragment>
    )
}

Delivery_Header.propTypes = {

}

const mapStateToProps = state => ({

});

export default connect(mapStateToProps)(Delivery_Header);
