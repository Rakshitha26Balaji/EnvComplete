import { Avatar, Card, Divider, Grid, Link, Menu, MenuItem, Tooltip } from "@mui/material";
import { Container } from "@mui/system";
import React, { Component, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import LogoCard from "../../CommonComponents/Card/LogoCard";
import MainPageCards from "../../CommonComponents/Card/MainPageCards";
// import { MainPageData } from '../../Data/MainPageData'
import "./MainPage.css";
// import '/%PUBLIC_URL%/INS_AJAY/css/MainPage.css'
import AcUnitIcon from "@mui/icons-material/AcUnit";
import HandymanIcon from "@mui/icons-material/Handyman";
import BuildIcon from "@mui/icons-material/Build";
import EngineeringIcon from "@mui/icons-material/Engineering";
import WebhookIcon from "@mui/icons-material/Webhook";
import TreeView from "@mui/lab/TreeView";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TreeItem from "@mui/lab/TreeItem";


import TreeViewComp from "../../CommonComponents/TreeView/TreeViewComp";




// import { OperationData } from "../../Data/OperationData_old.js";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";

import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CustomChatBot from "../../CommonComponents/CustomChatBot/CustomChatBot";
import { useTracking } from "react-tracking";
import CustomHeader from "../../CommonComponents/Header/CustomHeader";

import SearchIcon from '@mui/icons-material/Search';
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../Redux/Actions/authUser";


// import { RepairData } from "../../Data/RepairData_old";
// import { TrainingData } from "../../Data/TrainingData_old";
// import { MaintenanceData } from "../../Data/MaintenanceData_old";



export default function MainPage(props) {



// Tracking
const [ProjectName,SetProjectName]=useState(props.path)

const { trackEvent } = useTracking();

const onClickTrack = () => {
  trackEvent({ event: "users-click" });
};



////////////////////

  const { user: currentUser } = useSelector((state) => state.AuthUserReducer);

  const [cardsview, setcardsView] = useState([]);
  const navigate = useNavigate();

   const scrollRef=useRef();
  const OperationData=useSelector(state=>state.MROTDataSavingReducer.OperationData)
  const MaintenanceData=useSelector((state)=>state.MROTDataSavingReducer.MaintenanceData)

  const RepairData=useSelector((state)=>state.MROTDataSavingReducer.RepairData)
  const TrainingData=useSelector((state)=>state.MROTDataSavingReducer.TrainingData)

  // console.log("RepairData from MAIN PAGE VIEW",RepairData)

  const getSelectedNodes=(node)=>{
    // console.log("Node received ",node)
  }
  const handleview = (event) => {
  
    switch (event.target.id) {
      case "Maintenance": {
        let localcards = [];
        if (cardsview.length > 0) {
          if (cardsview[0].props.heading == "Maintenance") {
            localcards.pop();
          } else {
            localcards.pop();
            localcards.push(
              <CardTreeView heading={"Maintenance"} data={MaintenanceData} />
            );
            scrollRef.current.scrollIntoView({behavior:'smooth'});
          }
        } else {
          localcards.push(
            <CardTreeView heading={"Maintenance"} data={MaintenanceData} />
            
          );
          scrollRef.current.scrollIntoView({behavior:'smooth'});
        }
        setcardsView(localcards);
       
        break;
      }

      case "Repair": {
        let localcards = [];
        if (cardsview.length > 0) {
          if (cardsview[0].props.heading == "Repair") {
            localcards.pop();
          } else {
            localcards.pop();
            localcards.push(
              <CardTreeView heading={"Repair"} data={RepairData} />
            );
            scrollRef.current.scrollIntoView({behavior:'smooth'});
          }
        } else {
          localcards.push(
            <CardTreeView heading={"Repair"} data={RepairData} />
          );
          scrollRef.current.scrollIntoView({behavior:'smooth'});
        }

        setcardsView(localcards);
        break;
      }
      case "Training": {
        let localcards = [];

        if (cardsview.length > 0) {
          if (cardsview[0].props.heading == "Training") {
            localcards.pop();
          } else {
            localcards.pop();
            localcards.push(
              <CardTreeView heading={"Training"} data={TrainingData} getSelectedNodes={getSelectedNodes} />
            );
            scrollRef.current.scrollIntoView({behavior:'smooth'});
          }
        } else {
          localcards.push(
            <CardTreeView heading={"Training"} data={TrainingData} getSelectedNodes={getSelectedNodes}/>
          );
          scrollRef.current.scrollIntoView({behavior:'smooth'});
        }

        setcardsView(localcards);
        break;
      }
      case "Operation": {
        let localcards = [];

        if (cardsview.length > 0) {
          if (cardsview[0].props.heading == "Operation") {
            localcards.pop();
          } else {
            localcards.pop();
            localcards.push(
              <CardTreeView heading={"Operation"} data={OperationData} getSelectedNodes={getSelectedNodes} />
            );
            scrollRef.current.scrollIntoView({behavior:'smooth'});
          }
        } else {
          localcards.push(
            <CardTreeView heading={"Operation"} data={OperationData} getSelectedNodes={getSelectedNodes} />
          );
          scrollRef.current.scrollIntoView({behavior:'smooth'});
        }

        setcardsView(localcards);
        break;
      }

      default:
        return;
    }
    
  };

  const handleMoreInfo = (event) => {
    // console.log("HandleMore", event.target.id);
    switch (event.target.id) {
      case "Maintenance":
        navigate("/Main/Maintenance");
        trackEvent({ event: "Maintenance" });
        break;
      case "Operation":
        navigate("/Main/Operation");
        trackEvent({ event: "Operation" });
        break;
      case "Training":
        navigate("/Main/Training");
        trackEvent({ event: "Training" });
        break;
      case "Repair":
        navigate("/Main/Repair");
        trackEvent({ event: "Repair" });
        break;
      default:
        return;
        break;
    }
  };
// For login details
     const settings = ['Logout'];

      const dispatch=useDispatch();
      const [anchorElNav, setAnchorElNav] = React.useState(null);
      const [anchorElUser, setAnchorElUser] = React.useState(null);
    
      const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
      };
      const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
      };
    
      const handleCloseNavMenu = () => {
        setAnchorElNav(null);
      };
    
      const handleCloseUserMenu = (event) => {
        let id=event.currentTarget.attributes.itemid.nodeValue;
        // console.log("Logout",event.currentTarget.attributes.itemid.nodeValue);
        switch(id){
            // case "0":alert("navigate to Profile page")
          
            case "0":navigate("/")
            trackEvent({ event: "log-out" });
            if(currentUser != null){
              dispatch(logout(currentUser.id))
            }

            break;
           
            
        }
        setAnchorElNav(null);
        setAnchorElUser(null);
      };

  return (
    <div className="MainPage">
      <div>
        <div style={{ textAlign: "center" }}>
          <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" style={{ backgroundColor: "#091f53" }}>
              <Toolbar>
                 <Typography
                  variant="h4"
                  component="div"
                  sx={{ flexGrow: 1 }}
                  style={{ color: "#fff", fontWeight: "bold",textAlign:'center',paddingLeft:'215px'}}
                  onClick={onClickTrack}                //Tracking code
                >
                  Maintenance Repair Operation Training (MROT)
                </Typography> 
                <div style={{paddingRight:'10px'}}>
                 <Button startIcon={<SearchIcon />} fullWidth variant="outlined" style={{color:'white'}} onClick={()=>navigate("/AdvancedSearch")}>Advanced Search</Button>
                 </div>
                <Box sx={{ flexGrow: 0}} >
              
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
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={()=>{ setAnchorElUser(null)}}
            >
              {settings.map((setting,ind) => (
                <>
                
                <MenuItem key={setting}  onClick={handleCloseUserMenu} itemID={ind}>
                  <Typography textAlign="center" >{setting}</Typography>
                  
                </MenuItem>
                </>
              ))}
            </Menu>
          </Box>
               
              </Toolbar>
            </AppBar>
          </Box>

          

         {/* <CustomHeader header={"Maintenance Repair Operation Training (MROT)"}/> */}

          <Container>
            <Grid container spacing={2} style={{ paddingTop: "10px" }}>
              <Grid item xs={12} sm={12} md={3} lg={3} xl={3} >
                <Grid container spacing={1}>
                <Grid item xs={12} sm={6} md={12} lg={12} xl={12}>
                  <CardView
                    id={"Maintenance"}
                    MoreInfo={handleMoreInfo}
                    handleView={handleview}
                    cardIcon={<WebhookIcon style={{ fontSize: "80px" }} />}
                    title={"Maintenance"}
                  />
                  </Grid>
                  <Grid item xs={12} sm={6} md={12} lg={12} xl={12}>
                  <CardView
                    id={"Repair"}
                    MoreInfo={handleMoreInfo}
                    handleView={handleview}
                    cardIcon={<HandymanIcon style={{ fontSize: "80px" }} />}
                    title={"Repair"}
                  />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6}  >
                <LogoCard ProjectName={ProjectName}/>
               
              </Grid>
              <Grid item xs={12} sm={12} md={3} lg={3} xl={3} >
                <Grid container spacing={1}>
                  <Grid item xs={12} sm={6} md={12} lg={12} xl={12}>
                  <CardView
                    id={"Operation"}
                    handleView={handleview}
                    MoreInfo={handleMoreInfo}
                    cardIcon={<BuildIcon style={{ fontSize: "80px" }} />}
                    title={"Operation"}
                  />
                  </Grid>
                  <Grid item xs={12} sm={6} md={12} lg={12} xl={12}>
                  <CardView
                    id={"Training"}
                    handleView={handleview}
                    MoreInfo={handleMoreInfo}
                    cardIcon={<EngineeringIcon style={{ fontSize: "80px" }} onClick={handleMoreInfo} />}
                    title={"Training"}
                  />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Container> 
        </div>

        <Divider style={{ color: "red" }} />
      
        {/* <Link
    // to="route"
    onClick={(event) => { event.preventDefault(); window.open(filePath); }}>
        Click to download
</Link> */}
        {/* Rendering the Cards */}
    
        <Container >
          <Grid container spacing={2}  >
            {cardsview.map((item) => {
              return (
                <Grid item xs={12}>
                  {item}
                </Grid>
              );
            })}
          </Grid>
         
        </Container> 
     
      </div>
      <div  ref={scrollRef}></div>
    </div>
  );
}

const sendRootNodeVal=(val)=>{

}
const getSelectedNodes=(val)=>{
  
}

function CardTreeView(props) {
  return (
    <Grid item xs={12}>
      <Typography
        gutterBottom
        variant="h3"
        component="div"
        style={{
          fontFamily: "sans-serif",
          fontWeight: "bold",
          fontSize: "25px",
          color: "#fff",
          //   borderColor:'yellow',
          border: "1px solid #e89393",
          backgroundColor: "#5a79a2",
          textAlign: "center",
        }}
      >
        {" "}
        {props.heading}
      </Typography> 
      <Card sx={{ minHeight: 160,maxHeight:'45vmin', padding: "10px 10px",overflow:'auto',marginBottom:'2rem'}} className="sub_card">
        {" "}
        <TreeViewComp data={props.data} sendRootNodeVal={sendRootNodeVal}    getSelectedNodes={getSelectedNodes}/>{" "}
      </Card>
    </Grid>
  );
}

function CardView(props) {
  return (
    <Grid item xs={12}>
      <MainPageCards
        name={props.title}
        icon={props.cardIcon}
        id={props.id}
        handleView={props.handleView}
        MoreInfo={props.MoreInfo}
      ></MainPageCards>
    </Grid>
  );
}

