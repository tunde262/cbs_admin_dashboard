import { 
    GET_SCHOOL,
    GET_SCHOOLS,
    CREATE_SCHOOL,
    SET_SCHOOLS,
    SET_SCHOOL,
    SCHOOL_ERROR,
    SCHOOLS_LOADING,
    SCHOOL_LOADING,
    CLEAR_SCHOOLS,
    CLEAR_SCHOOL
} from "../actions/types";


// Initial state of the related data
const initialState = {
    school: null, // Current
    schools: [], // List
    loading: true, // Loading status
    school_loading: true, // Loading status
    error: {} // Error object
}

// Reducer function to manage related state
export default function(state = initialState, action) {
    const { type, payload } = action;

    switch(type) {
        case SCHOOLS_LOADING:

            // Set loading status for chats
            return {
                ...state,
                loading: true
            };
        case SCHOOL_LOADING:

            // Set loading status for a specific chat
            return {
                ...state,
                school_loading: true
            };
        case GET_SCHOOL:

            // Get a specific chat and update its read status
            let temp = payload; 

            return {
                ...state,
                school: temp,
                loading: false,
                school_loading: false
            }
        case GET_SCHOOLS:

            // Get all 
            return {
                ...state,
                schools: payload,
                loading: false
            }
        case CREATE_SCHOOL:

            // Create a new chat and update the chats and current chat
            return {
                ...state,
                schools: [payload, ...state.schools],
                school: payload,
                loading: false,
                school_loading: false
            };
        case SET_SCHOOLS: {

            // Append new school to the existing message list
            const schools = action.payload;
            let tempSchools = schools; 
            
            if(state.schools.length > 0) {
                tempSchools= [...state.schools, ...tempSchools ];
            }

            return {
                ...state,
                schools: tempSchools,
                loading: false
            };
        }
        case SET_SCHOOL: {

            // Add a single school to the list 
            const school = action.payload;
            let tempSchools = [school]; 
            
            if(state.schools.length > 0) {
                tempSchools= [...state.schools, ...tempSchools ];
            }

            return {
                ...state,
                schools: tempSchools,
                loading: false
            };
        }
        case SCHOOL_ERROR:

            // Update state with related error and clear data
            return {
                ...state,
                error: payload,
                loading: false,
                school_loading: false,
                school: null
            };
        case CLEAR_SCHOOL:

            // Clear the current school
            return {
                ...state,
                school: null,
                loading: false,
                school_loading: false
            }
        case CLEAR_SCHOOLS:

            // Clear all the schools
            return {
                ...state,
                schools: [],
                loading: false,
                school_loading: false
            } 
        default:
            return state;
    }
}