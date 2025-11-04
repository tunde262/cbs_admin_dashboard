import { db, auth } from '../config/firebase-config';
import { collection, getDocs, getDoc, addDoc, updateDoc, doc, setDoc, deleteDoc, query, where, orderBy, serverTimestamp, limit, increment } from 'firebase/firestore';
import { setAlert } from './alertActions';

import {  
    GET_RECENT_SEARCHES,
    GET_POPULAR_SEARCHES,
    SEARCHES_ERROR,
    CLEAR_POPULAR_SEARCHES,
    POPULAR_SEARCHES_LOADING,
    CLEAR_RECENT_SEARCHES,
    DELETE_RECENT_SEARCH,
    RECENT_SEARCHES_LOADING
} from './types';

// Reference to the "searches" collection in Firestore
const searchCollectionRef = collection(db, "searches");

// Get top 14 popular searches
export const getPopularSearches = () => async dispatch => {
 
    console.log('GETTING POPULAR SEARCHES');
    try {
        console.log('QUERYING MOST VIEWED SEARCHES');

        // Create a query to retrieve posts where the user ID matches the provided ID, ordered by creation date in descending order
        const q = query(searchCollectionRef, orderBy('total_views', 'desc'), limit(14));

        // Execute the query and retrieve the query snapshot
        const querySnapshot = await getDocs(q);

        // Map through the document snapshots in the query snapshot and extract the data and ID for each post
        const popularSearches = querySnapshot.docs.map((doc) => ({...doc.data(), _id: doc.id}));

        // Dispatch an action of type GET_POPULAR_SEARCHES with the user posts as the payload
        dispatch({
            type: GET_POPULAR_SEARCHES,
            payload: popularSearches
        });
    } catch (err) {
        console.log('ERROR!!!')
        console.log(err)

        // Dispatch an action of type GET_POPULAR_SEARCHES with an empty array as the payload in case of an error
        dispatch({
            type: GET_POPULAR_SEARCHES,
            payload: []
        })
    }
};