import * as React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useCallback, useState, useEffect } from 'react';
import axios from 'axios';
import ReactFlow, {
  addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider, Controls, useNodesState,
  useEdgesState, MarkerType, ConnectionMode
} from 'reactflow';
import SBSMainReactangle from './SBSMainReactangle';
import 'reactflow/dist/style.css';
import { SBS_MAIN_Node } from './SBSMainNodeData';
import { SBS_MAIN_Edge } from './SBSMainNodeData';
import { SBS_MAIN_Node_NOPV } from './SBSMainNodeData';
import { SBS_MAIN_Node_TALWAR190 } from './SBSMainNodeData';
import { SBS_MAIN_Node_TEG190 } from './SBSMainNodeData';


import { TPC_Edge } from './NodeConfig/TPC_Edge';
import { TPC_Node } from './NodeConfig/TPC_Node';
// import { TPC_Data } from './DataConfig/TPC_Data';
import TPC_Data from './DataConfig/TPC_Data.json';

import { TrackerMountTMX_Edge } from './NodeConfig/TrackerMountTMX_Edge';
import { TrackerMountTMX_Node } from './NodeConfig/TrackerMountTMX_Node';
// import {TrackerMountTMX_Data} from  './DataConfig/TrackerMountTMX_Data';
import TrackerMountTMX_Data from './DataConfig/TrackerMountTMX_Data.json';

// import { CWCM_A190_Data } from './DataConfig/CWCM_A190_Data';
import { CWCM_SRGM_UG_Edge } from './NodeConfig/CWCM_SRGM_UG_Edge';
import { CWCM_SRGM_UG_Node } from './NodeConfig/CWCM_SRGM_UG_Node';
import CWCM_A190_Data from './DataConfig/CWCM_A190_Data.json';
// import { CWCM_76_Node_NOPV } from './NodeConfig/CWCM_A190_Node';
// import { CWCM_76_Edge_NOPV } from './NodeConfig/CWCM_A190_Edge';




import { TDS_With_JIM_Edge } from './NodeConfig/TDS_With_JIM_Edge';
import { TDS_With_JIM_Node } from './NodeConfig/TDS_With_JIM_Node';
import TDS_With_JIM_Data from './DataConfig/TDS_With_JIM_Data.json';

import TCC_Data from './DataConfig/TCC_Data.json';
import { TCC_Edge } from './NodeConfig/TCC_Edge';
import { TCC_Node } from './NodeConfig/TCC_Node';
import { TCC_Node_NOPV } from './NodeConfig/TCC_Node';
import { TCC_Node_TEG190 } from './NodeConfig/TCC_Node';

import WCC_Data from './DataConfig/WCC_Data.json';
import { WCC_Edge } from './NodeConfig/WCC_Edge';
import { WCC_Node } from './NodeConfig/WCC_Node';
import { WCC_Node_NOPV } from './NodeConfig/WCC_Node';
import { WCC_Node_TEG190 } from './NodeConfig/WCC_Node';

import { PMS_Node } from './NodeConfig/PMS_Node';
import { PMS_Edge } from './NodeConfig/PMS_Edge';
import PMS_Data from './DataConfig/PMS_Data.json';
import { PMS_Node_NOPV } from './NodeConfig/PMS_Node';
import { PMS_Node_TALWAR190 } from './NodeConfig/PMS_Node';
import { PMS_Node_TEG190 } from './NodeConfig/PMS_Node';

import { CMU_With_VDU_AND_FCC_Edge } from './NodeConfig/CMU_With_VDU_AND_FCC_Edge';
import { CMU_With_VDU_AND_FCC_Node } from './NodeConfig/CMU_With_VDU_AND_FCC_Node';
import CMU_With_VDU_AND_FCC_Data from './DataConfig/CMU_With_VDU_AND_FCC_Data.json';
// import CMU_With_VDU_AND_FCC_Edge from './NodeConfig/CMU_With_VDU_AND_FCC_Edge.json';
import { CMU_With_VDU_AND_FCC_Node_NOPV } from './NodeConfig/CMU_With_VDU_AND_FCC_Node';
import { CMU_With_VDU_AND_FCC_Node_TEG190 } from './NodeConfig/CMU_With_VDU_AND_FCC_Node';

import CHILLER_UNIT_Data from './DataConfig/CHILLER_UNIT_Data.json';
import { Chiller_Unit_Edge_NOPV } from './NodeConfig/Chiller_Unit_Edge';
import { Chiller_Unit_Node_NOPV } from './NodeConfig/Chiller_Unit_Node';

