import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Actions
import { clearModalDiscounts, setModal_DetailDiscount, getModalDiscounts, get_All_Discounts_From_CollectionList } from '../../../../actions/discountActions';
import { toggleDiscountModal, toggleModal_RemoveDiscount } from '../../../../actions/navActions';
import { removeDiscount_FromCollection } from '../../../../actions/collectionActions';
import { add_selected_discounts_To_DiscountGroup } from '../../../../actions/discount_GroupActions';

// Components
import { Button } from '@mui/base/Button';
import Spinner from '../../../common/Spinner';
import Modal_CollectionTable from '../../../tables/CollectionTable/modal/Modal_CollectionTable';
import Modal_DiscountTable from '../../../tables/DiscountTable/modal/Modal_DiscountTable';

// Icons
import LabelOutlinedIcon from '@mui/icons-material/LabelOutlined';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';

// Modals
import ModalContainer from '../../../modals/ModalContainer';
import Modal from '../../../modals/Modal';
import CollectionModal from '../../../modals/CollectionModal';

const DiscountsBlock = ({
    setModal,
    toggleDiscountModal,
    toggleModal_RemoveDiscount,
    getModalDiscounts,
    get_All_Discounts_From_CollectionList,
    removeDiscount_FromCollection,
    // add_selected_discounts_To_Collection,
    add_selected_discounts_To_DiscountGroup,
    clearModalDiscounts,
    setModal_DetailDiscount,
    discount: {
        loading, 
        discounts,
        selected_discounts,
        modal_detailDiscount
    },
    nav: {
        discountModal,
        modal_RemoveDiscount
    },
    discountGroupID,
    collectionID,
    page,
    collectionList
}) => {

    const [discountList, setDiscountList] = useState([]);
    const [gotDiscounts, setGotDiscounts] = useState(false);

    // --- Discount Modal States

     // Select Option Tracker
     const [discountListOptionIndex, setDiscountListOptionIndex] = useState(-1);

     // --- END: Discount Modal States

    useEffect(() => {

        renderDiscountList();
    }, [discounts]);

    useEffect(() => {
        console.log('COLLECTION LIST CHANGED')

        if(page === 'product detail') {
            console.log('CALLING GET DISCOUNTS')
            get_All_Discounts_From_CollectionList(collectionList, discounts);
        }

    }, [collectionList]);

    const handleToggle_ConfirmRemove_Modal = (discount_obj) => {
        console.log('TOGGLING CONFIRM REMOVE DISCOUNT MODAL')

        if(discount_obj._id) {
            console.log(discount_obj);

            setModal_DetailDiscount(discount_obj);
            console.log('ROAD 1')
        } else {
            setModal_DetailDiscount(null);
            console.log('ROAD 2')
        }

        toggleModal_RemoveDiscount()
    }

    const handleRemove = () => {
        console.log('HANDLING REMOVE');
        
        if(modal_detailDiscount?._id) {
            console.log(modal_detailDiscount._id);

            if(page === 'discount group detail') {
                // if(discountGroupID) {
                //     removeDiscount(modal_detailDiscount._id, discountGroupID);
                // } else {
                //     console.log('NO DISCOUNT GROUP ID PROVIDED');
                // }
            } else if(page === 'collection detail') {
                if(collectionID) {
                    removeDiscount_FromCollection(modal_detailDiscount._id, collectionID)
                } else {
                    console.log('NO COLLECTION ID PROVIDED');
                }
            }
        } else {
            console.log('NO modal_detailDiscountID !!!--')
        }

        toggleModal_RemoveDiscount();
    }

    // -- Select / View Discounts Modal

    const handleDiscountModal = () => {
        if(discountModal) {
            toggleDiscountModal();
            clearModalDiscounts();
            setDiscountListOptionIndex(-1); // Reset search dropdown index
        } else {
            getModalDiscounts();
            toggleDiscountModal();
        }
    }
  
    const submitSelectedDiscounts = () => {
  
        if(page === 'discount group detail') {
            if(selected_discounts.length > 0 && discountGroupID) {
  
                add_selected_discounts_To_DiscountGroup(selected_discounts, discountGroupID);
            }
        } else if(page === 'collection detail') {
            if(selected_discounts.length > 0 && collectionID) {
  
                // add_selected_discounts_To_Collection(selected_discounts, collectionID);
            }
        }

        handleDiscountModal();
    }
  
    // -- END: Select / View Discounts Modal

    const renderDiscountList = () => {
        setDiscountList([]);

        if(discounts === null) {
            setDiscountList([(
                <Spinner />
            )])
        }
        else { 
            if(discounts.length > 0) {

                discounts.map(discount_obj => {
                    setDiscountList(discountList => [...discountList, (
                        <Discount_Item
                            detailDiscount={discount_obj}
                            handleToggle_ConfirmRemove_Modal={handleToggle_ConfirmRemove_Modal}
                            page={page}
                        />
                    )])
                });

                setGotDiscounts(true);
            } else {
                setDiscountList([(
                    <div className="no-rides">
                        <h1>No Discounts</h1>
                    </div>
                )])
            }
        } 
    }

    return (
        <Fragment>

            <div className="content-box"  style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', width: '100%', marginBottom:'20px'}}>
                    <p style={{color:'#808080'}}>Discounts</p>

                    <button onClick={handleDiscountModal} style={{fontSize:'14px', backgroundColor:'#ebf1ff', color:'#3374ff', padding:'7px 16px', border:'1px solid #ebf1ff', borderRadius:'4px', fontWeight:'500', outline:'none', textAlign:'center', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                        <div style={{margin:'0 5px'}}>
                            <AddIcon />
                        </div>
                        Add Discount
                    </button>
                </div>

                {discountList}
            </div>

            {/* Add Discount Modal */}
            <ModalContainer show={discountModal} onClose={handleDiscountModal}>
                <CollectionModal>
                    {/* Modal Header */}
                    <div style={{display:'flex', justifyContent:'space-between'}}>

                            {/* Close Button */}
                            <button onClick={handleDiscountModal} className="secondaryBtn close">
                                <CloseIcon /> 
                                <span>Close</span>
                            </button>

                        {/* Modal Title */}
                        <h2>Add New Discount</h2>

                        {/* Submit Button */}
                        <div>
                            <Button 
                                onClick={submitSelectedDiscounts} 
                                className={`tweetBox__tweetButton ${!(selected_discounts.length > 0) ? 'disabled' : ''}`}
                                disabled={!(selected_discounts.length > 0)}
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                    
                    {/* User Search Results */}
                    <div className="modal-table-list-container modular">
                        <div class="table-responsive table-filter">
                            <Modal_DiscountTable page={page} />
                        </div>
                    </div>
                </CollectionModal>
            </ModalContainer>

            {/* Clear Cart Modal */}
            <ModalContainer show={modal_RemoveDiscount} onClose={handleToggle_ConfirmRemove_Modal}>
                <Modal>

                    {/* Modal Title */}
                    <div>
                        <h2>Remove {modal_detailDiscount?._id}</h2>
                    </div>

                    {/* Modal Description */}
                    <p>Are you sure?</p>

                    {/* Modal Actions */}
                    <div className='btn_row'>

                        <Button 
                            onClick={handleToggle_ConfirmRemove_Modal}
                            variant="outlined" 
                            className="sidebar__tweet ghost blackText"
                            fullWidth
                        >
                            No
                        </Button>

                        {/* Put space between buttons */}
                        <div style={{width: '30px'}}></div>

                        <Button 
                            onClick={handleRemove}
                            variant="outlined" 
                            className="sidebar__tweet danger"
                            fullWidth
                        >
                            Yes, Clear
                        </Button>
                    </div>
                </Modal>
            </ModalContainer>
        </Fragment>
    )
}


DiscountsBlock.propTypes = {
    discount: PropTypes.object.isRequired,
    nav: PropTypes.object.isRequired,
    removeDiscount: PropTypes.func.isRequired,
    toggleDiscountModal: PropTypes.func.isRequired,
    toggleModal_RemoveDiscount: PropTypes.func.isRequired,
    getModalDiscounts: PropTypes.func.isRequired,
    get_All_Discounts_From_CollectionList: PropTypes.func.isRequired,
    add_selected_collections: PropTypes.func.isRequired,
    removeDiscount_FromCollection: PropTypes.func.isRequired,
    // add_selected_discounts_To_Collection: PropTypes.func.isRequired,
    add_selected_discounts_To_DiscountGroup: PropTypes.func.isRequired,
    clearModalDiscounts: PropTypes.func.isRequired,
    setModal_DetailDiscount: PropTypes.func.isRequired,
    clearModal_DetailCollection: PropTypes.func.isRequired
}

const mapStateToProps = state => ({
    discount: state.discount,
    nav: state.nav
})

export default connect(mapStateToProps, { 
    toggleDiscountModal,
    toggleModal_RemoveDiscount,
    getModalDiscounts,
    get_All_Discounts_From_CollectionList,
    removeDiscount_FromCollection, 
    // add_selected_discounts_To_Collection,
    add_selected_discounts_To_DiscountGroup,
    setModal_DetailDiscount,
    clearModalDiscounts

 })(DiscountsBlock);


const Discount_Item = ({
    handleToggle_ConfirmRemove_Modal,
    detailDiscount,
    page
}) => {

    const [linkTo, setLinkTo] = useState('/');

    useEffect(() => {

        if(detailDiscount.discount_type === 'buy x get y') {
            setLinkTo(`/discount/buy_x_get_y/${detailDiscount._id}`);
        }

        if(detailDiscount.discount_type === 'amount off order') {
            setLinkTo(`/discount/amount_off_order/${detailDiscount._id}`);
        }

    }, [detailDiscount]);

    return (
        <div onClick={() => window.location.href = linkTo} className='hover_grey_bg' style={{border: '2px solid rgba(38,191,127,1.00)', borderRadius: '4px', width: '100%', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px'}}>
                <LabelOutlinedIcon />
            </div>
            <div style={{flex: 1, padding: '10px'}}>
                <span style={{fontWeight: 500}}>{detailDiscount.discount_code}</span>
            </div>
            {page !== "product detail" ? (
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <div onClick={() => handleToggle_ConfirmRemove_Modal(detailDiscount)} className='closeBtn'>
                        <CloseIcon />
                    </div>
                </div>
            ) : (
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <span style={{marginRight: '10px', fontSize: '13px', color: 'rgb(108, 126, 138)'}}>can't edit</span>
                </div>
            )}
        </div>
    )
}