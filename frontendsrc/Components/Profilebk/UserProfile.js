import {
  Box, Button, Grid, MenuItem,
  TextField, Typography
} from "@mui/material";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Container } from "@mui/system";
import React, { useEffect, useState } from "react";
// import "../../SchoolMainpage/mainPage.css";
// import { SchoolNameForDrawer } from "../SchoolInfoZoneNext/SchoolsNameForDrawer";
import { useForm } from "react-hook-form";
import { connect, useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { config } from '../../config/auth_config';
// import MUIDataTable from "mui-datatables";
import {
  DeleteUserProfileData, saveUserProfileData, UpdateUserProfileData
} from "../../Redux/Actions/UserProfileAction";



function createData(id, name, role, admin, description, dateCreated) {

  return { id, name, role, admin, description, dateCreated };
}

// const TableRowsData = [
//   createData(
//     564897,
//     "Shyam Kishore",
//     "TCC",
//     "bd.pdf",
//     "Page Number 5 changed decription to load",
//     "21-11-2022"
//   ),
// ];
var CryptoJS = require("crypto-js");
//const UserRole = ["System Operator", "System Maintainer", "Sailer", "Officer"];
const UserRole = ["System Operator", "System Maintainer","System Supervisor","System Officer","Administrator"];
// {console.log(UserRole)}
const AdminRole = ["Yes", "No"];
// ********************************************************************************CREATE USER PROFILE******************************************************************************************
function UserProfile(props) {
  // const [school, setSchool] = useState(SchoolNameForDrawer[0].schoolName);
  const [message, setmessage] = useState("");
  const [formData, SetformData] = useState([]);
  const [userData, SetUserData] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const UserProfileData = useSelector(
    (state) => state.MROTDataSavingReducer.UserProfileData
  );


  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)

  //var ServerIP = "http://192.168.0.20:8081";
  var ServerIP = "http://127.0.0.1:8081";

  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        ServerIP=configDetails.project[0].ServerIP[0].NodeServerIP
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        //console.log("configDetails from Fireform Get",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }


  var AdminData="No"
  

  useEffect(() => {
    SetUserData(UserProfileData);
  

  }, [UserProfileData]);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    let userExist = 0;
    

    if (data?.password === data?.confirmpassword) {

     
      if(data?.role=="Administrator")
      {
        AdminData="Yes"
      }
      else{

        AdminData="No"
      }

     

      SetformData([
        createData(
          data?.id,
          data?.name,
          data?.role,
          AdminData,
          data?.description,
          new Date().toLocaleDateString()
        ),
      ]);
      delete data.confirmpassword;

      // console.log("Data created", data, userData);
      if (userData.users != undefined) {
        userData.users.map((item, index) => {  
          if (userData.users[index][0] === data?.id) {
            userExist = 1;
            alert("User Already exists", userExist);
            return;
          }
        });
      }

   
      if (userExist == 0) {
       

        var cipherpassword = CryptoJS.AES.encrypt(JSON.stringify(data.password), config.secret).toString();
         data.password=cipherpassword
         data.admin=AdminData
          // console.log('Encrypt Data -',cipherpassword,data)
         let status = dispatch(saveUserProfileData(data,ServerIP));
       
       
        // console.log("dispatch(saveUserProfileData(data));", props.status);
        setmessage(props.status)
        reset()
        props.recall(true)

        //console.log("Submitted ")
      }
    } else {
      alert("Password did not match");
    }
  };

  