import THERMAL_IMAGER_Data from './DataConfig/THERMAL_IMAGER_Data.json';
import { Thermal_Imager_Edge } from './NodeConfig/Thermal_Imager_Edge';
import { Thermal_Imager_Node } from './NodeConfig/Thermal_Imager_Node';

import LASER_RANGE_Data from './DataConfig/LASER_RANGE_Data.json';
import { Laser_Range_Edge } from './NodeConfig/Laser_Range_Edge';
import { Laser_Range_Node } from './NodeConfig/Laser_Range_Node';

import TV_CAMERA_Data from './DataConfig/TV_CAMERA_Data.json';
import { Tv_Camera_Edge } from './NodeConfig/Tv_Camera_Edge';
import { Tv_Camera_Node } from './NodeConfig/Tv_Camera_Node';

import LOCAL_REFERENCE_Data from './DataConfig/LOCAL_REFERENCE_Data.json';
import { Local_Reference_Edge } from './NodeConfig/Local_Reference_Edge';
import { Local_Reference_Node } from './NodeConfig/Local_Reference_Node';

import { CWCM_SR_Edge } from './NodeConfig/CWCM_SR_Edge';
import { CWCM_SR_Node } from './NodeConfig/CWCM_SR_Node';
import CWCM_SR_Data from './DataConfig/CWCM_SR_Data.json';



import TSC_Data from './DataConfig/TSC_Data.json';
import { TSC_Edge } from './NodeConfig/TSC_Edge';
import { TSC_Node } from './NodeConfig/TSC_Node';

import { X_BAND_RADAR_Edge } from './NodeConfig/X_BAND_RADAR_Edge';
import { X_BAND_RADAR_Node } from './NodeConfig/X_BAND_RADAR_Node';
import X_BAND_RADAR_Data from './DataConfig/X_BAND_RADAR_Data.json';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import SBSSubReactangle from "./SBSSubReactangle";
import { Alert, IconButton, Box, TableContainer } from '@mui/material';

import CloseIcon from '@mui/icons-material/Close';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import { is } from 'date-fns/locale';
import { Grid } from '@mui/material';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import { useDispatch, useSelector } from "react-redux";
import { CustomPdfReaderfromServerExtra } from '../PeriodicMaintenance/PeriodicMaintenancePage';



const nodeTypes = { rectangle: SBSMainReactangle };
const SubnodeTypes = { rectangle: SBSSubReactangle };




