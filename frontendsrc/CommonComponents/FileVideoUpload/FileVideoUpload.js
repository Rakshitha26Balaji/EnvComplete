import React, { useEffect, useState, forwardRef } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Divider, Grid } from "@mui/material";
import axios from "axios";

import { Tabs, Tab, Typography } from "@mui/material";
import ReactPlayer from "react-player";
import { useRef } from "react";
import { Box, Container } from "@mui/system";
import ReactToPrint from "react-to-print";
import { PrintProvider, Print, NoPrint } from "react-print";
import UploadFileIcon from '@mui/icons-material/UploadFile'
import dayjs from 'dayjs';
import { useDispatch, useSelector } from "react-redux";
import Dialog from '@mui/material/Dialog';
import { DialogContentText, Button } from "@mui/material";

const FileVideoUpload = (props) => {

  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  //var baseURL = "http://192.168.0.20:8081"
  var baseURL = "http://127.0.0.1:8081"
  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        baseURL = configDetails.project[0].ServerIP[0].NodeServerIP
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }
  const [tabIndex, setTabIndex] = useState(0);

  // console.log("FileVideoUpload...............",props);

  // Handler function for tab change
  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Grid>
      <Box>
        <Tabs
          value={tabIndex}
          onChange={handleTabChange}
          aria-label="simple tabs example"
          variant="scrollable"
          scrollButtons="auto"
        >
          {/* <Tab label="Upload Videos" />  */}
          {/* <Tab label="Preview Videos" /> */}
          <Tab label="Preview Videos" />
          <Tab label="Upload Videos" />
          {/* <Tab label="Delete Videos" /> */}
        </Tabs>
      </Box>

      <Divider
        style={{ paddingTop: "0.3rem", paddingBottom: "0.3rem" }}
      ></Divider>
      {tabIndex === 1 && <FileVideoUploadPage ServerIp={baseURL}></FileVideoUploadPage>}
      {tabIndex === 0 && <FileVideoPreviewPage ServerIp={baseURL}></FileVideoPreviewPage>}
      {tabIndex === 2 && <Typography ServerIp={baseURL}>Content for Tab 3 goes here</Typography>}
      <PrintableDataPrint ServerIp={baseURL}></PrintableDataPrint>
    </Grid>
  );
};

