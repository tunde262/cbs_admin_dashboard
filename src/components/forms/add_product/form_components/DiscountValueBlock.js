import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

const DiscountValueBlock = ({
    onChange,
    formData,
    setFormData,
    minPurchaseOption,
    showMaxUsesInput
}) => {

    const {
        type_of_value,
        discount_value,
    } = formData;

    var currencyInput = document.getElementById('currencyInput')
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

        if(type_of_value === 'fixed amount') {
            onBlur({target:currencyInput})
        }

    }, [type_of_value, formData, minPurchaseOption, showMaxUsesInput]);


    function localStringToNumber( s ){
        return Number(String(s).replace(/[^0-9.,-]+/g,""));
    }

    function onFocus(e){
        var value = e.target.value;
        e.target.value = value ? localStringToNumber(value) : ''
    }

    function onBlur(e){
        if(type_of_value === 'fixed amount') {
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
        setFormData({ ...formData, ['type_of_value']: value })
    }
    
    return (
        <div className="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Value:</p>

            <div style={{width:'100%', margin:'10px 0', display:'grid', gridTemplateColumns:'2fr 1fr', gridGap:'1rem'}}>
                <div className='switch_tabs'>
                    <div onClick={() => handleTabClick('percentage')} className={type_of_value === 'percentage' ? 'active' : ''}>
                        Percentage
                    </div>
                    <div onClick={() => handleTabClick('fixed amount')} className={type_of_value === 'fixed amount' ? 'active' : ''}>
                        Fixed Amount
                    </div>
                </div>
                <div style={{width:'100%', display:'flex',  alignItems:'center'}}>
                    <div style={{flex: 0.8}}>
                        <input
                            type="currency"
                            id="currencyInput"
                            // min="0" 
                            // step="1"
                            name="discount_value"
                            className="input_line"
                            placeholder="0"
                            value={discount_value}
                            onChange={e => onChange(e)}
                            style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                        />
                    </div>
                    
                        <div style={{flex: 0.2, display: 'flex', justifyContent: 'center', minWidth: '50px'}}>
                            {type_of_value === 'percentage' && <span>%</span>}
                        </div>
               
                </div>
            </div>
        </div>
    )
}

DiscountValueBlock.propTypes = {

}

export default DiscountValueBlock
