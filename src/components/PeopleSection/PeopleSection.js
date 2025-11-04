import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { formatDistanceToNow } from 'date-fns';

import { connect } from 'react-redux';

// Actions
import { getRecent_Users, set_ShowBottomSpinner, clearPeople } from '../../actions/authActions';

// Components - imported
import { Avatar } from '@mui/material';
import Spinner from '../common/Spinner';
import DefaultAvatar from 'react-avatar';

// Icons
import CheckIcon from '@mui/icons-material/Check';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import MailIcon from '@mui/icons-material/Mail';

// Displays if the user is logged in AND has set up profile
const PeopleSection = ({ 
    auth: {
        people,
        no_more_users,
        show_bottom_spinner,
        last_page_doc,
        people_loading,
        modalUser,
        user
    },
    getRecent_Users,
    set_ShowBottomSpinner,
    clearPeople
}) => {
    // Users List
    const [userList, setUserList] = useState([]);
    const [gotUsers, setGotUsers] = useState(false);

    // Disable 'see more' users btn and show a loading state
    const [processing, setProcessing] = useState(false);

    useEffect(() => {


        if(!gotUsers) {
            clearPeople();
            getRecent_Users();
            setGotUsers(true);
        }
        

    }, []);

    useEffect(() => {

        renderUserList();

    }, [people]);

    // --- User Modal Stuff ---

    // Function to load more paginated people
    const loadMore = async (lastPage_doc) => {
        if(processing) return;
        try {
            setProcessing(true);

            // Show spinner
            set_ShowBottomSpinner(true);

            // Fetch the next set of people
            await getRecent_Users(lastPage_doc);
            
        } catch (error) {
            console.log('Error: loading more people', error);
            set_ShowBottomSpinner(false);
        } finally {
            setProcessing(false);
        }
    }

    // --- END: Infinite Scroll

    const renderUserList = async () => {
        setUserList([]);

        if(people === null || people_loading) {
            setUserList([(
                <div className="no-rides">
                    <Spinner />
                </div>
            )])
        }
        else { 
            if(people.length > 0) {
                people.map(user_doc => {
                    setUserList(userList => [...userList, (
                        <div key={user_doc._id} className={(modalUser && (user_doc._id === modalUser._id)) ? "userTable__block active" : "userTable__block"}>
                            {/* User Avatar - left */}
                            <div className="userTable__avatar">
                                {user_doc.img ? (
                                    <Avatar src={user_doc.img} />
                                ) : (
                                    <DefaultAvatar name={`${user_doc.first_name} ${user_doc.last_name}`} />
                                )}
                            </div>

                            {/* Display the user's name & username */}
                            <div className="userTable__info">
                                <h3>
                                    {user_doc.first_name}{' '}{user_doc.last_name}
                                    <span className="userTable__infoSpecial">
                                        <VerifiedUserIcon className="userTable__badge"></VerifiedUserIcon>
                                    </span>
                                </h3>
                                <p>Joined {formatDistanceToNow(user_doc.date)} ago</p>
                            </div>
    

                            {/* Invisible overlay for catching mouse clicks around the 'Message' btn */}
                            <div 
                                onClick={() => window.location.href = `/${user_doc.username}`} 
                                style={{position: 'absolute', top: 0, bottom: 0, right: 0, left: 0, zIndex: 9}}
                            ></div>
                        </div>
                    )])
                }) 
            } else {
                setUserList(userList => [...userList, (
                    <div className="no-rides">
                        <h1>No new people</h1>
                    </div>
                )])
                
            }
        } 
    }

    // Render the component
    return (
        <div style={{padding: '16px 0', borderBottom: '1px solid #e6ecf0', width: '100%'}}>

            <div style={{padding: '0 16px', display: 'flex', alignItems: 'center', width: '100%', marginBottom: '1rem'}}>
                <div style={{display: 'flex', flexDirection: 'column'}}>
                    <h5 style={{fontWeight: 500, fontSize: '14px', color: 'rgb(83, 100, 113)'}}>
                        Recent people who join will appear here.
                    </h5>
                </div>
            </div>

            {userList}

            {/* See more btn */}
            {(people.length > 0 && !no_more_users) && (

                <div style={{width: '100%', padding: '16px', boxSizing: 'border-box'}}>
                    <div onClick={!processing ? () => loadMore(last_page_doc) : null} className='see_more_btn full_width'>
                        {!processing ? 'See more' : 'Processing...'}
                    </div>
                </div>
            )}
        </div>
    )
}

// Prop types for the component
PeopleSection.propTypes = {

    // Prop type validation for function to toggle the Authentication modal
    auth: PropTypes.object.isRequired,
    getRecent_Users: PropTypes.func.isRequired,
    set_ShowBottomSpinner: PropTypes.func.isRequired,
    clearPeople: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({
    auth: state.auth
})

export default connect(mapStateToProps, { 

    // Connecting actions from Redux to the component
    getRecent_Users,
    set_ShowBottomSpinner,
    clearPeople
})(PeopleSection);
