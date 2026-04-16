
// import React, { useState, useEffect } from 'react';
// import AppBar from '@mui/material/AppBar';
// import Box from '@mui/material/Box';
// import { useTheme } from '@mui/material/styles';
// import Tab from '@mui/material/Tab';
// import Tabs from '@mui/material/Tabs';
// import Typography from '@mui/material/Typography';
// import { Container } from '@mui/system';
// import SwipeableViews from 'react-swipeable-views';
// import axios from 'axios';
// import authHeader from '../../Services/auth-header';
// import CustomHeader from '../../CommonComponents/Header/CustomHeader';

// // Child components
// import UserProfile, { DeleteUserProfile, UpdateProfile, UserProfileCustomizedTables } from './UserProfile';

// function TabPanel(props) {
//   const { children, value, index, ...other } = props;
//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`full-width-tabpanel-${index}`}
//       aria-labelledby={`full-width-tab-${index}`}
//       {...other}
//     >
//       {value === index && (
//         <Box sx={{ p: 3 }}>
//           <Typography>{children}</Typography>
//         </Box>
//       )}
//     </div>
//   );
// }

// function a11yProps(index) {
//   return {
//     id: `full-width-tab-${index}`,
//     'aria-controls': `full-width-tabpanel-${index}`,
//   };
// }

// export default function UserProfileMain(props) {
//   const theme = useTheme();
  
//   // 1. STATE REPLACING REDUX
//   const [value, setValue] = useState(0);
//   const [userProfileData, setUserProfileData] = useState([]); // Holds the list of users locally
//   const [loading, setLoading] = useState(false);
  
//   // Assuming you handle current user via local storage if removing redux entirely, 
//   // or keep Redux JUST for auth. 
//   // For this example, I will assume you still have the user info in LocalStorage or a context.
//   const currentUser = JSON.parse(localStorage.getItem("user")); 

//   // Server IP Logic (Simplified)
//   const NodeServerIP = "http://192.168.0.20:8082"; 
//   // If you need the config logic, fetch it here or import it from a config file.

//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };

//   const handleChangeIndex = (index) => {
//     setValue(index);
//   };

//   // 2. FETCH FUNCTION
//   // We define this function so we can call it on load AND when children update data
//   const fetchUserData = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(`${NodeServerIP}/users`, { headers: authHeader() });
//       if (response.data) {
//         setUserProfileData(response.data); // Save to local state instead of Dispatch
//       }
//     } catch (error) {
//       console.error("Error fetching users", error);
//       if (error.response && (error.response.status === 401 || error.response.status === 403)) {
//         alert("You are UnAuthorized");
//         // Handle logout here (e.g., clear localStorage and redirect)
//         window.location.reload(); 
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 3. USE EFFECT
//   // Fetch data when component mounts or tab changes
//   useEffect(() => {
//     // Only fetch if we are on tabs that need the list (Show, Update, Delete)
//     // Or just fetch always when component mounts
//     fetchUserData();
//   }, [value]); // Re-fetch when tab changes (optional)

//   // 4. RECALL FUNCTION
//   // Pass this to children. When they add/delete a user, they call this to refresh the list.
//   const recall = (status) => {
//     if(status) {
//         fetchUserData();
//     }
//   }

//   return (
//     <>
//       {currentUser != null && (
//         <>
//           {(currentUser.admin === "Yes" || currentUser.userRole === "Administrator") ? (
//             <Box sx={{ bgcolor: 'background.paper', width: "100%" }}>
//               <Container>
//                 <AppBar position="static">
//                   <Tabs
//                     value={value}
//                     onChange={handleChange}
//                     style={{ backgroundColor: 'white', color: 'black', fontWeight: 'bold' }}
//                     textColor="inherit"
//                     variant="fullWidth"
//                   >
//                     <Tab label="Create User" {...a11yProps(0)} />
//                     <Tab label="Show All Users" {...a11yProps(1)} />
//                     <Tab label="Update Users" {...a11yProps(2)} />
//                     <Tab label="Delete Users" {...a11yProps(3)} />
//                   </Tabs>
//                 </AppBar>

//                 <SwipeableViews
//                   axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
//                   index={value}
//                   onChangeIndex={handleChangeIndex}
//                 >
//                   <TabPanel value={value} index={0} dir={theme.direction}>
//                     <UserProfile path={props.path} recall={recall} />
//                   </TabPanel>

//                   <TabPanel value={value} index={1} dir={theme.direction}>
//                      {/* Pass local state data directly */}
//                     <UserProfileCustomizedTables data={userProfileData} />
//                   </TabPanel>

//                   <TabPanel value={value} index={2} dir={theme.direction}>
//                     <UpdateProfile 
//                         data={userProfileData} // Pass data if needed
//                         recall={recall} 
//                     />
//                   </TabPanel>

//                   <TabPanel value={value} index={3} dir={theme.direction}>
//                     <DeleteUserProfile 
//                         data={userProfileData} 
//                         recall={recall} 
//                     />
//                   </TabPanel>
//                 </SwipeableViews>
//               </Container>
//             </Box>
//           ) : (
//             <center>
//               <h3>You are not Authorized to view this Page</h3>
//             </center>
//           )}
//         </>
//       )}

//       {currentUser == null && (
//          <>{window.location.reload()}</>
//       )}
//     </>
//   );
// }


import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Paper, 
  Tabs, 
  Tab, 
  Typography, 
  useTheme, 
  CircularProgress 
} from '@mui/material';
import SwipeableViews from 'react-swipeable-views';
import axios from 'axios';
import authHeader from '../../Services/auth-header';

// Icons
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupIcon from '@mui/icons-material/Group';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import LockIcon from '@mui/icons-material/Lock';