function FileVideoPreviewPage(props) {
  const [SingleFileData, SetSingleFileData] = useState(null);
  const [fileName, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [ResponseData, SetResponseData] = useState({});
  const [filePath, SetfilePath] = useState(null);
  const [Deleted, SetDeleted] = useState(0);
  const [AllFileData, SetAllFileData] = useState([]);
  const [Dopen, setDOpen] = React.useState(false);
  let user = JSON.parse(localStorage.getItem("user"));

  var API = "/videodownload"
  var API2 = "/videodelete"
  var API3 = "/videouploadTable"
  var VideoDownload = props.ServerIp + API
  var VideoDelete = props.ServerIp + API2
  var VideoUploadTable = props.ServerIp + API3
  const HandleVideoPlayer = (event) => {
    const filteredData = AllFileData.filter((item, index) => {


      return (parseInt(item.id) === parseInt(event.target.id))
    }
    );
    SetSingleFileData(filteredData);
    setFile(event.target.id);
    setDOpen(true);
  };

  const downloadVideo = async (event) => {
    let pathUpdated = [];
    const filteredData = AllFileData.filter((item, index) => {


      return (parseInt(item.id) === parseInt(event.target.id))
    })
    pathUpdated.push(filteredData[0].FilePath + "\\" + filteredData[0].HardDiskFileName);


    //console.log("filteredData from video module",filteredData)

    fetch(
      VideoDownload,

      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pathUpdated),
      }
    )
      .then((response) => {
        if (!response.ok) {
          // alert(new Error("Failed to download video"));
          // throw new Error("Failed to download video");
          alert("Failed to download Pdf")
        }
        return response.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filteredData[0].FileName; // specify the filename here
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const deleteVideo = async (event) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?"
    );
    if (confirmDelete) {
      let confirmDelete = window.confirm(
        "Are you 200% sure you want to delete this item?"
      );
      {
        if (confirmDelete) {
          let pathUpdated = [];
          const filteredData = AllFileData.filter((item, index) => {


            return (parseInt(item.id) === parseInt(event.target.id))
          })
          pathUpdated.push(filteredData[0].FilePath + "\\" + filteredData[0].HardDiskFileName);

          try {
            const response = await fetch(
              VideoDelete,
              {
                method: "DELETE",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(pathUpdated),
              }
            );
            const data = await response.json();
            // console.log(data); // log the response data from the server
            SetDeleted(Deleted + 1);
            alert("Video Deleted");
          } catch (error) {
            console.error(error);
          }
        }
      }
    }
  };

  const handleCloseDialog = () => {
    setDOpen(false);
  };

  useEffect(() => {
    axios
      .get(VideoUploadTable)
      .then((response) => {
        // console.log(response.data.data);
        // console.log("GEt call for videos", response.data.path);
        // SetResponseData([response.data]);
        // SetfilePath(response.data.path);
        SetAllFileData(response.data.data)
      })
      .catch((error) => {
        console.error(error);
      });
  }, [Deleted]);
  return (
    <>
      <div>
        <h2 style={{ marginTop: '1rem', marginBottom: '1rem', backgroundColor: "lavender" }}>File Details View</h2>
        <hr></hr>
        <Table>
          <TableHead>
            <TableRow >
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >SL.No</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >File Name</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Created By</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Date</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >View Video</TableCell>

              {user != null && (
                <>


                  {(user.admin == "Yes" || user.userRole == "System Administrator") && (

                    <>
                      <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Delete Video</TableCell>
                    </>


                  )}
                </>

              )}






              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Download Video</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {AllFileData[0] != undefined &&
              AllFileData.map((item, index) => (
                <>

                  <TableRow key={item.id}>
                    <TableCell style={{ fontSize: '14px', backgroundColor: "white" }}>{item.id}</TableCell>
                    <TableCell style={{ fontSize: '14px', backgroundColor: "white" }}>
                      {item.FileName}
                    </TableCell>
                    <TableCell style={{ fontSize: '14px', backgroundColor: "white" }}>
                      {item.UserName}
                    </TableCell>
                    <TableCell style={{ fontSize: '14px', backgroundColor: "white" }}>
                      {item.CreatedDate.split("T")[0]}
                    </TableCell>
                    <TableCell
                      id={item.id}
                      style={{
                        color: "blue",
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontSize: '14px',
                        backgroundColor: "white"
                      }}
                      onClick={HandleVideoPlayer}
                    >
                      {item.FileName}
                    </TableCell>

                    {user != null && (
                      <>


                        {(user.admin == "Yes" || user.userRole == "System Administrator") && (

                          <>
                            <TableCell
                              id={item.id}
                              style={{
                                color: "red",
                                textDecoration: "underline",
                                cursor: "pointer",
                                fontSize: '14px',
                                backgroundColor: "white"
                              }}
                              onClick={deleteVideo}
                            >
                              {item.FileName}
                            </TableCell>
                          </>


                        )}
                      </>

                    )}






                    <TableCell
                      id={item.id}
                      style={{
                        color: "darkslateblue",
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontSize: '14px',
                        backgroundColor: "white"
                      }}
                      onClick={downloadVideo}
                    >
                      {item.FileName}
                    </TableCell>
                  </TableRow>


                </>
              ))}

          </TableBody>
        </Table>
        <hr></hr>
      </div>
      {fileName && (
        <Dialog
          fullScreen
          open={Dopen}
          onClose={handleCloseDialog}

        >
          <DialogContentText>
            < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", }}>
              <div style={{ textAlign: "right", color: 'white' }}>
                <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
              </div>
              <div>
                <h4 style={{ color: 'white', textAlign: "center" }}> {SingleFileData[0].FileName} </h4>
              </div>
              <div style={{ textAlign: "right", color: 'white' }}>
                <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
              </div>

            </div>
          </DialogContentText>
          <VideoPlayer file={fileName} path={filePath} SingleFileData={SingleFileData} ServerIp={props.ServerIp}></VideoPlayer>
        </Dialog>
      )}
    </>
  );
}

