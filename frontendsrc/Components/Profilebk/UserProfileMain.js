import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { Container } from '@mui/system';
import axios from 'axios';
import PropTypes from 'prop-types';
import * as React from 'react';
import { connect, useDispatch, useSelector } from 'react-redux';
import SwipeableViews from 'react-swipeable-views';
import CustomHeader from '../../CommonComponents/Header/CustomHeader';
import { logout } from '../../Redux/Actions/authUser';
import { getSubmitStatus, getUserProfileData } from '../../Redux/Actions/UserProfileAction';
import authHeader from '../../Services/auth-header';
import UserProfile, { DeleteUserProfile, UpdateProfile, UserProfileCustomizedTables } from './UserProfile';



// var ServerIP = "http://127.0.0.1:8081";

// var NodeServerIP = "http://192.168.0.20:8081";


function TabPanel(props) {
  const { children, value, index, ...other } = props;


  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
}

function UserProfileMain(props) {
  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  //var NodeServerIP = "http://192.168.0.20:8081"

  var NodeServerIP = "http://127.0.0.1:8081"


  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        NodeServerIP = configDetails.project[0].ServerIP[0].NodeServerIP
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }
  const theme = useTheme();
  const [value, setValue] = React.useState(0);

  const dispatch = useDispatch()
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


  const handleChangeIndex = (index) => {
    setValue(index);
  };
  const UserProfileData = useSelector(
    (state) => state.MROTDataSavingReducer.UserProfileData
  );

  const [recallStatus, setrecallStatus] = React.useState(false)

  const recall = (recallstatus) => {
    setrecallStatus(recallstatus)
  }
  const { user: currentUser } = useSelector((state) => state.AuthUserReducer);


  React.useEffect(() => {

    if (recallStatus || value) {
      axios
        .get(`${NodeServerIP}/users`, { headers: authHeader() })
        .then((response) => {
          //console.log("GetUserProfileData", response);
          if (response.data != undefined) {
            dispatch(getUserProfileData(response.data));
          }
        })
        .catch(function (error) {
          //console.log("GetUserProfileData error", error);

          if (error.response.status == 401 || error.response.status == 403) {
            // navigate("/Not_Authorized")
            alert(" You are UnAuthorized")
            dispatch(getSubmitStatus("You are Unauthorized"))
            if (currentUser != null) {
              dispatch(logout(currentUser.id))
            }
          }
          else {
            dispatch(getSubmitStatus("Not Submitted Successfully"))
          }
        });
    }
  }, [recallStatus, value])




  return (

    <>
      {
        currentUser != null && (
          <>
            {(currentUser.admin == "Yes" || currentUser.userRole == "Administrator") && (

              <Box sx={{ bgcolor: 'background.paper', width: "100%" }}>

                <CustomHeader
                  header={"MROT: User Profile Creation Form"}
                  path={props.path}
                />
                <Container>
                  <AppBar position="static">
                    <Tabs
                      value={value}
                      onChange={handleChange}
                      //   indicatorColor="secondary"
                      style={{ backgroundColor: 'white', color: 'black', fontWeight: 'bold' }}
                      textColor="black"

                      variant="fullWidth"
                      aria-label="full width tabs example"
                    >
                      <Tab label="Create User" {...a11yProps(0)} />
                      <Tab label="Show All Users" {...a11yProps(1)} />
                      <Tab label="Update Users" {...a11yProps(2)} />
                      <Tab label="Delete Users" {...a11yProps(3)} />
                    </Tabs>
                  </AppBar>

                  <SwipeableViews
                    axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                    index={value}
                    onChangeIndex={handleChangeIndex}
                  >
                    <TabPanel value={value} index={0} dir={theme.direction}>
                      <UserProfile path={props.path} recall={recall} />
                    </TabPanel>
                    <TabPanel value={value} index={1} dir={theme.direction}>

                      {UserProfileData != undefined && (
                        <>
                          <UserProfileCustomizedTables data={UserProfileData} />
                        </>
                      )}

                    </TabPanel>
                    <TabPanel value={value} index={2} dir={theme.direction}>
                      {UserProfileData != undefined && (
                        <>
                          <UpdateProfile status={props.updatestatus} recall={recall} />
                        </>
                      )}
                    </TabPanel>
                    <TabPanel value={value} index={3} dir={theme.direction}>
                      {UserProfileData != undefined && (
                        <>
                          <DeleteUserProfile data={UserProfileData} status={props.deletestatus} recall={recall} />
                        </>
                      )}
                    </TabPanel>
                  </SwipeableViews>
                </Container>
              </Box>


            )}
          </>
        )
      }

      {currentUser != null ? (
        <>
          {currentUser.userRole != "Administrator" && (


            <>
              <CustomHeader
                header={"MROT: User Profile Creation Form"}
                path={props.path}
              />
              <center>
                <h3> You are not Authorized to view this Page</h3>
              </center>

            </>
          )

          }
        </>
      ):
     (
      <>

      {window.location.reload()}
      </>
     )

      }

    </>

  );
}


function mapStateToProps(state) {
  return {
    deletestatus: state.MROTDataSavingReducer.deleteStatus,
    updatestatus: state.MROTDataSavingReducer.updateStatus
  };
}

export default connect(mapStateToProps)(UserProfileMain)
