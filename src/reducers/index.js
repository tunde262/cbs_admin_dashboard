import { combineReducers } from 'redux';

import alert from './alertReducer';
import auth from './authReducer';
import nav from './navReducer';
import school from './schoolReducer';
import chat from './chatReducer';
import post from './postReducer';
import search from './searchReducer';

export default combineReducers({
    
    alert,
    auth,
    nav,
    school,
    chat,
    post,
    search
});