function VideoPlayer(props) {
  const [url, setUrl] = useState("");
  // const videopathpath=useState(props.path + "/"+ props.file);
  var API = "/video"
  var VideoUpload = props.ServerIp + API
  console.log("VideoUploadVideoUpload", VideoUpload)
  useEffect(() => {
    let pathUpdated = [];
    pathUpdated.push(props.SingleFileData[0].FilePath + "\\" + props.SingleFileData[0].HardDiskFileName);
    console.log("videopathpath", pathUpdated)

    fetch(VideoUpload, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pathUpdated),
    })
      .then((response) => {
        if (!response.ok) {
          // throw new Error("Network response was not ok");
        }
        return response.blob();
      })
      .then((blob) => {
        setUrl(URL.createObjectURL(blob));
      })
      .catch((error) => {
        console.error("Error fetching video:", error);
      });
  }, [props.file]);

  return (
    <>
      {/* <h3>Welcome to Learning Page</h3> */}
      <hr></hr>
      {/* <h2> {props.SingleFileData[0].FileName} </h2> */}
      {/* <h5>Palying {props.path} </h5> */}
      <hr></hr>
      {/* <Container
        style={{ width: "50%", paddingTop: "1rem", alignItems: "center", marginTop: '5rem' }}
      >
        <div>
          <ReactPlayer url={url} controls={true} width="100%" height="auto" />
        </div>
      </Container> */}

      {/*  new code added by priya on dec 9 2024 */}
      <div style={{

        position: "relative",
        width: "100%",
        height: "auto",
        maxWidth: "100%" // Prevents overflow if the player gets too wide
      }}>
        <div style={{
          position: "relative",
          paddingTop: "52.15%", // This ensures a 16:9 aspect ratio
          height: 0,
          overflow: "hidden",
          maxWidth: "100%" // Prevents the player from overflowing the parent container
        }}>
          <ReactPlayer
            url={url}
            controls={true}
            playing={true}
            height="100%" // Ensures player takes the full height of the wrapper
            width="100%" // Ensures player takes the full width of the wrapper
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%" // Makes sure the player scales with the aspect ratio
            }}
          />
        </div>
      </div>
    </>
  );
}

function FileVideoUploadPage(props) {
  const [file, setFile] = useState(null);
  const [browsefile, setbrowsefile] = useState(null);
  const [data, setData] = useState([]);
  const [ResponseData, SetResponseData] = useState([]);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [PrsentDate, SetPrsentDate] = useState(new Date());
  let user = JSON.parse(localStorage.getItem("user"));

  var API = "/videouploadTable"
  var API2 = "/videoupload"
  var VideoUpload = props.ServerIp + API2
  var SaveDataTableURL = props.ServerIp + API
  const handleSubmit = (event) => {
    event.preventDefault();

    if (file && user != null) {
      if (file.type.includes("video")) {
        const formData = new FormData();


        const originalFileName = file.name
        const newFileName = user.id + "$" + originalFileName
        const updatedFile = new File([file], newFileName, { type: file.type });
        formData.append("video", updatedFile);

        let TodayDate = dayjs();
        let NewTodayDate = TodayDate.format('DD-MM-YYYY hh:mm:ss a');
        SetPrsentDate(NewTodayDate)

        fetch(VideoUpload, {
          method: "POST",
          body: formData,
        })
          .then((response) => response.json())
          .then((data) => {
            //console.log("res", data);

            SetResponseData([data]);

            let datatosend = {
              "UserID": user.id,
              "UserName": user.username,
              "FileName": originalFileName,
              "FilePath": data.path,
              "HardDiskFileName": newFileName,
              "CreatedDate": PrsentDate,

            }

            axios.post(SaveDataTableURL, datatosend)
              .then((response) => {
                // console.log(response);

              })
              .then((data) => {
                // console.log(data);
                alert("Updated Sucessfully into Data base");
              })
              .catch((error) => {
                // console.log(error);
                alert(" Not Updated Sucessfully,Error");
              })

          })
          .catch((error) => console.error(error));
      }
    } else {
      alert("Please Select Video only");
    }
  };

  const handleFileChange = (event) => {
    if (event.target.files[0].type.includes("video")) {
      setFile(event.target.files[0]);
      // console.log(event.target.files[0]);
      setIsButtonDisabled(true);

      setData([
        {
          name: event.target.files[0].name,
          type: event.target.files[0].type,
          size: event.target.files[0].size,
        },
      ]);
    } else {
      setIsButtonDisabled(false);
      alert("Please Select Video only");
    }
  };

  //   useEffect(() => {
  //     console.log("ResponseData", ResponseData);
  //   }, [ResponseData]);
  return (
    <>
      {user != null && (
        <>
          {(user.admin == "Yes" || user.userRole == "System Administrator") && (
            <>
              <div style={{ paddingTop: "2.7rem", paddingBottom: "0.3rem" }}>
                <form onSubmit={handleSubmit}>
                  <input type="file" onChange={handleFileChange} />
                  <button
                    type="submit"
                    disabled={!isButtonDisabled}
                    style={{
                      display: isButtonDisabled ? "inline-block" : "None",
                      backgroundColor: "tomato",
                      width: "3rem"
                    }}
                  >
                    <UploadFileIcon></UploadFileIcon>
                  </button>
                </form>
              </div>
              <Divider style={{ paddingTop: "2rem", paddingBottom: "2rem" }}></Divider>
              <div>
                {/* {file && <FilePreview file={file} />} */}
                {data.length > 0 && isButtonDisabled && <TableView data={data} />}
              </div>

              {ResponseData.length > 0 && <ResponseDisplay data={ResponseData} />}
            </>
          )
          }
        </>
      )}
    </>
  )
}






