import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import CustomFooter from "./CommonComponents/CustomFooter/CustomFooter";
import MainPage from "./Components/Dashboard/MainPage";
import MoreInfoPage from "./Components/Dashboard/MoreInfoPage";
import ErrorPage from "./Components/ErrorPage";
import LoginPage from "./Components/Login/LoginPage";
import UserProfileDetails from "./CommonComponents/UserProfile/UserProfileDetails";
import { connect, useSelector } from "react-redux";
import {
  //saveUserProfileData,
  getUserProfileData,
  getSubmitStatus,
} from "./Redux/Actions/UserProfileAction";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  DialogContent,
} from "@mui/material";

import { useNavigate } from "react-router";

import HomeIcon from "@mui/icons-material/Home";

import "./chatBox.css";

import { Dialog, DialogActions, DialogTitle } from "@mui/material";

import { useDispatch } from "react-redux";

import {
  getOperationData,
  getMaintenanceData,
  getTrainingData,
  getRepairData,
  getConfigDetails,
  getServerStatus,
  getMESData,
} from "./Redux/Actions";

import axios from "axios";

import InfoPage from "./InfoPage/InfoPage";
import { Box } from "@mui/system";

import UserProfileMain from "./Components/Profile/UserProfileMain";
import authHeader from "./Services/auth-header";
import { logout } from "./Redux/Actions/authUser";

import MaintenanceDataDefault from "./Data/MaintenanceDataDefault.json";
import OperationDataDefault from "./Data/OperationDataDefault.json";
import RepairDataDefault from "./Data/RepairDataDefault.json";
import TrainingDataDefault from "./Data/TrainingDataDefault.json";
import MESDataDefault from "./Data/MESDataDefault.json";

// function NoMatch() {
//   window.location.reload();
//   return null;
// }

function mapStateToProps(state) {
  return {
    status: state.MROTDataSavingReducer.submitStatus,
    loginStatus: state.AuthUserReducer.LoginStatus,
  };
}

function AuthorizationMessage() {
  const navigate = useNavigate();

  return (
    <>
      <center style={{ marginTop: "30rem" }}>
        <h1>YOU ARE NOT AUTHORIZED TO ACCESS THIS PAGE</h1>
        <Button
          style={{
            backgroundColor: "tomato",
            color: "white",
            textTransform: "none",
            width: "5rem",
          }}
          onClick={() => {
            navigate("/Main");
          }}
        >
          <HomeIcon></HomeIcon>
        </Button>
      </center>
    </>
  );
}