useEffect(()=>{
  setmessage(props.status)
},[props.status])

  useEffect(() => {
    window.setTimeout(() => {
      setmessage("");

    }, 10000);
  }, [message]);

  useEffect(()=>{
    setmessage("");
  },[])

  return (
    <>
      <Container style={{ paddingBottom: "10rem" }}>
        <br></br>
        {/* {console.log("In create ", props.updatestatus)} */}
        <fieldset>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box
              style={{
                marginTop: "10px",
                marginBottom: "10px",
                marginRight: "10px",
                marginLeft: "10px",
              }}
            >
              <Typography
                style={{
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  fontWeight: "bold",
                  color: "#000",
                  fontSize: "1.4rem",
                  textSizeAdjust: "auto",
                  textAlign: "center",
                  backgroundColor: "#faf3f0",
                }}
              >
                User Profile Creation Form
              </Typography>

              <Grid
                container
                spacing={2}
                style={{ paddingTop: "20px", paddingBottom: "50px" ,paddingLeft:"70px" }}
              >
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6} >
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        label="User ID"
                        placeholder="User ID"
                        helperText={
                          Object.keys(errors).length == 0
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
                        {...register("id", {
                          required: "id is Required",

                          pattern: {
                            value: /^[A-Z a-z ][0-9]+$/i,
                            message: "Enter Valid id (first text then number) ",
                          },
                        })}
                        type="text"
                      
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("id");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                      ></TextField>
                    </Grid>


                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        label="User Password"
                        placeholder="User Password"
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
                        type="password"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("password");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "red" },
                        }}
                      ></TextField>
                    </Grid>

                 

                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        defaultValue={UserRole[1]}
                        label="User Role"
                        placeholder="User Role"
                        
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("role")
                            ? errors.role.message
                              ? errors.role.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes("role")
                            ? errors.role.message
                              ? true
                              : false
                            : false
                        }
                        {...register("role", {
                          required: "role is Required",

                          pattern: {
                            value: /^[A-Z a-z ]+$/i,
                            message: "Enter Valid role ",
                          },
                        })}
                        type="text"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("role");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                        select
                        
                      >
                        {UserRole.map((option, index) => (
                          
                          <MenuItem key={option} value={option} >
                            
                            {option}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      
                    </Grid>

                    {/* <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
              

                      <TextField
                        fullWidth
                        value={AdminData}
                        label="Admin"
                        placeholder="Admin"
                  
                        InputProps={{
                          readOnly: true,
                          disableUnderline: true,
                          disabled: true,
                        }}
                    
                      >
                            
                      </TextField>
                    </Grid> */}
                  </Grid>
                </Grid>
                
                <Grid container item xs={12} sm={6} md={6} lg={6} xl={6} >
                  
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        label="User Name"
                        placeholder="User Name"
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
                        {...register("name", {
                          required: "Name is Required",

                          pattern: {
                            value: /^[A-Z a-z ]+$/i,
                            message: "Enter Valid Name ",
                          },
                        })}
                        type="text"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("name");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                      ></TextField>
                    </Grid>
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        label="Confirm Password"
                        placeholder="Confirm Password"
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
                        type="password"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("confirmpassword");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                      ></TextField>
                    </Grid>
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    multiline
                    rows={1}
                    maxRows={40}
                    label="User Description"
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "red" },
                    }}
                    placeholder="Write Something"
                    {...register("description", {
                      required: true,
                      maxLength: 40,
                      pattern: {
                        value: /^[A-Z a-z 0-9]+$/i,
                        message: "Enter Valid description",
                      },
                    })}
                  >
                    Write Something
                  </TextField>
                  </Grid>
                </Grid>


              </Grid>
                  <center >
                  <Button
                    className="FEED_BTN"
                    size="medium"
                    type="submit"
                    variant="contained"
                    color="success"
                    style={{width:'10rem'}}
                  
                    
                  >
                    Create User
                  </Button>

                  </center>

                  {message}
                {/* {  console.log("Message in Create profile",message)} */}
     
            </Box>
          </form>
        </fieldset>

        {/* <UserProfileCustomizedTables data={UserProfileData} /> */}
      </Container>
    </>
  );
}
// *********************************************************************GET ALL USER PROFILE *******************************************************************************************************
export function UserProfileCustomizedTables(props) {
  const [rows, setRows] = useState([]);

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  // console.log("props.data.ProfileData before Update", props.data.users);




  useEffect(() => {
    if (props.data.users != undefined) {
      let ProfileHeaders = props.data.users[0];
      let localprofiledata = [...props.data.users];
      localprofiledata.shift();
      let profileData = localprofiledata;

      let finalProfileData = [];

      profileData.map((item) => {
        let object = {};
        ProfileHeaders.map((element, index) => {
          //console.log("element",element)
          object[element] = item[index];
          //   return { element: item[index]}
        });
        finalProfileData.push(object);
        //console.log("object",object)
      });

      setRows(finalProfileData);
    }

    // console.log("props.data.ProfileData After Update", props.data.ProfileData);
  }, [props.data.ProfileData]);

  return (
    <>
      {/* {console.log("rows", rows)} */}
      <Typography
        style={{
          textOverflow: "ellipsis",
          overflow: "hidden",
          whiteSpace: "nowrap",
          fontWeight: "bold",
          color: "#000",
          fontSize: "1.4rem",
          textSizeAdjust: "auto",
          textAlign: "center",
          backgroundColor: "lavender",
        }}
      >
        User Profile Created List
      </Typography>
      <TableContainer component={Paper}>
        <Table aria-label="customized table">
          <TableHead>
            <TableRow>
              <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }}>User Id</TableCell>
              <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }} align="left">User Name </TableCell>
              <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }} align="left">User Role</TableCell>
              <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }} align="left">Admin</TableCell>
              <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }} align="left">Description</TableCell>
              {/* <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }} align="left">Created date</TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows?.map((row, index) => (
              <TableRow key={row.id}>
                <TableCell component="th" scope="row">
                  {row.id}
                </TableCell>
                <TableCell style={{fontSize:'14px'}} align="left">{row.name}</TableCell>
                <TableCell style={{fontSize:'14px'}} align="left">{row.role}</TableCell>
                <TableCell style={{fontSize:'14px'}} align="left">{row.admin}</TableCell>
                <TableCell style={{fontSize:'14px'}} align="left">
                  {row.description}
                </TableCell>
                <TableCell align="left">
                  {row.dateCreated}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}


// *************************************************************UPDATE USER PROFILE*****************************************************************************************************
export function UpdateProfile(props) {
  // console.log("props", props);

  const [message, setmessage] = useState("");
  const [formData, SetformData] = useState([]);
  const [userData, SetUserData] = useState([]);

  const [objData, setobjData] = useState([]);
  const [UserId, setUserID] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const UserProfileData = useSelector(
    (state) => state.MROTDataSavingReducer.UserProfileData
  );

  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)

  //var ServerIP = "http://192.168.0.20:8081";
  var ServerIP = "http://127.0.0.1:8081";

  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        ServerIP=configDetails.project[0].ServerIP[0].NodeServerIP
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        //console.log("configDetails from Fireform Get",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }
 
  useEffect(() => {
    window.setTimeout(() => {
      setmessage("");

    }, 10000);
  }, [message]);

  useEffect(() => {
    SetUserData(UserProfileData);
  }, [UserProfileData]);

  
  useEffect(() => {
    // console.log("userData in Update Profile", UserProfileData);
    if(UserProfileData.users!=undefined){
      let ProfileHeaders = UserProfileData.users[0];
      let localprofiledata = [...UserProfileData.users];
      localprofiledata.shift();
      let profileData = localprofiledata;
  
      let finalProfileData = [];
  
      profileData.map((item) => {
        let object = {};
        ProfileHeaders.map((element, index) => {
          //console.log("element",element)
          object[element] = item[index];
          //   return { element: item[index]}
        });
        finalProfileData.push(object);
        //console.log("object",object)
      });
      setobjData(finalProfileData);
      // console.log("finalProfileData", finalProfileData);
  
      if (finalProfileData.length > 0) {
        let userID = [];
        finalProfileData.map((item) => {
          userID.push(item.id);
        });
        setUserID(userID);
        // console.log("UserID", userID);
      }
    }
   
  }, [userData]);

  const [formDataError, setFormDataError] = useState({});
  const [userDetails, setuserDetails] = useState([]);
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm();
  const handleError = (errors) => {
    // console.log("Errors in Update Form", errors);
    let data = userDetails;
    for (let key in data) {
      if (data[key] == "") {
        data[key] = formDataError[key];
      }
    }

    // props.data(data);

    // props.geterrors(errors);
  };
  const onSubmit = (data) => {
    let userExist = 0;

    if (data?.password === data?.confirmpassword) {
      // console.log("Update Form Data password", data);
      
      SetformData([
        createData(
          data?.id,
          data?.name,
          data?.role,
          data?.admin,
          data?.description,
          new Date().toLocaleDateString()
        ),
      ]);

      var cipherpassword = CryptoJS.AES.encrypt(JSON.stringify(data.password), config.secret).toString();
      data.password=cipherpassword

      dispatch(UpdateUserProfileData(data,ServerIP));
      setmessage(props.status)
  
      props.recall(true)
     
    
    } else {
      alert("Password did not match");
    }
  };
  useEffect(()=>{
    setmessage(props.status)
    },[props.status])
    
    useEffect(() => {
    window.setTimeout(() => {
    setmessage("");
    
    }, 10000);
    }, [message]);

    useEffect(()=>{
      setmessage("");
    },[])
  // const getStatus = () => {
  //   if (props.status) {
  //     console.log("Submitted Succesfully", props.status);
  //     setmessage("Submitted Succesfully");
  //     reset();
  //   } else {
  //     setmessage("Submitted not Succesfully Please try Once Again");
  //   }
  // };

  // const handleChange = (event) => {
  //   // setSchool(event.target.value);
  // };

 

  const setUserData = (id) => {
    let userdetails = objData;
    // console.log("UserProfileData", objData);
    let user = {};
    user = userdetails.filter((item) => {
      return item.id == id;
    });

    setuserDetails(user);

    // console.log("User", user);
  };

  // New Code at 9/12/22 to decrypt the password
  const decryptPassword=(ciphertext)=>{
    var bytes = CryptoJS.AES.decrypt(ciphertext, config.secret);
    var decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  // console.log("decryptedData",decryptedData)
    return(decryptedData)
  }
 



  return (
    <fieldset>
      <form onSubmit={handleSubmit(onSubmit, handleError)}>
        <Box
          style={{
            marginTop: "10px",
            marginBottom: "10px",
            marginRight: "10px",
            marginLeft: "10px",
          }}
        >
          <Typography
            style={{
              textOverflow: "ellipsis",
              overflow: "hidden",
              whiteSpace: "nowrap",
              fontWeight: "bold",
              color: "#000",
              fontSize: "1.4rem",
              textSizeAdjust: "auto",
              textAlign: "center",
              backgroundColor: "#faf3f0",
            }}
          >
            User Profile Updation Form
          </Typography>

          <Grid
            container
            spacing={2}
            style={{ paddingTop: "20px", paddingBottom: "50px" }}
          >
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    select
                    label="User ID"
                    placeholder="User ID"
                    helperText={
                      Object.keys(errors).length == 0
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
                    {...register("id", {
                      required: "id is Required",

                      pattern: {
                        value: /^[A-Z a-z ][0-9]+$/i,
                        message: "Enter Valid id (first text then number) ",
                      },
                    })}
                    type="text"
                    required
                    //   helperText={ errors.length > 0
                    //     ? errors.Name.message == ""
                    //       ? ''
                    //       : errors.Name.message
                    //     : false}
                    size="medium"
                    onKeyUp={() => {
                      trigger("id");
                    }}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "green" },
                    }}
                  >
                    {UserId.map((option, index) => (
                      <MenuItem
                        key={option}
                        id={option}
                        value={option}
                        onClick={(e) => setUserData(e.target.id)}
                      >
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
                {/* {console.log(
                  "formData..formDataError",
                  formData,
                  formDataError
                )} */}
                <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    label="User Name"
                    placeholder="User Name"
                    focused
                    onInputCapture={(e) => {
                      SetformData({});
                      let localdata = formDataError;
                      localdata[0] = e.target.value;
                      setFormDataError(localdata);
                    }}
                    value={
                      formDataError[0] == "" || formDataError[0]
                        ? formDataError[0]
                        : userDetails.length
                        ? userDetails[0].name
                        : null
                    }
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
                    {...register("name", {
                      required: "Name is Required",

                      pattern: {
                        value: /^[A-Z a-z ]+$/i,
                        message: "Enter Valid Name ",
                      },
                    })}
                    type="text"
                    required
                    //   helperText={ errors.length > 0
                    //     ? errors.Name.message == ""
                    //       ? ''
                    //       : errors.Name.message
                    //     : false}
                    size="medium"
                    onKeyUp={() => {
                      trigger("name");
                    }}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "green" },
                    }}
                  ></TextField>
                </Grid>

                <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    label="User Password"
                    placeholder="User Password"
                    type="password"
                    onInputCapture={(e) => {
                      SetformData({});
                      let localdata = formDataError;
                      localdata[1] = e.target.value;
                      setFormDataError(localdata);
                    }}
                    focused
                    
                    value={
                      formDataError[1] == "" || formDataError[1]
                        ? formDataError[1]
                        : userDetails.length
                        ? decryptPassword(userDetails[0].password)
                        : null
                    }





                    // value={
                    //   formDataError[1] == "" || formDataError[1]
                    //     ? formDataError[1]
                    //     : userDetails.length
                    //     ? userDetails[0].password
                    //     : null
                    // }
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
               
                    required
                    //   helperText={ errors.length > 0
                    //     ? errors.Name.message == ""
                    //       ? ''
                    //       : errors.Name.message
                    //     : false}
                    size="medium"
                    onKeyUp={() => {
                      trigger("password");
                    }}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "red" },
                    }}
                  ></TextField>
                </Grid>

                <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    placeholder="Confirm Password"
                    onInputCapture={(e) => {
                      SetformData({});
                      let localdata = formDataError;
                      localdata[2] = e.target.value;
                      setFormDataError(localdata);
                    }}
                    focused
                    // value={
                    //   formDataError[2] == "" || formDataError[2]
                    //     ? formDataError[2]
                    //     : userDetails.length
                    //     ? userDetails[0].password
                    //     : null
                    // }
                    value={
                      formDataError[2] == "" || formDataError[2]
                        ? formDataError[2]
                        : userDetails.length
                        ? decryptPassword(userDetails[0].password)
                        : null
                    }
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
                      required: "Plese confirm your Password",

                      pattern: {
                        value:
                          /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/i,
                        message:
                          "Enter Valid Password (Must contain at least one number,uppercase,special character and lowercase letter, and at least 8 or more characters..like @Belbangalore123) ",
                      },
                    })}
                    type="password"
                    required
                    //   helperText={ errors.length > 0
                    //     ? errors.Name.message == ""
                    //       ? ''
                    //       : errors.Name.message
                    //     : false}
                    size="medium"
                    onKeyUp={() => {
                      trigger("confirm password");
                    }}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "green" },
                    }}
                  ></TextField>
                </Grid>

                <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    // defaultValue={UserRole[1]}
                    // onInputCapture={(e) => {
                    //   SetformData({});
                    //   let localdata = formDataError;
                    //   localdata[3] = e.target.value;
                    //   setFormDataError(localdata);
                    // }}

                    focused
                    value={
                      formDataError[3] == "" || formDataError[3]
                        ? formDataError[3]
                        : userDetails.length
                        ? userDetails[0].role
                        : null
                    }
                    label="User Role"
                    placeholder="User Role"
                    helperText={
                      Object.keys(errors).length == 0
                        ? ""
                        : Object.keys(errors).includes("role")
                        ? errors.role.message
                          ? errors.role.message
                          : ""
                        : ""
                    }
                    error={
                      Object.keys(errors).length == 0
                        ? false
                        : Object.keys(errors).includes("role")
                        ? errors.role.message
                          ? true
                          : false
                        : false
                    }
                    {...register("role", {
                      required: "role is Required",

                      pattern: {
                        value: /^[A-Z a-z ]+$/i,
                        message: "Enter Valid role ",
                      },
                    })}
                    type="text"
                    required
                    //   helperText={ errors.length > 0
                    //     ? errors.Name.message == ""
                    //       ? ''
                    //       : errors.Name.message
                    //     : false}
                    size="medium"
                    onKeyUp={() => {
                      trigger("role");
                    }}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "green" },
                    }}
                    select
                  >
                    {UserRole.map((option, index) => (
                      <MenuItem
                        key={option}
                        value={option}
                        id={option}
                        onClick={(e) => {
                          SetformData({});
                          let localdata = formDataError;
                          localdata[3] = e.target.id;
                          setFormDataError(localdata);
                        }}
                      >
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                  <TextField
                    fullWidth
                    // defaultValue={AdminRole[1]}
                    label="Admin"
                    placeholder="Admin"
                    // onInputCapture={(e) => {
                    //   SetformData({});
                    //   let localdata = formDataError;
                    //   localdata[4] = e.target.value;
                    //   setFormDataError(localdata);
                    // }}

                    focused
                    value={
                      formDataError[4] == "" || formDataError[4]
                        ? formDataError[4]
                        : userDetails.length
                        ? userDetails[0].admin
                        : null
                    }
                    helperText={
                      Object.keys(errors).length == 0
                        ? ""
                        : Object.keys(errors).includes("admin")
                        ? errors.admin.message
                          ? errors.admin.message
                          : ""
                        : ""
                    }
                    error={
                      Object.keys(errors).length == 0
                        ? false
                        : Object.keys(errors).includes("admin")
                        ? errors.admin.message
                          ? true
                          : false
                        : false
                    }
                    {...register("admin", {
                      required: "admin role is Required",

                      pattern: {
                        value: /^[A-Z0-9._%+-]{2,}$/i,
                        message: "Enter Valid admin role",
                      },
                    })}
                    type="text"
                    required
                    //   helperText={ errors.length > 0
                    //     ? errors.Name.message == ""
                    //       ? ''
                    //       : errors.Name.message
                    //     : false}
                    size="medium"
                    onKeyUp={() => {
                      trigger("admin");
                    }}
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "green" },
                    }}
                    select
                  >
                    {AdminRole.map((option, index) => (
                      <MenuItem
                        key={option}
                        id={option}
                        value={option}
                        onClick={(e) => {
                          SetformData({});
                          let localdata = formDataError;
                          localdata[4] = e.target.id;
                          setFormDataError(localdata);
                        }}
                      >
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
              <TextField
                fullWidth
                multiline
                rows={4}
                maxRows={40}
                focused
                onInputCapture={(e) => {
                  SetformData({});
                  let localdata = formDataError;
                  localdata[5] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formDataError[5] == "" || formDataError[5]
                    ? formDataError[5]
                    : userDetails.length
                    ? userDetails[0].description
                    : null
                }
                label="User Description"
                InputLabelProps={{
                  style: { color: "black" },
                }}
                InputProps={{
                  style: { color: "red" },
                }}
                placeholder="Write Something"
                {...register("description", {
                  required: true,
                  maxLength: 50,
                  pattern: {
                    value: /^[A-Z a-z 0-9]+$/i,
                    message: "Enter Valid description",
                  },
                })}
              >
                Write Something
              </TextField>
            </Grid>

            <Grid item xs={3} style={{ color: "black" }}>
              <Button
                className="FEED_BTN"
                size="large"
                type="submit"
                variant="contained"
                color="success"
              >
                Update User
              </Button>
              {message}
              {/* {props.status} */}
            </Grid>
          </Grid>
        </Box>
      </form>
    </fieldset>
  );
}
// ********************************************************DELETE PROFILE****************************************************************************************************
export function DeleteUserProfile(props) {
  const [message, setmessage] = useState("");
  const [formData, SetformData] = useState([]);
  const [userData, SetUserData] = useState([]);

  const [objData, setobjData] = useState([]);
  const [UserId, setUserID] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const UserProfileData = useSelector(
    (state) => state.MROTDataSavingReducer.UserProfileData
  );

  // const status = useSelector(
  //   (state) => state.MROTDataSavingReducer.submitStatus
  // );

  //console.log("UserProfileData in userProfile", UserProfileData);

  useEffect(() => {
    if(UserProfileData.length>0){
      SetUserData(UserProfileData);
    }
   
  }, [UserProfileData]);


  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)

  //var ServerIP = "http://192.168.0.20:8081";
  var ServerIP = "http://127.0.0.1:8081";

  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        ServerIP=configDetails.project[0].ServerIP[0].NodeServerIP
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        //console.log("configDetails from Fireform Get",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }


  
  // useEffect(() => {
  //   if (props.status != null) {
  //     getStatus();
  //   } else {
  //     setmessage("");
  //   }
  // }, [props.status]);
  useEffect(() => {
    
    if(UserProfileData.users!=undefined){
    let ProfileHeaders = UserProfileData.users[0];
    let localprofiledata = [...UserProfileData.users];
    localprofiledata.shift();
    let profileData = localprofiledata;

  

    let finalProfileData = [];

    profileData.map((item) => {
      let object = {};
      ProfileHeaders.map((element, index) => {
        //console.log("element",element)
        object[element] = item[index];
        //   return { element: item[index]}
      });
      finalProfileData.push(object);
      //console.log("object",object)
    });
    setobjData(finalProfileData);
     //console.log("finalProfileData", finalProfileData);

    if (finalProfileData.length > 0) {
      let userID = [];
      finalProfileData.map((item) => {
      userID.push(item.id);
      });
      setUserID(userID);
      // console.log("UserID", userID);
    }
    }
    
   
  }, [userData]);

  const [formDataError, setFormDataError] = useState({});
  const [userDetails, setuserDetails] = useState([]);

  const setUserData = (id) => {
    let userdetails = objData;
    //console.log("UserProfileData", objData);
    let user = {};
    user = userdetails.filter((item) => {
      return item.id == id;
    });

    //console.log("UserProfileData", user);
    setuserDetails(user);

    // console.log("User", user);
  };

  const deleteData = () => {
    // console.log("user Details", userDetails);
    dispatch(DeleteUserProfileData(userDetails,ServerIP));
    setmessage(props.status)
  
    props.recall(true)
  };

  
  
useEffect(()=>{
setmessage(props.status)
},[props.status])

useEffect(() => {
window.setTimeout(() => {
setmessage("");

}, 10000);
}, [message]);
useEffect(()=>{
  setmessage("");
},[])


  return (
    <fieldset>
      <Box
        style={{
          marginTop: "10px",
          marginBottom: "10px",
          marginRight: "10px",
          marginLeft: "10px",
        }}
      >
        <Typography
          style={{
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
            fontWeight: "bold",
            color: "#000",
            fontSize: "1.4rem",
            textSizeAdjust: "auto",
            textAlign: "center",
            backgroundColor: "#faf3f0",
          }}
        >
          User Profile Deletion Form
        </Typography>

        <Grid
          container
          spacing={2}
          style={{ paddingTop: "20px", paddingBottom: "50px" }}
        >
          <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                <TextField
                  fullWidth
                  select
                  label="User ID"
                  placeholder="User ID"
                  focused
                  type="text"
                  required
                  size="medium"
                  InputLabelProps={{
                    style: { color: "black" },
                  }}
                  InputProps={{
                    style: { color: "green" },
                  }}
                >
                  {UserId.map((option, index) => (
                    <MenuItem
                      key={option}
                      id={option}
                      value={option}
                      onClick={(e) => setUserData(e.target.id)}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              {/* {console.log("formData..formDataError", formData, formDataError)} */}
              <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                <TextField
                  fullWidth
                  label="User Name"
                  placeholder="User Name"
                  focused
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true,
                    disabled: true,
                  }}
                  value={userDetails.length ? userDetails[0].name : null}
                  type="text"
                  required
                  size="medium"
                  InputLabelProps={{
                    style: { color: "black" },
                  }}
                  InputProps={{
                    style: { color: "black" },
                  }}
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true,
                    disabled: true,
                  }}
                ></TextField>
              </Grid>

              <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                <TextField
                  fullWidth
                  focused
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true,
                    disabled: true,
                  }}
                  value={userDetails.length ? userDetails[0].role : null}
                  label="User Role"
                  placeholder="User Role"
                  type="text"
                  required
                  size="medium"
                  InputLabelProps={{
                    style: { color: "black" },
                  }}
                  InputProps={{
                    style: { color: "black" },
                  }}
                  select
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true,
                    disabled: true,
                  }}
                >
                  {UserRole.map((option, index) => (
                    <MenuItem key={option} value={option} id={option} disabled>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                <TextField
                  fullWidth
                  label="Admin"
                  placeholder="Admin"
                  focused
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true,
                    disabled: true,
                  }}
                  value={userDetails.length ? userDetails[0].admin : null}
                  type="text"
                  required
                  size="medium"
                  InputLabelProps={{
                    style: { color: "black" },
                  }}
                  InputProps={{
                    style: { color: "black" },
                  }}
                  select
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true,
                    disabled: true,
                  }}
                >
                  {AdminRole.map((option, index) => (
                    <MenuItem key={option} id={option} value={option} disabled>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
            <TextField
              fullWidth
              multiline
              rows={4}
              maxRows={40}
              focused
              InputProps={{
                readOnly: true,
                disableUnderline: true,
                disabled: true,
              }}
              value={userDetails.length ? userDetails[0].description : null}
              label="User Description"
              InputLabelProps={{
                style: { color: "grey" },
              }}
              InputProps={{
                style: { color: "black", fontWeight: "bold" },
              }}
              placeholder="Write Something"
              InputProps={{
                readOnly: true,
                disableUnderline: true,
                disabled: true,
              }}
            >
              Write Something
            </TextField>
          </Grid>

          <Grid item xs={3} style={{ color: "black" }}>
            <Button
              className="FEED_BTN"
              size="large"
              type="submit"
              variant="contained"
              color="success"
              onClick={deleteData}
            >
              Delete User
            </Button>
        {message}
          </Grid>
        </Grid>
      </Box>
    </fieldset>
  );
}

function mapStateToProps(state) {
  return {
    status: state.MROTDataSavingReducer.submitStatus,
    updatestatus: state.MROTDataSavingReducer.updateStatus,
  };
}

export default connect(mapStateToProps)(UserProfile);
