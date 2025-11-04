import React from 'react'
import PropTypes from 'prop-types'

const DiscountCodeBlock = ({
    onChange,
    formData, 
    setFormData,
    isLocation
}) => {

    const {
        discount_code,
        discount_method
    } = formData;

    const switchMethodType = (value) => {
        setFormData({ ...formData, ['discount_method']: value });
    }

    return (
        <div className="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Method:</p>
                <div onClick={() => switchMethodType('code')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {discount_method === 'code' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )}                
                    
                    <p style={{margin:'0', fontSize:'1rem'}}>Manual code</p>
                </div>
                <div onClick={() => switchMethodType('automatic')} className="button-hover-class" style={{margin:'10px 0', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    {discount_method === 'automatic' ? (
                        <div style={{display:'flex', justifyContent:'center', alignItems:'center',height:'16px', width:'16px', border:'2px solid rgb(29, 155, 240)', padding:'2px', borderRadius:'50%', marginRight:'10px'}}>
                            <div style={{height:'100%', width:'100%', background:'rgb(29, 155, 240)', borderRadius:'50%'}}></div>
                        </div>
                    ) : (
                        <div style={{height:'19px', width:'19px', border:'2px solid #cecece', borderRadius:'50%', marginRight:'10px'}}></div>
                    )}
        
                    <p style={{margin:'0', fontSize:'1rem'}}>Automatic discount</p>
                </div>
            </div>

            <div style={{marginTop: '10px'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Discount Code:</p>
                <input
                    type="text"
                    name="discount_code"
                    className="input_line"
                    placeholder="Enter discount code"
                    value={discount_code}
                    onChange={e => onChange(e)}
                    style={{margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px', boxSizing: 'border-box'}}
                />

                {discount_method === 'code' ? (
                    <p style={{color:'#808080', margin:'0 0 5px 5px', fontSize: '14px'}}>Customers must enter this code at checkout.</p>
                ) : (
                    <p style={{color:'#808080', margin:'0 0 5px 5px', fontSize: '14px'}}>Customers will see this in their cart and at checkout.</p>
                )}
            </div>
        </div>
    )
}

DiscountCodeBlock.propTypes = {

}

export default DiscountCodeBlock