function App(props) {
  const [loginStatus, setloginStatus] = useState(false);
  // const [data, setData] = useState(null);
  // const [serverStatus, setserverStatus] = useState({});
  // const [serverArr, setserverArr] = useState([]);
  const { user: currentUser } = useSelector((state) => state.AuthUserReducer);
  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );
  // var ProjectType = "1";

  let ServerIP = "http://localhost:8082";

  if (configDetails != undefined && configDetails.project != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        ServerIP = configDetails.project[0].ServerIP[0].NodeServerIP;
      }
    }

    // console.log("current_project",configDetails.project[0].current_project.split("/")[0])
    // if (configDetails.project[0].current_project.split("/")[0] === "EON-51") {
    //   ProjectType = "2";
    // }
  }

  // const [MaintenancePageAccess, SetMaintenancePageAccess] = useState(true);
  // const [RepairPageAccess, SetRepairPageAccess] = useState(true);
  // const [OperationPageAccess, SetOperationPageAccess] = useState(true);
  // const [TrainingPageAccess, SetTrainingPageAccess] = useState(true);
  const [MESPageAccess, SetMESPageAccess] = useState(true);

  useEffect(() => {
    //console.log("currentUser",currentUser)
    if (props.loginStatus == 1) {
      if (currentUser != null) {
        

        

        // if (currentUser.admin == "Yes" || currentUser.userRole == "") {
        //   SetOperationPageAccess(true)

        //   // console.log("true")

        // }
        // else{
        //   SetOperationPageAccess(true)

        // }

        if (
          currentUser.admin == "Yes" ||
          currentUser.userRole == "SupervisorInternal" ||
          currentUser.userRole == "SupervisorExternal" ||
          currentUser.userRole == "Operator" ||
          currentUser.userRole == "GRTeam" ||
          currentUser.userRole == "LogBook Maintainer" ||
          currentUser.userRole == "Approver" ||
          currentUser.userRole == "Inspector" ||
          currentUser.userRole == "Indentor" ||
          currentUser.userRole == "MaterialInspector" ||
          currentUser.userRole == "Viewer" ||
          currentUser.userRole == "Quality Manager"
        ) {
          SetMESPageAccess(true);

          // console.log("true")
        } else {
          SetMESPageAccess(false);
          //console.log("false")
        }
      }
    }
  }, [props.loginStatus]);

  const logedIn = (val) => {
    setloginStatus(val);
  };

  // useEffect(() => {
  //   setInterval(() => {
  //     sendPeriodicServerStatus();
  //   }, 60000 * 10); //10 minute
  // }, []);

  // const sendPeriodicServerStatus = () => {
  //   let errmessage = {
  //     message: "Server Not Found!",
  //     time: new Date().toLocaleDateString,
  //   };

  //   axios
  //     .get(`${ServerIP}/checkServer`)
  //     .then((response) => {
  //       setserverStatus(response.data);
  //     })
  //     .catch((err) => {
  //       setserverStatus(errmessage);
  //     });
  // };

  // useEffect(() => {
  //   // let localarr = [...serverArr];
  //   let localarr = [];

  //   //  if(localarr.length>0){
  //   localarr.push(serverStatus);
  //   setserverArr(localarr);
  //   dispatch(getServerStatus(localarr));
  //   //  }
  //   //  console.log("LocalArray",localarr)
  // }, [serverStatus]);

  // New code with Node.js

  // useEffect(() => {
  //   fetch(ServerIP + "/api")
  //     .then((res) => res.json())
  //     .then((data) => setData(data.message));
  // }, []);

  // New code with Node.js

  const [ResOperationData, SetResOperationData] = useState();
  const [ResMESData, SetResMESData] = useState();
  const [ResMaintenanceData, SetResMaintenanceData] = useState();
  const [ResRepairData, SetResRepairData] = useState();
  const [ResTrainingData, SetResTrainingData] = useState();
  const [path, setpath] = useState();
  const [searchPath, SetsearchPath] = useState("");
  const [openDefaultDialog, SetopenDefaultDialog] = useState(false);
  const [showInfo, setshowInfo] = useState(false);
  const [ConfigDetails, SetConfigDetails] = useState([]);

  const dispatch = useDispatch();

  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.project[0].current_project;
        setpath(data);

        SetConfigDetails(response.data);
        //console.log("config data", response.data);

        let data2 = response.data.project[0].search_path;
        SetsearchPath(data2);
        //alert(data2)

        dispatch(getConfigDetails(response.data));
      })
      .catch(function (error) {
        // handle error
        setpath("LYNX/INS_TABAR/"); //Default value

        dispatch(getConfigDetails(ConfigDetails.project));

        SetopenDefaultDialog(true);
        SetConfigDetails(ConfigDetails.project);

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);

  useEffect(() => {
    if (path != undefined) {
      getResponseData("OperationData.json");
      getResponseData("MaintenanceData.json");
      getResponseData("RepairData.json");
      getResponseData("TrainingData.json");
      getResponseData("MESData.json");
      // axios
      //   .get(
      //     `${process.env.PUBLIC_URL}/Projects/${path}DataConfig/OperationData.json`
      //   )
      //   .then(function (response) {
      //     // handle success
      //     console.log("response data", response.data.operation);
      //     SetResOperationData(response.data.operation);
      //   })
      //   .catch(function (error) {
      //     // handle error
      //     console.log(error);
      //     SetResOperationData(OperationDataJSON.operation); //Default value
      //     // SetResMaintenanceData(MaintenanceDataDefault.maintenance)
      //     setpath("LYNX/INS_AJAY/"); //Default value
      //     SetopenDefaultDialog(true);
      //   })
      //   .finally(function () {
      //     // always executed
      //   });
    }
    // LYNX/INS_AJAY
  }, [path]);

  useEffect(() => {
    if (props.loginStatus == 1) {
      axios
        .get(`${ServerIP}/users`, { headers: authHeader() })
        .then((response) => {
          // console.log("GetUserProfileData1", response);
          if (response.data != undefined) {
            dispatch(getUserProfileData(response.data));
          }
        })
        .catch(function (error) {
          // console.log("GetUserProfileData error", error);
          if ((error.message = "Network Error")) {
            if (
              ServerIP === "http://192.168.2.20:8082" ||
              ServerIP === "http://127.0.0.1:8082" ||
              ServerIP === "http://172.195.121.61:8082"
            ) {
            } else {
              alert("Application Initialization is in Progress.......");
              dispatch(logout(currentUser.id));
            }
          } else if (
            error.response.status == 401 ||
            error.response.status == 403
          ) {
            // navigate("/Not_Authorized")
            //alert("UnAuthorized");
            dispatch(getSubmitStatus("You are Unauthorized"));
            dispatch(logout(currentUser.id));
          } else {
            dispatch(getSubmitStatus("Not Submitted Successfully"));
          }
        });
    }
  }, [props.status, props.loginStatus]);

  //  Code by Ria Date:22/11/22
  // Generic Function to get Response Data

  const getResponseData = (dataName) => {
    let Name = dataName.split(".")[0];
    // console.log("Name", Name);
    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}DataConfig/${dataName}`)
      .then(function (response) {
        // handle success
        // console.log("response data", response.data);
        switch (Name) {
          case "OperationData":
            dispatch(getOperationData(response.data.operation));
            SetResOperationData(response.data.operation);
            break;

          case "MaintenanceData":
            dispatch(getMaintenanceData(response.data.maintenance));
            SetResMaintenanceData(response.data.maintenance);
            break;
          case "RepairData":
            dispatch(getRepairData(response.data.repair));
            SetResRepairData(response.data.repair);
            break;
          case "TrainingData":
            dispatch(getTrainingData(response.data.training));
            SetResTrainingData(response.data.training);
            break;
          case "MESData":
            dispatch(getMESData(response.data.mes));
            SetResMESData(response.data.mes);
            break;
        }
      })
      .catch(function (error) {
        // handle error
        // console.log(error);
        //alert("DEFAULT SETTINGS")
        switch (Name) {
          case "OperationData":
            SetResOperationData(OperationDataDefault.operation);
            dispatch(getOperationData(OperationDataDefault.operation));
            // console.log("ResOperationData",OperationDataDefault.operation)
            break;
          case "MaintenanceData":
            SetResMaintenanceData(MaintenanceDataDefault.maintenance);
            dispatch(getMaintenanceData(MaintenanceDataDefault.maintenance));
            break;
          case "RepairData":
            SetResRepairData(RepairDataDefault.repair);
            dispatch(getRepairData(RepairDataDefault.repair));
            break;
          case "TrainingData":
            SetResTrainingData(TrainingDataDefault.training);
            dispatch(getTrainingData(TrainingDataDefault.training));
            break;
          case "MESData":
            SetResMESData(MESDataDefault.mes);
            dispatch(getMESData(MESDataDefault.mes));
            // console.log("ResOperationData",OperationDataDefault.operation)
            break;
        }
        // SetResOperationData(OperationDataJSON.operation); //Default value
        // SetResMaintenanceData(MaintenanceDataDefault.maintenance)
        setpath("LYNX/INS_TABAR/"); //Default value
        SetopenDefaultDialog(true);
      })
      .finally(function () {
        // always executed
      });
  };

  const handleClose = () => {
    SetopenDefaultDialog(false);
  };

  const handleopen = () => {
    SetopenDefaultDialog(false);
    setshowInfo(true);
  };

  const handleCloseInfoDialog = () => {
    setshowInfo(false);
  };

  //  const LoggedIN=useSelector((state)=>state.AuthUserReducer.LoginStatus)

  // const dispatch=useDispatch();

  // if (showInfo) {
  //   return <InfoPage />;
  // } else {

  return (
    // <div className="App">

    <>
      {/* 
    <HAMSASBSMainNodeLayoutMain> </HAMSASBSMainNodeLayoutMain> */}
      {/* {console.log("LoginStatus in APP",currentUser)} */}
      {/* <div>Message is:{data}</div> */}
      {ResOperationData != undefined &&
        ResMaintenanceData != undefined &&
        ResRepairData != undefined &&
        ResTrainingData != undefined &&
        ResMESData != undefined && (
          <>
            {/* {console.log("path", path)} */}
            {/* {console.log("response data from render", ResOperationData)}
          {console.log("response path render ", path)} */}
            <div>{/* <CustomChatBot /> */}</div>
            <BrowserRouter>
              {/* For Tracking */}
              <Routes>
                <Route
                  exact
                  path="/"
                  element={
                    <LoginPage
                      logedIn={logedIn}
                      ConfigDetails={ConfigDetails}
                    />
                  }
                ></Route>

                {/* after login is successful then maintenance,repair,operation,training */}

                {(loginStatus || currentUser) && (
                  <>
                    <Route
                      exact
                      path="/Main"
                      element={<MainPage path={path} />}
                    ></Route>

                    {/* {MaintenancePageAccess ? (
                      <Route
                        exact
                        path="/Main/Maintenance"
                        element={
                          <MoreInfoPage
                            header={"Maintenance"}
                            treeData={ResMaintenanceData}
                            path={path}
                          />
                        }
                      ></Route>
                    )
                      :
                      (

                        <Route
                          exact
                          path="/Main/Maintenance"
                          element={
                            <AuthorizationMessage

                            />
                          }
                        ></Route>
                      )

                    } */}

                    {/* {RepairPageAccess ? (
                      <Route
                        exact
                        path="/Main/Repair"
                        element={
                          <MoreInfoPage
                            header={"Repair"}
                            treeData={ResRepairData}
                            path={path}
                          />
                        }
                      ></Route>

                    ) :
                      (

                        <Route
                          exact
                          path="/Main/Repair"
                          element={
                            <AuthorizationMessage

                            />
                          }
                        ></Route>
                      )

                    } */}

                    {/* {OperationPageAccess ? (

                      <Route
                        exact
                        path="/Main/Operation"
                        element={
                          <MoreInfoPage
                            header={"Operation"}
                            treeData={ResOperationData}
                            path={path}
                          />
                        }
                      ></Route>

                    )
                      :
                      (

                        <Route
                          exact
                          path="/Main/Operation"
                          element={
                            <AuthorizationMessage

                            />
                          }
                        ></Route>
                      )
                    } */}

                    {MESPageAccess ? (
                      <Route
                        exact
                        path="/Main/MES"
                        element={
                          <MoreInfoPage
                            header={"MES"}
                            treeData={ResMESData}
                            path={path}
                          />
                        }
                      ></Route>
                    ) : (
                      <Route
                        exact
                        path="/Main/MES"
                        element={<AuthorizationMessage />}
                      ></Route>
                    )}

                    {/* <Route
                      exact
                      path="/Main/Training"
                      element={
                        <MoreInfoPage
                          header={"Training"}
                          treeData={ResTrainingData}
                          path={path}
                        />
                      }
                    ></Route> */}

                    {/* <Route
                      path="/exam"
                      element={<ExamQuizHeader path={path} type={ProjectType} />}
                    ></Route> */}

                    {/* <Route
                      exact
                      path="*"
                      element={<LoginPage logedIn={logedIn} />}
                    ></Route>
                    <Route
                      exact
                      path="/AdvancedSearch"
                      element={<ExperimentonSearch path={searchPath} />}
                    ></Route> */}
                    {/* 
                    <Route
                      exact
                      path="/Feedback"
                      element={<CorrectionMainform path={path} />}
                    ></Route> */}

                    {/* <Route
                      exact
                      path="/ServerInfo"
                      element={<ServerInfoPage path={path} />}
                    ></Route> */}
                    <Route
                      exact
                      path="/UserProfileDetails"
                      element={<UserProfileDetails path={path} />}
                    ></Route>

                    <Route
                      exact
                      path="/Profile"
                      element={<UserProfileMain path={path} />}
                    ></Route>

                    {/* <Route
                      exact
                      path="/Feedback"
                      element={<CorrectionMainform path={path} user={currentUser} />}
                    ></Route> */}
                  </>
                )}

                <Route path="*" element={<ErrorPage />}></Route>
              </Routes>
            </BrowserRouter>
            <br></br>

            <CustomFooter />

            <Dialog open={openDefaultDialog}>
              <DialogTitle>
                Do You want to Proceed with Default Parameters? Since Configured
                Project from Config File Does Not Exist in Build File, Default
                Ship Name is INS-TABAR from Lynx.
              </DialogTitle>
              <DialogActions>
                <Button autoFocus variant="contained" onClick={handleClose}>
                  Proceed
                </Button>
                <Button onClick={handleopen} variant="contained">
                  Cancel
                </Button>
              </DialogActions>
            </Dialog>

            <Dialog open={showInfo} maxWidth="xl" fullWidth={true}>
              <DialogContent>
                <Box sx={{ flexGrow: 1, position: "static" }}>
                  <AppBar
                    position="relative"
                    style={{ backgroundColor: "#091f53" }}
                  >
                    <Toolbar>
                      <Typography
                        variant="h4"
                        component="div"
                        sx={{ flexGrow: 1 }}
                        style={{
                          color: "#fff",
                          fontWeight: "bold",
                          textAlign: "center",
                        }}
                        //Tracking code
                      >
                        Project Configuration Window
                      </Typography>

                      <Button
                        onClick={handleCloseInfoDialog}
                        variant="outlined"
                      >
                        Cancel
                      </Button>
                    </Toolbar>
                  </AppBar>
                </Box>

                <InfoPage />
              </DialogContent>
            </Dialog>
          </>
        )}
    </>
  );
}

export default connect(mapStateToProps)(App);
