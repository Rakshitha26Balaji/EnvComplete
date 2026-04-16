import {combineReducers} from 'redux';
import FireFormReducer from './FireFormReducer';
import MROTDataSavingReducer from './MROTDataSavingReducer';
import AuthUserReducer from './AuthUserReducer';

 const rootReducer=combineReducers({
    MROTDataSavingReducer:MROTDataSavingReducer,
    FireFormReducer:FireFormReducer,
    AuthUserReducer:AuthUserReducer,
});

export default rootReducer;