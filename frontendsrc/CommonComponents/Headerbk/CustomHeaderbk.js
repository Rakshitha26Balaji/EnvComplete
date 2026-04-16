import React, { Component, useEffect, useState } from "react";
import {
  AppBar,
  Avatar,
  Button,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import { Box, Container } from "@mui/system";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Redux/Actions/authUser";
import  DashboardIcon  from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';



export default function CustomHeader(props) {

  const dispatch=useDispatch();
  const settings = [
    "User Profile",
    "Create Users",
    "Main Page",
    "Exam-MCQ",
    "Feedback",
    "Logout",
    
  ];
  const graphview = ["Maintenance", "Training", "Repair", "Operation","Advance Search"];
  const navigate = useNavigate();

  const { user: currentUser } = useSelector((state) => state.AuthUserReducer);

  const [anchorGraphUser, setanchorGraphUser] = useState(null);
  const [anchorTreeUser, setanchorTreeUser] = useState(null);
  const [anchorGraphNav, setAnchorGraphNav] = React.useState(null);
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);


  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const UserMessage = useSelector((state) => state.AuthUserReducer.UserMessage);

  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
  //var ServerIP = 'http://192.168.0.20:8081/auth/'
  var ServerIP = 'http://127.0.0.1:8081/auth/'

  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        ServerIP=configDetails.project[0].ServerIP[0].NodeServerIP+"/auth/"
   
      }
  

    }
  
  }

  const handleCloseUserMenu = (event) => {
    let id = event.currentTarget.attributes.itemid.nodeValue;
    
    switch (id) {
      // case "0":alert("navigate to Profile page")
      case "0":
        navigate("/UserProfileDetails");
        break;
      case "1":
        navigate("/Profile");
        break;

      case "2":
        navigate("/Main");
        break;

      case "3":
        navigate("/exam");
        break;
      case "4":
        navigate("/Feedback");
        break;
      case "5":
        
        navigate("/");
        if(currentUser != null){
         
          dispatch(logout(currentUser.id,ServerIP));
        }
    
        break;
    }
    setAnchorElUser(null);
  };

  const handleCloseTreeMenu = (event) => {
    let id = event.currentTarget.attributes.itemid.nodeValue;
    //console.log("@@@@@@@", event.currentTarget.attributes);
    switch (id) {
      // case "0":alert("navigate to Profile page")
      case "0":
        navigate("/Main/Maintenance");
        break;
      case "1":
        navigate("/Main/Training");
        break;
      case "2":
        navigate("/Main/Repair");
        break;
      case "3":
        navigate("/Main/Operation");
        break;
      case "4":
          navigate("/AdvancedSearch");
          break;
    }
    setanchorTreeUser(null);
  };

  const handleCloseGraphMenu = (event) => {
    let id = event.currentTarget.attributes.itemid.nodeValue;
    //console.log("@@@@@@@", event.currentTarget.attributes);
    switch (id) {
      // case "0":alert("navigate to Profile page")
      case "0":
        navigate("/TreeView/Maintenance");
        break;
      case "1":
        navigate("/TreeView/Training");
        break;
      case "2":
        navigate("/TreeView/Repair");
        break;
      case "3":
        navigate("/TreeView/Operation");
        break;
    }
    setanchorGraphUser(null);
  };

  const handleClickTreeView = (event) => {
    // console.log("Props.header", props.header);
    setanchorTreeUser(event.currentTarget);
    //  let id=props.header;
    //  switch(id){
    //    case 'Maintenance':navigate('/Main/Maintenance');
    //    break;
    //    case 'Operation':navigate('/Main/Operation');
    //    break;
    //    case 'Training':navigate('/Main/Training');
    //    break;
    //    case 'Repair':navigate('/Main/Repair');
    //    break;
    //  }
  };
  const handleClick = (event) => {
    // console.log("OnClick,", props.header);
    // let condition=props.header;
    setanchorGraphUser(event.currentTarget);
  };

  const [projectName, setprojectName] = useState("");
  const [shipName, setshipName] = useState("");
  useEffect(() => {
    if (props.path) {
      let projectname = props.path;
      let name = projectname.split("/");
      // console.log("name", name);

      setprojectName(name[0]);
      
      setshipName(name[1].replace(/_/g, '-'))
    }
  });

  return (
    <Box sx={{ flexGrow: 1 }}>
      
      <AppBar position="static" style={{ backgroundColor: "rgb(43, 71, 136)" }}>
  
        <Toolbar>

          {props.width < props.breakpoint && (
            <>
              <MenuIcon  onClick={props.toggleDrawer} style={{cursor:'pointer',marginRight:"1rem"}} />
         
              {console.log(
                "y <MenuIcon sx={{ flexGrow: 1 }} onClick={props.toggleDrawer} />",
                props.toggleDrawer
              )}
            </>
          )}


          <div
            // to="/Main"
            style={{
              color: "rgb(255, 204, 0)",
              textDecoration: "none",
              fontWeight: "bold",
              //border: "1px solid red",
            }}
          >
            {projectName + ": "+shipName} 
          </div>

          <Link
            to="/Main"
            style={{
              color: "#fff",
              textDecoration: "none",
              fontWeight: "bold",
              paddingLeft: "10px",
            }}
          >
            <HomeIcon></HomeIcon>
         
          </Link>

          <Typography
            variant="h5"
            component="div"
            sx={{ flexGrow: 1 }}
            style={{
              color: "rgb(255, 204, 0)",
              fontWeight: "bold",
              textAlign: "center",
              fontSize:"21px",
      
            
            }}
          >
            {/* {props.header +" "+"Page"}  */}
          </Typography>
          {/* <div style={{paddingRight:'10px'}}>
          
            <Button id={props.header} onClick={handleClickTreeView} style={{color:'#fff',textDecoration:'none',fontWeight:'bold',textTransform:'none'}}>TreeView</Button>
            </div> */}
          {/* <div style={{paddingRight:'10px'}}>
          
            <Button onClick={handleClick} id={props.header} style={{color:'#fff',textDecoration:'none',fontWeight:'bold',textTransform:'none'}}>GraphView</Button>
            </div> */}

         
        {props.width >=props.breakpoint && (
            <>
            {/* <Box sx={{ flexGrow: 0 }} style={{ paddingRight: "10px" }}>
            <Tooltip title="Open Maintenance">
              <Button
                onClick={() => navigate("/Main/Maintenance")}
                id={props.header}
                variant="outlined"
                
                fullWidth
                sx={{
                  ":hover": {
                    bgcolor: "rgb(50, 204, 0)",
                   
                  }
                }}
                //startIcon={<SearchIcon />}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  border: "none", // Remove border 
                }}
              >
                MAINTENANCE
              </Button>
            </Tooltip>
          </Box> */}

          <Box sx={{ flexGrow: 0 }} style={{ paddingRight: "10px" }}>
            <Tooltip title="Open Maintenance">
              <Button
                onClick={() => navigate("/Main/MES")}
                id={props.header}
                variant="outlined"
                
                fullWidth
                sx={{
                  ":hover": {
                    bgcolor: "rgb(50, 204, 0)",
                  }
                }}
                //startIcon={<SearchIcon />}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  border: "none", // Remove border 
                }}
              >
                MES
              </Button>
            </Tooltip>
          </Box>

          {/* <Box sx={{ flexGrow: 0 }} style={{ paddingRight: "10px" }}>
            <Tooltip title="Open Repair">
              <Button
                onClick={() => navigate("/Main/Repair")}
                id={props.header}
                variant="outlined"
                fullWidth
                sx={{
                  ":hover": {
                    bgcolor: "rgb(50, 204, 0)",
                   
                  }
                }}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  border: "none", // Remove border
                }}
              >
                REPAIR
              </Button>
            </Tooltip>
          </Box> */}
          {/* <Box sx={{ flexGrow: 0 }} style={{ paddingRight: "10px" }}>
            <Tooltip title="Open Operation">
              <Button
                onClick={() => navigate("/Main/Operation")}
                id={props.header}
                variant="outlined"
                fullWidth
                sx={{
                  ":hover": {
                    bgcolor: "rgb(50, 204, 0)",
                   
                  }
                }}
                //startIcon={<SearchIcon />}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  border: "none", // Remove border
                }}
              >
                OPERATION
              </Button>
            </Tooltip>
          </Box> */}
          {/* <Box sx={{ flexGrow: 0 }} style={{ paddingRight: "10px" }}>
            <Tooltip title="Open Training">
              <Button
                onClick={() => navigate("/Main/Training")}
                id={props.header}
                variant="outlined"
                fullWidth
                sx={{
                  ":hover": {
                    bgcolor: "rgb(50, 204, 0)",
                   
                  }
                }}
                //startIcon={<SearchIcon />}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  border: "none", // Remove border
                }}
              >
                TRAINING
              </Button>
            </Tooltip>
          </Box> */}


          {/* <Box sx={{ flexGrow: 0 }} style={{ paddingRight: "10px" }}>
            <Tooltip title="Open AdvancedSearch">
              <Button
                onClick={() => navigate("/AdvancedSearch")}
                id={props.header}
                variant="outlined"
                fullWidth
                startIcon={<SearchIcon />}
                sx={{
                  ":hover": {
                    bgcolor: "rgb(50, 204, 0)",
                   
                  }
                }}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  border: "none", // Remove border
                }}
              >
                Advanced Search
              </Button>
            </Tooltip>
          </Box> */}
            </>
          )}


            {props.width < props.breakpoint && (
            <>
         
            <div style={{paddingRight:'10px',paddingLeft:'20px'}}>
    
            <DashboardIcon onClick={handleClickTreeView} style={{cursor:'pointer',marginRight:"1rem"}} />  

            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorTreeUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorTreeUser)}
              onClose={() => {
                setanchorTreeUser(null);
              }}
            >
              {graphview.map((setting, index) => (
                <IconButton
                  key={setting}
                  onClick={handleCloseTreeMenu}
                  itemID={index}
                >
                  <Typography textAlign="center">{setting}</Typography>
                </IconButton>
              ))}
            </Menu>
          
            </div> 
            </>
          )}


          {/* <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <Button
                onClick={handleClickTreeView}
                id={props.header}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                  paddingRight:"1.1rem"
                }}
              >
                MROT
              </Button>
            </Tooltip>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorTreeUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorTreeUser)}
              onClose={() => {
                setanchorTreeUser(null);
              }}
            >
              {graphview.map((setting, index) => (
                <MenuItem
                  key={setting}
                  onClick={handleCloseTreeMenu}
                  itemID={index}
                >
                  <Typography textAlign="center">{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box> */}

          {/* <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <Button
                onClick={handleClick}
                id={props.header}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                GraphView
              </Button>
            </Tooltip>
            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorGraphUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorGraphUser)}
              onClose={() => {
                setanchorGraphUser(null);
              }}
            >
              {graphview.map((setting, index) => (
                <MenuItem
                  key={setting}
                  onClick={handleCloseGraphMenu}
                  itemID={index}
                >
                  <Typography textAlign="center">{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box> */}

          <Box sx={{ flexGrow: 0 }}>
            {/* <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="Lynx" src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip> */}

              {currentUser!=null && (

              <Tooltip title={currentUser.id + " \n" + currentUser.username}>
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt="Lynx" src="/Icons/" />
              </IconButton>

              </Tooltip>
              )}

              {currentUser==null && (

              <Tooltip title={"B001" + " \n" + "Lynx"}>
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar alt="Lynx" src="/Icons/" />
              </IconButton>

              </Tooltip>
              )}


            <Menu
              sx={{ mt: "45px" }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElUser)}
              onClose={() => {
                setAnchorElUser(null);
              }}
            >
              {settings.map((setting, index) => (
                <MenuItem
                  key={setting}
                  onClick={handleCloseUserMenu}
                  itemID={index}
                >
                  <Typography textAlign="center">{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          {/* <Button color="inherit">Login</Button> */}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
