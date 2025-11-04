import React, { useEffect, useState, Fragment } from 'react';
import PropTypes from 'prop-types'
import { useParams } from 'react-router-dom';

// Redux
import { connect } from 'react-redux';

// Actions
import { createSchool } from '../../actions/campusActions';
import { toggleSideNav, setPage } from '../../actions/navActions';

// Layout Wrapper
import Main_Layout from '../../layout/Main_Layout';

// Components
import TitleBlock from '../../components/forms/add_product/form_components/TitleBlock';
import VisibilityBlock from '../../components/forms/add_product/form_components/VisibilityBlock';
// import ItemsBlock from '../../components/forms/add_product/form_components/ItemsBlock';
import AddressBlock from '../../components/forms/add_product/form_components/AddressBlock';
import { Avatar, Button } from '@mui/material';

// Icons

// -- Initial form states ----

const initial_state = {
    name: '',
    short_name: '',
    url: '',
    privacy: true,
};

const initial_address_state = {
  // Address Location Data
  city: '',
  state: '',
  country: '',
  area: '',
  stateProvince: '',
  street_number: '',
  formatted_address: '',
  street_name: '',
  postalCode: '',
  placeId: '',
  latLng: '',
};

const initial_coordinates = {
  lat: null, 
  lng: null
};
// -- END: Initial form states ----