// Child components
import UserProfile, { DeleteUserProfile, UpdateProfile, UserProfileCustomizedTables } from './UserProfile';
import CustomHeader from '../../CommonComponents/Header/CustomHeader';
import { useSelector } from 'react-redux';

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
        // Removed heavy background color, just simple padding
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    'aria-controls': `full-width-tabpanel-${index}`,
  };
}


var end="/users"
var userAPI1=""

export default function UserProfileMain(props) {

  const theme = useTheme();
  
  // 1. STATE REPLACING REDUX
  const [value, setValue] = useState(0);
  const [userProfileData, setUserProfileData] = useState([]); 
  const [loading, setLoading] = useState(false);
  
  const currentUser = JSON.parse(localStorage.getItem("user")); 
  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  // var ServerIP=getServerIP()
  
 
  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].PythonServerIP != undefined) {

        userAPI1 = configDetails.project[0].ServerIP[0].NodeServerIP+end
        //console.log()("userprofilemain: ",userAPI1)
        

        // GeneratedURL = configDetails.project[0].ServerIP[0].PythonServerIP + API2

        // UpdatedURL = configDetails.project[0].ServerIP[0].PythonServerIP + API3

        // InspectedURL  = configDetails.project[0].ServerIP[0].PythonServerIP + API4
        // //console.log()("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // //console.log()("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }
  // Server IP Logic
  // const NodeServerIP = "http://192.168.0.20:8082"; 

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleChangeIndex = (index) => {
    setValue(index);
  };
  let user = JSON.parse(localStorage.getItem("user"));
  // 2. FETCH FUNCTION
  const fetchUserData = async () => {
    setLoading(true);
    try {
      //console.log()("my api: ",userAPI1)
      const response = await axios.get(userAPI1, { headers: authHeader() });
      if (response.data) {
        const filteredData = response.data.users.filter(item =>{
      
          return(item[4] === user?.sbu)
        })
        //console.log()("response.data123",filteredData)
        setUserProfileData(response.data); 
        // setUserProfileData(filteredData);
      }
    } catch (error) {
      console.error("Error fetching users", error);
      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        alert("You are UnAuthorized");
        window.location.reload(); 
      }
    } finally {
      setLoading(false);
    }
  };

  // 3. USE EFFECT
  useEffect(() => {
    fetchUserData();
  }, [value]); 

  // 4. RECALL FUNCTION
  const recall = (status) => {
    if(status) {
        fetchUserData();
    }
  }

  return (

    
    <Container maxWidth="xxl" sx={{ mt: 0, mb: 4 }}>
      
      {currentUser != null ? (
        <>
          {(currentUser.admin === "Yes" || currentUser.userRole === "Administrator") ? (
            <Box sx={{ width: '100%' }}>
              <CustomHeader
                  header={"Marketing: User Profile Creation Form"}
                  path={props.path}
                />
                
                {/* Independent Tab Bar - Clean Look */}
                <Paper elevation={2} sx={{ borderRadius: 2 }}>
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="fullWidth"
                    textColor="primary"
                    indicatorColor="primary"
                    aria-label="User Management Tabs"
                    sx={{
                        '& .MuiTab-root': {
                            textTransform: 'none',
                            fontWeight: 600,
                            fontSize: '1rem',
                            minHeight: 60,
                            color: '#607d8b' // Default greyish color
                        },
                        '& .Mui-selected': {
                            color: '#1976d2', // Active Blue color
                        }
                    }}
                  >
                    <Tab icon={<PersonAddIcon/>} iconPosition="start" label="Create User" {...a11yProps(0)} />
                    <Tab icon={<GroupIcon/>} iconPosition="start" label="All Users" {...a11yProps(1)} />
                    <Tab icon={<ManageAccountsIcon/>} iconPosition="start" label="Update" {...a11yProps(2)} />
                    <Tab icon={<PersonRemoveIcon/>} iconPosition="start" label="Delete" {...a11yProps(3)} />
                  </Tabs>
                </Paper>

                {/* Content Area */}
                <SwipeableViews
                  axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                  index={value}
                  onChangeIndex={handleChangeIndex}
                >
                  <TabPanel value={value} index={0} dir={theme.direction}>
                    <UserProfile path={props.path} recall={recall} />
                  </TabPanel>

                  <TabPanel value={value} index={1} dir={theme.direction}>
                     {loading ? (
                         <Box display="flex" justifyContent="center" p={5}>
                             <CircularProgress />
                         </Box>
                     ) : (
                        <UserProfileCustomizedTables data={userProfileData} />
                     )}
                  </TabPanel>

                  <TabPanel value={value} index={2} dir={theme.direction}>
                    <UpdateProfile 
                        data={userProfileData} 
                        recall={recall} 
                    />
                  </TabPanel>

                  <TabPanel value={value} index={3} dir={theme.direction}>
                    <DeleteUserProfile 
                        data={userProfileData} 
                        recall={recall} 
                    />
                  </TabPanel>
                </SwipeableViews>
            </Box>
          ) : (
            // Unauthorized View
            <>
            <CustomHeader header={"MROT: Profile Management"} path={props.path} />
            <Paper elevation={2} sx={{ p: 5, textAlign: 'center', mt: 5, borderRadius: 2 }}>
                <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center">
               
                    <LockIcon sx={{ fontSize: 60, color: '#d32f2f', mb: 2 }} />
                    <Typography variant="h5" color="error" fontWeight="bold">
                        Access Denied
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                        You do not have the required permissions (Administrator) to view this page.
                    </Typography>
                </Box>
            </Paper>
            </>
          )}
        </>
      ) : (
         <>{window.location.reload()}</>
      )}
    </Container>
  );
}