function FilePreview(props) {
  const { file } = props;

  return (
    <div>
      <div style={{ display: "flex" }}>
        <div>
          <h4>File Name:</h4>
        </div>
        <div>
          <img src={URL.createObjectURL(file)} alt={file.name} />
        </div>
      </div>
    </div>
  );
}

function TableView(props) {
  const { data } = props;

  return (
    <div>

      <h2 style={{ marginTop: '1rem', marginBottom: '1rem', backgroundColor: "lavender" }}>File Details View</h2>
      <hr></hr>
      <Table>
        <TableHead>
          <TableRow >
            <TableCell style={{ fontWeight: "bolder", fontSize: '16px', backgroundColor: "white" }} >FileName</TableCell>
            <TableCell style={{ fontWeight: "bolder", fontSize: '16px', backgroundColor: "white" }} >Type</TableCell>
            <TableCell style={{ fontWeight: "bolder", fontSize: '16px', backgroundColor: "white" }} >Size</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, index) => (
            <TableRow key={index}>
              <TableCell style={{ fontSize: '15px', backgroundColor: "white" }}>{item.name}</TableCell>
              <TableCell style={{ fontSize: '15px', backgroundColor: "white" }}>{item.type}</TableCell>
              <TableCell style={{ fontSize: '15px', backgroundColor: "white" }}>{item.size} bytes</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <hr></hr>
    </div>
  );
}

function ResponseDisplay(props) {
  return (
    <div>
      <h3>File Response View</h3>
      <Table>
        <TableHead>
          <TableRow style={{ backgroundColor: "lightgray" }}>
            <TableCell>FileName</TableCell>
            <TableCell>Response</TableCell>
            <TableCell>Time</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {props.data != undefined && (
            <>
              {
                props.data[0] != undefined && (
                  <>
                    {
                      props.data[0].filename != undefined && (
                        <>
                          <TableRow key={props.data[0].length}>
                            <TableCell>{props.data[0].filename.split("$")[1]}</TableCell>
                            <TableCell>{props.data[0].message}</TableCell>
                            <TableCell>{props.data[0].time}</TableCell>
                          </TableRow>
                        </>
                      )

                    }
                  </>
                )

              }
            </>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function PrintableData() {
  return (
    <div>
      <p>Some data to print</p>
    </div>
  );
}

function PrintableDataPrint() {
  const componentRef = useRef();
  const [show, SetShow] = useState(0);

  // const clicked = () => {
  //   SetShow(1);
  // };

  // const clicked2 = () => {
  //   SetShow(0);
  // };

  // useEffect(() => {}, [show]);

  return (
    <div>
      <PrintButton componentRef={componentRef} />
      <PrintableComponent ref={componentRef} />
    </div>
  );
}
const PrintableComponent = forwardRef((props, ref) => {
  return (
    <div ref={ref}>



    </div>
  );
});
function PrintButton(props) {
  useEffect(() => {
    window.onbeforeunload = null;
    return () => {
      window.onbeforeunload = null;
    };
  }, []);

  return (
    <>
      {/* <div style={{ display: "inline-flex" }}>
        <div
          style={{
            backgroundColor: "whitesmoke",
            paddingLeft: "0.1rem",
            paddingBottom: "0.1rem",
            display: "block",
          }}
        >
          <button style={{ backgroundColor: "tomato" }} onClick={props.clicked}>
            Enable Print
          </button>
        </div>
        <div
          style={{
            backgroundColor: "whitesmoke",
            paddingLeft: "0.1rem",
            paddingBottom: "0.1rem",
            display: "block",
          }}
        >
          <button
            style={{ backgroundColor: "tomato" }}
            onClick={props.clicked2}
          >
            Disbale Print
          </button>
        </div>
      </div> */}

      <ReactToPrint
        trigger={() => (
          <div
            style={{
              backgroundColor: "whitesmoke",
              paddingLeft: "0.1rem",
              paddingBottom: "0.1rem",
              display: "block",
            }}
          >
            {/* <button style={{ backgroundColor: "tomato", width: "10%" }}>
              Take Print
            </button>{" "} */}
          </div>
        )}
        content={() => props.componentRef.current}
      />
    </>
  );
}

export default FileVideoUpload;
