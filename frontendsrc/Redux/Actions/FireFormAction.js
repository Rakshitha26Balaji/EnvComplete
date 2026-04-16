import axios from "axios";
import * as actions from "./types";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";


export const sendFireFormData = (data, ServerIP, SpareType,DATAID) => dispatch => {

  // console.log("gdssssssssssssssssssss",data);

  dispatch(getFireFormSubmitStatus(null))
  var successStatus = 0;

  // console.log("sendFireFormData", data);

  if (data) {
    axios
      .post(`${ServerIP}/fireform`, { data })
      .then((response) => {

        successStatus = 1;

        dispatch(getFireFormSubmitStatus(response.data.message))

        alert("Submitted Successfully")

      })
      .catch(function (error) {
        successStatus = 0;
        dispatch(getFireFormSubmitStatus("Not Submitted Successfully"))
        alert("Not Submitted Successfully")


      });
  }


  if (SpareType === "OBS") {
    // console.log("DATAID[0].ID",DATAID[0].ID)
    let data = {
      "ID":DATAID[0].ID,
      "Cabinet":'Repair',
      "QtyOwnShip":"0",
      "QtyLandedForRepair":"1",
    }
    // console.log("data",data)
    axios
      .put(`${ServerIP}/UpdateDefaultRepairSparesDataOBS`,  data )
      .then((response) => {
        // console.log("PPPPPPPPP",response.body) 
        alert(response.data.message)


      })
      .catch(function (error) {

        //alert(error)
      });
  }


  else if (SpareType === "BD") {
    let data = {
      // "ID": SerialNumber
     "ID": DATAID[0].ID

    }

    axios
      .delete(`${ServerIP}/DeleteSparesBD`, { data })
      .then((response) => {

        alert(response.data.message)


      })
      .catch(function (error) {

        //alert(error)
      });

  }


};


export const getFireFormSubmitStatus = (data) => {
  // console.log("data in Action",data)

  return {
    type: actions.FIREFORM_SUBMIT_STATUS,
    payload: data,
  };

};

export const setFireForm = (data) => {
  //console.log("data in Action",data)

  return {
    type: actions.GET_ALL_FIREFORMDATA,
    payload: data,
  };

};



export const GetFireFormData = (data, ServerIP) => dispatch => {




  axios
    .get(`${ServerIP}/fireform`)
    .then((response) => {
      // console.log("Get Fire DAta", response);

      dispatch(setFireForm(response.data))

    })
    .catch(function (error) {

      dispatch(setFireForm([]))
      //console.log("saveUserProfileData error", error);

    });



};