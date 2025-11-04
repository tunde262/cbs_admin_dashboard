import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types'

// Redux
import { connect } from 'react-redux';

// Actions
import { createZone, getZones, editZone, changeZoneImg, getZoneById, clearZone } from '../../actions/zoneActions';
import { setAlert } from '../../actions/alertActions';

// Components
import { Button } from '@mui/base/Button';
import Spinner from '../common/Spinner';

// Modal
import Modal from '../modal/Modal';
import ModalContainer from '../modal/ModalContainer';

// Icons - material UI
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

// IMGS
import image_placeholder from '../../utils/imgs/discount_img_placeholder.png'


const initialState = {
    name: ''
};

const Delivery_Zones = ({
    handleSlideMenu,
    history,
    createZone,
    getZones,
    editZone,
    changeZoneImg,
    zone: {
        detailZone,
        zones
    },
    getZoneById,
    clearZone
}) => {


    // Screen Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Input field data
    const [formData, setFormData] = useState(initialState);

    // Add-Zone Modal togge state
    const [showModal, setShowModal] = useState(false);

    const [modal_EditZone, setModal_EditZone] = useState(false);
    const [selectedZone, setSelectedZone] = useState(null);
    const [modal_loading, setModal_loading] = useState(true);

    // Zone Image
    const [fileUrl, setFileUrl] = useState('');

    // Listen for window resize event and update window width state
    useEffect(() => {

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up by removing event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    useEffect(() => {
        getZones();
    }, []);

    useEffect(() => {
        if(detailZone) {
            setFormData({ ...formData, ['name']: detailZone.name})
            setModal_loading(false);
            setSelectedZone(detailZone);
            toggleModal_EditZone();
        }
    }, [detailZone]);

    // Update window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Go back to main settings page
    const goBack = () => {
        window.location.href = '/settings';
    }

    const {
        name
    } = formData;

    // Update the form data when input fields change
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value});

    const closeModal = () => {
        setShowModal(false);
    }

    // Determine mobile and tablet screen sizes
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    const handleCreate = (e) => {
        e.preventDefault();

        createZone(formData);
        
        closeModal();

        setFormData(initialState);
    }

    const toggleModal_EditZone = () => {
        if(modal_EditZone) {
            setSelectedZone(null);
            setFormData(initialState);
            clearZone();
            setModal_loading(true);
        }

        setModal_EditZone(!modal_EditZone);
    }

    const handleEditZoneSubmit = async (e) => {

        e.preventDefault();
  
        if(selectedZone) {
            console.log('START EDIT ZONE')
    
            editZone(formData, selectedZone._id);

            toggleModal_EditZone();
        }
    
    };

    const handleZoneClick = async (zoneID) => {

        setModal_loading(true);
        getZoneById(zoneID);
    
    };

    // Function to trigger the file upload input
    const fileUploadButton = () => {
        document.getElementById('fileButton').click();
    }

    // Event handler for file selection
    const fileChanged = e => {

        // Array to store the selected files
        let fileList = [];

        // Iterate through the selected files
        for (var i = 0; i < e.target.files.length; i++) {

            if(!e.target.files[i]) return;

            const fileName = e.target.files[i].name;

            // --- File extension

            const fileExt = fileName.substring(fileName.lastIndexOf('.')+1, fileName.length)
            console.log('File ext: ', fileExt);

            if(!(fileExt.includes('jpeg') || fileExt.toLowerCase().includes('jpg') || fileExt.includes('png'))) {
                setAlert('Only photos are allowed!', 'danger');
                return;
            }

            // --- END File extension

            // Add the file to the fileList array
            fileList.push(e.target.files[i])

            let reader = new FileReader()

            // Read the file as data URL
            reader.readAsDataURL(e.target.files[i])
            reader.onload = () => {
                console.log('FILE PATH')

                // Display the file path (data URL)
                console.log(reader.result);

                // Update the file URL state with the new data URL
                setFileUrl(fileUrl => [...fileUrl, reader.result])
            };

            // Display if there is an error reading the file
            reader.onerror = function (error) {
                console.log('Error: ', error);
            }
        }

        // Call the changeZoneImg function with the fileList and discountID parameters
        changeZoneImg(fileList, selectedZone._id);

        console.log('FILE LIST: ');
        console.log(fileList);

    }

    let zoneList;

    // Check if discounts are null or not yet fetched
    if(zones.length > 0) {

        // Iterate through the zones array and render each zone component
        zoneList = zones.map(zone => {
            return (
                <div onClick={() => handleZoneClick(zone._id)} className="settings__item">
                    <div>
                        <div style={{fontSize:'15px', fontWeight:'500', lineHeight:'20px', overflowWrap:'break-word'}}>
                            <span>Zone {zone.zone_num}</span>
                        </div>
                    </div>
                    <ChevronRightIcon />
                </div>
            )
        })
    }

    return (
        <Fragment>
            <div className="settings">

                {/* Settings Header */}
                <div className="settings__header">
                    {isTablet && (

                        // Back Button & Badge Value
                        (<div onClick={goBack} className="profile__btnContainer">
                            <ArrowBackIcon />
                        </div>)
                    )}

                    {/* Title */}
                    <div onClick={handleSlideMenu} className="settings__headerText">
                        <h3>
                            Delivery Zones
                        </h3>
                    </div>
                </div>

                <div className="settings__body">

                    {zoneList}

                    <div onClick={() => setShowModal(true)} className="settings__item logout">
                        <p>Add Delivery Zone</p>
                    </div>
                </div>
            </div>
            {/* Modal for editing display name */}
            <ModalContainer editProfile show={showModal} onClose={closeModal}>
                <Modal>
                    <h2>Add Delivery Zone</h2>
                    <div className="modal__inputs">

                        {/* Input fields for first name and last name */}
                        <input
                            type="text"
                            placeholder="Enter Name"
                            className="input"
                            name="name"
                            value={name}
                            maxlength="20"
                            onChange={e => onChange(e)}
                        />
                    </div>

                    {/* Modal Actions */}
                    <div className="btnRow">

                        {/* Cancel button */}
                        <Button 
                            variant="outlined" 
                            className="sidebar__tweet ghost"
                            fullWidth
                            onClick={() => closeModal()}
                        >
                            Cancel
                        </Button>

                        {/* Save button */}
                        <Button 
                            variant="outlined" 
                            className="sidebar__tweet" 
                            fullWidth
                            onClick={handleCreate}
                        >
                            Create Zone
                        </Button>
                    </div>
                </Modal>
            </ModalContainer>
            <ModalContainer show={modal_EditZone} onClose={toggleModal_EditZone}>
                <Modal>

                {modal_loading && <Spinner />}

                {!modal_loading && (
                    <Fragment>
                        {selectedZone ? (
                            <Fragment>
                                <h2>Edit Delivery Zone</h2>
                                <div className="modal__inputs">

                                    <div style={{display: 'flex', alignItems: 'center'}}>
                                        <div style={{height: '150px', width: '300px', borderRadius: '8px', overflow: 'hidden', position: 'relative'}}>
                                            {fileUrl !== '' && <img style={{objectFit: 'cover', height: '100%'}} src={fileUrl} />}
                                            {(fileUrl === '' && selectedZone?.display_img) ?  (
                                                <img style={{objectFit: 'cover', height: '100%'}} src={selectedZone.display_img} />
                                            ) : (
                                                <img style={{objectFit: 'cover', height: '100%'}} src={image_placeholder} />
                                            )}
                                        </div>  
                                        <div onClick={fileUploadButton} style={{marginLeft: '10px'}} className='closeBtn has_border'>
                                                <EditIcon />
                                        </div>
                                        {/* Hidden file input for photo selection */}
                                        <input
                                            onChange={fileChanged} 
                                            id="fileButton" 
                                            type="file" 
                                            accept="image/png, image/jpeg, image/jpg"
                                            hidden
                                        />
                                    </div>

                                    {/* Input fields for first name and last name */}
                                    <input
                                        type="text"
                                        placeholder="Enter Name"
                                        className="input"
                                        name="name"
                                        value={name}
                                        maxLength="40"
                                        onChange={e => onChange(e)}
                                    />
                                </div>

                                {detailZone && (
                                    <div onClick={() => window.location.href = `/zone/${detailZone._id}`} className={`settings__item pictogram`}>
                                        <span style={{display: 'flex'}}>
                                            <span style={{marginRight: '5px'}}>
                                                <AccessTimeIcon />
                                            </span>
                                            Zone Hours
                                        </span>
                                        <ChevronRightIcon />
                                    </div>
                                )}

                                {/* Modal Actions */}
                                <div className="btnRow">

                                    {/* Cancel button */}
                                    <Button 
                                        variant="outlined" 
                                        className="sidebar__tweet ghost"
                                        fullWidth
                                        onClick={() => toggleModal_EditZone()}
                                    >
                                        Cancel
                                    </Button>

                                    {/* Save button */}
                                    <Button 
                                        variant="outlined" 
                                        className="sidebar__tweet" 
                                        fullWidth
                                        onClick={handleEditZoneSubmit}
                                    >
                                        Apply Edit
                                    </Button>
                                </div>
                            </Fragment>
                            
                        ) : (
                            <div>Something went wrong</div>
                        )}
                    </Fragment>
                )}

                </Modal>
            </ModalContainer>
        </Fragment>
    );
}

Delivery_Zones.propTypes = {
    createZone: PropTypes.func.isRequired,
    getZones: PropTypes.func.isRequired,
    editZone: PropTypes.func.isRequired,
    changeZoneImg: PropTypes.func.isRequired,
    zone: PropTypes.func.isRequired,
    getZoneById: PropTypes.func.isRequired,
    clearZone: PropTypes.func.isRequired
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    zone: state.zone
});

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component
    createZone, 
    getZones,
    editZone,
    changeZoneImg,
    getZoneById,
    clearZone
})(Delivery_Zones);
