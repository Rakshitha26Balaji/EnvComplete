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
import {SBS_MAIN_Node} from './SBSMainNodeData';

import { SBS_MAIN_Edge } from './SBSMainNodeData';
import { SBS_MAIN_Node_NOPV } from './SBSMainNodeData';
import { SBS_MAIN_Node_TALWAR190 } from './SBSMainNodeData';
import { SBS_MAIN_Node_TEG190 } from './SBSMainNodeData';
import { Remote_Display_2_Edge} from './NodeConfig/Remote_Display_2_Edge';
import { Remote_Display_2_Node} from './NodeConfig/Remote_Display_2_Node';

import { Cab_1_Transmitter_Cabinet_1_Edge } from './NodeConfig/Cab_1_Transmitter_Cabinet_1_Edge';
import { Cab_1_Transmitter_Cabinet_1_Node } from './NodeConfig/Cab_1_Transmitter_Cabinet_1_Node';
import CAB_1_TRANSMITTER_CABINET_1_Data from './DataConfig/CAB_1_TRANSMITTER_CABINET_1_Data.json';






import {  Workstation_Cabinet_Edge } from './NodeConfig/Workstation_Cabinet_Edge';
import {  Workstation_Cabinet_Node } from './NodeConfig/Workstation_Cabinet_Node';



import { Resistive_Load_Edge } from './NodeConfig/Resistive_Load_Edge';
import { Resistive_Load_Node } from './NodeConfig/Resistive_Load_Node';




import { Cab_2_Transmitter_Cabinet_2_Edge } from './NodeConfig/Cab_2_Transmitter_Cabinet_2_Edge';
import { Cab_2_Transmitter_Cabinet_2_Node } from './NodeConfig/Cab_2_Transmitter_Cabinet_2_Node';


import { Cab_3_Receiver_Cabinet_Node } from './NodeConfig/Cab_3_Receiver_Cabinet_Node';
import { Cab_3_Receiver_Cabinet_Edge } from './NodeConfig/Cab_3_Receiver_Cabinet_Edge';



import { Cab_6_Display_Cabinet_2_Edge } from './NodeConfig/Cab_6_Display_Cabinet_2_Edge';
import { Cab_6_Display_Cabinet_2_Node } from './NodeConfig/Cab_6_Display_Cabinet_2_Node';






import TRANSDUCER_ARRAY_ASSY_Data from './DataConfig/TRANSDUCER_ARRAY_ASSY_Data.json';
import { Transducer_Array_Assy_Edge } from './NodeConfig/Transducer_Array_Assy_Edge';
import { Transducer_Array_Assy_Node } from './NodeConfig/Transducer_Array_Assy_Node';







import { Cab_5_Display_Cabinet_1_Edge } from './NodeConfig/Cab_5_Display_Cabinet_1_Edge';
import { Cab_5_Display_Cabinet_1_Node } from './NodeConfig/Cab_5_Display_Cabinet_1_Node';

import CAB_5_DISPLAY_CABINET_1_Data from './DataConfig/CAB_5_DISPLAY_CABINET_1_Data.json';
import CAB_2_TRANSMITTER_CABINET_2_Data from './DataConfig/CAB_2_TRANSMITTER_CABINET_2_Data.json';
import CAB_3_RECEIVER_CABINET_Data from './DataConfig/CAB_3_RECEIVER_CABINET_Data.json';
import CAB_6_DISPLAY_CABINET_2_Data from './DataConfig/CAB_6_DISPLAY_CABINET_2_Data.json';
import CAB_7_FRONT_END_CABINET_Data from './DataConfig/CAB_7_FRONT_END_CABINET_Data.json';
import REMOTE_DISPLAY_1_Data from './DataConfig/REMOTE_DISPLAY_1_Data.json';
import REMOTE_DISPLAY_2_Data from './DataConfig/REMOTE_DISPLAY_2_Data.json';
import RESISTIVE_LOAD_Data from './DataConfig/RESISTIVE_LOAD_Data.json';
import WORKSTATION_CABINET_Data from './DataConfig/WORKSTATION_CABINET_Data.json';




import { Remote_Display_1_Edge } from './NodeConfig/Remote_Display_1_Edge';
import { Remote_Display_1_Node } from './NodeConfig/Remote_Display_1_Node';

import { Cab_7_Front_End_Cabinet_Edge } from './NodeConfig/Cab_7_Front_End_Cabinet_Edge';
import { Cab_7_Front_End_Cabinet_Node } from './NodeConfig/Cab_7_Front_End_Cabinet_Node';



