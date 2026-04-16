
import React, { useEffect, useState } from "react";
import CustomHeader from '../Headerbk/CustomHeader';
import { config } from '../../config/auth_config';
import {
  CardActions,
  CardContent,
  CardHeader,
  inputLabelClasses,
} from "@mui/material";
import { Card, Container, DialogContentText } from '@mui/material';
import Dialog from '@mui/material/Dialog';

import {
  Box, Button, Grid, MenuItem,
  TextField, Typography
} from "@mui/material";
import { Divider, message } from "antd";
import { connect, useDispatch, useSelector } from 'react-redux';
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  DeleteUserProfileData, saveUserProfileData, UpdateUserProfileData
} from "../../Redux/Actions/UserProfileAction";
import axios from 'axios';
import dayjs from 'dayjs';
import authHeader from "../../Services/auth-header";
import TaskAltIcon from '@mui/icons-material/TaskAlt';

var CryptoJS = require("crypto-js");


function createData(id, name, role, admin, description, dateCreated) {

  return { id, name, role, admin, description, dateCreated };
}
const BUTTONCOLOR = [

  {
    "id": 1,
    "color": "white",
    "bgcolor": "green",
    "name": "Edit",
  },
  // {
  //     "id": 2,
  //     "color": "white",
  //     "bgcolor": "red",
  //     "name": "Delete",
  // },

]
function UserProfileDetails(props) {

  const [Bid, SetBid] = React.useState("-1");
  const [Dopen, setDOpen] = React.useState(false);
  // console.log("useruser", user)


  function dataSelection(event) {

    SetBid(event.target.id)
    setDOpen(true);

  }
  const UserProfileData = useSelector(
    (state) => state.MROTDataSavingReducer.UserProfileData
  );

  const [recallStatus, setrecallStatus] = React.useState(false)

  const recall = (recallstatus) => {
    setrecallStatus(recallstatus)
  }


  const user = JSON.parse(localStorage.getItem("user"));



  // if (user == null) {


  //   let createduser = {

  //     userid: 'B001',
  //     username: 'Lynx',
  //     userrole: 'Admin'

  //   }
  //   user = createduser



  // }
  const handleCloseDialog = () => {
    setDOpen(false);
  };
  return (
    <>
      <CustomHeader
        header={"MROT: User Profile "}
        path={props.path}
      />
      <Box sx={{ bgcolor: 'background.paper', width: "100%" }}>
        <Container>

        <Card style={{ height: "16rem" }}>
                        <h2
                          style={{
                            color: "white",
                            textAlign: "center",
                            backgroundColor: "Highlight",
                            marginTop:'1rem'
                          }}
                        >
                          User Details
                        </h2>
                        

            <div style={{ textAlign: "center", marginTop: '1rem', marginBottom: '1rem' }}>

              <label style={{ fontSize: "1.1rem", color: 'brown', paddingRight: "0.3rem", fontWeight: 'bolder' }}>

                User ID:

              </label>

              <label style={{ fontSize: "1.1rem", color: 'black' }}>

                {user == null ? "B001" : user.id}

              </label>
              <br></br>

              <label style={{ fontSize: "1.1rem", color: 'brown', paddingRight: "0.3rem", paddingLeft: "1.3rem", fontWeight: 'bolder' }}>

                User Name:

              </label>
              <label style={{ fontSize: "1.1rem", color: 'black' }}>

                {user == null ? "Lynx" : user.username}

              </label>
              <br></br>

            {/* </div>

            <div style={{ textAlign: "center", marginTop: '1rem', marginBottom: '1rem', marginLeft: '-1.5rem' }}> */}

              <label style={{ fontSize: "1.1rem", color: 'brown', paddingRight: "0.3rem", fontWeight: 'bolder' }}>

                User Role:

              </label>

              <label style={{ fontSize: "1.1rem", color: 'black' }}>

                {user == null ? "Administrator" : user.userRole}

              </label>
              <br></br>

              <label style={{ fontSize: "1.1rem", color: 'brown', paddingRight: "0.3rem", paddingLeft: "1.3rem", fontWeight: 'bolder' }}>

                Admin Access :

              </label>
              <label style={{ fontSize: "1.1rem", color: 'black' }}>

                {user == null ? "No" : user.admin}

              </label>

            </div>
            <hr></hr>
            <Container>
              <Grid
                direction="row"
                alignItems="center"
                justifyContent="center"
                style={{ display: "flex", paddingTop: "1rem", paddingBottom: "1rem" }}
              >
                {BUTTONCOLOR.map((item) => (
                  <>
                    <div style={{ paddingLeft: "1rem" }}>
                      <Button
                        variant="contained"

                        key={item.id}
                        id={item.id}
                        name={item.name}
                        style={{
                          color: Bid == item.id ? "white" : item.color,
                          backgroundColor: Bid == item.id ? item.bgcolor : item.bgcolor,
                          alignSelf: "center",
                          height: "3rem",
                          fontWeight: 'bolder'
                        }}
                        onClick={dataSelection}
                      >
                        {item.name}
                      </Button>
                    </div>
                  </>
                ))}
              </Grid>
            </Container>
          </Card>
        </Container>
      </Box>
      <Dialog
        open={Dopen}
        onClose={handleCloseDialog}
        maxWidth

      >
      
          < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
            <div>
            <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>Update Profile Details</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>

          </div>
          <EditProfileForm></EditProfileForm>
      </Dialog>

    </>
  )
}
// *****************************************NEW EDIT OPTION IN DIALOG***********************************************

