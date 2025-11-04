import React, { useEffect } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

const VisibilityBlock = ({
    product,
    isMobile,
    formData,
    setFormData,
    switchChange,
    match
}) => {

    useEffect(() => {
        setVisibility();
    }, []);


    const {
        visible,
    } = formData;

    const setVisibility = () => {
        if(product?.detailProduct) {
            if (!product.loading && product.detailProduct) {
                setFormData({ ...formData, [visible]: product.detailProduct.visible });
            }
        }
    }

    
    return (
        <div class="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <div class="product-privacy-box-title">
                <p style={{color:'#808080', margin:'0'}}>Visibility</p>
                <hr style={{height:'1px', background:'rgb(214,214,214)', margin:'10px 0 10px 0'}}/>
                <div style={{display:'flex', justifyContent:'space-between', height:'50px', width:'100%', alignItems:'center'}}>
                    <p style={{color:'#3CB371', margin:'0'}}>Public</p>
                    <input 
                        class="toggle-button" 
                        type="checkbox" 
                        name="visible"
                        checked={visible}
                        onChange={switchChange}
                    />
                </div>
            </div>
        </div>
    )
}

VisibilityBlock.propTypes = {
    product: PropTypes.object.isRequired,
}

const mapStateToProps = state => ({
    product: state.product
})

export default connect(mapStateToProps, null)(VisibilityBlock);
