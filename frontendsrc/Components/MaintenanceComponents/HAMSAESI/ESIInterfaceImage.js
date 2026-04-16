import { Button, useMediaQuery } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";

import ESI_DATA from "./DataConfig/ESI_DATA.json"
import axios from 'axios';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import ResetTvIcon from "@mui/icons-material/ResetTv";
import { CustomPdfReaderfromServerExtra } from "../PeriodicMaintenance/PeriodicMaintenancePage";
import { useSelector } from "react-redux";


const HAMSAESIInterfaceImage = (props) => {



  const [areas, setAreas] = useState(null);
  const [ImagePath, SetImagePath] = useState("/Icons/ESI_TEG_TALWAR.PNG")
  const [path, setpath] = useState();
  const [ConfigDetails, SetConfigDetails] = useState([]);
  const [searchPath, SetsearchPath] = useState("");

  const [zoomLevel, setZoomLevel] = useState(0.85);
  const [DefaultZoomLevel, SetDefaultZoomLevel] = useState(0.85);
  const [contextMenu, setContextMenu] = useState(null);
  const imageContainerRef = useRef(null);
  const [imageWidth, SetImageWidth] = useState("1350px");
  const [imageHeight, SetImageHeight] = useState("950px");
  const [Dopen, setDOpen] = React.useState(false);
  const [Bid, setBid] = React.useState("1");
  const [DialogFilteredData, SetDialogFilteredData] = React.useState([]);
  const [ImageData, SetImageData] = useState([])

  const [data, setData] = useState([]);

  const [ValueWebSocket, SetValueWebSocket] = useState("1")


  useEffect(() => {
    const socket = new WebSocket('ws://127.0.0.1:8765');

    socket.onopen = () => {
      // console.log('WebSocket connected');
    };

    socket.onmessage = (event) => {
      const receivedData = JSON.parse(event.data);
      setData(receivedData.data); // Assuming 'data' is the key in the JSON response
      // console.log("receivedData.data",receivedData.data)
      // console.log(areas)

      if (areas != null) {
        let updatedAreas = areas.map(area => {
          const matchingItem = receivedData.data.find(item => item[0] === area.name);
          if (matchingItem) {
            return { ...area, color: matchingItem[2] };
          } else {
            return area;
          }
        });

        console.log("pp",updatedAreas)
        setAreas(updatedAreas)

      }


    };

    socket.onclose = () => {
      // console.log('WebSocket closed');
    };

    return () => {
      socket.close();
    };
  }, [ValueWebSocket]); // Run this effect only once






  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.project[0].current_project;
        setpath(data);
        SetConfigDetails(response.data);
        // console.log("!!!!!!!!!2", data)

        let data2 = response.data.project[0].search_path;
        SetsearchPath(data2);
        // console.log("!!!!!!!!!", data2)

      })
      .catch(function (error) {
        // handle error
        setpath("LYNX/INS_TABAR/"); //Default value

        SetConfigDetails(ConfigDetails.project);
        //  console.log("SetConfigDetails.....", ConfigDetails.project)
        // console.log("error....",error);
      })
      .finally(function () {
        // always executed
      });
  }, []);

  const getResponseData = (dataName) => {

    //  console.log(">>>>>>>>>>>>>>> from getResponseData", dataName)

    let Name = dataName.split(".")[0];



    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}ESI/DataConfig/${dataName}`)
      .then(function (response) {

        switch (Name) {

          case "ESI_DATA":

            setAreas(response.data.ESI_DATA)
            let ImagePath = `/Projects/${path}ESI${response.data.IMAGE_DATA[0].imagePath}`
            SetImagePath(ImagePath)
            // console.log("11111111111",Name)

            let imageZoomScale = parseFloat(response.data.IMAGE_DATA[0].imageZoomScale)
            setZoomLevel(imageZoomScale)
            SetImageWidth(response.data.IMAGE_DATA[0].imageWidth)
            SetImageHeight(response.data.IMAGE_DATA[0].imageHeight)
            SetDefaultZoomLevel(imageZoomScale)
            SetImageData(response.data.IMAGE_DATA[0])
            SetValueWebSocket("2")
            //console.log("ESI_DATA",response.data.ESI_DATA)
            break;

        }


      })
      .catch(function (error) {


        switch (Name) {

          case "ESI_DATA":
            setAreas(ESI_DATA.ESI_DATA)
            SetValueWebSocket("2")
            break;

        }

        setpath("LYNX/INS_TABAR/"); //Default value

      })
      .finally(function () {
        // always executed
      });
  };

  useEffect(() => {
    if (path != undefined) {

      getResponseData("ESI_DATA.json");
    }

  }, [path]);



  const handleZoomIn = () => {
    setZoomLevel((prevZoom) => prevZoom + 0.1);
    setContextMenu(null);
  };

  const handleZoomOut = () => {
    setZoomLevel((prevZoom) => (prevZoom > 0.1 ? prevZoom - 0.1 : prevZoom));
    setContextMenu(null);
  };

  const handleReset = () => {
    setZoomLevel(DefaultZoomLevel);
    setContextMenu(null);
  };


  const handleClick = (areaId, event) => {


    let filteredData = areas.filter((item) => {
      return parseInt(areaId) == parseInt(item.id)


    })
    // console.log("LLLLLLLLLLL",filteredData)



    // console.log("filteredData", parseInt(filteredData[0].left.split("px")[0]) * zoomLevel)
    // console.log("filteredData", parseInt(filteredData[0].top.split("px")[0]) * zoomLevel)

    if (event.button === 0) {
      event.preventDefault();
      // Calculate scaled coordinates based on the zoom level
      //  console.log("event....", event)
      let scaledX = event.clientX * zoomLevel;
      let scaledY = event.clientY * zoomLevel;


      scaledX = parseInt(filteredData[0].left.split("px")[0]) * zoomLevel
      scaledY = parseInt(filteredData[0].top.split("px")[0]) * zoomLevel

      setContextMenu({ areaId, x: scaledX, y: scaledY + 30 });
    }
  };

  const handleContextItemClick = (areaId, action) => {

    switch (action) {
      case "details1":
        {
          //console.log(`Details 1 clicked for Area ${areaId}`);
          //alert(areaId);
          setDOpen(true);
          setBid("1")
          let filterData = areas.filter((item) => {

            return parseInt(areaId) == parseInt(item.id)
          })
          SetDialogFilteredData(filterData)
        }

        break;
      case "details2":
        {
          setDOpen(true);
          // console.log(`Details 2 clicked for Area ${areaId}`);
          setBid("2")
          let filterData = areas.filter((item) => {
            return parseInt(areaId) == parseInt(item.id)
          })
          //  console.log("vvvvvvvvvv",filterData)
          SetDialogFilteredData(filterData)

        }

        break;
      case "exit":
        console.log("Exit clicked");
        setBid("3")
        break;
      default:
        break;
    }

    // Hide context menu
    setContextMenu(null);

  };


  function handleCloseDialog() {
    setDOpen(false);

  }

  const handleContextMenu = (event) => {
    event.preventDefault();
    const container = imageContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const x = event.pageX - containerRect.left + container.scrollLeft;
    const y = event.pageY - containerRect.top + container.scrollTop;
    setContextMenu({ x, y });
  };


  // useEffect(() => {

  //   console.log(ImageData.Options[0])


  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
 // var ServerIp = "http://192.168.0.20:8081"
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


  // }, [ImageData])




  return (

    <>
      {areas != null && (

        <>
          <center>
            <hr></hr>
            <div style={{
              marginTop: "0.1rem", marginBottom: "0.1rem", display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}>
              <Button onClick={handleZoomIn} style={{ zIndex: 35, cursor: "pointer", marginLeft: "0.1rem", maxWidth: "5rem" }}>
                <ZoomInIcon />
              </Button>
              <Button onClick={handleZoomOut} style={{ zIndex: 35, cursor: "pointer", marginLeft: "1rem", maxWidth: "5rem" }}>
                <ZoomOutIcon />
              </Button>

              <Button onClick={handleReset} style={{ zIndex: 35, cursor: "pointer", marginLeft: "1rem", maxWidth: "5rem" }}>
                <ResetTvIcon />
              </Button>

            </div>
            <hr></hr>

          </center>


          <div
            ref={imageContainerRef}
            style={{
              position: "relative",
              marginTop: "0.1rem",
              marginBottom: "1rem",
              marginLeft: ImageData.LeftPadding,
              marginRight: "2rem",
              overflow: "auto", // Adjust this property based on your needs
              alignItems: "center",
            }}

          >
            {/* {imageWidth}
          {imageHeight} */}

            <img
              src={ImagePath}// Replace with the path to your image
              alt="Clickable Image"
              useMap="#imageMap"
              style={{
                maxWidth: imageWidth,
                height: imageHeight,

                transform: `scale(${zoomLevel})`,
                transition: "transform 0.3s ease-in-out",
                transformOrigin: "top left",
              }}
            />
            <map name="imageMap">
              {areas.map((area) => (
                <area
                  key={area.id}
                  shape="rect"
                  coords={`${parseFloat(area.left) * zoomLevel},
              ${parseFloat(area.top) * zoomLevel},
              ${parseFloat(area.left) * zoomLevel +
                    parseFloat(area.width) * zoomLevel
                    },
              ${parseFloat(area.top) * zoomLevel +
                    parseFloat(area.height) * zoomLevel
                    }`}
                  alt={`Area ${area.id}`}
                />
              ))}
            </map>

            {areas.map((area) => (
              <div
                key={area.id}
                style={{
                  position: "absolute",
                  left: `${parseFloat(area.left) * zoomLevel}px`,
                  top: `${parseFloat(area.top) * zoomLevel}px`,
                  backgroundColor: area.color,
                  width: `${parseFloat(area.width) * zoomLevel}px`,
                  height: `${parseFloat(area.height) * zoomLevel}px`,
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
                onClick={(event) => handleClick(area.id, event)}
              >
                {/* {area.color} */}

              </div>
            ))}



            {/* <ul>
 
        {data.map((item, index) => (
            <>
           
   
            <Button style={{backgroundColor:item[2] ,color:"black" ,marginRight:"0.11rem",marginLeft:"0.11rem",marginTop:"0.11rem",marginBottom:"0.11rem"}}  > {item[0]}  </Button>
       
         
        
            </>

         
        ))}
    
      </ul> */}


            {contextMenu && (
              <div
                style={{
                  position: "absolute",
                  left: `${contextMenu.x}px`,
                  top: `${contextMenu.y}px`,
                  backgroundColor: "white",
                  border: "1px solid #ccc",
                  boxShadow: "0 0 5px rgba(0, 0, 0, 0.3)",
                  zIndex: 2,
                  cursor: "pointer",
                }}
              >
                <div onClick={() => handleContextItemClick(contextMenu.areaId, "details1")}
                  style={{ marginLeft: "0.2rem", marginRight: "0.2rem" }}>

                  {(ImageData != undefined && ImageData.Options[0] != undefined) && (


                    <>
                      {ImageData.Options[0]}
                    </>
                  )}
                </div>
                <hr />
                <div onClick={() => handleContextItemClick(contextMenu.areaId, "details2")}
                  style={{ marginLeft: "0.2rem", marginRight: "0.2rem" }}
                >
                  {(ImageData != undefined && ImageData.Options[1] != undefined) && (


                    <>
                      {ImageData.Options[1]}
                    </>
                  )}
                </div>
                <hr />
                <div onClick={() => handleContextItemClick(contextMenu.areaId, "exit")}>
                  Exit
                </div>
              </div>
            )}
          </div>


        </>
      )}




      <Dialog

        open={Dopen}
        fullScreen

        onClose={handleCloseDialog}


      >
        <DialogContent style={{ paddingBottom: "5rem" }}>
          {DialogFilteredData[0] != undefined && (

            <>
              < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", }}>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
                </div>
                <div>
                  {Bid == "1" && (

                    <>
                      <h4 style={{ color: 'white', textAlign: "center" }}> {DialogFilteredData[0].name}: Signal Details </h4>
                    </>
                  )}
                  {Bid == "2" && (

                    <>
                      <h4 style={{ color: 'white', textAlign: "center" }}> {DialogFilteredData[0].name}: Signal Details from Interactive Procedure</h4>
                    </>
                  )}

                </div>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
                </div>

              </div>


            </>


          )}


        </DialogContent>
        {(DialogFilteredData[0] != undefined && DialogFilteredData[0].Support != undefined) && (

          <>

            {Bid === "1" && (
              <>




                <div style={{ height: "100%", width: "100%", top: "2rem" }}>

                  {/* <object data={`/Projects/${path}ESI${DialogFilteredData[0].Support[0].pdfLink}`} type="application/pdf" style={{ height: "90%", width: "100%" }}> */}

                  {/* </object> */}
                 
                  <CustomPdfReaderfromServerExtra HardDiskFileName={path+"ESI"+DialogFilteredData[0].Support[0].pdfLink} ServerIp={ServerIp}></CustomPdfReaderfromServerExtra>
                </div>

              </>

            )}

            {Bid === "2" && (
              <>


                {/* <DynamicblockCalled pageLink={props.supportData[0].pageLink} ></DynamicblockCalled> */}
                <iframe width='100%' height="100%" src={DialogFilteredData[0].Support[0].pageLink}></iframe>

              </>

            )}



          </>
        )}


        <DialogContent>
        </DialogContent>
      </Dialog>


    </>





  );
};

export default HAMSAESIInterfaceImage;
