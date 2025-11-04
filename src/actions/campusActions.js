import { setAlert } from './alertActions';

import { db, auth, storage } from '../config/firebase-config';
import { collection, getDocs, getDoc, addDoc, updateDoc, doc, setDoc, deleteDoc, query, where, serverTimestamp, orderBy } from 'firebase/firestore';
import { uploadBytes, ref, getDownloadURL, uploadBytesResumable, deleteObject } from 'firebase/storage';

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
} from './types';

// Reference to the "chats" collection in Firestore
const campusesCollectionRef = collection(db, "campuses");

// Get all users
export const getAllSchools = () => async dispatch => {
    try {
        console.log('GETTING ALL SCHOOLS')

        // Retrieve all documents from the 'campuses' collection
        const data = await getDocs(campusesCollectionRef);

        // Create a user list by mapping each document to an object and including the document ID
        const campusList = data.docs.map((doc) => ({...doc.data(), _id: doc.id}));

        console.log('SHOW SCHOOL LIST', campusList)

        // Dispatch the GET_SCHOOLS action with the user list as the payload
        dispatch({
            type: GET_SCHOOLS,
            payload: campusList
        });
    } catch (err) {
        console.log(err)

        // If an error occurs, dispatch the SET_USERS action with an empty array as the payload
        dispatch({
            type: SET_SCHOOLS,
            payload: []
        })
    }
}

// Get single Chat by id
export const getSchoolById = id => async dispatch => {

    // Set the chat loading state
    dispatch(setSchoolLoading());
    try {

        // Create a reference to the chat document using the provided id
        const docRef = doc(db, 'chats', id)

        // Retrieve the chat document using the docRef
        const chatDoc = await getDoc(docRef);
  
        // Dispatch an action to update the state with the retrieved chat data
        dispatch({
            type: GET_SCHOOL,
            payload: {
                ...chatDoc.data(),
                _id: id
            }
        });
    } catch (err) {

        // Dispatch an action to handle the chat error, providing an error message and status
        dispatch({
            type: SCHOOL_ERROR,
            payload: { msg: "something went wrong", status: 500 }
        });
        console.log(err);
    }
}

// Create New Chat
export const createSchool = ( formData, imgData ) => async dispatch => {
    try {

        // Extract the necessary data from the formData object
        const {
            name,
            short_name,
            url,
            privacy,
            location_details,
            placeId,
            formatted_address,
        } = formData;

        // Create a new chat document in the Firestore collection
        const result = await addDoc(campusesCollectionRef, {
            name,
            short_name,
            url,
            privacy,
            location_details,
            placeId,
            formatted_address,
            date: Date.now(),
            createdAt: serverTimestamp(),
            lastModified: serverTimestamp()
        });

        console.log('NEW SCHOOL UPLOADED');

        // --- Add Images to post ---

        if(imgData?.length > 0) {
            // Get img file extension for firebase url
            var fileExt = imgData[0].name.split('.').pop();

            // Get the document reference for the post
            const docRef = doc(db, 'campuses', result.id)
            // Create a storage reference for the image
            const storageRef = ref(storage, `images/campuses/profilePics/${result.id}.${fileExt}`);

            // Upload the image file to the specified storage location
            const res = await uploadBytesResumable(storageRef, imgData[0]);

            console.log('Uploaded a PROFILE PIC file!');

            // Get the download URL of the uploaded image
            const photoURL = await getDownloadURL(storageRef);

            console.log('IMG PATH', photoURL);

            console.log('UPDATING CAMPUS PROFILE IMG')

            // Update the user's bio
            await updateDoc(docRef, {
                campus_logo: photoURL
            })
        }

        // Dispatch an action to set an alert indicating the successful creation of a new conversation
        // dispatch(setAlert('Success! School added', 'success'));
        console.log("Success! School added");

    } catch (err) {
        console.log('ERROR CREATING SCHOOL!!!')
        console.log(err)

        // Dispatch an action to handle the chat error, providing an error message and status
        dispatch({
            type: SCHOOL_ERROR,
            payload: { msg: 'Something went wrong', status: 500 }
        });
    }
};

// Chats loading
export const setSchoolsLoading = () => {
    return {
        type: SCHOOLS_LOADING
    }
}

// Chats loading
export const setSchoolLoading = () => {
    return {
        type: SCHOOL_LOADING
    }
}

// Remove all Chats
export const clearSchools = () => dispatch => {

    // Dispatch an action of type CHATS_LOADING to indicate that chats are being cleared
    dispatch(setSchoolsLoading());

    // Dispatch an action of type CLEAR_CHATS to remove all chats from the state
    dispatch({
        type: CLEAR_SCHOOLS
    });

}

// Remove detail school
export const clearSchool = () => dispatch => {

    // Dispatch an action to indicate that ___ are being cleared
    dispatch(setSchoolLoading());

    // Dispatch an action to remove all ___ from the state
    dispatch({
        type: CLEAR_SCHOOL
    });

}