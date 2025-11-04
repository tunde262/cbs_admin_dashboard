import React, { useEffect } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Components
import InputTag from '../../../common/InputTag/InputTag';

const TagsBlock = ({
    product,
    collection,
    storageLocation,
    isMobile, 
    onAddItemTag, 
    onDeleteItemTag, 
    itemTags,
    loadItemTags,
    page,
    email_queue
}) => {

    useEffect(() => {

        if(page !== 'email') {
            setTags();
        } else {
            setEmailTags();
        }
        
    }, [product.detailProduct]);

    const setTags = () => {
        if(product.detailProduct) {
            if (!product.loading && product.detailProduct) {
                loadItemTags(product.detailProduct.tags)
            }
        }
    }

    const setEmailTags = () => {
        if(email_queue?.email_doc) {
            if (!email_queue.loading && email_queue?.email_doc) {
                loadItemTags(email_queue?.email_doc.send_to)
            }
        }
    }

    return (
        <div class="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <div class="product-privacy-box-title">
                <p style={{color:'#808080', margin:'0'}}>Tags</p>
                <hr style={{height:'1px', background:'rgb(214,214,214)', margin:'10px 0 10px 0'}}/>
                <InputTag  
                    onAddTag ={onAddItemTag}
                    onDeleteTag = {onDeleteItemTag}
                    defaultTags={itemTags}
                    placeholder="enter tags separated by comma"
                />
            </div>
            
        </div>
    )
}

TagsBlock.propTypes = {
    product: PropTypes.object.isRequired,
    email_queue: PropTypes.object.isRequired
}

const mapStateToProps = state => ({
    product: state.product,
    email_queue: state.email_queue
})

export default connect(mapStateToProps, null)(TagsBlock);
