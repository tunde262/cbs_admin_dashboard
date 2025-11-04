import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Actions
import { toggleSideNav, setPage } from '../actions/navActions';
import { getAllSchools } from '../actions/campusActions';

// Layout Wrapper
import Main_Layout from '../layout/Main_Layout';

// Components
import Spinner from '../components/common/Spinner';

// Icons
import RoomOutlinedIcon from '@mui/icons-material/RoomOutlined';

const SchoolsPage = ({
  nav: { 
    sideNav
  },
  toggleSideNav,
  setPage,
  school,
  getAllSchools
}) => {

    // Window width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // Scroll direction - for displaying top nav bar
    const [oldScrollY, setOldScrollY] = useState(window.scrollY);

    // Determine window size breakpoints
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;
    
    // Listen for window resize event and update window width state
    useEffect(() => {

        setPage('schools');

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up by removing event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    useEffect(() => {
        getAllSchools();
    }, []);

    // Update window width state on window resize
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

    let schoolList;

    if(school.schools === null || school.loading) {

        // Display a spinner while loading school data
        schoolList = <Spinner />;
    }
    else {
        if(school.schools.length > 0) {

            // Render the list of schools
            schoolList = school.schools.map(school => {
                if(school) {
                    return (
                        <div className="search-dropdown-item" key={school._id}>
                            <div>
                                <div className='search_dropdown_item_icon has_circular_border'>
                                    <RoomOutlinedIcon />
                                </div>
                            </div>
                            <div className='search_dropdown_item_option'>
                                <div className='generated_result'>
                                    <span>
                                        {school.location_details.city} &#x2022; {school.location_details.state} &#x2022; {school.location_details.country}
                                    </span>
                                    <span>
                                        {school.name}
                                    </span>
                                </div>
                                <div className='search_stats'>
                        
                                </div>
                            </div>
                        </div>
                    )
                }
            })
        }
        else {

            // Display a message if there are no schools
            schoolList = (
                <div className="no-chats">
                    <h1>No Schools</h1>
                </div>
            );
        }
    }

  return (

    <Fragment>
        <Main_Layout handleScroll={handleScroll} sideNav={sideNav} handleSlideMenu={toggleSideNav} page="schools">

          {schoolList}

          <div className='no-rides'></div>
        </Main_Layout>
    </Fragment>
  )
}

SchoolsPage.propTypes = {
  nav: PropTypes.object.isRequired,
  school: PropTypes.object.isRequired,
  toggleSideNav: PropTypes.func.isRequired,
  setPage: PropTypes.func.isRequired,
  getAllSchools: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({

  // Mapping the states from the Redux store to the below props
  nav: state.nav,
  school: state.school,
});

export default connect(mapStateToProps, { 

  // Connecting actions to the component
  toggleSideNav, 
  setPage,
  getAllSchools
})(SchoolsPage);