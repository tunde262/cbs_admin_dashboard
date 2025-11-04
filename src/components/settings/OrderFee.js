import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types'

// Redux
import { connect } from 'react-redux';

// Actions
import { editZone_OrderFee } from '../../actions/zoneActions';

// Components - material UI
import { Button } from '@mui/base/Button';

// Icons - material UI
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const initialState = {
    small_order_fee: 0,
    min_order_amount: 0,
};

const OrderFee = ({
    history,
    editZone_OrderFee
}) => {

    // Screen Width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Input field data
    const [formData, setFormData] = useState(initialState);

    useEffect(() => {

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Cleanup the event listener when the component unmounts
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    const {
        small_order_fee,
        min_order_amount
    } = formData;

    // Update window width state on window resize
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    const goBack = () => {
        history.goBack();
    }

    // Update the form data when input fields change
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value});

    const handleSave = (e) => {
        e.preventDefault();

        editZone_OrderFee(formData);
    }

    // Determine mobile and tablet screen sizes
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    return (
        <div className="settings">

            {/* Header */}
            <div className="settings__header">

                {/* Back Btn Icon & Badge Value */}
                <div onClick={goBack} className="profile__btnContainer">
                    <ArrowBackIcon />
                </div>

                {/* Title */}
                <div className="settings__headerText">
                    <h3>
                        Small Order Fee
                    </h3>
                </div>
            </div>


            {/* Main Content */}
            <div className="settings__body">
        
                <div style={{width: '100%', boxSizing:'border-box', padding:'10px', display:'flex', flexDirection:'column', alignItems:'center', borderBottom:'1px solid #e6ecf0'}}>
                    
                    <div style={{width:'93%', marginTop: '10px', color: '#808080'}} >
                        <span>A small order fee of</span>
                    </div>

                    {/* Current Password */}
                    <input
                        type="number"
                        placeholder="Enter order fee"
                        className="input"
                        name="small_order_fee"
                        value={small_order_fee}
                        onChange={e => onChange(e)}
                        style={{width: '93%'}}
                    />
                    <div style={{width:'93%', marginTop: '10px', color: '#808080'}} >
                        <span>will be applied for orders below</span>
                    </div>

                    {/* New Passowrd */}
                    <input
                        type="number"
                        placeholder="Enter minimum order amount"
                        className="input"
                        name="min_order_amount"
                        value={min_order_amount}
                        onChange={e => onChange(e)}
                        style={{width: '93%'}}
                    />
                </div>

                {/* Submit */}
                <div style={{width: '100%', boxSizing:'border-box', padding:'0 10px', display:'flex', justifyContent:'flex-end'}}>
                    <Button 
                        variant="outlined" 
                        className={`sidebar__tweet save`} 
                        onClick={handleSave}
                    >
                        Save
                    </Button>
                </div>
            </div>
        </div>
    )
}

OrderFee.propTypes = {
    editZone_OrderFee: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props

});

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component
    editZone_OrderFee, 
})(OrderFee);

