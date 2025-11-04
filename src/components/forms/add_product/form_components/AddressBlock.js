import React, { Fragment, useEffect } from 'react';
import PropTypes from 'prop-types';

// Google Maps API
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';
import PlacesAutocomplete, { geocodeByAddress, getLatLng } from 'react-places-autocomplete';

// Redux
import { connect } from 'react-redux';

// Actions
import { setAlert } from '../../../../actions/alertActions';

// Components
import Spinner from '../../../common/Spinner';

// Icons
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

const AddressBlock = ({
    edit,
    locationState,
    setAlert,
    setSelectedAddress,
    setRoomNumber,
    roomNumber,
    setAddress,
    address,
    setAddressData,
    setCoordinates,
    selectedAddress,
    coordinates,
    addressData
}) => {

    // Google Maps API
    const { isLoaded } = useLoadScript({
        googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
        libraries: ["places"]
    });

    // Function to handle apt/suit number change
    const on_Room_Num_Change = e => setRoomNumber(e.target.value);

    const onAddressInputChange = e => {
        
        setSelectedAddress(false);
    };

    const handleLocationSelect = async (value) => {

        // TODO: Add try catch block w/ error handling for if location not found -> when user clicks enter on bad address text
        const result = await geocodeByAddress(value);
        const latLng = await getLatLng(result[0])
        // END: TODO 

        console.log('VALUE:');
        console.log(value);
        console.log('RESULTS:')
        console.log(result);
        console.log('LATLNG');
        console.log(latLng);
    
        let locationTags = [];
    
        if(result[0].types && result[0].types.length > 0) {
            result[0].types.map(type => locationTags.push(type));
        };

        const address = result[0].formatted_address;
        const placeId = result[0].place_id;
        const addressArray =  result[0].address_components;
        const city = getCity(addressArray);
        const country = getCountry(addressArray);
        const area = getArea(addressArray);
        const state = getState(addressArray);
        const postalCode = getPostalCode(addressArray);
        const street = getStreet(addressArray);
        const number = getNumber(addressArray);
    
    
        console.log('city: ' + city);
        console.log('state: ' + state);
        console.log('country: ' + country);
        console.log('area: ' + area);
        console.log('state: ' + state);
        console.log('number: ' + number);
        console.log('street: ' + street);
        console.log('postalCode: ' + postalCode);
        console.log("formatted address: " + address);
        console.log("placeId: " + placeId);

        setAddress(value);
        setAddressData({
            ...addressData,
            city: (city) ? city : '',
            state: (state) ? state : '',
            country: (country) ? country : '',
            area: (area) ? area : '',
            stateProvince: (state) ? state : '',
            street_number: (number) ? number : '',
            formatted_address: (address) ? address : '',
            street_name: (street) ? street : '',
            postalCode: (postalCode) ? postalCode : '',
            placeId: (placeId) ? placeId : '',
            latLng: (latLng) ? latLng : {},
            location_tags: (locationTags) ? locationTags : []
        })

        setCoordinates(latLng);
        setRoomNumber('');
        setSelectedAddress(true);
    };

    const getCity = ( addressArray ) => {
        let city = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            if ( addressArray[ i ].types[0] && 'locality' === addressArray[ i ].types[0] ) {
                city = addressArray[ i ].long_name;
                return city;
            }
        }
    };
  
    const getArea = ( addressArray ) => {
        let area = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            if ( addressArray[ i ].types[0]  ) {
                for ( let j = 0; j < addressArray[ i ].types.length; j++ ) {
                    if ( 'administrative_area_level_2' === addressArray[ i ].types[j] ) {
                        area = addressArray[ i ].long_name;
                        return area;
                    }
                }
            }
        }
    };
  
    const getCountry = ( addressArray ) => {
        let area = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            if ( addressArray[ i ].types[0]  ) {
                for ( let j = 0; j < addressArray[ i ].types.length; j++ ) {
                    if ( 'country' === addressArray[ i ].types[j] ) {
                        area = addressArray[ i ].long_name;
                        return area;
                    }
                }
            }
        }
    };
  
    const getPostalCode = ( addressArray ) => {
        let area = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            if ( addressArray[ i ].types[0]  ) {
                for ( let j = 0; j < addressArray[ i ].types.length; j++ ) {
                    if ( 'postal_code' === addressArray[ i ].types[j] ) {
                        area = addressArray[ i ].long_name;
                        return area;
                    }
                }
            }
        }
    };

    const getState = ( addressArray ) => {
        let state = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            for( let i = 0; i < addressArray.length; i++ ) {
                if ( addressArray[ i ].types[0] && 'administrative_area_level_1' === addressArray[ i ].types[0] ) {
                    state = addressArray[ i ].long_name;
                    return state;
                }
            }
        }
    };
  
    const getNumber = ( addressArray ) => {
        let state = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            for( let i = 0; i < addressArray.length; i++ ) {
                if ( addressArray[ i ].types[0] && 'street_number' === addressArray[ i ].types[0] ) {
                    state = addressArray[ i ].long_name;
                    return state;
                }
            }
        }
    };
  
    const getStreet = ( addressArray ) => {
        let state = '';
        for( let i = 0; i < addressArray.length; i++ ) {
            for( let i = 0; i < addressArray.length; i++ ) {
                if ( addressArray[ i ].types[0] && 'route' === addressArray[ i ].types[0] ) {
                    state = addressArray[ i ].long_name;
                    return state;
                }
            }
        }
    };

    return (
        <div class="content-box" style={{padding:'10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            <div style={{display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
                <p style={{fontSize:'1.3rem', margin:'0'}}>{edit ? 'Edit' : 'Enter'} Address</p>
                <p style={{color:'#808080', margin:'0'}}>Please enter the full address details for the new location.</p>
            </div>
            <div style={{width:'100%', margin:'2rem 0 15px 0', minHeight:'50px'}}>
                {isLoaded && (
                    <Fragment>

                        {!selectedAddress ? (
                            <AddressAutoComplete address={address} setAddress={setAddress} handleLocationSelect={handleLocationSelect} />
                        ) : (
                            <Fragment>
                                <div style={{display: 'flex'}}>
                                    <input 
                                        autocomplete="off"
                                        style={{width:'100%', outline:'none', padding:'0 10px', height:'50px', fontSize:'14px', border:'2px solid #e6ecf0', borderRadius:'5px'}}
                                        placeholder="Enter Address"
                                        value={address}
                                        onChange={e => onAddressInputChange(e)}
                                        type="text"
                                        name="address"
                                    /> 
                                </div>

                                <div style={{background: 'rgb(254, 249, 217)', margin: '10px 0', borderRadius: '16px', display: 'flex', alignItems: 'center', width: '100%', minHeight: '48px', padding: '16px 0', boxSizing: 'border-box'}}>
                                    <div style={{height:'36px', alignItems:'center', width: '36px', justifyContent:'center', display:'flex', padding:'0px 6px', display:'flex', borderRadius:'50%', boxSizing:'border-box'}}>
                                        <div style={{fontSize:'24px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                            <LocationOnOutlinedIcon />
                                        </div>
                                    </div>
                                    <div style={{flex: 1, boxSizing: 'border-box', marginLeft: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                                        <div style={{fontSize: '20px', fontWeight: 'bold'}}>
                                            {addressData.street_number}{' '}{addressData.street_name}
                                        </div>
                                        <div style={{maxWidth: '100%', whiteSpace: 'nowrap', textOverflow: 'ellipsis', fontSize: '14px', overflow: 'hidden'}}>
                                            {addressData.city}{', '}{addressData.state}
                                        </div>
                                    </div>
                                </div>

                                <div style={{display:'flex', marginBottom: '10px', width: '100%'}}>
                                    <input 
                                        autoComplete="off"
                                        autocomplete="chrome-off"
                                        style={{width:'100%', outline:'none', padding:'0 10px', height:'50px', fontSize:'14px', border:'2px solid #e6ecf0', borderRadius:'5px'}}
                                        placeholder="Apt/Dorm Number (optional)"
                                        type="text"
                                        name="roomNumber"
                                        value={roomNumber}
                                        onChange={e => on_Room_Num_Change(e)}
                                    />
                                </div>

                                {/* <div style={{width: '100%', height: '230px', overflow: 'hidden', borderRadius: '16px'}}>
                                    {!coordinates.lat ? <Spinner /> : ( 
                                        <GoogleMap 
                                            zoom={17} 
                                            center={{lat: coordinates.lat, lng: coordinates.lng}} 
                                            mapContainerClassName='map-container'
                                            options={{
                                                disableDefaultUI: true
                                            }}
                                        >
                                            <Marker position={{ lat: coordinates.lat, lng: coordinates.lng }} />
                                        </GoogleMap>
                                    )}
                                </div> */}
                                
                            </Fragment>
                        )}
                    </Fragment>
                )}
            </div>
        </div>  
    )
}

const AddressAutoComplete = ({ address, setAddress, handleLocationSelect }) => {

    return (
        <PlacesAutocomplete value={address} onChange={setAddress} onSelect={handleLocationSelect}>
            {({ getInputProps, suggestions, getSuggestionItemProps, loading }) => (
                <div style={{width: '100%', flex: 1}}>
                    <div style={{display: 'flex'}}>
                        <input 
                            autocomplete="off"
                            style={{width:'100%', outline:'none', padding:'0 10px', height:'50px', fontSize:'14px', border:'2px solid #e6ecf0', borderRadius:'5px'}}
                            {...getInputProps({
                                placeholder: "Enter Address",
                                type:"text",
                                name:"address",
                            })}  
                        /> 
                    </div>

                    <div className="modal-table-list-container modular">

                        {loading ? (
                            <Spinner />
                        ) : null} 

                        {suggestions.map((suggestion) => {

                            // TODO: Implement the below classes and styles to show active suggestions (i.e. on key up/down)
                            const className = suggestion.active 
                                ?  "" 
                                : "";
                            const style = {
                                backgroundColor: suggestion.active ? "rgb(236, 238, 233)" : "#fff"
                            }
                            console.log(suggestion)
                            
                            return (
                                <div key={suggestion.index} {...getSuggestionItemProps(suggestion, { style })} className='location_list_item'>
                                    <div style={{height:'36px', alignItems:'center', width: '36px', justifyContent:'center', display:'flex', padding:'0px 6px', display:'flex', borderRadius:'50%', boxSizing:'border-box'}}>
                                        <div style={{fontSize:'24px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                            <LocationOnOutlinedIcon />
                                        </div>
                                    </div>
                                    <div style={{flex: 1, boxSizing: 'border-box', marginLeft: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
                                        <div style={{fontSize: '20px', fontWeight: 'bold'}}>
                                            {suggestion.formattedSuggestion.mainText}
                                        </div>
                                        <div style={{maxWidth: '100%', whiteSpace: 'nowrap', textOverflow: 'ellipsis', fontSize: '14px', overflow: 'hidden'}}>
                                            {suggestion.formattedSuggestion.secondaryText}
                                        </div>
                                    </div>
                                    {/* <div style={{color: 'rgb(29, 155, 240)', display: 'flex', alignItems: 'center'}}>
                                        <CheckIcon />
                                    </div> */}
                                </div>
                            )
                        })}
                        

                    </div>
                </div>
            )}
        </PlacesAutocomplete>
    )
}

AddressBlock.propTypes = {
    locationState: PropTypes.object.isRequired,
    setAlert: PropTypes.func.isRequired
}

const mapStateToProps = state => ({
    locationState: state.location
})

export default connect(mapStateToProps, {
    setAlert
})(AddressBlock);
