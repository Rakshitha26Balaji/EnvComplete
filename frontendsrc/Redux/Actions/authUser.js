import {
  
    LOGIN_SUCCESS,
    LOGIN_FAIL,
    LOGOUT,
    SET_MESSAGE,
  } from "./types";
  import AuthService from "../../Services/auth.service";
 
  export const login = (userID, password,ServerIP, company, sbu, subdivision) => (dispatch) => {
    return AuthService.login(userID, password,ServerIP, company, sbu, subdivision).then(
      (data) => {
        if(data!=undefined)
        {
       
          dispatch({
            type: LOGIN_SUCCESS,
            // payload: { user: data },
            payload: data,
      
      
        })  };
        return Promise.resolve();
      },
      (error) => {
        
        const message =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString();

        //console.log("loginloginloginlogin",message)
        dispatch({
          type: LOGIN_FAIL,
          payload: null,
        });
        dispatch({
          type: SET_MESSAGE,
          payload: message +" (Server is not Running)",
        });
        return Promise.reject();
      }
    );
  };
  export const logout = (userID,ServerIP) => (dispatch) => {

   
    AuthService.logout(userID,ServerIP);
    dispatch({
      type: LOGOUT,
      payload: null,
    });


   
  };
  