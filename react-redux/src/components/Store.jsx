import { configureStore } from '@reduxjs/toolkit';
import userReducer from './Userslice';

const store = configureStore({
    reducer: {
        Allusers: userReducer,
    },
    devTools: true,

    
});

export default store;