const Add_School = ({
    locationState,
    nav: {
      sideNav
    },
    createSchool,
    setPage,
    toggleSideNav
}) => {

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Scroll direction - for displaying top nav bar
    const [oldScrollY, setOldScrollY] = useState(window.scrollY);

    // Main Data
    const [formData, setFormData] = useState(initial_state);

    // Img Data
    const [fileUrl, setFileUrl] = useState('');
    const [imgData, setImgData] = useState('');
    
    // --- Address Location stuff

    const [addNewAddress, setAddNewAddress] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState(false);
    const [address, setAddress] = useState('');
    const [addressData, setAddressData] = useState(initial_address_state);
    const [coordinates, setCoordinates] = useState(initial_coordinates);
    const [roomNumber, setRoomNumber] = useState('');

    // --- END: Address Location stuff

    useEffect(() => {

        setPage('add school');

        window.addEventListener('resize', () => handleWindowSizeChange());

        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Handle top nav bar display
    const handleScroll = (e) => {
        const { offsetHeight, scrollTop, scrollHeight} = e.target

        const newScrollY = offsetHeight + scrollTop;

        // --- Handle top nav bar display
        if(isMobile) {
            if(oldScrollY < newScrollY){

                // scrolling down - hide top nav

                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.remove("active");
                }
                
            } else {

                // scrolling up - show top nav

                if(document.getElementById('feed-header') !== null) {
                    document.getElementById('feed-header').classList.add("active");
                }
            }
        }
        // --- END Handle top nav bar display

        // update the scroll position for future comparison
        setOldScrollY(newScrollY)
    }

    const onChange = (e) => {

        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const {
        name,
        short_name,
        url,
        privacy
    } = formData;

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('STARTING TO SUBMIT NEW SCHOOL')

        let placeID = addressData.placeId;
        let formatted_address = addressData.formatted_address
        let newSchool = {};

        if(name !== null) newSchool.name = name;
        if(short_name !== null) newSchool.short_name = short_name;
        if(url !== null) newSchool.url = url;
        if(privacy !== null) newSchool.privacy = privacy;

        if(selectedAddress && placeID && formatted_address) {
          newSchool.placeId = placeID;
          newSchool.formatted_address = formatted_address;

          // Build location obj
          newSchool.location_details = {
            street_name: addressData.street_name,
            street_number: addressData.street_number,
            city: addressData.city,
            state: addressData.state,
            postalCode: addressData.postalCode,
            country: addressData.country,
            area: addressData.area,
            placeId: addressData.placeId,
            stateProvince: addressData.stateProvince,
            formatted_address: addressData.formatted_address,
            room_number: roomNumber,
            location_tags: addressData.location_tags,
            coordinates: addressData.latLng
          };
        }

        console.log('ABOUT TO ADD NEW SCHOOL DETAILS: ', newSchool)
    
        createSchool(newSchool, imgData);
    };
  
    const switchChange = e => {
      setFormData({ ...formData, [e.target.name]: e.target.checked });
    }

    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    // Trigger the file upload process
    const fileUploadButton = (e) => {
      e.preventDefault();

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

            if(!(fileExt.includes('jpeg') || fileExt.toLowerCase().includes('jpg') || fileExt.includes('png') || fileExt.includes('gif'))) {
                // setAlert('Only photos are allowed!', 'danger');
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

        // Store img data in local state
        setImgData(fileList);
    }


  // const onSubmitImage = async (fileList) => {

  //     if(fileList?.length > 0) {
  //         setPostUploadingImgs(true);
  //     }

  //     let imgUpload_counter = 0;

  //     // Iterate through each file in the fileList
  //     fileList.map(file => {

  //         const fileExt = file.name.substring(file.name.lastIndexOf('.')+1, file.name.length);

  //         let reader = new FileReader()
  //         reader.readAsDataURL(file)
  //         reader.onload = () => {
  //             // console.log('FILE PATH')
  //             // console.log(reader.result);

  //             // Set temporary URLs for the uploaded images
  //             setTemporaryUrls(reader.result);

  //             if(imgUpload_counter + 1 === fileList.length) {
  //                 setPostUploadingImgs(false);
      
  //             } else {
  //                 imgUpload_counter = imgUpload_counter + 1
  //             }
  //         };
  //         reader.onerror = function (error) {
  //             console.log('Error: ', error);
  //         }
          
  //     })
  
  //     console.log('IMG FILES');
  //     console.log(fileList);

  //     console.log('FILE URLS');

  // };

  return (
    <Fragment>
        <Main_Layout handleScroll={handleScroll} handleSave={handleSubmit} sideNav={sideNav} handleSlideMenu={toggleSideNav}>
          {/* Profile image section */}
          <div className="profile__image">
              <Avatar src={fileUrl !== '' ? fileUrl : null} />
          </div>

          {/* Change photo button */}
          <Button 
              onClick={fileUploadButton}
              variant="outlined" 
              className="sidebar__tweet ghost noMargin"
          >
              Change photo
          </Button>

          {/* Hidden file input for photo selection */}
          <input
              onChange={fileChanged} 
              id="fileButton" 
              type="file" 
              accept="image/png, image/gif, image/jpeg, image/jpg"
              hidden
          />

          {/* Form fields */}
          <div style={{ marginTop: '24px', width: '100%', maxWidth: '500px' }}>
            {/* Name input */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '500',
                fontSize: '14px'
              }}>
                Name
              </label>
              <input
                type="text"
                name="name"
                value={name}
                placeholder="Enter name"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  fontSize: '14px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#1976d2'}
                onBlur={(e) => e.target.style.borderColor = '#ccc'}
                onChange={e => onChange(e)}
              />
            </div>

            {/* Short name input */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '500',
                fontSize: '14px'
              }}>
                Short Name
              </label>
              <input
                type="text"
                name="short_name"
                value={short_name}
                placeholder="Enter short name"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  fontSize: '14px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#1976d2'}
                onBlur={(e) => e.target.style.borderColor = '#ccc'}
                onChange={e => onChange(e)}
              />
            </div>

            {/* URL input */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '8px', 
                fontWeight: '500',
                fontSize: '14px'
              }}>
                URL
              </label>
              <input
                type="url"
                name="url"
                value={url}
                placeholder="https://example.com"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  fontSize: '14px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#1976d2'}
                onBlur={(e) => e.target.style.borderColor = '#ccc'}
                onChange={e => onChange(e)}
              />
            </div>

            {/* Privacy toggle */}
            <div style={{
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <label style={{
                fontWeight: '500',
                fontSize: '14px'
              }}>
                Privacy
              </label>
              <label style={{
                position: 'relative',
                display: 'inline-block',
                width: '50px',
                height: '24px'
              }}>
                <input
                  type="checkbox"
                  name="privacy"
                  checked={privacy}
                  onChange={switchChange}
                  style={{ opacity: 0, width: 0, height: 0 }}
                />
                <span style={{
                  position: 'absolute',
                  cursor: 'pointer',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: privacy ? '#1976d2' : '#ccc',
                  transition: '0.4s',
                  borderRadius: '24px'
                }}>
                  <span style={{
                    position: 'absolute',
                    content: '',
                    height: '18px',
                    width: '18px',
                    left: '3px',
                    bottom: '3px',
                    backgroundColor: 'white',
                    transition: '0.4s',
                    borderRadius: '50%',
                    transform: privacy ? 'translateX(26px)' : 'translateX(0)'
                  }}></span>
                </span>
              </label>
            </div>
            
            <AddressBlock 
              setSelectedAddress={setSelectedAddress}
              setRoomNumber={setRoomNumber}
              roomNumber={roomNumber}
              setAddress={setAddress}
              address={address}
              setAddressData={setAddressData}
              setCoordinates={setCoordinates}
              selectedAddress={selectedAddress}
              coordinates={coordinates}
              addressData={addressData}
            />

            {/* Submit button */}
            {/* <Button 
                variant="outlined" 
                className="sidebar__tweet" 
                fullWidth
            >
                Submit
            </Button> */}
          </div>
          <div className='no-rides'></div>
        </Main_Layout>

    </Fragment>
  )
}

Add_School.propTypes = {
    createSchool: PropTypes.func.isRequired,
    toggleSideNav: PropTypes.func.isRequired,
    setPage: PropTypes.func.isRequired,
    nav: PropTypes.object.isRequired,
}

const mapStateToProps = state => ({
  nav: state. nav,
});

export default connect(mapStateToProps, { 

  // Connecting actions from redux to the component
  createSchool,
  toggleSideNav, 
  setPage

})(Add_School);