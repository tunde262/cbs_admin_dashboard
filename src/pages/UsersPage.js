import React, { Fragment, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Actions
import { toggleSideNav, setPage } from '../actions/navActions';

// Layout Wrapper
import Main_Layout from '../layout/Main_Layout';

// Components
import Spinner from '../components/common/Spinner';

// Icons
import RoomOutlinedIcon from '@mui/icons-material/RoomOutlined';
import PeopleSection from '../components/PeopleSection/PeopleSection';

const UsersPage = ({
  nav: { 
    sideNav
  },
  toggleSideNav,
  setPage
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

        setPage('users');

        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Clean up by removing event listener on component unmount
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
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

  return (

    <Fragment>
        <Main_Layout handleScroll={handleScroll} sideNav={sideNav} handleSlideMenu={toggleSideNav} page="users">

          <PeopleSection />

          <div className='no-rides'></div>
        </Main_Layout>
    </Fragment>
  )
}

UsersPage.propTypes = {
  nav: PropTypes.object.isRequired,
  toggleSideNav: PropTypes.func.isRequired,
  setPage: PropTypes.func.isRequired,
}

const mapStateToProps = state => ({

  // Mapping the states from the Redux store to the below props
  nav: state.nav,
});

export default connect(mapStateToProps, { 

  // Connecting actions to the component
  toggleSideNav, 
  setPage
})(UsersPage);