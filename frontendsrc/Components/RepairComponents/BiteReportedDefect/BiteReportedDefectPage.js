import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import {
  Autocomplete,
  Button,
  CardContent,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  TablePagination,
  TextField,
  Container,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import React, { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TCData from "./TCData.json";
import ECSData from "./ECSData.json";
import SCData from "./SCData.json";
import SSData from "./SSData.json";
import WCData from "./WCData.json";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import HandymanIcon from "@mui/icons-material/Handyman";
import InsertChartIcon from "@mui/icons-material/InsertChart";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import TrackChangesIcon from "@mui/icons-material/TrackChanges";

import ReactPlayer from "react-player";
import ImageIcon from "@mui/icons-material/Image";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

import BarChartIcon from "@mui/icons-material/BarChart";
import DynamicblockCalled from "./InteractiveProcedures";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import "./Diagram.css";
import axios from "axios";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import FireForm from "../../../CommonComponents/FireForm/FireForm";
import TroubleshootIcon from "@mui/icons-material/Troubleshoot";
import { CustomPdfReaderfromServerExtra } from "../../MaintenanceComponents/PeriodicMaintenance/PeriodicMaintenancePage";
import { useSelector } from "react-redux";
import { IconButton } from "@mui/material";

function BiteReportedDefectPage(props) {
  const [path, setpath] = useState();
  const [value, setValue] = React.useState(0);
  const [TrackerControlData, setTrackerControlData] = useState();
  const [WeaponControlData, setWeaponControlData] = useState();
  const [EngageCSData, setECSData] = useState();
  const [SightControlData, setSightControlData] = useState();
  const [SupportSystemData, setSupportSystemData] = useState();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.project[0].current_project;
        setpath(data);

        // console.log("config data##########", data);
      })
      .catch(function (error) {
        // handle error
        setpath("LYNX/INS_TABAR/"); //Default value

        // console.log("gfyghhgfgh", error);
      })
      .finally(function () {
        // always executed
      });
  }, []);

  const getResponseNode = (dataName) => {
    let Name = dataName.split(".")[0];

    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}BD/Data/${dataName}`)
      .then(function (response) {
        switch (Name) {
          case "TCData":
            setTrackerControlData(response.data.TCData);
            // console.log("@@@@@@@@@@@", response.data.TCData)
            break;
          case "WCData":
            setWeaponControlData(response.data.WCData);
            // console.log(">>>>>>>>>>>>>", response.data.WCData)
            break;
          case "SSData":
            setSupportSystemData(response.data.SSData);
            // console.log(">>>>>>>>>>>>>", response.data.SSData)
            break;
          case "SCData":
            setSightControlData(response.data.SCData);
            // console.log(">>>>>>>>>>>>>", response.data.SCData)
            break;
          case "ECSData":
            setECSData(response.data.ECSData);
            //  console.log(">>>>>>>>>>>>>", response.data.ECSData)
            break;
        }
      })
      .catch(function (error) {
        switch (Name) {
          case "TCData":
            setTrackerControlData(TCData.TCData);
            // console.log("11111111", TCData.TCData)
            break;
          case "WCData":
            setWeaponControlData(WCData.WCData);
            // console.log("222222222", WCData.WCData)
            break;
          case "SSData":
            setSupportSystemData(SSData.SSData);
            // console.log(">>>>>>>>>>>>>", SSData.SSData)
            break;
          case "SCData":
            setSightControlData(SCData.SCData);
            // console.log(">>>>>>>>>>>>>", SCData.SCData)
            break;
          case "ECSData":
            setECSData(ECSData.ECSData);
            // console.log(">>>>>>>>>>>>>", ECSData.ECSData)
            break;
        }
        // console.log("error", error);

        // setpath("LYNX/INS_TABAR/"); //Default value
      })
      .finally(function () {
        // always executed
      });
  };

  useEffect(() => {
    if (path != undefined) {
      getResponseNode("TCData.json");
      getResponseNode("WCData.json");
      getResponseNode("SSData.json");
      getResponseNode("SCData.json");
      getResponseNode("ECSData.json");
    }
  }, [path]);

  return (
    <Box sx={{ width: "auto" }}>
      {/* <Box sx={{borderBottom:1,borderColor:'divider',width:'100%dd'}}> */}
      <Box
        sx={{ maxWidth: { xs: 3200, sm: 4800 }, bgcolor: "background.paper" }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="scrollable auto tabs example"
          indicatorColor="secondary"
          textColor="secondary"
        >
          {/* <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" textColor='secondary' indicatorColor='secondary'  > */}
          <Tab
            style={{ marginLeft: "1px", marginRight: "1px" }}
            icon={<TrackChangesIcon />}
            label="TRACKER CONTROL"
            {...a11yProps(0)}
            Data={TrackerControlData}
          />
          {/* <Tab icon={<HandymanIcon />} label="Weapon Control"{...a11yProps(1)} Data={WeaponControlData} /> */}
          <Tab
            icon={<InsertChartIcon />}
            label="ENGAGEMENT CONTROL SYSTEM"
            {...a11yProps(2)}
            Data={ECSData}
          />
          <Tab
            icon={<MyLocationIcon />}
            label="SIGHT CONTROL"
            {...a11yProps(3)}
            Data={SightControlData}
          />
          <Tab
            icon={<SupportAgentIcon />}
            label="SUPPORT SYSTEM"
            {...a11yProps(4)}
            Data={SupportSystemData}
          />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        {true && <FunctDefectPage Data={TrackerControlData}></FunctDefectPage>}
      </TabPanel>
      {/* <TabPanel value={value} index={1}>
        {true && <FunctDefectPage Data={WeaponControlData} ></FunctDefectPage>}
      </TabPanel> */}
      <TabPanel value={value} index={1}>
        {true && <FunctDefectPage Data={EngageCSData}></FunctDefectPage>}
      </TabPanel>
      <TabPanel value={value} index={2}>
        {true && <FunctDefectPage Data={SightControlData}></FunctDefectPage>}
      </TabPanel>
      <TabPanel value={value} index={3}>
        {true && <FunctDefectPage Data={SupportSystemData}></FunctDefectPage>}
      </TabPanel>
    </Box>
  );
}

function FunctDefectPage(props) {
  // const [selected, setSelected] = useState([]);
  const [rows, setRows] = useState([]);
  const [searched, setSearched] = useState("");
  const [MenuOptions, SetMenuOptions] = React.useState([]);
  const [AgencyName, SetAgencyName] = React.useState("SY");
  const [bID, SetbID] = React.useState();
  const [FilteredName, SetFilteredName] = useState([]);
  const [dialogData, SetdialogData] = React.useState([]);
  const [Oid, setOid] = React.useState();
  const [FinalFucntData, SetFinalFucntData] = useState([]);
  const [Dopen, setDOpen] = React.useState(false);
  const [selIndex, SetselIndex] = useState("1");

  const [SearchedTextLen, SetSearchedTextLen] = useState(0);

  const requestSearch = (e) => {
    setSearched(e.target.value);
    let SearchText = e.target.value;
    SetSearchedTextLen(SearchText.length);

    if (SearchText.length >= 0) {
      const filteredRows = props.Data.filter((row) => {
        return row.label.toLowerCase().includes(SearchText.toLowerCase());
      });
      //console.log(filteredRows)
      setRows(filteredRows);

      const names = filteredRows.map((obj) => ({
        id: obj.id,
        label: obj.label,
      }));
      //console.log(names)
      SetMenuOptions(names);

      if (filteredRows.length <= 0) {
        SetFinalFucntData([]);
      }
    } else {
      setRows([]);
      SetMenuOptions([]);
      SetFinalFucntData([]);
    }
  };

  useEffect(() => {}, [FinalFucntData]);

  const cancelSearch = () => {
    setSearched("");
    requestSearch(searched);
  };

  function backtoHome() {
    window.location.href = "/";
  }

  const handleChange = (e) => {
    const selectedOption = MenuOptions.find(
      (option) => option.id === e.target.value
    );
    if (selectedOption != undefined) {
      //console.log(selectedOption)

      const filteredRows = props.Data.filter((row) => {
        return row.id === selectedOption.id;
      });
      //console.log(filteredRows)
      SetFinalFucntData(filteredRows);

      const filtered = props.Data.filter((item) => {
        return item.Fid === selectedOption.id;
      });
      //console.log("filtered from interactive diagram",filtered)
      SetdialogData(filtered);
      SetselIndex(selectedOption.id);
    } else {
      SetFinalFucntData([]);
    }
  };

  useEffect(() => {
    if (props.Data != undefined) {
      const names = props.Data.map((obj) => ({ id: obj.id, label: obj.label }));
      //console.log(names)
      SetMenuOptions(names);
    }
  }, [props.Data]);
  return (
    <>
      {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>Bite Report Defect</h1> */}
      <center>
        <h2>Search Defect Topic</h2>
        <TextField
          id="search"
          type="search"
          placeholder="Defect Topic"
          sx={{ width: 600 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon fontSize="large" color="Highlight" />
              </InputAdornment>
            ),
          }}
          value={searched}
          onChange={requestSearch}
          onCancelSearch={cancelSearch}
        />
        <div style={{ paddingTop: "1rem" }}>
          <select
            onClick={handleChange}
            style={{
              fontSize: "large",
              color: "text.secondary",
              backgroundColor: "seashell",
              width: 600,
            }}
          >
            {SearchedTextLen <= 0 && (
              <option value="Select an option" style={{ fontSize: "large" }}>
                {"Select an option"}
              </option>
            )}

            {MenuOptions.map((option) => (
              <option
                key={option.id}
                value={option.id}
                style={{ fontSize: "medium" }}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </center>

      {FinalFucntData[0] != undefined && (
        <>
          <div style={{ paddingTop: "5rem", paddingLeft: "5rem" }}>
            <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>
              {FinalFucntData[0].label}
            </h2>
          </div>
          <Grid
            container
            direction="row"
            justifyContent="space-around"
            alignItems="center"
            style={{ paddingLeft: "5rem", paddingTop: "5rem" }}
          >
            <SupportDataComponent
              supportData={FinalFucntData}
              Data={dialogData}
              index={selIndex}
            ></SupportDataComponent>
          </Grid>
        </>
      )}
    </>
  );
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      roles="tabpanel"
      hidden={value !== index}
      id={"simple-tabpanel-${index}"}
      aria-labelledby={"simple-tabpanel-${index}"}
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
    id: "simple-tab-${index}",
    "aria-controls": "simple-tabpanel-${index}",
  };
}

//  function for display Text Procedure Icon and Data
function SupportDataComponent(props) {
  // //console.log("props.supportData", props.supportData[0].Support[0].imageLink)
  const BtnProcedureName = [
    // {
    //   "id": "1",
    //   "name": "Click here To View Trouble Shooting Procedure",
    //   "icon": <ImageIcon style={{ paddingRight: "2rem", minHeight: "5rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} />
    // },
    // {
    //   "id": "2",
    //   "name": "Click here To watch Video",
    //   "icon": <OndemandVideoIcon style={{ paddingRight: "2rem", minHeight: "5rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} />
    // },
    {
      id: "3",
      name: "Click here for Complete Flow Chart",
      icon: (
        <PictureAsPdfIcon
          style={{
            paddingRight: "2rem",
            minHeight: "5rem",
            maxHeight: "15rem",
            maxWidth: "15rem",
            minWidth: "15rem",
            color: "#f96464",
          }}
        />
      ),
    },
    {
      id: "4",
      name: "Click here for Interactive Procedure",
      icon: (
        <AdsClickIcon
          style={{
            paddingRight: "2rem",
            minHeight: "5rem",
            maxHeight: "15rem",
            maxWidth: "15rem",
            minWidth: "15rem",
            color: "black",
          }}
        />
      ),
    },
    {
      id: "5",
      name: "Rectified",
      icon: (
        <TroubleshootIcon
          style={{
            paddingRight: "2rem",
            minHeight: "5rem",
            maxHeight: "15rem",
            maxWidth: "15rem",
            minWidth: "15rem",
            color: "black",
          }}
        />
      ),
    },
  ];
  const [Dopen, setDOpen] = React.useState(false);
  const [dialogData, SetdialogData] = React.useState([]);
  const [bID, SetbID] = React.useState();
  const [FlowChartData, SetFlowChartData] = React.useState([]);
  const [selIndex, SetselIndex] = useState(0);
  const [ProjectPath, SetProjectPath] = useState();
  const [ProjectName, SetProjectName] = useState();

  const handleClick = (event) => {
    setDOpen(true);
    const clickedId = event.currentTarget.id;
    SetbID(clickedId);
    SetdialogData(ECSData);
  };

  const handleCloseDialog = () => {
    setDOpen(false);
  };

  //console.log("props.Data!=undefined && props.Data.length",props.Data.length)
  //var ServerIp = "http://192.168.0.20:8081"
  var ServerIp = "http://127.0.0.1:8081";
  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        let data = response.data.project[0].current_project;
        SetProjectName(data);
        SetProjectPath(`${process.env.PUBLIC_URL}/Projects/${data}`);
        // console.log(`${process.env.PUBLIC_URL}/Projects/${data}`)
      })
      .catch(function (error) {
        SetProjectPath(`${process.env.PUBLIC_URL}/Projects/LYNX/INS_TABAR`);
        SetProjectName("LYNX/INS_TABAR/");
      })
      .finally(function () {
        // always executed
      });
  }, []);

  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        ServerIp = configDetails.project[0].ServerIP[0].NodeServerIP;
      }
    }
  }

  return (
    <>
      {/* the button is mapped individually with id to maintain different style  */}
      {BtnProcedureName.map((item) => (
        <>
          {item.id === "5" && (
            <>
              <div
                style={{
                  paddingRight: "2rem",
                  minHeight: "15rem",
                  maxHeight: "15rem",
                  maxWidth: "15rem",
                  minWidth: "15rem",
                }}
                key={item.id}
              >
                <div
                  style={{
                    textAlign: "center",
                    backgroundColor: "rgb(255, 217, 181)",
                  }}
                >
                  <IconButton
                    id={item.id} // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft: "2rem" }}
                  >
                    {item.icon}
                  </IconButton>
                </div>
                <div style={{ textAlign: "center" }}>
                  <button
                    id={item.id}
                    key={item.id}
                    onClick={handleClick}
                    style={{
                      color: "blue",
                      backgroundColor: "rgb(255, 255, 240)",
                      fontSize: "14px",
                      fontFamily: "inherit",
                      width: "13rem",
                    }}
                  >
                    {item.name}
                  </button>
                </div>
              </div>
            </>
          )}

          {item.id === "4" && (
            <>
              <div
                style={{
                  paddingRight: "2rem",
                  minHeight: "15rem",
                  maxHeight: "15rem",
                  maxWidth: "15rem",
                  minWidth: "15rem",
                }}
                key={item.id}
              >
                <div
                  className="blink_me"
                  style={{
                    textAlign: "center",
                    backgroundColor: "#fff891",
                    border: "3px solid rgb(229,255,137)",
                  }}
                >
                  <IconButton
                    id={item.id} // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft: "2rem" }}
                  >
                    {item.icon}
                  </IconButton>
                </div>
                <div style={{ textAlign: "center" }}>
                  <button
                    id={item.id}
                    key={item.id}
                    onClick={handleClick}
                    style={{
                      color: "blue",
                      backgroundColor: "rgb(255, 255, 240)",
                      fontSize: "14px",
                      fontFamily: "inherit",
                      width: "13rem",
                    }}
                  >
                    {item.name}
                  </button>
                </div>
              </div>
            </>
          )}
          {item.id === "3" && (
            <>
              <div
                style={{
                  paddingRight: "2rem",
                  minHeight: "15rem",
                  maxHeight: "15rem",
                  maxWidth: "15rem",
                  minWidth: "15rem",
                }}
                key={item.id}
              >
                {/* <div style={{ textAlign: "center",  backgroundColor: "rgb(255, 255, 240)", border: "2px solid black" }}> */}
                <div
                  style={{
                    textAlign: "center",
                    backgroundColor: "rgb(255, 217, 181)",
                  }}
                >
                  <IconButton
                    id={item.id} // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft: "2rem" }}
                  >
                    {item.icon}
                  </IconButton>
                </div>
                <div style={{ textAlign: "center" }}>
                  <button
                    id={item.id}
                    key={item.id}
                    onClick={handleClick}
                    style={{
                      color: "blue",
                      backgroundColor: "rgb(255, 255, 240)",
                      fontSize: "14px",
                      fontFamily: "inherit",
                      width: "13rem",
                    }}
                  >
                    {item.name}
                  </button>
                </div>
              </div>
            </>
          )}
        </>
      ))}

      <Dialog open={Dopen} fullScreen onClose={handleCloseDialog}>
        <DialogContent style={{ paddingBottom: "5rem" }}>
          {props.supportData.map((row) => (
            <>
              {/* < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                <div>
                </div>
                <div>
                  <h4 style={{ color: 'white', textAlign: "center" }}> {row.label}</h4>
                </div>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button style={{ backgroundColor: "gray", color: "black" }} onClick={handleCloseDialog}>X</Button>
                </div>

              </div>
 */}

              <div
                style={{
                  alignItems: "center",
                  backgroundColor: "#536e99",
                  justifyContent: "space-between",
                  display: "flex",
                }}
              >
                <div style={{ textAlign: "right", color: "white" }}>
                  <Button
                    onClick={handleCloseDialog}
                    style={{ backgroundColor: "orange", color: "black" }}
                  >
                    X
                  </Button>
                </div>
                <div>
                  <h4 style={{ color: "white", textAlign: "center" }}>
                    {row.label}
                  </h4>
                </div>
                <div style={{ textAlign: "right", color: "white" }}>
                  <Button
                    onClick={handleCloseDialog}
                    style={{ backgroundColor: "orange", color: "black" }}
                  >
                    X
                  </Button>
                </div>
              </div>
            </>
          ))}
        </DialogContent>

        {props.supportData[0] != undefined && (
          <>
            {bID === "1" && (
              <ImageDisplayComponent
                image={props.supportData[0].imageLink}
              ></ImageDisplayComponent>
            )}
            {bID === "2" && (
              <VideoDisplayComponent
                video={props.supportData[0].videoLink}
              ></VideoDisplayComponent>
            )}
            {bID === "3" && (
              // <CustomPdfReader pdfLink={ProjectPath + "/" + props.supportData[0].pdfLink}></CustomPdfReader>

              <>
                <CustomPdfReaderfromServerExtra
                  HardDiskFileName={ProjectName + props.supportData[0].pdfLink}
                  ServerIp={ServerIp}
                ></CustomPdfReaderfromServerExtra>
              </>
            )}
            {bID === "4" && (
              <>
                {/* the flowchat component is called here in dilog */}
                {/* <VideoDisplayComponent video={props.supportData[0].pageLink}></VideoDisplayComponent> */}
                {/* <center> */}
                {/* <DynamicblockCalled data={dialogData} ></DynamicblockCalled> */}
                <iframe
                  width="98%"
                  height="98%"
                  src={props.supportData[0].pageLink}
                  style={{ marginTop: "-4rem" }}
                ></iframe>
                {/* </center> */}
              </>
            )}
            {bID === "5" && (
              <>
                <FireForm></FireForm>
              </>
            )}
          </>
        )}
        <DialogContent></DialogContent>
      </Dialog>
    </>
  );
}
// To display supportdata in Image format
function ImageDisplayComponent(props) {
  return (
    <>
      <Container style={{ paddingTop: "5rem" }}>
        <center>
          <div>
            <img style={{ alignItems: "center" }} src={props.image}></img>
          </div>
        </center>
      </Container>
    </>
  );
}
// To display supportdata in video format
function VideoDisplayComponent(props) {
  return (
    <>
      <Container style={{ width: "80%" }}>
        {/* <div style={{ alignItems: "center" }}>
          <ReactPlayer

            url={props.video}
            width='100%'
            height='100%'
            style={{position:"absolute",top:0,left:0}}
            controls={true}

          />
        </div> */}
        {/*  new code added by priya on dec 9 2024 */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "auto",
            maxWidth: "100%", // Prevents overflow if the player gets too wide
          }}
        >
          <div
            style={{
              position: "relative",
              paddingTop: "52.15%", // This ensures a 16:9 aspect ratio
              height: 0,
              overflow: "hidden",
              maxWidth: "100%", // Prevents the player from overflowing the parent container
            }}
          >
            <ReactPlayer
              url={props.video}
              controls={true}
              playing={true}
              height="100%" // Ensures player takes the full height of the wrapper
              width="100%" // Ensures player takes the full width of the wrapper
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%", // Makes sure the player scales with the aspect ratio
              }}
            />
          </div>
        </div>
      </Container>
    </>
  );
}
// To display supportdata in pdf format
function CustomPdfReader(props) {
  return (
    <div style={{ height: "100%", width: "100%", top: "2rem" }}>
      <object
        data={props.pdfLink}
        type="application/pdf"
        style={{ height: "90%", width: "100%" }}
      ></object>
    </div>
  );
}
export default BiteReportedDefectPage;
