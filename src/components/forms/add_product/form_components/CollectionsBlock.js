import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Actions
import { removeCollection, add_selected_collections } from '../../../../actions/productActions';
import { removeCollection_FromDiscount, add_selected_collections_To_Discount } from '../../../../actions/discountActions';
import { toggleCollectionModal, toggleModal_RemoveCollection } from '../../../../actions/navActions';
import { getModalCollections, clearModalCollections, setModal_DetailCollection, clearModal_DetailCollection } from '../../../../actions/collectionActions';

// Components
import { Button } from '@mui/base/Button';
import Spinner from '../../../common/Spinner';
import Modal_CollectionTable from '../../../tables/CollectionTable/modal/Modal_CollectionTable';

// Icons
import LabelOutlinedIcon from '@mui/icons-material/LabelOutlined';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';

// Modals
import ModalContainer from '../../../modals/ModalContainer';
import Modal from '../../../modals/Modal';
import CollectionModal from '../../../modals/CollectionModal';

const CollectionsBlock = ({
    setModal,
    removeCollection,
    toggleCollectionModal,
    toggleModal_RemoveCollection,
    getModalCollections,
    add_selected_collections,
    removeCollection_FromDiscount,
    add_selected_collections_To_Discount,
    clearModalCollections,
    setModal_DetailCollection,
    clearModal_DetailCollection,
    collection: {
        loading, 
        collections,
        selected_collections,
        modal_detailCollection
    },
    nav: {
        collectionModal,
        modal_RemoveCollection
    },
    productID,
    discountID,
    page
}) => {

    const [collectionList, setCollectionList] = useState([]);
    const [gotCollections, setGotCollections] = useState(false);

    // --- Collection Modal States

     // Select Option Tracker
     const [collectionListOptionIndex, setCollectionListOptionIndex] = useState(-1);

     // --- END: Collection Modal States

    useEffect(() => {

        renderCollectionList();
    }, [collections]);

    const handleToggle_ConfirmRemove_Modal = (collection_obj) => {
        console.log('TOGGLING COLLECTION MODAL')

        if(collection_obj._id) {
            console.log(collection_obj);

            setModal_DetailCollection(collection_obj);
            console.log('ROAD 1')
        } else {
            clearModal_DetailCollection();
            console.log('ROAD 2')
        }

        toggleModal_RemoveCollection()
    }

    const handleRemove = () => {
        console.log('HANDLING REMOVE');
        console.log(discountID);
        
        if(modal_detailCollection?._id) {
            console.log(modal_detailCollection._id);

            if(page === 'item detail') {
                if(productID) {
                    removeCollection(modal_detailCollection._id, productID);
                } else {
                    console.log('NO PRODUCT ID PROVIDED');
                }
            } else if(page === 'discount detail') {
                if(discountID) {
                    removeCollection_FromDiscount(modal_detailCollection._id, discountID)
                } else {
                    console.log('NO DISCOUNT ID PROVIDED');
                }
            }
        } else {
            console.log('NO modal_detailCollectionID !!!--')
        }

        toggleModal_RemoveCollection();
    }

    // -- Select / View Collections Modal

    const handleCollectionModal = () => {
        if(collectionModal) {
            toggleCollectionModal();
            clearModalCollections();
            setCollectionListOptionIndex(-1); // Reset search dropdown index
        } else {
            getModalCollections();
            toggleCollectionModal();
        }
    }
  
    const submitSelectedCollections = () => {
  
        if(page === 'item detail') {
            if(selected_collections.length > 0 && productID) {
  
                add_selected_collections(selected_collections, productID);
            }
        } else if(page === 'discount detail') {
            if(selected_collections.length > 0 && discountID) {
  
                add_selected_collections_To_Discount(selected_collections, discountID);
            }
        }

        handleCollectionModal();
    }
  
    // -- END: Select / View Discounts Modal

    const renderCollectionList = () => {
        setCollectionList([]);

        if(collections === null) {
            setCollectionList([(
                <Spinner />
            )])
        }
        else { 
            if(collections.length > 0) {

                collections.map(collection_item => {
                    setCollectionList(collectionList => [...collectionList, (
                        <Collection_Item
                            detailCollection={collection_item}
                            removeCollection={removeCollection}
                            handleToggle_ConfirmRemove_Modal={handleToggle_ConfirmRemove_Modal}
                        />
                    )])
                });

                setGotCollections(true);
            } else {
                setCollectionList([(
                    <div className="no-rides">
                        <h1>No Collections</h1>
                    </div>
                )])
            }
        } 
    }

    return (
        <Fragment>

            <div className="content-box"  style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', width: '100%', marginBottom:'20px'}}>
                    <p style={{color:'#808080'}}>Collections</p>

                    <button onClick={handleCollectionModal} style={{fontSize:'14px', backgroundColor:'#ebf1ff', color:'#3374ff', padding:'7px 16px', border:'1px solid #ebf1ff', borderRadius:'4px', fontWeight:'500', outline:'none', textAlign:'center', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                        <div style={{margin:'0 5px'}}>
                            <AddIcon />
                        </div>
                        Add Collection
                    </button>
                </div>

                {collectionList}
            </div>

            {/* Add Item Modal */}
            <ModalContainer show={collectionModal} onClose={handleCollectionModal}>
                <CollectionModal>
                    {/* Modal Header */}
                    <div style={{display:'flex', justifyContent:'space-between'}}>

                            {/* Close Button */}
                            <button onClick={handleCollectionModal} className="secondaryBtn close">
                                <CloseIcon /> 
                                <span>Close</span>
                            </button>

                        {/* Modal Title */}
                        <h2>Add Collection(s)</h2>

                        {/* Submit Button */}
                        <div>
                            <Button 
                                onClick={submitSelectedCollections} 
                                className={`tweetBox__tweetButton ${!(selected_collections.length > 0) ? 'disabled' : ''}`}
                                disabled={!(selected_collections.length > 0)}
                            >
                                Submit
                            </Button>
                        </div>
                    </div>
                    
                    {/* User Search Results */}
                    <div className="modal-table-list-container modular">
                        <div className="table-responsive table-filter">
                            <Modal_CollectionTable page="discount detail" />
                        </div>
                    </div>
                </CollectionModal>
            </ModalContainer>

            {/* Clear Cart Modal */}
            <ModalContainer show={modal_RemoveCollection} onClose={handleToggle_ConfirmRemove_Modal}>
                <Modal>

                    {/* Modal Title */}
                    <div>
                        <h2>Remove From Collection {modal_detailCollection?._id}</h2>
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


CollectionsBlock.propTypes = {
    collection: PropTypes.object.isRequired,
    nav: PropTypes.object.isRequired,
    removeCollection: PropTypes.func.isRequired,
    toggleCollectionModal: PropTypes.func.isRequired,
    toggleModal_RemoveCollection: PropTypes.func.isRequired,
    getModalCollections: PropTypes.func.isRequired,
    add_selected_collections: PropTypes.func.isRequired,
    removeCollection_FromDiscount: PropTypes.func.isRequired,
    add_selected_collections_To_Discount: PropTypes.func.isRequired,
    clearModalCollections: PropTypes.func.isRequired,
    setModal_DetailCollection: PropTypes.func.isRequired,
    clearModal_DetailCollection: PropTypes.func.isRequired
}

const mapStateToProps = state => ({
    collection: state.collection,
    nav: state.nav
})

export default connect(mapStateToProps, { 
    removeCollection,
    toggleCollectionModal,
    toggleModal_RemoveCollection,
    getModalCollections,
    add_selected_collections,
    removeCollection_FromDiscount, 
    add_selected_collections_To_Discount,
    setModal_DetailCollection,
    clearModal_DetailCollection,
    clearModalCollections

 })(CollectionsBlock);


const Collection_Item = ({
    handleToggle_ConfirmRemove_Modal,
    detailCollection
}) => {

    return (
        <div onClick={() => window.location.href = `/collection/${detailCollection._id}`} className='hover_grey_bg' style={{border: '2px solid rgba(38,191,127,1.00)', borderRadius: '4px', width: '100%', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px'}}>
                <LabelOutlinedIcon />
            </div>
            <div style={{flex: 1, padding: '10px'}}>
                <span style={{fontWeight: 500}}>{detailCollection.name}</span>
            </div>
            <div style={{display: 'flex', alignItems: 'center'}}>
                <div onClick={() => handleToggle_ConfirmRemove_Modal(detailCollection)} className='closeBtn'>
                    <CloseIcon />
                </div>
            </div>
        </div>
    )
}