function LYNXNGOPVSBSMainNodeLayoutMain(props) {

  const [buttonID, SetbuttonID] = useState("1");
  const [NodeData, SetNodeData] = useState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(SBS_MAIN_Edge);
  const [nodes, setNodes] = useState(SBS_MAIN_Node);
  const [ImageData, SetImageData] = useState([]);
  const [NodeChangeData, SetNodeChangeData] = useState([]);
  const [display, SetDisplay] = useState("1");

  const [Subnodes, setSubNodes] = useState([]);
  const [Subedges, setSubEdges, onSubEdgesChange] = useEdgesState([]);
  const [SubData, SetSubData] = useState([]);
  const [path, setpath] = useState();
  const [ConfigDetails, SetConfigDetails] = useState([]);
  const [searchPath, SetsearchPath] = useState("");
  const [LiveCMUData, SetLiveCMUData] = useState();
  const [LiveCWCMA190Data, SetLiveCWCMA190Data] = useState();
  const [LiveCWCMSRData, SetLiveCWCMSRData] = useState();
  const [LivePMSData, SetLivePMSData] = useState();
  const [LiveTCCData, SetLiveTCCData] = useState();
  const [LiveTDSData, SetLiveTDSData] = useState();
  const [LiveTPCData, SetLiveTPCData] = useState();
  const [LiveTMXData, SetLiveTMXData] = useState();
  const [LiveTSCData, SetLiveTSCData] = useState();
  const [LiveWCCData, SetLiveWCCData] = useState();
  const [LiveXBANDData, SetLiveXBANDData] = useState();
  const [Dopen, setDOpen] = React.useState(false);
  const [HeadingName, SetHeadingName] = useState();
  
  const [LiveChillerUnit, SetLiveChillerUnit] = useState();
  const [LiveTvCameraUnit, SetLiveTvCameraUnit] = useState();
  const [LiveLocalReference, SetLiveLocalReference] = useState();
  const [LiveLaserRange, SetLiveLaserRange] = useState();
  const [LiveThermalImager, SetLiveThermalImager] = useState();



  const [data, Setdata] = useState();
  function funtion() {
    window.location.href = "/"
  }
  const dispatch = useDispatch();

  function handleCloseDialog() {
    setDOpen(false)
    SetDisplay("1")
  }

  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.project[0].current_project;
        setpath(data);

        SetConfigDetails(response.data);
        //  console.log("!!!!!!!!!", data)

        let data2 = response.data.project[0].search_path;
        SetsearchPath(data2);
        // console.log("!!!!!!!!!", data2)

      })
      .catch(function (error) {
        // handle error
        setpath("LYNX/INS_TABAR/"); //Default value

        SetConfigDetails(ConfigDetails.project);

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);







  const getResponseData = (dataName) => {

    // console.log(">>>>>>>>>>>>>>>", dataName)

    let Name = dataName.split(".")[0];

    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}SSB/DataConfig/${dataName}`)
      .then(function (response) {

        switch (Name) {
          case "CMU_With_VDU_AND_FCC_Data":
            SetLiveCMUData(response.data.CMU_With_VDU_AND_FCC_Data)

            break;
          case "CWCM_SR_Data":
            SetLiveCWCMSRData(response.data.CWCM_SR_Data)

            break;
          case "TSC_Data":
            SetLiveTSCData(response.data.TSC_Data)
            break;
          case "X_BAND_RADAR_Data":
            SetLiveXBANDData(response.data.X_BAND_RADAR_Data)
            break;
          case "TPC_Data":
            SetLiveTPCData(response.data.TPC_Data)
            break;
          case "TrackerMountTMX_Data":
            SetLiveTMXData(response.data.TrackerMountTMX_Data)
            break;
          case "CWCM_A190_Data":
            SetLiveCWCMA190Data(response.data.CWCM_A190_Data)
            break;
          case "TDS_With_JIM_Data":
            SetLiveTDSData(response.data.TDS_With_JIM_Data)
            break;
          case "TCC_Data":
            SetLiveTCCData(response.data.TCC_Data)
            break;
          case "WCC_Data":
            SetLiveWCCData(response.data.WCC_Data)
            break;
          case "PMS_Data":
            SetLivePMSData(response.data.PMS_Data)
            break;
          case "CHILLER_UNIT_Data":
            SetLiveChillerUnit(response.data.CHILLER_UNIT_Data)
            break;

          case "TV_CAMERA_Data":
            SetLiveTvCameraUnit(response.data.TV_CAMERA_Data)
            break;

          case "LOCAL_REFERENCE_Data":
            SetLiveLocalReference(response.data.LOCAL_REFERENCE_Data)
            break;

          case "LASER_RANGE_Data":
            SetLiveLaserRange(response.data.LASER_RANGE_Data)
            
            break;

          case "THERMAL_IMAGER_Data":
            SetLiveThermalImager(response.data.THERMAL_IMAGER_Data)
           
            break;

        }


      })
      .catch(function (error) {

        switch (Name) {
          case "CMU_With_VDU_AND_FCC_Data":
            SetLiveCMUData(CMU_With_VDU_AND_FCC_Data.CMU_With_VDU_AND_FCC_Data)

            break;
          case "CWCM_SR_Data":
            SetLiveCWCMSRData(CWCM_SR_Data.CWCM_SR_Data)
            break;
          case "TSC_Data":
            SetLiveTSCData(TSC_Data.TSC_Data)
            break;
          case "X_BAND_RADAR_Data":
            SetLiveXBANDData(X_BAND_RADAR_Data.X_BAND_RADAR_Data)
            break;
          case "TPC_Data":
            SetLiveTPCData(TPC_Data.TPC_Data)
            break;
          case "TrackerMountTMX_Data":
            SetLiveTMXData(TrackerMountTMX_Data.TrackerMountTMX_Data)
            break;
          case "CWCM_A190_Data":
            SetLiveCWCMA190Data(CWCM_A190_Data.CWCM_A190_Data)
            break;
          case "TDS_With_JIM_Data":
            SetLiveTDSData(TDS_With_JIM_Data.TDS_With_JIM_Data)
            break;
          case "TCC_Data":
            SetLiveTCCData(TCC_Data.TCC_Data)
            break;
          case "WCC_Data":
            SetLiveWCCData(WCC_Data.WCC_Data)
            break;
          case "PMS_Data":
            SetLivePMSData(PMS_Data.PMS_Data)
            break;
          case "CHILLER_UNIT_Data":
            SetLiveChillerUnit(CHILLER_UNIT_Data.CHILLER_UNIT_Data)
            break;
          case "TV_CAMERA_Data":
            SetLiveTvCameraUnit(TV_CAMERA_Data.TV_CAMERA_Data)
            break;
          case "LOCAL_REFERENCE_Data":
            SetLiveLocalReference(LOCAL_REFERENCE_Data.LOCAL_REFERENCE_Data)
            break;
          case "LASER_RANGE_Data":
            SetLiveLaserRange(LASER_RANGE_Data.LASER_RANGE_Data)
            break;
          case "THERMAL_IMAGER_Data":
            SetLiveThermalImager(THERMAL_IMAGER_Data.THERMAL_IMAGER_Data)
          
            break;

        }
        // console.log(error);



      })
      .finally(function () {
        // always executed
      });
  };

  useEffect(() => {
  
    if (path != undefined) {
      getResponseData("CMU_With_VDU_AND_FCC_Data.json");
      getResponseData("CWCM_SR_Data.json");
      getResponseData("TSC_Data.json");
      getResponseData("X_BAND_RADAR_Data.json");
      getResponseData("TPC_Data.json");
      getResponseData("TrackerMountTMX_Data.json");
      getResponseData("CWCM_A190_Data.json");
      getResponseData("TDS_With_JIM_Data.json");
      getResponseData("TCC_Data.json");
      getResponseData("WCC_Data.json");
      getResponseData("PMS_Data.json");
      getResponseData("CHILLER_UNIT_Data.json");
      getResponseData("TV_CAMERA_Data.json");
      getResponseData("LOCAL_REFERENCE_Data.json");
      getResponseData("LASER_RANGE_Data.json");
      getResponseData("THERMAL_IMAGER_Data.json");
    }


    if (path === "LYNX-NGOPV/INS_SUNAYNA/" || path === "LYNX-NGOPV/INS_SUMITRA/" || path === "LYNX-NGOPV/INS_SARYU/" || path === "LYNX-NGOPV/INS_SUMEDHA/") {
      setEdges(SBS_MAIN_Edge);
      setNodes(SBS_MAIN_Node_TALWAR190);
    }
    else if (path === "LYNX-NGOPV/INS_TABAR/" || path === "LYNX-NGOPV/INS_TALWAR/" || path === "LYNX-NGOPV/INS_TRISHUL/"|| path === "LYNX-NGOPV/INS_NGOPV/") {
      setEdges(SBS_MAIN_Edge);
      setNodes(SBS_MAIN_Node_TALWAR190);
    }
    else if (path === "LYNX-NGOPV/INS_TEG/" || path === "LYNX-NGOPV/INS_TARKASH/" || path === "LYNX-NGOPV/INS_TRIKAND/") {
      setEdges(SBS_MAIN_Edge);
      setNodes(SBS_MAIN_Node_TALWAR190);
    }


  }, [path]);


  function SBSMainNodeLayoutClick(event) {



    let dataStr = event.target.id
    if (dataStr.length > 0) {
      // 👇️ filter with 1 condition

      const filteredData = SBS_MAIN_Node.filter(item => {

        return (item.id === event.target.id);


      });

      SetNodeChangeData(filteredData)
      SetDisplay("2")
      setDOpen(true)


      switch (filteredData[0].id) {

        case '2':

          setSubNodes(TrackerMountTMX_Node);
          setSubEdges(TrackerMountTMX_Edge);

          SetSubData(LiveTMXData);
          SetHeadingName("TRACKER  MOUNT  TMX")
          // console.log("LiveTMXData", LiveTMXData)
          break;

        case '3':

          setSubNodes(Thermal_Imager_Node);
          setSubEdges(Thermal_Imager_Edge);

          SetSubData(LiveThermalImager);
          SetHeadingName("THERMAL  IMAGER(WITH 640 X 512 DET ELEMENT)")
          break;

        // case '4':

        //   setSubNodes(Laser_Range_Node);
        //   setSubEdges(Laser_Range_Edge);

        //   SetSubData(LiveLaserRange);
        //   SetHeadingName("LASER RANGE FINDER")
        //   break;

        case '5':

          setSubNodes(Tv_Camera_Node);
          setSubEdges(Tv_Camera_Edge);

          SetSubData(LiveTvCameraUnit);
          SetHeadingName("TV CAMERA UNIT")
          break;

        case '23':
          setSubNodes(Local_Reference_Node);
          setSubEdges(Local_Reference_Edge);

          SetSubData(LiveLocalReference);
          SetHeadingName("LOCAL REFERENCE SYSTEM-MARINS")
          break;

        case '14':

          if (path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            // setSubNodes(CWCM_76_Node_NOPV);
            // setSubEdges(CWCM_76_Edge_NOPV);
            SetHeadingName("COMPACT WEAPON CONTROL MODULE 76")
          }
          else {
            setSubNodes(CWCM_SRGM_UG_Node);
            setSubEdges(CWCM_SRGM_UG_Edge);
            SetHeadingName("COMPACT  WEAPON  CONTROL  MODULE - SRGM  UG")
          }


          SetSubData(LiveCWCMA190Data);
          // SetHeadingName("COMPACT  WEAPON  CONTROL  MODULE  A190")
          // console.log("444444444444444", LiveCWCMA190Data)
          break;
        case '6':
          setSubNodes(X_BAND_RADAR_Node);
          setSubEdges(X_BAND_RADAR_Edge);

          SetSubData(LiveXBANDData);
          SetHeadingName("X-BAND RADAR")
          // console.log("44444444444", LiveXBANDData)
          break;
        case '8':
          setSubNodes(TPC_Node);
          setSubEdges(TPC_Edge);

          SetSubData(LiveTPCData);
          SetHeadingName("TRACKER PROCESSOR CABINET")
          // console.log("444444444444", LiveTPCData)
          break;
        case '7':
          setSubNodes(TSC_Node);
          setSubEdges(TSC_Edge);

          SetSubData(LiveTSCData);
          SetHeadingName("TRACKER SERVO CABINET")
          // console.log("444444", LiveTSCData)
          break;

        case '9':

          if (path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(Chiller_Unit_Node_NOPV);
            setSubEdges(Chiller_Unit_Edge_NOPV);

          }
          else {

            setSubNodes(Chiller_Unit_Node_NOPV);
            setSubEdges(Chiller_Unit_Edge_NOPV);
          }
          SetHeadingName("CHILLER UNIT")
          SetSubData(LiveChillerUnit);
          break;


        case '16':
          setSubNodes(TDS_With_JIM_Node);
          setSubEdges(TDS_With_JIM_Edge);

          SetSubData(LiveTDSData);
          SetHeadingName("TARGET DESIGNATOR  SIGHT  WITH  JIM LR")
          // console.log("4444444444444444", LiveTDSData)
          break;

        case '12':

          if (path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(TCC_Node_NOPV);
            setSubEdges(TCC_Edge);

          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/") {
            setSubNodes(TCC_Node_TEG190);
            setSubEdges(TCC_Edge);
          }
          else {
            setSubNodes(TCC_Node);
            setSubEdges(TCC_Edge);
          }



          SetSubData(LiveTCCData);
          SetHeadingName("TCC (VISTA CONSOLE,PROC H/W & S/W)")
          // console.log("44444444444", LiveTCCData)
          break;

        case '13':

          if (path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(WCC_Node_NOPV);
            setSubEdges(WCC_Edge);
          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/") {
            setSubNodes(WCC_Node_TEG190);
            setSubEdges(WCC_Edge);
          }
          else {
            setSubNodes(WCC_Node);
            setSubEdges(WCC_Edge);
          }


          SetSubData(LiveWCCData);
          SetHeadingName("WCC (VISTA CONSOLE,PROC H/W & S/W)")
          // console.log("44444444444", LiveWCCData)
          break;

        case '17':

          if (path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(PMS_Node_NOPV);
            setSubEdges(PMS_Edge);
          }
          else if (path === "LYNX/INS_TABAR/" || path === "LYNX/INS_TALWAR/" || path === "LYNX/INS_TRISHUL/") {
            setSubNodes(PMS_Node_TALWAR190);
            setSubEdges(PMS_Edge);
          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/") {
            setSubNodes(PMS_Node_TEG190);
            setSubEdges(PMS_Edge);
          }
          else {
            setSubNodes(PMS_Node);
            setSubEdges(PMS_Edge);

          }


          SetSubData(LivePMSData);
          SetHeadingName("PMS (VISTA CONSOLE,PROC H/W & SW)")
          // console.log("444444444444", LivePMSData)
          break;

        case '11':
          if (path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(CMU_With_VDU_AND_FCC_Node_NOPV);
            setSubEdges(CMU_With_VDU_AND_FCC_Edge);

          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRISHUL/") {

            setSubNodes(CMU_With_VDU_AND_FCC_Node_TEG190);
            setSubEdges(CMU_With_VDU_AND_FCC_Edge);
          }
          else {

            setSubNodes(CMU_With_VDU_AND_FCC_Node);
            setSubEdges(CMU_With_VDU_AND_FCC_Edge);
          }


          SetSubData(LiveCMUData);
          SetHeadingName("CMU  (WITH   VDU   AND   FCC)")
          // console.log("11", CMU_With_VDU_AND_FCC_Node)


          break;
        case '15':
          setSubNodes(CWCM_SR_Node);
          setSubEdges(CWCM_SR_Edge);

          SetSubData(LiveCWCMSRData);
          SetHeadingName("COMPACT  WEAPON  CONTROL  MODULE - SR")
          // console.log("4444444444", CWCM_SR_Node)
          break;


        default:
          alert("No data found");
          SetDisplay("1")
          break;

      }

    }
  }

  React.useEffect(() => {


  }, [SubData])




  function SBSMainNodeLayoutClick2() {

    SetDisplay("1")

  }

  const [position, setPosition] = useState({ x: 0, y: 0 });


  return (

    <>

      <div>
        <>
          {/* if display equal to one then green cards are visible */}
          {display === "1" && (
            <>

              <TableContainer component={Paper} style={{ height: "65rem" }}>
                <Table sx={{ height: 'max-content' }} aria-label="simple table"  >
                  <div style={{ width: '105vw', height: '500vh', alignSelf: 'flex-start' }}>



                    <ReactFlow

                      nodes={nodes}
                      edges={edges}
                      // onNodesChange={onNodesChange}
                      // onEdgesChange={onEdgesChange}
                      // onConnect={onConnect}


                      nodeTypes={nodeTypes}
                      onClick={SBSMainNodeLayoutClick}
                      attributionPosition="top-right"
                      connectionMode={ConnectionMode.Loose}
                    />

                  </div>

                </Table>
              </TableContainer>
            </>
          )}

        </>

      </div>

      {/* if display is equal to two then pink cards are seen */}
      {display === "2" && (
        <>
          <Dialog

            fullScreen
            open={Dopen}
            onClose={handleCloseDialog}>
            <DialogContentText>
              {/* < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", paddingBottom: "1rem" }}>
                <div>
                </div>

                <>
                  <div>
                    <h4 style={{ color: 'white', textAlign: "center" }}>{HeadingName}</h4>
                  </div>
                </>

                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button onClick={handleCloseDialog} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                </div>

              </div>

              <div style={{ paddingTop: "1rem" }}>

              </div> */}


              < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button style={{ backgroundColor: "orange", color: "black" }} onClick={handleCloseDialog}>X</Button>
                </div>

                <div>
                  <h4 style={{ color: 'white', textAlign: "center" }}>{HeadingName}</h4>
                </div>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button style={{ backgroundColor: "orange", color: "black" }} onClick={handleCloseDialog}>X</Button>
                </div>

              </div>
            </DialogContentText>

            <DialogContentText>

              <hr></hr>
              <TableContainer component={Paper} style={{ height: "60rem", marginTop: "1rem", marginBottom: '1rem' }}>
                <Table sx={{ height: 'max-content' }} aria-label="simple table"  >
                  <SBS_SUB_MainNodeLayout Subnodes={Subnodes} Subedges={Subedges} SubData={SubData} HeadingName={HeadingName} style={{ alignSelf: 'flex' }}></SBS_SUB_MainNodeLayout>
                </Table>
              </TableContainer>
              <hr></hr>

            </DialogContentText>


          </Dialog>
        </>

      )}


    </>
  );
}

function SBS_SUB_MainNodeLayout(props) {
  const [nodes, setNodes] = useState(props.Subnodes);

  const [SubData, SetSubData] = useState(props.SubData);
  const [edges, setEdges, onEdgesChange] = useEdgesState(props.Subedges);
  const [anchorEl, setAnchorEl] = React.useState(null);
  // const onNodesChange = useCallback(
  //   (changes) =>


  //     setNodes((nds) => applyNodeChanges(changes, nds)),
  //   [setNodes],




  // );

  const [position, setPosition] = useState({ x: 0, y: 0 });
  // const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);


  const [buttonID, SetbuttonID] = useState("1");


  const [Display, SetDisplay] = useState("1");
  const [ImageData, SetImageData] = useState([]);




  const [contextMenu, setContextMenu] = useState(null);
  const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);
  const [contextMenuData, setContextMenuData] = useState([]);


  const handleNodeContextMenu = (event, node) => {

    event.preventDefault();

    // console.log("handleNodeContextMenu handleNodeContextMenu",event.target.id)

    let dataStr = event.target.id
    if (dataStr.length > 0) {
      //console.log(event.target.id)




      // setIsContextMenuOpen(true);

      setContextMenu({ x: event.clientX, y: event.clientY });


      SetbuttonID(event.target.id);


      // alert((event.target.id))


      const filteredData = props.SubData.filter(item => {

        return (item.imageID === event.target.id);

      });



      if (filteredData[0] != undefined) {

        setIsContextMenuOpen(true);

      }
      else {

        setIsContextMenuOpen(false);

      }


      SetImageData(filteredData)
      setContextMenuData(filteredData);



    }

  };
  React.useEffect(() => {


  }, [ImageData])

  return (
    <>

      <div style={{ width: '200vw', height: '150vh', alignSelf: 'flex-start' }}>


        <ReactFlow

          nodes={props.Subnodes}
          edges={props.Subedges}
          // onNodesChange={onNodesChange}
          // onEdgesChange={onEdgesChange}
          // onConnect={onConnect}
          nodeTypes={SubnodeTypes}
          data={props.SubData}
          onClick={handleNodeContextMenu}
          // style={{ alignSelf: 'flex-start' }}
          attributionPosition="top-right"
          connectionMode={ConnectionMode.Loose}


        />



        {isContextMenuOpen && (
          <>

            <ContextMenu x={contextMenu.x} y={contextMenu.y} handleClose={() => setIsContextMenuOpen(false)} isContextMenuOpen={isContextMenuOpen} Jdata={ImageData} />


          </>

        )}


      </div>







    </>
  )

}




const ContextMenu = ({ x, y, handleClose, isContextMenuOpen, Jdata, }) => {



  const [ID, SetID] = React.useState(0);
  const [Dopen, setDOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const [title, setTitle] = React.useState(0);
  const [ConfigDetails, SetConfigDetails] = useState([]);
  const [searchPath, SetsearchPath] = useState("");
  const [MenuDisplay, SetMenuDisplay] = React.useState(isContextMenuOpen);
  const [ProjectPath, SetProjectPath] = useState()
  const [ProjectName, SetProjectName] = useState()

  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)

  //var ServerIp = "http://192.168.0.20:8081"
  var ServerIp = "http://127.0.0.1:8081"
  var API = "/mrot/"
  //var PythonServerIP = "http://192.168.0.20:8000" + API
  var PythonServerIP = "http://127.0.0.1:8000" + API


  // var PythonServerIP = "http://192.168.0.20:80001"+API
  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].PythonServerIP != undefined) {

        PythonServerIP = configDetails.project[0].ServerIP[0].PythonServerIP + API
        ServerIp = configDetails.project[0].ServerIP[0].NodeServerIP

      }

    }

  }
  // console.log("Jdata from SSB", Jdata)

  function Title() {
    // console.log(props.ImageData)

    setTitle(1);
    setDOpen(true);
    SetMenuDisplay(2)


  }
  function Description() {

    setTitle(2)
    setDOpen(true);
    SetMenuDisplay(2)



  }

  const Exit = () => {

    handleClose();

  };

  const handleClickOpen = () => {

    setDOpen(true);


  };

  const handleCloseDialog = () => {
    setDOpen(false);
    handleClose();
  };

  React.useEffect(() => {


  }, [MenuDisplay])


  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {


        let data = response.data.project[0].current_project;
        SetProjectPath(`${process.env.PUBLIC_URL}/Projects/${data}`)
        SetProjectName(data)

      })
      .catch(function (error) {

        SetProjectPath(`${process.env.PUBLIC_URL}/Projects/LYNX/INS_TABAR`)
        SetProjectName('LYNX/INS_TABAR')


      })
      .finally(function () {
        // always executed
      });
  }, []);


  useEffect(() => {

    // console.log("ProjectPath ProjectPath SSB ",ProjectPath)

  }, [ProjectPath])


  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: y,
          left: x,
          background: 'white',
          boxShadow: '0px 2px 2px 0px rgba(0,0,0,0.15)',
          'padding-left': '15px',
          'padding-right': '15px',
          zIndex: 9999, // Ensures the context menu appears on top
        }}
      >

        {
          Jdata != undefined && (
            <>
              {MenuDisplay == 1 && (

                <div>
                  <p onClick={Title} style={{ 'textAlign': 'left', 'fontWeight': 'bolder', 'cursor': "pointer" }}>Image </p>
                  <p onClick={Description} style={{ 'textAlign': 'left', 'fontWeight': 'bolder', 'cursor': "pointer" }}>Unit Functional Diagram</p>
                  <p onClick={Exit} style={{ 'textAlign': 'left', 'fontWeight': 'bolder', 'cursor': "pointer" }}>Exit</p>
                </div>
              )}
            </>
          )
        }

      </div>
      <div>

        {/* ******************if lnyc/ins-tabar is not undefined then enter in dialog ************************* */}


        {Jdata != undefined && (
          <>
            <Dialog
              fullScreen
              open={Dopen}
              onClose={handleCloseDialog}

            >
              {/* {console.log(Jdata)} */}
              {title == 1 && Jdata.map((icon) => {
                return (
                  <>



                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                      <div style={{ textAlign: "right", color: 'white' }}>
                        <Button style={{ backgroundColor: "orange", color: "black" }} onClick={handleCloseDialog}>X</Button>
                      </div>

                      <div>
                        <h4 style={{ color: 'white', textAlign: "center" }}>Image Information </h4>
                      </div>
                      <div style={{ textAlign: "right", color: 'white' }}>
                        <Button style={{ backgroundColor: "orange", color: "black" }} onClick={handleCloseDialog}>X</Button>
                      </div>

                    </div>
                  </>




                )
              })
              }



              {title == 2 && Jdata.map((icon) => {
                return (
                  <>



                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                      <div style={{ textAlign: "right", color: 'white' }}>
                        <Button style={{ backgroundColor: "orange", color: "black" }} onClick={handleCloseDialog}>X</Button>
                      </div>

                      <div>
                        <h4 style={{ color: 'white', textAlign: "center" }}> Unit Functional  Diagram Information</h4>
                      </div>
                      <div style={{ textAlign: "right", color: 'white' }}>
                        <Button style={{ backgroundColor: "orange", color: "black" }} onClick={handleCloseDialog}>X</Button>
                      </div>

                    </div>
                  </>

                )
              })
              }



              <DialogContent>
                <DialogContentText style={{ color: 'black', backgroundColor: 'lightgrey', textAlign: "center" }}>


                  {title == 1 && Jdata.map((icon) => {
                    return (
                      <h1>{icon.data[0].content[0].title}</h1>

                    )
                  })
                  }
                  {title == 2 && Jdata.map((icon) => {
                    return (
                      <h1>{icon.data[0].content[0].description}</h1>

                    )
                  })
                  }


                </DialogContentText>
                <DialogContentText style={{ color: 'black', backgroundColor: 'lightgrey', textAlign: "center" }}>
                  {title == 1 && (

                    <>

                      {Jdata != undefined && (
                        <>
                          {Jdata.map((icon) => (

                            <>

                              {/* <img src={ProjectPath + "/" + icon.data[0].content[0].image} style={{ height: "80vh", width: "80vw" }} /> */}
                              {/* <object data={ProjectPath + "/" + icon.data[0].content[0].image} type="application/pdf" style={{ height: "56rem", width: "100%" }}></object> */}


                              <CustomPdfReaderfromServerExtra HardDiskFileName={ProjectName + icon.data[0].content[0].image} ServerIp={ServerIp}></CustomPdfReaderfromServerExtra>
                            </>

                          ))}
                        </>
                      )}


                      {Jdata[0].data[0].content[0].image == undefined && (
                        <>
                          {alert("No Data Found")}

                        </>

                      )}

                    </>

                  )}

                  {title == 2 && (

                    <>
                      {Jdata != undefined && (
                        <>
                          {Jdata.map((icon) => {
                            return (
                              <>

                                {/* <object data={ProjectPath + "/" + icon.data[0].content[0].pdfLink} type="application/pdf" style={{ height: "56rem", width: "100%" }}></object>  */}

                                <CustomPdfReaderfromServerExtra HardDiskFileName={ProjectName + icon.data[0].content[0].pdfLink} ServerIp={ServerIp}></CustomPdfReaderfromServerExtra>
                              </>
                            )
                          })}
                        </>
                      )}


                      {Jdata[0].data[0].content[0].pdfLink == undefined && (
                        <>
                          {alert("No Data Found")}

                        </>

                      )}


                    </>
                  )}

                </DialogContentText>
              </DialogContent>

            </Dialog>
          </>
        )}


      </div>
    </>
  );
};

// To display supportdata in pdf format
function CustomPdfReader(props) {
  return (
    <div style={{ height: "100%", width: "100%", top: "2rem" }}>
      <center>
        <object data={props.pdfLink} type="application/pdf" style={{ height: "56rem", width: "100%" }}>

        </object>
      </center>
    </div>

  )

}





export default LYNXNGOPVSBSMainNodeLayoutMain;
