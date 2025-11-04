import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

// Redux
import { connect } from 'react-redux';

// Actions
import { getModalCollections, clearModalCollections, getCollectionsInDiscount } from '../../../../actions/collectionActions';

// Components
import CollectionsBlock from './CollectionsBlock'

const GetY_Block = ({
    onChange,
    formData,
    setFormData,
    minPurchaseOption,
    showMaxUsesInput,
    discountEachOption,
    setDiscountEachOption,
    getModalCollections,
    clearModalCollections,
    getCollectionsInDiscount,
    collection: {
        selected_collections
    },
    discount: {
        detailDiscount
    },
    nav: {
        collectionModal
    },
    discountID
}) => {

    const {
        type_of_value,
        discount_value,
        getY_quantity,
        getY_any_items_from,
        amount_off_each,
        percentage_off_each,
    } = formData;

    var currencyInput = document.getElementById('getY_currencyInput')
    var currency = 'USD' 

    useEffect(() => {

        if(currencyInput) {
            // format inital value
            onBlur({target:currencyInput})

            // bind event listeners
            currencyInput.addEventListener('focus', onFocus)
            currencyInput.addEventListener('blur', onBlur)
        }

        // Cleanup: Remove event listeners when component unmounts
        return () => {
            if(currencyInput) {
                currencyInput.removeEventListener('focus', onFocus);
                currencyInput.removeEventListener('blur', onBlur);
            }
        };

    }, [currencyInput]);

    useEffect(() => {

        if(currencyInput && discountEachOption === 'amount off each') {
            onBlur({target:currencyInput})
        }

    }, [formData, minPurchaseOption, showMaxUsesInput, discountEachOption, currencyInput]);


    function localStringToNumber( s ){
        return Number(String(s).replace(/[^0-9.,-]+/g,""));
    }

    function onFocus(e){
        var value = e.target.value;
        e.target.value = value ? localStringToNumber(value) : ''
    }

    function onBlur(e){
        if(discountEachOption === 'amount off each') {
            var value = e.target.value;

            var options = {
                maximumFractionDigits : 2,
                currency              : currency,
                style                 : "currency",
                currencyDisplay       : "symbol"
            }
                
            e.target.value = (value || value === 0) 
                ? localStringToNumber(value).toLocaleString(undefined, options)
                : ''
        }
    }

    const handleTabClick = (value) => {
        setFormData({ ...formData, ['getY_any_items_from']: value })
    }

    const handleSetDiscountEachOption = (value) => {
        if(value === 'percentage off each') {
            setFormData({ 
                ...formData, 
                ['amount_off_each']: null,
                ['percentage_off_each']: 0,
            })
        } else if(value === 'amount off each') {
            setFormData({ 
                ...formData, 
                ['percentage_off_each']: null,
                ['amount_off_each']: 0
            })
        } else if(value === 'free') {
            setFormData({ 
                ...formData, 
                ['percentage_off_each']: 100,
                ['amount_off_each']: null
            })
        }

        setDiscountEachOption(value);
    }
    
    return (
        <div className="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <p style={{color: '#000', margin:'0 0 5px 5px', fontWeight: 'bold'}}>Customer gets:</p>

            <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Must add the quantity of items specified below to the cart.</p>

            <div style={{width:'100%', margin:'10px 0', display:'grid', gridTemplateColumns:'1fr 2fr', gridGap:'1rem'}}>
                <div style={{width:'100%', display:'flex',  alignItems:'center'}}>
                    <div style={{flex: 1}}>

                        <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Quantity:</p>
                        <input
                            type="currency"
                            // min="0" 
                            // step="1"
                            name="getY_quantity"
                            className="input_line"
                            placeholder="0"
                            value={getY_quantity}
                            onChange={e => onChange(e)}
                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                        />
                    </div>
               
                </div>

                <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
                    <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Any items from:</p>
                    <div className='switch_tabs'>
                        <div onClick={() => handleTabClick('specific collections')} className={getY_any_items_from === 'specific collections' ? 'active' : ''}>
                            Specific Collections
                        </div>
                        <div onClick={() => handleTabClick('specific products')} className={getY_any_items_from === 'specific products' ? 'active' : ''}>
                            Specific products
                        </div>
                    </div>
                </div>
            </div>

            <CollectionsBlock 
                page="discount detail"
                discountID={discountID}
            />

            <p style={{color:'#000', margin:'0 0 5px 5px', fontWeight: 'bold'}}>At a discounted value:</p>

            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                    <div onClick={() => handleSetDiscountEachOption('percentage off each')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                        {discountEachOption === 'percentage off each' ? (
                            <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                            </div>
                        ) : (
                            <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                        )}               
                        <p style={{margin:'0', fontSize:'1rem'}}>Percentage off each</p>
                    </div>

                    {(discountEachOption === 'percentage off each' || discountEachOption === 'free') && (
                        <div style={{width:'100%', display:'flex',  alignItems:'center'}}>
                            <div style={{flex: 0.8}}>
                                <input
                                    type="currency"
                                    // min="0" 
                                    // step="1"
                                    name="percentage_off_each"
                                    className="input_line"
                                    placeholder="0"
                                    value={percentage_off_each}
                                    onChange={e => onChange(e)}
                                    style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                                />
                            </div>
                            
                            <div style={{flex: 0.2, display: 'flex', justifyContent: 'center', minWidth: '50px'}}>
                                <span>%</span>
                            </div>
                        </div>
                    )}
                </div>
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                    <div onClick={() => handleSetDiscountEachOption('amount off each')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                        
                        {discountEachOption === 'amount off each' ? (
                            <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                                <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                            </div>
                        ) : (
                            <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                        )} 
            
                        <p style={{margin:'0', fontSize:'1rem'}}>Amount off each</p>
                    </div>
                    
                    {discountEachOption === 'amount off each' && (
                        <div style={{width:'100%', display:'flex',  alignItems:'center'}}>
                            <input
                                type="currency"
                                id="getY_currencyInput"
                                // min="0" 
                                // step="1"
                                name="amount_off_each"
                                className="input_line"
                                placeholder="0"
                                value={amount_off_each}
                                onChange={e => onChange(e)}
                                style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                            />
                            
                        </div>
                    )}
                </div>
                <div onClick={() => handleSetDiscountEachOption('free')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {discountEachOption === 'free' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )} 
        
                    <p style={{margin:'0', fontSize:'1rem'}}>Free</p>
                </div>
            </div>
        </div>
    )
}

GetY_Block.propTypes = {
    collection: PropTypes.object.isRequired,
    discount: PropTypes.object.isRequired,
    nav: PropTypes.object.isRequired,
    collection: PropTypes.object.isRequired,
    getModalCollections: PropTypes.func.isRequired,
    clearModalCollections: PropTypes.func.isRequired,
    getCollectionsInDiscount: PropTypes.func.isRequired
}

const mapStateToProps = state => ({
    collection: state.collection,
    discount: state.discount,
    nav: state.nav
})

export default connect(mapStateToProps, { 
    getModalCollections,
    clearModalCollections,
    getCollectionsInDiscount
 })(GetY_Block);
