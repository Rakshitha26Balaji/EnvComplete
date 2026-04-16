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

import { TPC_Edge, TPC_EdgeREF, TPC_Edge_TEG_TALWAR, TPC_Edge_FleetTanker, TPC_Edge_P_17 } from './NodeConfig/TPC_Edge';
import { TPC_Node, TPC_NodeREF, TPC_Node_TEG_TALWAR, TPC_Node_FleetTanker, TPC_Node_P_17 } from './NodeConfig/TPC_Node';
// import { TPC_Data } from './DataConfig/TPC_Data';
import TPC_Data from './DataConfig/TPC_Data.json';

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




function EONSBSMainNodeLayoutMain(props) {


  const [buttonID, SetbuttonID] = useState("1");
  const [NodeData, SetNodeData] = useState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState(SBS_MAIN_Edge);
  const [nodes, setNodes] = useState(SBS_MAIN_Node);
  const [ImageData, SetImageData] = useState([]);
  const [NodeChangeData, SetNodeChangeData] = useState([]);
  const [display, SetDisplay] = useState("2")

  const [Subnodes, setSubNodes] = useState([]);
  const [Subedges, setSubEdges, onSubEdgesChange] = useEdgesState([]);
  const [SubData, SetSubData] = useState(TPC_Data.TPC_Data);
  const [path, setpath] = useState();
  const [ConfigDetails, SetConfigDetails] = useState([]);
  const [LiveTPCData, SetLiveTPCData] = useState();
  const [LiveTEGTALWARData, SetLiveTEGTALWARData] = useState();
  const [searchPath, SetsearchPath] = useState("");

  const [HeadingName, SetHeadingName] = useState();


  const [data, Setdata] = useState();
  function funtion() {
    window.location.href = "/"
  }
  const dispatch = useDispatch();



  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.project[0].current_project;
        setpath(data);
        SetConfigDetails(response.data);
        //  console.log("!!!!!!!!!", data)

        let data2 = response.data.project[0].search_path1;
        SetsearchPath(data2);
        // console.log("!!!!!!!!!", data2)

      })
      .catch(function (error) {
        // handle error
        setpath("EON-51/INS_TABAR/"); //Default value

        SetConfigDetails(ConfigDetails.project);

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);







  const getResponseData = (dataName) => {


    let Name = dataName.split(".")[0];

    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}SSB/DataConfig/${dataName}`)
      .then(function (response) {

        switch (Name) {
          case "TPC_Data":
            SetSubData(response.data.TPC_Data)

            break;
          // case "TPC_Data_TEG_TALWAR":
          //   SetLiveTEGTALWARData(response.data.TPC_Data_TEG_TALWAR)

          //   break;
          // case "TPC_Data":
          //   console.log(">>>>>>>>>>>>>>>", dataName, props.type)
          //   if ((props.type) == 1) {
          //     // setSubNodes(TPC_Node);
          //     // setSubEdges(TPC_Edge);

          //   }
          //   if ((props.type) == 2) {
          //     // setSubNodes(TPC_NodeREF);
          //     // setSubEdges(TPC_EdgeREF);

          //   }
          //   if ((props.type) == 3) {
          //     //console.log("path from EON SSB",path)
          //     setSubNodes(TPC_Node_TEG_TALWAR);
          //     setSubEdges(TPC_Edge_TEG_TALWAR);
          //   }
          //   if ((props.type) == 4) {
          //     setSubNodes(TPC_Node_FleetTanker);
          //     setSubEdges(TPC_Edge_FleetTanker);
          //     // console.log("path from EON SSB",props.type)
          //   }
          //   if ((props.type) == 5) {
          //     setSubNodes(TPC_Node_P_17);
          //     setSubEdges(TPC_Edge_P_17);

          //   }
          //   SetSubData(response.data.TPC_Data);
          //   break;

        }


      })
      .catch(function (error) {

        switch (Name) {

          case "TPC_Data":

            SetSubData(TPC_Data.TPC_Data)

            break;
          // if ((props.type) == 1) {
          //   setSubNodes(TPC_Node);
          //   setSubEdges(TPC_Edge);
          // }
          // if ((props.type) == 2) {
          //   setSubNodes(TPC_NodeREF);
          //   setSubEdges(TPC_EdgeREF);
          // }
          // if ((props.type) == 3) {
          //   setSubNodes(TPC_Node_TEG_TALWAR);
          //   setSubEdges(TPC_Edge_TEG_TALWAR);
          // }
          // if ((props.type) == 4) {
          //   setSubNodes(TPC_Node_FleetTanker);
          //   setSubEdges(TPC_Edge_FleetTanker);

          // }
          // if ((props.type) == 5) {
          //   setSubNodes(TPC_Node_P_17);
          //   setSubEdges(TPC_Edge_P_17);

          // }
          // SetSubData(TPC_Data.TPC_Data);
          // break;
          // case "TPC_Data":
          //   SetLiveTPCData(TPC_Data.TPC_Data)

          //   break;
          // case "TPC_Data_TEG_TALWAR":
          //   SetLiveTEGTALWARData(TPC_Data_TEG_TALWAR.TPC_Data_TEG_TALWAR)

          //   break;


        }
        // console.log(error);

        setpath("EON-51/INS_TABAR/"); //Default value

      })
      .finally(function () {
        // always executed
      });
  };

  useEffect(() => {

    // console.log("pppppppppp",path)
    if (path != undefined) {

      getResponseData("TPC_Data.json");
     

    }

    if (path === "EON-51/INS_SUNAYNA/" || path === "EON-51/INS_SUMITRA/" || path === "EON-51/INS_SARYU/" || path === "EON-51/INS_SUMEDHA/") {
      setEdges(TPC_Edge);
      setNodes(TPC_Node);
      setSubNodes(TPC_Node);
      setSubEdges(TPC_Edge);
    }
    else if (path === "EON-51/INS_TABAR/" || path === "EON-51/INS_TALWAR/" || path === "EON-51/INS_TRISHUL/") {
      setEdges(TPC_Edge_TEG_TALWAR);
      setNodes(TPC_Node_TEG_TALWAR);
      setSubNodes(TPC_Node_TEG_TALWAR);
      setSubEdges(TPC_Edge_TEG_TALWAR);

    }
    else if (path === "EON-51/INS_TEG/" || path === "EON-51/INS_TARKASH/" || path === "EON-51/INS_TRIKAND/") {
      setEdges(TPC_Edge_TEG_TALWAR);
      setNodes(TPC_Node_TEG_TALWAR);
      setSubNodes(TPC_Node_TEG_TALWAR);
      setSubEdges(TPC_Edge_TEG_TALWAR);
    }
    else if (path === "EON-51/INS_DEEPAK/" || path === "EON-51/INS_SHAKTI/") {
      setEdges(TPC_Edge_FleetTanker);
      setNodes(TPC_Node_FleetTanker);
      setSubNodes(TPC_Node_FleetTanker);
      setSubEdges(TPC_Edge_FleetTanker);

    }
    else if (path === "EON-51/INS_DRONACHARYA/" || path === "EON-51/INS_VALSURA/") {
      setEdges(TPC_EdgeREF);
      setNodes(TPC_NodeREF);
      setSubNodes(TPC_NodeREF);
      setSubEdges(TPC_EdgeREF);
    }
    else if (path === "EON-51/INS_SAHYADRI/" || path === "EON-51/INS_SATPURA/" || path === "EON-51/INS_SHIVALIK/"|| path === "EON-51/INS_SADGURU/") {
      setEdges(TPC_Edge_P_17);
      setNodes(TPC_Node_P_17);
      setSubNodes(TPC_Node_P_17);
      setSubEdges(TPC_Edge_P_17);
    }




  }, [path]);





  const [position, setPosition] = useState({ x: 0, y: 0 });


  return (

    <>



      <SBS_SUB_MainNodeLayout Subnodes={Subnodes} Subedges={Subedges} SubData={SubData} HeadingName={HeadingName} style={{ alignSelf: 'flex' }}></SBS_SUB_MainNodeLayout>






    </>
  );
}

function SBS_SUB_MainNodeLayout(props) {
  const [nodes, setNodes] = useState(props.Subnodes);

  const [SubData, SetSubData] = useState(props.SubData);
  const [edges, setEdges, onEdgesChange] = useEdgesState(props.Subedges);
  const [anchorEl, setAnchorEl] = React.useState(null);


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

                              {/* /* <img src={ProjectPath + "/" + icon.data[0].content[0].image} style={{ height: "80vh", width: "80vw" }} />*/}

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
                              // <CustomPdfReader pdfLink={ProjectPath + "/" + icon.data[0].content[0].pdfLink}></CustomPdfReader>
                              <CustomPdfReaderfromServerExtra HardDiskFileName={ProjectName + icon.data[0].content[0].pdfLink} ServerIp={ServerIp}></CustomPdfReaderfromServerExtra>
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


export default EONSBSMainNodeLayoutMain;