function EditProfileForm() {

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm();

  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  const [message, setmessage] = useState("");

  var API2 = '/updateuser';
  //var baseURL = "http://192.168.0.20:8081" + API2
  var baseURL = "http://127.0.0.1:8081" + API2
  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        baseURL = configDetails.project[0].ServerIP[0].NodeServerIP + API2
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }


  const user = JSON.parse(localStorage.getItem("user"));

  console.log("user",user)

  const onSubmit = async (formData) => {


    var TodayDate = dayjs(new Date());
    let NewTodayDate = TodayDate.format('DD-MM-YYYY ');


    if (formData?.password === formData?.confirmpassword) {
      let data = {
        "id": formData["id"],
        "name": formData["name"],
        "role": user.userRole,
        "admin": user.admin,
        "description": user.description,




      }

      var cipherpassword = CryptoJS.AES.encrypt(JSON.stringify(formData["password"]), config.secret).toString();
    

      data.password = cipherpassword


      if (data.id != undefined && data.password != undefined) {
        var successStatus = 0;
        //console.log("updateuser in Action", data,{ headers: authHeader() });
        axios
          .put(baseURL, { data: data }, { headers: authHeader() })
          .then((response) => {
            console.log("updateuser Success ", response);
            successStatus = 1;
            setmessage("Data Updated Successfully")
            alert("Data Updated Successfully");
            // dispatch(getUpdateProfileStatus(response.data.message));
          })
          .catch(function (error) {
            successStatus = 0;
            //dispatch(getUpdateProfileStatus("Not Updated Successfully"));
            console.log("updateuser error", error);
          });
      }

    }
    else {
      alert("Password did not match");
    }

  };

  return (

    <>
      <Container>
        <form onSubmit={handleSubmit(onSubmit)} style={{ paddingTop: "1rem", }}>
          <center>
            <Box sx={{ flexGrow: 1, borderColor: "red",width:'30rem' }} >

              <Grid container spacing={2}>
                <Grid item xs={12} md={12} style={{
                
                  "paddingRight": "0.5rem",
                  "paddingLeft": "0.5rem",
                  "paddingBottom": "0.5rem",
                  "paddingTop": "0.5rem"

                }}>


                  <Typography style={{ color: "blue" }}>User Id</Typography>
                  <TextField
                    style={{ backgroundColor: "lightyellow" }}
                    name="User ID"
                    size="small"
                    defaultValue={user == null ? "B001" : user.id}

                    InputLabelProps={{
                      style: { color: "black" },
                    }}

                    {...register("id", {
                      required: "id is Required",

                      pattern: {
                        value: /^[A-Z a-z ][0-9]+$/i,
                        message: "Enter Valid id (first text then number) ",
                      },
                    })}
                    type="text"
                    required

                    helperText={
                      Object.keys(errors).length === 0
                        ? ""
                        : Object.keys(errors).includes("id")
                          ? errors.id.message
                            ? errors.id.message
                            : ""
                          : ""
                    }
                    error={
                      Object.keys(errors).length == 0
                        ? false
                        : Object.keys(errors).includes("id")
                          ? errors.id.message
                            ? true
                            : false
                          : false
                    }
                    onKeyUp={() => {
                      trigger("id");
                    }}

                  />



                </Grid>
                <Grid item xs={12} md={12} style={{
                 
                  "paddingRight": "0.5rem",
                  "paddingLeft": "0.5rem",
                  "paddingBottom": "0.5rem",
                  "paddingTop": "0.5rem"

                }}>


                  <Typography style={{ color: "blue" }}>User Name</Typography>
                  <TextField
                    style={{ backgroundColor: "lightyellow" }}
                    name="User Name"
                    size="small"
                    defaultValue={user == null ? "Lynx" : user.username}

                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    onKeyUp={() => {
                      trigger("name");
                    }}

                    {...register("name", {
                      required: "Name is Required",

                      pattern: {
                        value: /^[A-Z a-z ]+$/i,
                        message: "Enter Valid Name ",
                      },
                    })}

                    helperText={
                      Object.keys(errors).length == 0
                        ? ""
                        : Object.keys(errors).includes("name")
                          ? errors.name.message
                            ? errors.name.message
                            : ""
                          : ""
                    }

                    error={
                      Object.keys(errors).length == 0
                        ? false
                        : Object.keys(errors).includes("name")
                          ? errors.name.message
                            ? true
                            : false
                          : false
                    }

                  />


                </Grid>

                <Grid item xs={12} md={12} style={{
                  
                  "paddingRight": "0.5rem",
                  "paddingLeft": "0.5rem",
                  "paddingBottom": "0.5rem",
                  "paddingTop": "0.5rem"

                }}>


                  <Typography style={{ color: "blue" }}>User Password</Typography>
                  <TextField
                    type="password"
                    name="Password"
                    {...register('password', {

                      required: "true",
                      required: "Please Enter Password",

                    })}
                    size="small"

                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    onKeyUp={() => {
                      trigger("password");
                    }}
                    style={{ backgroundColor: "lightyellow", }}

                    helperText={
                      Object.keys(errors).length == 0
                        ? ""
                        : Object.keys(errors).includes("password")
                          ? errors.password.message
                            ? errors.password.message
                            : ""
                          : ""
                    }
                    error={
                      Object.keys(errors).length == 0
                        ? false
                        : Object.keys(errors).includes("password")
                          ? errors.password.message
                            ? true
                            : false
                          : false
                    }
                    {...register("password", {
                      required: "password is Required",

                      pattern: {
                        value:
                          /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/i,
                        message:
                          "Enter Valid Password (Must contain at least one number,uppercase,special chareacter and lowercase letter, and at least 8 or more characters..like @Belbangalore123) ",
                      },
                    })}

                  />

                </Grid>
                <Grid item xs={12} md={12} style={{
       
                  "paddingRight": "0.5rem",
                  "paddingLeft": "0.5rem",
                  "paddingBottom": "0.5rem",
                  "paddingTop": "0.5rem"

                }}>
                  <Typography style={{ color: "blue" }}>Confirm Password</Typography>
                  <TextField
                    type="password"
                    name="Confirm Password"
                    {...register('confirmpassword', {

                      required: "true",
                      required: "Please Confirm Password",

                    })}
                    size="small"

                    style={{ backgroundColor: "lightyellow", }}

                    helperText={
                      Object.keys(errors).length == 0
                        ? ""
                        : Object.keys(errors).includes("confirmpassword")
                          ? errors.confirmpassword.message
                            ? errors.confirmpassword.message
                            : ""
                          : ""
                    }
                    error={
                      Object.keys(errors).length == 0
                        ? false
                        : Object.keys(errors).includes("confirmpassword")
                          ? errors.confirmpassword.message
                            ? true
                            : false
                          : false
                    }
                    {...register("confirmpassword", {
                      required: "confirmpassword is Required",

                      pattern: {
                        value:
                          /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/i,
                        message:
                          "Enter Valid Password (Must contain at least one number,uppercase,special chareacter and lowercase letter, and at least 8 or more characters..like @Belbangalore123) ",
                      },
                    })}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}

                    onKeyUp={() => {
                      trigger("confirmpassword");
                    }}
                  />

                </Grid>

              </Grid>
            </Box>
          </center>
          <div style={{ textAlign: "center", paddingBottom: "1rem", paddingTop: "1rem" }}>
            <Button type="submit" style={{ color: "white", backgroundColor: "#107050", width: "1.0rem" }}><TaskAltIcon></TaskAltIcon></Button>
            {message}
          </div>
        </form>
      </Container>


    </>
  );
}










export default UserProfileDetails;
