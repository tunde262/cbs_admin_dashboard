import React, { Fragment, useEffect } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

const DiscountSummaryBlock = ({
    isMobile,
    formData
}) => {

    const {
        discount_type,
        discount_method,
        discount_code,
        type_of_value,
        discount_value,
        min_purchase_amt,
        min_quantity,
        num_uses,
        once_per_user,
        can_combine,
        isActive
    } = formData;

    return (
        <div className="product-privacy-box" style={isMobile ? {margin:'10px 0'}: {background:'#fff'}}>
            <div className="product-privacy-box-title">
                <p style={{fontWeight: 'bold', margin:'0', textAlign:'flex-start'}}>Summary</p>
                <hr style={{height:'1px', background:'rgb(214,214,214)', margin:'10px 0 10px 0'}}/>
                {discount_code !== '' ? (
                    <p style={{fontWeight: 'bold'}}>{discount_code}</p>
                ) : (
                    <p style={{color:'#808080', fontSize: '14px'}}>No discount code yet</p>
                )}
                
                <p style={{marginTop:'1rem', textTransform: 'uppercase', fontSize:'13px', fontWeight: 600}}>Type and method</p>
                <ul style={{marginTop: '5px', fontSize: '14px'}}>
                    <li style={{margin: '10px 0'}}>{discount_type}</li>
                    <li>{discount_method}</li>
                </ul>
                <p style={{marginTop:'1rem', textTransform: 'uppercase', fontSize:'13px', fontWeight: 600}}>Details</p>
                <ul style={{marginTop: '5px', fontSize: '14px'}}>
                    {discount_value > 0 && (
                        <Fragment>
                            {type_of_value === 'percentage' && (
                                <li style={{margin: '10px 0'}}>{discount_value}% off entire order </li>
                            )}

                            {type_of_value === 'fixed amount' && (
                                <li style={{margin: '10px 0'}}>${discount_value} off entire order </li>
                            )}
                        </Fragment>
                        
                    )}
                    {min_purchase_amt > 0 && (
                        <li style={{margin: '10px 0'}}>${min_purchase_amt} cart minimum</li>
                    )}

                    {min_quantity > 0 && (
                        <li style={{margin: '10px 0'}}>{min_quantity} items at least</li>
                    )}

                    {(num_uses && num_uses > once_per_user) && (
                        <li style={{margin: '10px 0'}}>{num_uses} available </li>
                    )}
                    
                    {once_per_user && (
                        <li style={{margin: '10px 0'}}>One use per customer</li>
                    )}

                    {(!once_per_user && (!num_uses || num_uses == 0)) && (
                        <li style={{margin: '10px 0'}}>No usage limits</li>
                    )}
            
                    {!can_combine ? (
                        <li style={{margin: '10px 0'}}>Can't use with other discounts</li>
                    ) : (
                        <li style={{margin: '10px 0'}}>Can use with other discounts</li>
                    )} 

                    <li style={{margin: '10px 0'}}>Active from today</li>
                </ul>

                <hr style={{height:'1px', width: '100%', background:'rgb(214,214,214)', margin:'10px 0 10px 0'}}/>
                <p style={{marginTop:'1rem', textTransform: 'uppercase', fontSize:'13px', fontWeight: 600}}>Performance</p>
                {!isActive ? (
                    <p style={{margin: '10px 0', color: '#808080', fontSize: '14px'}}>Discount is not active yet.</p>
                ) : (
                    <ul style={{marginTop: '5px'}}>
                        <li style={{margin: '10px 0', fontSize: '14px'}}>0 uses</li>
                    </ul>
                )}
                
            </div>
        </div>
    )
}

DiscountSummaryBlock.propTypes = {
    product: PropTypes.object.isRequired,
}

const mapStateToProps = state => ({
    product: state.product,
})

export default connect(mapStateToProps, null)(DiscountSummaryBlock);
