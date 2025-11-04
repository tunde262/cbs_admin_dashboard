import { 
    SET_PAGE, 
    SET_NAV1, 
    REMOVE_NAV1, 
    SET_NAV2, 
    REMOVE_NAV2, 
    SET_NAV3, 
    REMOVE_NAV3, 
    SET_MAIN_NAV,
    TOGGLE_ITEM_MODAL,
    TOGGLE_COLLECTION_MODAL,
    TOGGLE_LOCATION_MODAL,
    REMOVE_ITEM_MODAL,
    REMOVE_COLLECTION_MODAL,
    REMOVE_LOCATION_MODAL,
    TOGGLE_SIDE_NAV,
    TOGGLE_USER_MODAL,
    TOGGLE_PROFILE_MODAL,
    TOGGLE_AUTH_MODAL,
    TOGGLE_MESSAGE_MODAL,
    SET_AUTH_MODAL,
    TOGGLE_VERIFY_SCHOOL_MODAL,
    SET_PROFILE_MODAL,
    TOGGLE_POST_MODAL,
    TOGGLE_SHARE_MODAL,
    SET_POST_MODAL,
    TOGGLE_COMMENT_MODAL,
    SET_COMMENT_MODAL,
    SET_SCROLL_TO_TOP,
    // Marketplace
    SET_IS_MARKETPLACE,
    // Driver Portal
    TOGGLE_QUIT_DELIV_MODAL,
    TOGGLE_START_DELIV_MODAL,
    TOGGLE_CONFIRM_PICKUP_MODAL,
    TOGGLE_CUSTOMER_CODE_MODAL,
    // Campus Logic
    SET_CAMPUS_ID,
    // Security Logic
    SET_COUNTRY_CODE,
    SET_FIREWALL
} from './types';



export const scrollToTop = (scrollingElementRef) => {
    if (scrollingElementRef.current) {
        scrollingElementRef.current.scrollTop = 0;
    }
}

export const set_scroll_to_top = (value) => dispatch => {
    dispatch({
        type: SET_SCROLL_TO_TOP,
        payload: value
    });
}

export const goBack = () => {

    window.location.href = '/';
}


export const setPage = (page) => dispatch => {
    dispatch({
        type: SET_PAGE,
        payload: page
    });
}

export const toggleUserModal = () => dispatch => {
    // dispatch(getAllUsers());

    dispatch({
        type: TOGGLE_USER_MODAL,
    });
}

export const toggleProfileModal = () => dispatch => {
    dispatch({
        type: TOGGLE_PROFILE_MODAL,
    });
}

export const togglePostModal = () => dispatch => {
    dispatch({
        type: TOGGLE_POST_MODAL,
    });
}

export const setPostModal = (value) => dispatch => {
    dispatch({
        type: SET_POST_MODAL,
        payload: value
    });
}

export const toggleCommentModal = () => dispatch => {
    dispatch({
        type: TOGGLE_COMMENT_MODAL,
    });
}

export const setCommentModal = (value) => dispatch => {
    dispatch({
        type: SET_COMMENT_MODAL,
        payload: value
    });
}

export const toggleAuthModal = (type) => dispatch => {
    dispatch({
        type: TOGGLE_AUTH_MODAL,
        payload: type
    });
}

export const toggleMessageModal = (type) => dispatch => {
    dispatch({
        type: TOGGLE_MESSAGE_MODAL,
        payload: type
    });
}

export const setAuthModal = (toggle_state) => dispatch => {
    dispatch({
        type: SET_AUTH_MODAL,
        payload: toggle_state
    });
}

export const toggleVerifySchoolModal = (type) => dispatch => {
    dispatch({
        type: TOGGLE_VERIFY_SCHOOL_MODAL,
        payload: type
    });
}

export const setProfileModal = (value) => dispatch => {
    dispatch({
        type: SET_PROFILE_MODAL,
        payload: value
    });
}

export const toggleShareModal = () => dispatch => {
    dispatch({
        type: TOGGLE_SHARE_MODAL,
    });
}

export const setNav1 = (nav) => dispatch => {
    dispatch({
        type: SET_NAV1,
        payload: nav
    });
}

export const setNav2 = (nav) => dispatch => {
    dispatch({
        type: SET_NAV2,
        payload: nav
    });
}
export const setNav3 = (nav) => dispatch => {
    dispatch({
        type: SET_NAV3,
        payload: nav
    });
}
export const removeNav1 = () => dispatch => {
    dispatch({
        type: REMOVE_NAV1,
    });
}
export const removeNav2 = () => dispatch => {
    dispatch({
        type: REMOVE_NAV2,
    });
}
export const removeNav3 = () => dispatch => {
    dispatch({
        type: REMOVE_NAV3,
    });
}

// Set Admin Nav
export const setMainNav = (value) => {
    return {
        type: SET_MAIN_NAV,
        payload: value
    }
}

// Toggle Main Side Nav
export const toggleSideNav = () => dispatch => {
    dispatch({
        type: TOGGLE_SIDE_NAV,
    });
}

export const toggleItemModal = () => dispatch => {
    dispatch({
        type: TOGGLE_ITEM_MODAL,
    });
}

export const toggleCollectionModal = () => dispatch => {
    dispatch({
        type: TOGGLE_COLLECTION_MODAL,
    });
}

export const toggleLocationModal = () => dispatch => {
    dispatch({
        type: TOGGLE_LOCATION_MODAL,
    });
}

export const removeItemModal = () => dispatch => {
    dispatch({
        type: REMOVE_ITEM_MODAL,
    });
}

export const removeCollectionModal = () => dispatch => {
    dispatch({
        type: REMOVE_COLLECTION_MODAL,
    });
}

export const removeLocationModal = () => dispatch => {
    dispatch({
        type: REMOVE_LOCATION_MODAL,
    });
}

// --- MARKETPLACE ---
export const setIsMarketplace = (value) => dispatch => {
    dispatch({
        type: SET_IS_MARKETPLACE,
        payload: value
    });
}

// --- DRIVER PORTAL ----

export const toggle_QuitDelivery_Modal = () => dispatch => {
    dispatch({
        type: TOGGLE_QUIT_DELIV_MODAL,
    });
}

export const toggle_StartDelivery_Modal = () => dispatch => {
    dispatch({
        type: TOGGLE_START_DELIV_MODAL,
    });
}

export const toggle_ConfirmPickup_Modal = () => dispatch => {
    dispatch({
        type: TOGGLE_CONFIRM_PICKUP_MODAL,
    });
}

export const toggle_CustomerCode_Modal = () => dispatch => {
    dispatch({
        type: TOGGLE_CUSTOMER_CODE_MODAL,
    });
}

// --- END: DRIVER PORTAL ----

// -- CAMPUS LOGIC -- 

export const set_campus_id = (campusID) => dispatch => {
    dispatch({
        type: SET_CAMPUS_ID,
        payload: campusID
    });
}

// -- Site Security Function ---

export const set_country_code = (country_code) => dispatch => {
    dispatch({
        type: SET_COUNTRY_CODE,
        payload: country_code
    });
}

export const set_isVPN = (timezones_differ) => dispatch => {
    dispatch({
        type: SET_FIREWALL,
        payload: timezones_differ
    });
}

// -- END: Site Security Function ---

// -- Utility Functions --

export const  isOver24HoursAgo = (createdAt) => {
    const currentTime = Date.now();
    const timeDifference = currentTime - createdAt;
    const hoursDifference = timeDifference / (1000 * 60 * 60); // Convert milliseconds to hours
    return hoursDifference > 24;
}
