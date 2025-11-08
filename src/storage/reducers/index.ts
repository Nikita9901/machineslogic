import {combineReducers} from 'redux';
import machineReducer from "./machineReducer.ts";
import machineObjectReducer from "./machineObjectReducer.ts";

export default combineReducers({
    machineReducer,
    machineObjectReducer
});