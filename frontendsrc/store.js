import {configureStore} from '@reduxjs/toolkit';
import thunk from "redux-thunk";
import {applyMiddleware} from 'redux'
import rootReducer from "./Redux/Reducers/index";
// const middleware = [thunk];

// const enhance = applyMiddleware(thunk);
const store=configureStore({
    reducer: rootReducer,
    middleware: [thunk],
    // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk)
  })

// configureStore({
//     reducer: rootReducer,
//     middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(thunk)
//   })

export default store;




// import rootReducer from "./reducers";

// const initialState = {};

// const middleware = [thunk];

// // redux devtools extension
// const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// const store = createStore(
//   rootReducer,
//   initialState,
//   composeEnhancers(applyMiddleware(...middleware))
// );

// export default store;