import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import SBSSubReactangle from "./SBSSubReactangle";
import { Alert, IconButton, Box, TableContainer } from '@mui/material';


import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';

import { useDispatch, useSelector } from "react-redux";
import { CustomPdfReaderfromServerExtra } from '../PeriodicMaintenance/PeriodicMaintenancePage';



const nodeTypes = { rectangle: SBSMainReactangle };
const SubnodeTypes = { rectangle: SBSSubReactangle };




function HAMSASBSMainNodeLayoutMain(props) {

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

  const [LiveCAB1TRANSMITTERCABINETData,SetLiveCAB1TRANSMITTERCABINETData] = useState();
  const [LiveCAB2TRANSMITTERCABINETData,SetLiveCAB2TRANSMITTERCABINETData] = useState();
  const [LiveCAB3RECEIVERCABINETData,SetLiveCAB3RECEIVERCABINETData] = useState();
  const [LiveWORKSTATIONCABINETData,SetWORKSTATIONCABINETData] = useState();
  const [LiveCAB5DISPLAYCABINETData,SetLiveCAB5DISPLAYCABINETData] = useState();
  const [LiveCAB6DISPLAYCABINETData,SetLiveCAB6DISPLAYCABINETData] = useState();
  const [LiveCAB7FRONTENDCABINETData,SetLiveCAB7FRONTENDCABINETData] = useState();
  const [LiveRESISTIVELOADData,SetLiveRESISTIVELOAD] = useState();
  const [LiveREMOTEDISPLAY1Data,SetLiveREMOTEDISPLAY1Data] = useState();
  const [LiveREMOTEDISPLAY2Data,SetLiveREMOTEDISPLAY2Data] = useState();
  const [LiveTRANSDUCERARRAYData,SetLiveTRANSDUCERARRAYData] = useState();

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
         console.log("!!!!!!!!!", data)

        let data2 = response.data.project[0].search_path;
        SetsearchPath(data2);
        // console.log("!!!!!!!!!", data2)

      })
      .catch(function (error) {
        // handle error
        setpath("LYNX-NEW/INS_TRISHUL/"); //Default value

        SetConfigDetails(ConfigDetails.project);

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);







  const getResponseData = (dataName) => {

    console.log(">>>>>>>>>>>>>>>", dataName)

    let Name = dataName.split(".")[0];

    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}SSB/DataConfig/${dataName}`)
      .then(function (response) {

        switch (Name) {
          case "CAB_1_TRANSMITTER_CABINET_1_Data":
            SetLiveCAB1TRANSMITTERCABINETData(response.data.CAB_1_TRANSMITTER_CABINET_1_Data)

            break;
          case "CAB_2_TRANSMITTER_CABINET_2_Data":
            SetLiveCAB2TRANSMITTERCABINETData(response.data.CAB_2_TRANSMITTER_CABINET_2_Data)

            break;
          case "CAB_3_RECEIVER_CABINET_Data":
            SetLiveCAB3RECEIVERCABINETData(response.data.CAB_3_RECEIVER_CABINET_Data)
            break;
          case "CAB_5_DISPLAY_CABINET_1_Data":
            SetLiveCAB5DISPLAYCABINETData(response.data.CAB_5_DISPLAY_CABINET_1_Data)
            break;
          case "CAB_6_DISPLAY_CABINET_2_Data":
            SetLiveCAB6DISPLAYCABINETData(response.data.CAB_6_DISPLAY_CABINET_2_Data)
            break;
          case "CAB_7_FRONT_END_CABINET_Data":
            SetLiveCAB7FRONTENDCABINETData(response.data.CAB_7_FRONT_END_CABINET_Data)
            break;
          case "REMOTE_DISPLAY_1_Data":
            SetLiveREMOTEDISPLAY1Data(response.data.REMOTE_DISPLAY_1_Data)
            break;
          case "REMOTE_DISPLAY_2_Data":
            SetLiveREMOTEDISPLAY2Data(response.data.REMOTE_DISPLAY_2_Data)
            break;
          case "RESISTIVE_LOAD_Data":
            SetLiveRESISTIVELOAD(response.data.RESISTIVE_LOAD_Data)
            break;
          case "TRANSDUCER_ARRAY_ASSY_Data":
            SetLiveTRANSDUCERARRAYData(response.data.TRANSDUCER_ARRAY_ASSY_Data)
            break;
          case "WORKSTATION_CABINET_Data":
            SetWORKSTATIONCABINETData(response.data.WORKSTATION_CABINET_Data)
            break;
          // case "CHILLER_UNIT_Data":
          //   SetLiveChillerUnit(response.data.CHILLER_UNIT_Data)
          //   break;

          // case "TV_CAMERA_Data":
          //   SetLiveTvCameraUnit(response.data.TV_CAMERA_Data)
          //   break;

          // case "LOCAL_REFERENCE_Data":
          //   SetLiveLocalReference(response.data.LOCAL_REFERENCE_Data)
          //   break;

          // case "LASER_RANGE_Data":
          //   SetLiveLaserRange(response.data.TRANSDUCER_ARRAY_ASSY_Data)
            
          //   break;

          // case "THERMAL_IMAGER_Data":
          //   SetLiveThermalImager(response.data.THERMAL_IMAGER_Data)
           
          //   break;

        }


      })
      .catch(function (error) {

        switch (Name) {
          // case "CMU_With_VDU_AND_FCC_Data":
          //   SetLiveCMUData(CMU_With_VDU_AND_FCC_Data.CMU_With_VDU_AND_FCC_Data)

          //   break;
          // case "CWCM_SR_Data":
          //   SetLiveCWCMSRData(CAB_5_DISPLAY_CABINET_1_Data.CAB_5_DISPLAY_CABINET_1_Data)
          //   break;
          // case "TSC_Data":
          //   SetLiveTSCData(TSC_Data.TSC_Data)
          //   break;
          // case "X_BAND_RADAR_Data":
          //   SetLiveXBANDData(X_BAND_RADAR_Data.X_BAND_RADAR_Data)
          //   break;
          // case "TPC_Data":
          //   SetLiveTPCData(TPC_Data.TPC_Data)
          //   break;
          // case "TrackerMountTMX_Data":
          //   SetLiveTMXData(CAB_1_TRANSMITTER_CABINET_1_Data.CAB_1_TRANSMITTER_CABINET_1_Data)
          //   break;
          // case "CWCM_A190_Data":
          //   SetLiveCWCMA190Data(CWCM_A190_Data.CWCM_A190_Data)
          //   break;
          // case "TDS_With_JIM_Data":
          //   SetLiveTDSData(TDS_With_JIM_Data.TDS_With_JIM_Data)
          //   break;
          // case "TCC_Data":
          //   SetLiveTCCData(TCC_Data.TCC_Data)
          //   break;
          // case "WCC_Data":
          //   SetLiveWCCData(WCC_Data.WCC_Data)
          //   break;
          // case "PMS_Data":
          //   SetLivePMSData(PMS_Data.PMS_Data)
          //   break;
          // case "CHILLER_UNIT_Data":
          //   SetLiveChillerUnit(CHILLER_UNIT_Data.CHILLER_UNIT_Data)
          //   break;
          // case "TV_CAMERA_Data":
          //   SetLiveTvCameraUnit(TV_CAMERA_Data.TV_CAMERA_Data)
          //   break;
          // case "LOCAL_REFERENCE_Data":
          //   SetLiveLocalReference(LOCAL_REFERENCE_Data.LOCAL_REFERENCE_Data)
          //   break;
          // case "LASER_RANGE_Data":
          //   SetLiveLaserRange(TRANSDUCER_ARRAY_ASSY_Data.TRANSDUCER_ARRAY_ASSY_Data)
          //   break;
          // case "THERMAL_IMAGER_Data":
          //   SetLiveThermalImager(THERMAL_IMAGER_Data.THERMAL_IMAGER_Data)
          
          //   break;
            case "CAB_1_TRANSMITTER_CABINET_1_Data":
              SetLiveCAB1TRANSMITTERCABINETData(CAB_1_TRANSMITTER_CABINET_1_Data.CAB_1_TRANSMITTER_CABINET_1_Data)
  
              break;
            case "CAB_2_TRANSMITTER_CABINET_2_Data":
              SetLiveCAB2TRANSMITTERCABINETData(CAB_2_TRANSMITTER_CABINET_2_Data.CAB_2_TRANSMITTER_CABINET_2_Data)
  
              break;
            case "CAB_3_RECEIVER_CABINET_Data":
              SetLiveCAB3RECEIVERCABINETData(CAB_3_RECEIVER_CABINET_Data.CAB_3_RECEIVER_CABINET_Data)
              break;
            case "CAB_5_DISPLAY_CABINET_1_Data":
              SetLiveCAB5DISPLAYCABINETData(CAB_5_DISPLAY_CABINET_1_Data.CAB_5_DISPLAY_CABINET_1_Data)
              break;
            case "CAB_6_DISPLAY_CABINET_2_Data":
              SetLiveCAB6DISPLAYCABINETData(CAB_6_DISPLAY_CABINET_2_Data.CAB_6_DISPLAY_CABINET_2_Data)
              break;
            case "CAB_7_FRONT_END_CABINET_Data":
              SetLiveCAB7FRONTENDCABINETData(CAB_7_FRONT_END_CABINET_Data.CAB_7_FRONT_END_CABINET_Data)
              break;
            case "REMOTE_DISPLAY_1_Data":
              SetLiveREMOTEDISPLAY1Data(REMOTE_DISPLAY_1_Data.REMOTE_DISPLAY_1_Data)
              break;
            case "REMOTE_DISPLAY_2_Data":
              SetLiveREMOTEDISPLAY2Data(REMOTE_DISPLAY_2_Data.REMOTE_DISPLAY_2_Data)
              break;
            case "RESISTIVE_LOAD_Data":
              SetLiveRESISTIVELOAD(RESISTIVE_LOAD_Data.RESISTIVE_LOAD_Data)
              break;
            case "TRANSDUCER_ARRAY_ASSY_Data":
              SetLiveTRANSDUCERARRAYData(TRANSDUCER_ARRAY_ASSY_Data.TRANSDUCER_ARRAY_ASSY_Data)
              break;
            case "WORKSTATION_CABINET_Data":
              SetWORKSTATIONCABINETData(WORKSTATION_CABINET_Data.WORKSTATION_CABINET_Data)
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
      getResponseData("CAB_1_TRANSMITTER_CABINET_1_Data.json");
      getResponseData("CAB_2_TRANSMITTER_CABINET_2_Data.json");
      getResponseData("CAB_3_RECEIVER_CABINET_Data.json");
      getResponseData("CAB_5_DISPLAY_CABINET_1_Data.json");
      getResponseData("CAB_6_DISPLAY_CABINET_2_Data.json");
      getResponseData("CAB_7_FRONT_END_CABINET_Data.json");
      getResponseData("REMOTE_DISPLAY_1_Data.json");
      getResponseData("REMOTE_DISPLAY_2_Data.json");
      getResponseData("RESISTIVE_LOAD_Data.json");
      getResponseData("TRANSDUCER_ARRAY_ASSY_Data.json");
      getResponseData("WORKSTATION_CABINET_Data.json");
      // getResponseData("CHILLER_UNIT_Data.json");
      // getResponseData("TV_CAMERA_Data.json");
      // getResponseData("LOCAL_REFERENCE_Data.json");
      // getResponseData("LASER_RANGE_Data.json");
      // getResponseData("THERMAL_IMAGER_Data.json");
    }


    if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX-NGOPV/INS_SUMITRA/" || path === "LYNX-NGOPV/INS_SARYU/" || path === "LYNX-NGOPV/INS_SUMEDHA/") {
      setEdges(SBS_MAIN_Edge);
      setNodes(SBS_MAIN_Node);
    }
    else if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX-NGOPV/INS_TALWAR/" || path === "LYNX-NGOPV/INS_TRISHUL/"|| path === "LYNX-NGOPV/INS_NGOPV/") {
      setEdges(SBS_MAIN_Edge);
      setNodes(SBS_MAIN_Node);
    }
    else if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX-NGOPV/INS_TARKASH/" || path === "LYNX-NGOPV/INS_TRIKAND/") {
      setEdges(SBS_MAIN_Edge);
      setNodes(SBS_MAIN_Node);
    }


  }, [path]);


  function SBSMainNodeLayoutClick(event) {



    let dataStr = event.target.id
    if (dataStr.length > 0) {
      // 👇️ filter with 1 condition

      const filteredData = SBS_MAIN_Node.filter(item => {

        return (item.id === event.target.id);


      });

      // console.log("filteredData",filteredData)

      SetNodeChangeData(filteredData)
      SetDisplay("2")
      setDOpen(true)


      switch (filteredData[0].id) {

        case '2':

          setSubNodes(Cab_1_Transmitter_Cabinet_1_Node);
          setSubEdges(Cab_1_Transmitter_Cabinet_1_Edge);

          SetSubData(LiveCAB1TRANSMITTERCABINETData);
          SetHeadingName("CAB-1-TRANSMITTER CABINET-1")
          // console.log("LiveTMXData", LiveTMXData)
          break;

        case '4':

          setSubNodes(Transducer_Array_Assy_Node);
          setSubEdges(Transducer_Array_Assy_Edge);

          SetSubData(LiveTRANSDUCERARRAYData);
          SetHeadingName("TRANSDUCER ARRAY ASSY ")
          break;

        case '6':
          setSubNodes(Cab_7_Front_End_Cabinet_Node);
          setSubEdges(Cab_7_Front_End_Cabinet_Edge);

          SetSubData(LiveCAB7FRONTENDCABINETData);
          SetHeadingName("CAB-7-FRONT END CABINET ")
          // console.log("44444444444", LiveXBANDData)
          break;
        case '18':
          setSubNodes(Remote_Display_2_Node);
          setSubEdges(Remote_Display_2_Edge);

          SetSubData(LiveREMOTEDISPLAY2Data);
          SetHeadingName("REMOTE DISPLAY-2")
          // console.log("444444444444", LiveTPCData)
          break;
        case '7':
          setSubNodes(Remote_Display_1_Node);
          setSubEdges(Remote_Display_1_Edge);

          SetSubData(LiveREMOTEDISPLAY1Data);
          SetHeadingName("REMOTE DISPLAY-1")
          // console.log("444444", LiveTSCData)
          break;

        case '16':
          setSubNodes(Workstation_Cabinet_Node);
          setSubEdges(Workstation_Cabinet_Edge);

          SetSubData(LiveWORKSTATIONCABINETData);
          SetHeadingName("WORKSTATION CABINET")
          // console.log("4444444444444444", LiveTDSData)
          break;
        case '21':

          if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(Resistive_Load_Node);
            setSubEdges(Resistive_Load_Edge);

          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/") {
            setSubNodes(Resistive_Load_Node);
            setSubEdges(Resistive_Load_Edge);
          }
          else {
            setSubNodes(Resistive_Load_Node);
            setSubEdges(Resistive_Load_Edge);
          }
          SetSubData(LiveRESISTIVELOADData);
          SetHeadingName("RESISTIVE LOAD")
          // console.log("44444444444", LiveTCCData)
          break;

        case '13':

          if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(Cab_2_Transmitter_Cabinet_2_Node);
            setSubEdges(Cab_2_Transmitter_Cabinet_2_Edge);
          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/") {
            setSubNodes(Cab_2_Transmitter_Cabinet_2_Node);
            setSubEdges(Cab_2_Transmitter_Cabinet_2_Edge);
          }
          else {
            setSubNodes(Cab_2_Transmitter_Cabinet_2_Node);
            setSubEdges(Cab_2_Transmitter_Cabinet_2_Edge);
          }
          SetSubData(LiveCAB2TRANSMITTERCABINETData);
          SetHeadingName("CAB-2-TRANSMITTER CABINET-2")
          // console.log("44444444444", LiveWCCData)
          break;

        case '17':

          if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(Cab_3_Receiver_Cabinet_Node);
            setSubEdges(Cab_3_Receiver_Cabinet_Edge);
          }
          else if (path === "LYNX/INS_TABAR/" || path === "LYNX/INS_TALWAR/" || path === "LYNX/INS_TRISHUL/") {
            setSubNodes(Cab_3_Receiver_Cabinet_Node);
            setSubEdges(Cab_3_Receiver_Cabinet_Edge);
          }
          else if (path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/") {
            setSubNodes(Cab_3_Receiver_Cabinet_Node);
            setSubEdges(Cab_3_Receiver_Cabinet_Edge);
          }
          else {
            setSubNodes(Cab_3_Receiver_Cabinet_Node);
            setSubEdges(Cab_3_Receiver_Cabinet_Edge);

          }


          SetSubData(LiveCAB3RECEIVERCABINETData);
          SetHeadingName("CAB-3-RECEIVER CABINET")
          // console.log("444444444444", LivePMSData)
          break;

        case '11':
          if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
            setSubNodes(Cab_6_Display_Cabinet_2_Node);
            setSubEdges(Cab_6_Display_Cabinet_2_Edge);

          }
          else if (path === "LYNX-NEW/INS_TRISHUL/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRISHUL/") {

            setSubNodes(Cab_6_Display_Cabinet_2_Node);
            setSubEdges(Cab_6_Display_Cabinet_2_Edge);
          }
          else {

            setSubNodes(Cab_6_Display_Cabinet_2_Node);
            setSubEdges(Cab_6_Display_Cabinet_2_Edge);
          }


          SetSubData(LiveCAB6DISPLAYCABINETData);
          SetHeadingName("CAB-6-DISPLAY CABINET-2 ")
          // console.log("11", CMU_With_VDU_AND_FCC_Node)


          break;
        case '15':
          setSubNodes(Cab_5_Display_Cabinet_1_Node);
          setSubEdges(Cab_5_Display_Cabinet_1_Edge);

          SetSubData(LiveCAB5DISPLAYCABINETData);
          SetHeadingName("CAB-5-DISPLAY CABINET-1")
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





export default HAMSASBSMainNodeLayoutMain;
