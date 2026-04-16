
import React, { useEffect, useState } from "react";


import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
  Box,
  Card,
  CardContent,
  Avatar,
  Chip,
  Grid,
  TextField,
  MenuItem,
  Button,
  InputAdornment,
  Snackbar,
  Alert,
  Divider,
  Container,IconButton
} from "@mui/material";


import { useForm } from "react-hook-form";
import axios from 'axios';
import { config } from '../../config/auth_config';
import authHeader from '../../Services/auth-header';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import BadgeIcon from '@mui/icons-material/Badge';
import LockIcon from '@mui/icons-material/Lock';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import DomainIcon from '@mui/icons-material/Domain';
import DescriptionIcon from '@mui/icons-material/Description';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SaveIcon from '@mui/icons-material/Save';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import CustomHeader from "../../CommonComponents/Headerbk/CustomHeaderbk";
import { useSelector } from "react-redux";
import { HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import ArrowBackIcon from '@mui/icons-material/ArrowBack'; // <-- Imported ArrowBack Icon
import { useNavigate } from "react-router-dom";

var CryptoJS = require("crypto-js");

// Constants
const UserRole = ["Operator", "Supervisor External", "Supervisor Internal", "Administrator", "GR Team", "Inspector", "Indentor", "Approver","LogBook Maintainer","Viewer","Quality Manager"];
const AdminRole = ["Yes", "No"];

// Helper to determine Server IP (You can import this from a config file)
const getServerIP = () => {
  // Logic to get IP, or default to localhost
  return "http://192.168.0.20:8082";
};

// const ServerIP = getServerIP();

// ********************************************************************************
// 1. CREATE USER PROFILE
// ********************************************************************************

var end1="/user"
var end2="/users"
var end3="/updateuser"
var end4="/deleteuser"
var userAPI=""
var userAPI1=""
var userAPI2=""
var userAPI3=""

function UserProfile(props) {
  const navigate = useNavigate();
  const [message, setmessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  
  // var ServerIP=getServerIP()
  
 
  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].PythonServerIP != undefined) {

        userAPI = configDetails.project[0].ServerIP[0].NodeServerIP+end1
        userAPI1 = configDetails.project[0].ServerIP[0].NodeServerIP+end2
        userAPI2 = configDetails.project[0].ServerIP[0].NodeServerIP+end3
        userAPI3 = configDetails.project[0].ServerIP[0].NodeServerIP+end4

        //console.log()("userAPI: ",userAPI)
        //console.log()("userAPI1: ",userAPI1)
        //console.log()("userAPI2: ",userAPI2)
        //console.log()("userAPI3: ",userAPI3)


        // GeneratedURL = configDetails.project[0].ServerIP[0].PythonServerIP + API2

        // UpdatedURL = configDetails.project[0].ServerIP[0].PythonServerIP + API3

        // InspectedURL  = configDetails.project[0].ServerIP[0].PythonServerIP + API4
        // //console.log()("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // //console.log()("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }



  const {
    register,
    handleSubmit,
    trigger,
    reset,
    formState: { errors },
  } = useForm();

  // Handle Snackbar Close
  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpenSnackbar(false);
  };

  // Wrapper to sync state message with Snackbar
  const updateMessage = (msg, isError = false) => {
    setmessage(msg);
    setSnackbarSeverity(isError ? "error" : "success");
    setOpenSnackbar(true);
  };

  const onSubmit = async (data) => {
    setmessage("");

    if (data?.password !== data?.confirmpassword) {
      updateMessage("Password did not match", true);
      return;
    }

    let AdminData = data?.role === "Administrator" ? "Yes" : "No";
    var cipherpassword = CryptoJS.AES.encrypt(JSON.stringify(data.password), config.secret).toString();

    const payload = {
      ...data,
      password: cipherpassword,
      admin: AdminData,
      description: data.description
    };

    delete payload.confirmpassword;

    try {
      const response = await axios.post(userAPI, payload, { headers: authHeader() });

      if (response.status === 200 || response.status === 201) {
        updateMessage("User Created Successfully");
        reset();
        if (props.recall) props.recall(true);
      } else {
        updateMessage("Failed to create user", true);
      }
    } catch (error) {
      console.error("Create User Error", error);
      if (error.response && error.response.data && error.response.data.message) {
        updateMessage(error.response.data.message, true);
      } else {
        updateMessage("Error submitting form", true);
      }
    }
  };

  let user = JSON.parse(localStorage.getItem("user")); // Get current admin user

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Card elevation={4} sx={{ borderRadius: 3, overflow: 'hidden' }}>

        {/* Header Section */}
        <Box sx={{
          bgcolor: '#1976d2',
          color: 'white',
          p: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}>
        
          <ArrowBackIcon  onClick={() => navigate(-1)} sx={{ color: 'white'}}/>
          <PersonAddIcon sx={{ fontSize: 40 }} />
          <Box>
            
            <Typography variant="h5" fontWeight="bold">
              Create New User
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Fill in the details below to register a new user in the system.
            </Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: 4 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={4}>

              {/* --- SECTION 1: ORGANIZATION DETAILS --- */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Organization Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Company"
                      value={user.company}
                      variant="outlined"
                      error={!!errors.company}
                      helperText={errors.company?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <BusinessIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("company", {
                        required: "Company is Required",
                        pattern: { value: /^[A-Z a-z ]+$/i, message: "Enter Valid Name " },
                      })}
                      onKeyUp={() => trigger("company")}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="SBU"
                      value={user.sbu}
                      variant="outlined"
                      error={!!errors.sbu}
                      helperText={errors.sbu?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DomainIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("sbu", {
                        required: "SBU is Required",
                        pattern: { value: /^[A-Z a-z ]+$/i, message: "Enter Valid SBU Name " },
                      })}
                      onKeyUp={() => trigger("sbu")}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Subdivision"
                      variant="outlined"
                      value={user.subdivision}
                      error={!!errors.subdivision}
                      helperText={errors.subdivision?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DomainIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("subdivision", {
                        required: "Subdivision is Required",
                        pattern: { value: /^[A-Z a-z ]+$/i, message: "Enter Valid Name " },
                      })}
                      onKeyUp={() => trigger("subdivision")}
                    />
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <Divider />
              </Grid>

              {/* --- SECTION 2: USER CREDENTIALS --- */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Account Credentials
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="User ID"
                      variant="outlined"
                      error={!!errors.id}
                      helperText={errors.id?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <BadgeIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("id", {
                        required: "ID is Required",
                        pattern: { value: /^[A-Za-z]+[0-9]+$/, message: "Format: Letters followed by numbers" }
                      })}
                      onKeyUp={() => trigger("id")}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="User Name"
                      variant="outlined"
                      error={!!errors.name}
                      helperText={errors.name?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AccountCircleIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("name", {
                        required: "Name is Required",
                        pattern: { 
                          value: /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/, 
                          message: "Invalid characters" 
                        }
                      })}
                      onKeyUp={() => trigger("name")}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Password"
                      type="password"
                      variant="outlined"
                      error={!!errors.password}
                      helperText={errors.password?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("password", {
                        required: "Password is Required",
                        pattern: {
                          value: /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/i,
                          message: "Min 8 chars (Upper, Lower, Number, Special)",
                        },
                      })}
                      onKeyUp={() => trigger("password")}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Confirm Password"
                      type="password"
                      variant="outlined"
                      error={!!errors.confirmpassword}
                      helperText={errors.confirmpassword?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("confirmpassword", {
                        required: "Confirm Password is Required",
                        pattern: {
                          value: /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/i,
                          message: "Password must match requirements",
                        },
                      })}
                      onKeyUp={() => trigger("confirmpassword")}
                    />
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <Divider />
              </Grid>

              {/* --- SECTION 3: ROLES & DETAILS --- */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 2, textTransform: 'uppercase', letterSpacing: 1 }}>
                  Role & Description
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      select
                      label="User Role"
                      defaultValue={UserRole[1]} // Default selection
                      variant="outlined"
                      error={!!errors.role}
                      helperText={errors.role?.message}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AdminPanelSettingsIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("role", { required: "Role is Required" })}
                    >
                      {UserRole.map((option) => (
                        <MenuItem key={option} value={option}>{option}</MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      multiline
                      rows={1} // Auto-grows
                      label="Initial"
                      placeholder="Enter User Initial "
                      variant="outlined"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <DescriptionIcon color="action" />
                          </InputAdornment>
                        ),
                      }}
                      {...register("description", {
                        required: true,
                        maxLength: { value: 500, message: "Max 500 characters" },
                        // Allows A-Z, 0-9, and standard keyboard symbols (!@#$% etc.)
pattern: { 
  value: /^[A-Za-z0-9\s!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/, 
  message: "Invalid characters" 
}
                      })}
                    />
                  </Grid>
                </Grid>
              </Grid>

              {/* --- SUBMIT BUTTON --- */}
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>

                
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  sx={{ px: 5, py: 1.5, borderRadius: 2, textTransform: 'none', fontSize: '1.1rem', fontWeight: 'bold' }}
                  startIcon={<PersonAddIcon />}
                >
                  Create User
                </Button>
              </Grid>

            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* --- NOTIFICATION SNACKBAR --- */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%', fontSize: '1rem', alignItems: 'center' }} variant="filled">
          {message}
        </Alert>
      </Snackbar>

    </Container>
  );
}

// *********************************************************************
// 2. SHOW ALL USERS TABLE
// *********************************************************************

export function UserProfileCustomizedTables(props) {
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  let user = JSON.parse(localStorage.getItem("user"));
  const processData = (rawData) => {
    let finalData = [];

    
    const dataList = rawData.users || rawData;
    const filteredData = rawData.users.filter(item =>{
      
      return(item[4] === user?.sbu)
    })
    //console.log()("filteredData",filteredData)
    //console.log()("rawData.users",rawData.users[0][4])

    if (Array.isArray(dataList) && dataList.length > 0) {
      if (Array.isArray(dataList[0])) {
        // Handle Array of Arrays (Headers in row 0)
        const headers = dataList[0];
        const dataRows = filteredData.slice(1);

        finalData = dataRows.map((row) => {
          let obj = {};
          headers.forEach((header, index) => {
            obj[header] = row[index];
          });
          return obj;
        });
      } else {
        // Handle Array of Objects
        finalData = dataList;
      }
    }
    setRows(finalData);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        //console.log()("my api fdf: ",userAPI1)
        const response = await axios.get(userAPI1, { headers: authHeader() });
        if (response.data) {
          processData(response.data);
          // //console.log()("response.data", response.data)
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load user data.");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Loading State UI
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <CircularProgress size={50} thickness={4} />
      </Box>
    );
  }

  // Error State UI
  if (error) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 4, p: 3, bgcolor: '#fff4f4', borderRadius: 2 }}>
        <WarningAmberIcon color="error" sx={{ fontSize: 40, mb: 1 }} />
        <Typography variant="h6" color="error">
          {error}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Please check your connection or contact the administrator.
        </Typography>
      </Box>
    );
  }

  // Define Table Columns Configuration for cleaner render loop
  const columns = [
    { id: 'id', label: 'User ID', minWidth: 100 },
    { id: 'company', label: 'Company', minWidth: 120 },
    { id: 'sbu', label: 'SBU', minWidth: 100 },
    { id: 'subdivision', label: 'Subdivision', minWidth: 120 },
    { id: 'name', label: 'User Name', minWidth: 150 },
    { id: 'role', label: 'Role', minWidth: 130 },
    { id: 'admin', label: 'Admin', minWidth: 80 },
    { id: 'description', label: 'User Initial', minWidth: 200 },
  ];

  return (
 
    <Container maxWidth="xl" sx={{ mt: 3, mb: 5 }}>
         {/* <CustomHeader header={"MROT: Profile Management"} path={props.path} /> */}
      <Card elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>

        {/* Header Section */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <ArrowBackIcon  onClick={() => navigate(-1)} sx={{ color: 'black'}}/>

            <Avatar sx={{ bgcolor: 'primary.main' }}>
              <BusinessIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight="bold" color="text.primary">
                Registered Users
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Records: {rows.length}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Divider />

        {/* Table Section */}
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="user table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    style={{
                      minWidth: column.minWidth,
                      backgroundColor: '#37474f', // Professional Dark Grey
                      color: '#ffffff',
                      fontWeight: 600
                    }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.length > 0 ? (
                rows.map((row, index) => {
                  return (
                    <TableRow
                      hover
                      role="checkbox"
                      tabIndex={-1}
                      key={row.id || index}
                      sx={{ '&:nth-of-type(odd)': { backgroundColor: '#f5f5f5' } }} // Zebra Striping
                    >
                      <TableCell sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                        {row.id || row.userID}
                      </TableCell>

                      <TableCell>{row.company || "-"}</TableCell>
                      <TableCell>{row.sbu || "-"}</TableCell>
                      <TableCell>{row.subdivision || "-"}</TableCell>

                      {/* Name with Avatar */}
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Avatar
                            sx={{ width: 24, height: 24, fontSize: '0.75rem', bgcolor: 'secondary.main' }}
                          >
                            {(row.name || row.username || "U").charAt(0).toUpperCase()}
                          </Avatar>
                          {row.name || row.username}
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={row.role || row.userRole}
                          size="small"
                          variant="outlined"
                          color="default"
                        />
                      </TableCell>

                      <TableCell>
                        <Typography
                          variant="body2"
                          fontWeight={row.admin === 'Yes' ? 'bold' : 'normal'}
                          color={row.admin === 'Yes' ? 'success.main' : 'text.secondary'}
                        >
                          {row.admin}
                        </Typography>
                      </TableCell>

                      <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {row.description}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.6 }}>
                      <PersonIcon sx={{ fontSize: 60, mb: 1, color: '#bdbdbd' }} />
                      <Typography variant="h6" color="textSecondary">
                        No Users Found
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        There are no user profiles available to display.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Container>
  );
}

// *************************************************************
// 3. UPDATE USER PROFILE
// *************************************************************
export function UpdateProfile(props) {
  const navigate =useNavigate();
  const [allUsers, setAllUsers] = useState([]);
  const [userIdList, setUserIdList] = useState([]);

  // --- ALERT STATE ---
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" // can be 'success', 'error', 'warning', 'info'
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const selectedId = watch("id");
  let user = JSON.parse(localStorage.getItem("user"));
  // 1. Process Props Data
  useEffect(() => {
    
    const userData = props.data && (props.data.users || props.data);

    const filteredData = props.data.users.filter(item =>{
      
      return(item[4] === user?.sbu)
    })
    //console.log()("userData2",filteredData)

    if (userData && Array.isArray(userData) && userData.length > 0) {
      let finalProfileData = [];

      // Handle Array of Arrays (Legacy) vs Array of Objects
      if (Array.isArray(userData[0])) {
        let ProfileHeaders = userData[0];
        let localprofiledata = [...filteredData];
        localprofiledata.shift();

        finalProfileData = localprofiledata.map((item) => {
          let object = {};
          ProfileHeaders.forEach((element, index) => {
            object[element] = item[index];
          });
          return object;
        });
      } else {
        finalProfileData = userData;
      }

      setAllUsers(finalProfileData);
      setUserIdList(finalProfileData.map(item => item.id || item.userID));
    }
  }, [props.data]);

  // 2. Populate Form when User ID is selected
  const handleUserSelect = (id) => {
    const user = allUsers.find((item) => (item.id || item.userID) === id);

    if (user) {
      let decryptedPass = "";
      try {
        if (user.password) {
          var bytes = CryptoJS.AES.decrypt(user.password, config.secret);
          decryptedPass = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        }
      } catch (e) {
        decryptedPass = user.password;
      }

      // Auto-fill fields
      setValue("id", user.id || user.userID);
      setValue("name", user.name || user.username);
      setValue("company", user.company);
      setValue("sbu", user.sbu);
      setValue("subdivision", user.subdivision);
      setValue("role", user.role || user.userRole);
      setValue("admin", user.admin);
      setValue("description", user.description);
      setValue("password", decryptedPass);
      setValue("confirmpassword", decryptedPass);
    }
  };

  // 3. Handle Update Submit
  const onSubmit = async (data) => {
    if (data?.password !== data?.confirmpassword) {
      setSnackbar({ open: true, message: "Passwords do not match!", severity: "error" });
      return;
    }

    var cipherpassword = CryptoJS.AES.encrypt(JSON.stringify(data.password), config.secret).toString();

    const payload = {
      ...data,
      password: cipherpassword
    };
    delete payload.confirmpassword;

    try {
      // Using PUT as defined in your route
      // Note: Your backend controller expects req.body.data
      const response = await axios.put(userAPI2, { data: payload }, { headers: authHeader() });

      if (response.status === 200 || response.data.message.includes("Updated")) {
        // SUCCESS ALERT
        setSnackbar({ open: true, message: "User Updated Successfully!", severity: "success" });

        // Refresh parent list
        if (props.recall) props.recall(true);
      } else {
        setSnackbar({ open: true, message: "Update Failed", severity: "warning" });
      }
    } catch (error) {
      console.error("Update error", error);
      setSnackbar({ open: true, message: "Error updating user. Please try again.", severity: "error" });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Card elevation={4} sx={{ borderRadius: 3, overflow: 'hidden' }}>

        <Box sx={{ bgcolor: '#ffa000', color: 'white', p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <ArrowBackIcon  onClick={() => navigate(-1)} sx={{ color: 'white'}}/>

          <ManageAccountsIcon sx={{ fontSize: 40 }} />
          <Box>
            <Typography variant="h5" fontWeight="bold">Update User Profile</Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>Select a User ID to edit details</Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: 4 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={4}>

              {/* User Selection */}
              <Grid item xs={12}>
                <TextField
                  select
                  fullWidth
                  label="Select User ID to Update"
                  variant="outlined"
                  value={selectedId || ""}
                  error={!!errors.id}
                  helperText={errors.id ? "Please select a user" : ""}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  {...register("id", { required: true })}
                >
                  {userIdList.map((option) => (
                    <MenuItem key={option} value={option} onClick={() => handleUserSelect(option)}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}><Divider>Organization Details</Divider></Grid>

              {/* Organization Fields */}
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Company"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><BusinessIcon color="action" /></InputAdornment>) }}
                  {...register("company", { required: "Company is required" })}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="SBU"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><DomainIcon color="action" /></InputAdornment>) }}
                  {...register("sbu", { required: "SBU is required" })}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Subdivision"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><DomainIcon color="action" /></InputAdornment>) }}
                  {...register("subdivision", { required: "Subdivision is required" })}
                />
              </Grid>

              <Grid item xs={12}><Divider>Account Credentials</Divider></Grid>

              {/* Account Fields */}
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="User Name"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><AccountCircleIcon color="action" /></InputAdornment>) }}
                  {...register("name", { required: "Name is required" })}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="User Role"
                  InputLabelProps={{ shrink: true }}
                  defaultValue=""
                  InputProps={{ startAdornment: (<InputAdornment position="start"><AdminPanelSettingsIcon color="action" /></InputAdornment>) }}
                  {...register("role", { required: true })}
                >
                  {UserRole.map((option) => (
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><LockIcon color="action" /></InputAdornment>) }}
                  {...register("password", { required: true })}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Confirm Password"
                  type="password"
                  InputLabelProps={{ shrink: true }}
                  InputProps={{ startAdornment: (<InputAdornment position="start"><LockIcon color="action" /></InputAdornment>) }}
                  {...register("confirmpassword", { required: true })}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  select
                  label="Is Admin?"
                  InputLabelProps={{ shrink: true }}
                  defaultValue=""
                  {...register("admin", { required: true })}
                >
                  {AdminRole.map((option) => (
                    <MenuItem key={option} value={option}>{option}</MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="User Initial"
                  InputLabelProps={{ shrink: true }}
                  {...register("description")}
                />
              </Grid>

              <Grid item xs={12} display="flex" justifyContent="flex-end">
                <Button
                  size="large"
                  type="submit"
                  variant="contained"
                  color="warning"
                  startIcon={<SaveIcon />}
                  sx={{ px: 5, fontWeight: 'bold' }}
                >
                  Update User
                </Button>
              </Grid>

            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* --- PROFESSIONAL ALERT (SNACKBAR) --- */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }} // SHOWS AT TOP CENTER
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', fontSize: '1.1rem', boxShadow: 3 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
// ********************************************************
// 4. DELETE PROFILE
// ********************************************************

export function DeleteUserProfile(props) {
  const navigate= useNavigate();
  const [allUsers, setAllUsers] = useState([]);
  const [userIdList, setUserIdList] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedId, setSelectedId] = useState("");

  // Snackbar State
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  let user = JSON.parse(localStorage.getItem("user"));
  // 1. Process Data on Load
  useEffect(() => {
    const userData = props.data && (props.data.users || props.data);
    const filteredData = props.data.users.filter(item =>{
      
      return(item[4] === user?.sbu)
    })
    if (userData && Array.isArray(userData) && userData.length > 0) {
      let finalProfileData = [];

      if (Array.isArray(userData[0])) {
        // Legacy Array of Arrays format
        let ProfileHeaders = userData[0];
        let localprofiledata = [...filteredData];
        localprofiledata.shift();

        finalProfileData = localprofiledata.map((item) => {
          let object = {};
          ProfileHeaders.forEach((element, index) => {
            object[element] = item[index];
          });
          return object;
        });
      } else {
        // Standard Array of Objects
        finalProfileData = userData;
      }

      setAllUsers(finalProfileData);
      setUserIdList(finalProfileData.map(item => item.id || item.userID));
    }
  }, [props.data]);

  // 2. Handle Selection
  const handleUserSelect = (id) => {
    setSelectedId(id);
    //console.log()("#####################################",id)
    // Find the full user object
    const user = allUsers.find((item) => (item.id || item.userID) === id);
    setSelectedUser(user || null);
  };

  // 3. Handle Delete
  const deleteData = async () => {
    if (!selectedUser) return;

    // Optional: Add a window.confirm check
    if (!window.confirm(`Are you sure you want to permanently delete user: ${selectedId}?`)) {
      return;
    }

    try {
      // Sending ID in body (matches your original code structure)
      const response = await axios.delete(userAPI3, { headers: authHeader() , data: {id: selectedId }});
      //console.log()("SELECTED ID $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$",selectedId)
      if (response.status === 200) {
        setSnackbar({ open: true, message: "User Deleted Successfully", severity: "success" });

        // Reset Form
        setSelectedUser(null);
        setSelectedId("");

        // Refresh Parent
        if (props.recall) props.recall(true);
      } else {
        setSnackbar({ open: true, message: "Delete Failed", severity: "error" });
      }
    } catch (error) {
      console.error("Delete error", error);
      setSnackbar({ open: true, message: "Error deleting user from server", severity: "error" });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Card elevation={4} sx={{ borderRadius: 3, overflow: 'hidden' }}>

        {/* Header - RED Theme for Danger/Delete */}
        <Box sx={{ bgcolor: '#d32f2f', color: 'white', p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <ArrowBackIcon  onClick={() => navigate(-1)} sx={{ color: 'white'}}/>

          <PersonRemoveIcon sx={{ fontSize: 40 }} />
          <Box>
            <Typography variant="h5" fontWeight="bold">Delete User Profile</Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Select a User ID to remove their access permanently.
            </Typography>
          </Box>
        </Box>

        <CardContent sx={{ p: 4 }}>
          <Grid container spacing={4}>

            {/* --- SELECTION AREA --- */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Select User ID to Delete"
                value={selectedId}
                variant="outlined"
                helperText="Select a user to view details before deleting"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeIcon color="error" />
                    </InputAdornment>
                  ),
                }}
              >
                {userIdList.map((option) => (
                  <MenuItem key={option} value={option} onClick={() => handleUserSelect(option)}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* --- READ ONLY DETAILS (Only show if user selected) --- */}
            {selectedUser && (
              <>
                <Grid item xs={12}><Divider textAlign="left">Organization Details</Divider></Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth label="Company" value={selectedUser.company || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><BusinessIcon /></InputAdornment> }}
                    variant="filled" size="small"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth label="SBU" value={selectedUser.sbu || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><DomainIcon /></InputAdornment> }}
                    variant="filled" size="small"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth label="Subdivision" value={selectedUser.subdivision || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><DomainIcon /></InputAdornment> }}
                    variant="filled" size="small"
                  />
                </Grid>

                <Grid item xs={12}><Divider textAlign="left">User Details</Divider></Grid>

                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth label="User Name" value={selectedUser.name || selectedUser.username || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><AccountCircleIcon /></InputAdornment> }}
                    variant="filled" size="small"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth label="Role" value={selectedUser.role || selectedUser.userRole || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><AdminPanelSettingsIcon /></InputAdornment> }}
                    variant="filled" size="small"
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth label="Is Admin?" value={selectedUser.admin || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><BadgeIcon /></InputAdornment> }}
                    variant="filled" size="small"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth label="User Initial" multiline rows={2}
                    value={selectedUser.description || ""}
                    InputProps={{ readOnly: true, startAdornment: <InputAdornment position="start"><DescriptionIcon /></InputAdornment> }}
                    variant="filled"
                  />
                </Grid>

                {/* --- ACTION BUTTON --- */}
                <Grid item xs={12} display="flex" justifyContent="flex-end" sx={{ mt: 2 }}>
                  <Button
                    size="large"
                    variant="contained"
                    color="error" // Red Button
                    startIcon={<DeleteForeverIcon />}
                    onClick={deleteData}
                    sx={{ px: 4, py: 1.5, fontWeight: 'bold' }}
                  >
                    Permanently Delete User
                  </Button>
                </Grid>
              </>
            )}

            {!selectedUser && (
              <Grid item xs={12}>
                <Box sx={{ p: 4, textAlign: 'center', opacity: 0.5 }}>
                  <Typography variant="body1">Please select a User ID to verify details.</Typography>
                </Box>
              </Grid>
            )}

          </Grid>
        </CardContent>
      </Card>

      {/* --- SNACKBAR ALERT --- */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ width: '100%', fontSize: '1.1rem', boxShadow: 3 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

// Default export if needed, though previously it was connected to Redux
export default UserProfile;
