import axios from "axios";
import { useNavigate } from "react-router";
import authHeader from "../../Services/auth-header";
import * as actions from "./types";
import { useDispatch, useSelector } from "react-redux";
// var ServerIP = "http://127.0.0.1:8081";
//var ServerIP = "http://192.168.0.20:8081";



export const saveUserProfileData = (data,ServerIP) => (dispatch) => {

 
  // commented this code because if keep config file we r not able to create users

  dispatch(getSubmitStatus(""));
  var successStatus = 0;
  //console.log("saveUserProfileData", data,{ headers: authHeader() });
  if (data) {
    axios
      .post(`${ServerIP}/user`, { data }  , { headers: authHeader() })
      .then((response) => {
       // //console.log("saveUserProfileData in Action", response.status);

        successStatus = 1;
        dispatch(getSubmitStatus(response.data.message));
      })
      .catch(function (error) {
        successStatus = 0;
        if (error.response.status == 401 || error.response.status == 403) {
          // navigate("/Not_Authorized")
          alert("UnAuthorized");
          dispatch(getSubmitStatus("You are Unauthorized"));
        } else {
          dispatch(getSubmitStatus("Not Submitted Successfully"));
        }
        //console.log("saveUserProfileData error", error);
      });
  }

  // return {
  //   type:'',
  //   payload: successStatus,
  // };
};

export const getUserProfileData = (data) => {
  return {
    type: actions.USER_PROFILE_GETDATA,
    payload: data,
  };
};

export const getSubmitStatus = (data) => {
  return {
    type: actions.PROFILE_SUBMIT_STATUS,
    payload: data,
  };
};

export const getUpdateProfileStatus = (data) => {
  return {
    type: actions.PROFILE_UPDATE_STATUS,
    payload: data,
  };
};
export const getDeleteProfileStatus = (data) => {
  return {
    type: actions.PROFILE_DELETE_STATUS,
    payload: data,
  };
};

export const UpdateUserProfileData = (data,ServerIP) => (dispatch) => {
  //console.log("UpdateUserProfileData in dispatch", data);
  
 
  if (data.id != undefined && data.password != undefined) {
    var successStatus = 0;
    //console.log("updateuser in Action", data,{ headers: authHeader() });
    axios
      .put(`${ServerIP}/updateuser`, {data:data},{ headers: authHeader()  })
      .then((response) => {
        //console.log("updateuser Success ", response);
        successStatus = 1;
        dispatch(getUpdateProfileStatus(response.data.message));
      })
      .catch(function (error) {
        successStatus = 0;
        dispatch(getUpdateProfileStatus("Not Updated Successfully"));
        //console.log("updateuser error", error);
      });
  }
};

export const DeleteUserProfileData = (data,ServerIP) => (dispatch) => {

 


  if (data.length > 0) {
    var successStatus = 0;
    // console.log("updateuser in Action", data);
    axios
      .delete(`${ServerIP}/deleteuser`, { headers: authHeader() , data :data })
      .then((response) => {
        //console.log("updateuser Success ", response);
        successStatus = 1;
        dispatch(getDeleteProfileStatus(response.data.message));
      })
      .catch(function (error) {
        successStatus = 0;
        dispatch(getDeleteProfileStatus("Not Deleted Successfully"));
        //console.log("updateuser error", error);
      });
  }


};
