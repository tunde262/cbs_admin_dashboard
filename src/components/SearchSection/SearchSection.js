import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { formatDistanceToNow } from 'date-fns';

import { connect } from 'react-redux';

// Actions
import { getPopularSearches } from '../../actions/searchActions';

// Components - imported
import { Avatar } from '@mui/material';
import Spinner from '../common/Spinner';
import DefaultAvatar from 'react-avatar';

// Icons
import SearchIcon from '@mui/icons-material/Search';
import SignalCellularAltOutlinedIcon from '@mui/icons-material/SignalCellularAltOutlined';

// Displays if the user is logged in AND has set up profile
const SearchSection = ({ 
    search: {
        popular_searches,
        popular_loading
    },
    getPopularSearches
}) => {
    // Users List
    const [mainList, setMainList] = useState([]);
    const [gotQuery, setGotQuery] = useState(false);

    // Disable 'see more' users btn and show a loading state
    const [processing, setProcessing] = useState(false);

    useEffect(() => {


        if(!gotQuery) {
            // clearPeople();
            getPopularSearches();
            setGotQuery(true);
        }
        

    }, []);

    useEffect(() => {

        renderMainList();

    }, [popular_searches]);

    // --- User Modal Stuff ---

    // Function to load more paginated people
    // const loadMore = async (lastPage_doc) => {
    //     if(processing) return;
    //     try {
    //         setProcessing(true);

    //         // Show spinner
    //         set_ShowBottomSpinner(true);

    //         // Fetch the next set of people
    //         await getRecent_Users(lastPage_doc);
            
    //     } catch (error) {
    //         console.log('Error: loading more people', error);
    //         set_ShowBottomSpinner(false);
    //     } finally {
    //         setProcessing(false);
    //     }
    // }

    // --- END: Infinite Scroll

    const renderMainList = async () => {
        setMainList([]);

        if(popular_searches === null) {
            setMainList([(
                <div className="no-rides">
                    <Spinner />
                </div>
            )])
        }
        else { 
            if(popular_searches.length > 0) {
                popular_searches.map(search_doc => {
                    setMainList(mainList => [...mainList, (
                        <div onClick={() => window.location = `/search?q=${search_doc.text}`} className="search-dropdown-item" key={search_doc._id}>
                            <div className='search_dropdown_item_icon'>
                                <SearchIcon />
                            </div>
                            <div className='search_dropdown_item_option'>
                                <div className='generated_result'>
                                    <span>
                                        
                                    </span>
                                    <span>
                                        {search_doc.text}
                                    </span>
                                </div>
                                <div className='search_stats'>
                                    {search_doc.total_views}
                                    <SignalCellularAltOutlinedIcon />
                                </div>
                            </div>
                        </div>
                    )])
                }) 
            } else {
                setMainList(mainList => [...mainList, (
                    <div className="no-rides">
                        <h1>No Searches</h1>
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
                        The most popular searches will appear here.
                    </h5>
                </div>
            </div>

            {mainList}

            {/* See more btn */}
            {(popular_searches.length > 0) && (

                <div style={{width: '100%', padding: '16px', boxSizing: 'border-box'}}>
                    <div className='see_more_btn full_width'>
                        {!processing ? 'See more' : 'Processing...'}
                    </div>
                </div>
            )}
        </div>
    )
}

// Prop types for the component
SearchSection.propTypes = {

    // Prop type validation for function to toggle the Authentication modal
    search: PropTypes.object.isRequired,
    getPopularSearches: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({
    search: state.search
})

export default connect(mapStateToProps, { 

    // Connecting actions from Redux to the component
    getPopularSearches,
})(SearchSection);
