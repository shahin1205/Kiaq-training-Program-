import {configureStore} from '@reduxjs/toolkit'
import UsersliceReducer from "./Userslice"
export const Store=configureStore({
    reducer:{
        users:UsersliceReducer,
    }
})