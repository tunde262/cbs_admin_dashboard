import React from 'react'
import PropTypes from 'prop-types'

const TaxHoursBlock = ({
    onChange,
    formData
}) => {

    const {
        open_time,
        close_time,
        tax_amt
    } = formData;
    
    return (
        <div className="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <div style={{width:'100%', margin:'10px 0', display:'grid', gridTemplateColumns:'1fr 1fr', gridGap:'1rem'}}>
                <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                    <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Opens at:</p>
                    <input
                        type="text"
                        name="open_time"
                        className="input_line"
                        placeholder="n/a"
                        value={open_time}
                        onChange={e => onChange(e)}
                        style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                    />
                </div>
                <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                    <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Closes at:</p>
                    <input
                        type="text"
                        name="close_time"
                        className="input_line"
                        placeholder="n/a"
                        value={close_time}
                        onChange={e => onChange(e)}
                        style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                    />
                </div>
            </div>
            <div style={{width:'100%', margin:'10px 0', display:'grid', gridTemplateColumns:'2fr 1fr', gridGap:'1rem'}}>
                <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                    <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Tax %:</p>
                    <input
                        type="number"
                        min="0" 
                        step=".01"
                        name="tax_amt"
                        className="input_line"
                        placeholder="$ 0.00"
                        value={tax_amt}
                        onChange={e => onChange(e)}
                        style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                    />
                </div>
            </div>
        </div>
    )
}

TaxHoursBlock.propTypes = {

}

export default TaxHoursBlock
