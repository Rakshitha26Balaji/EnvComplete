import React from "react";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import PropTypes from 'prop-types';
import Typography from '@mui/material/Typography';
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useState, useEffect } from 'react';
import axios from 'axios';
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import ReactPlayer from "react-player";
import { Box, Container } from "@mui/system";
import { DialogContentText, Divider, Grid, Button } from "@mui/material";
import { Document, Page } from 'react-pdf/dist/esm/entry.webpack';
import dayjs from 'dayjs';
import UploadFileIcon from '@mui/icons-material/UploadFile'
import Dialog from '@mui/material/Dialog';
 

function FHSReports(props) {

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
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);


  };
  return (
    <>
      <Box sx={{ width: 'auto' }}>
        {/* <Box sx={{borderBottom:1,borderColor:'divider',width:'100%dd'}}> */}
        <Box sx={{ bgcolor: 'background.paper' }}>
          {props.type == "HATSREPORT" && (

            <HatsSatsReport Location={props.Location} ServerIp={baseURL}></HatsSatsReport>
          )}


          {props.type == "SATSREPORT" && (

            <HatsSatsReport Location={props.Location} ServerIp={baseURL}></HatsSatsReport>
          )}
        </Box>



      </Box>
    </>
  )
}

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (

    <div
      roles='tabpanel'
      hidden={value !== index}
      id={'simple-tabpanel-${index}'}
      aria-labelledby={'simple-tabpanel-${index}'}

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
    id: 'simple-tab-${index}',
    'aria-controls': 'simple-tabpanel-${index}',

  };
}




function HatsSatsReport(props) {
  // console.log("222222", props.ServerIp)
  const [value, setValue] = React.useState(0);
  const [IP, SetIp] = useState(props.ServerIp)

  const handleChange = (event, newValue) => {
    setValue(newValue);


  };
  return (
    <>
      <Box sx={{ width: 'auto', alignItems: "center" }}>

        <Box sx={{ bgcolor: 'background.paper' }}>
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            aria-label="scrollable auto tabs example"
            indicatorColor='primary'
            textColor='primary'
          >

            <Tab style={{ marginLeft: '1px', marginRight: '1px' }} label="PREVIEW REPORT"{...a11yProps(0)} />
            <Tab label="UPLOAD REPORT"{...a11yProps(1)} />


          </Tabs>
        </Box>
        <TabPanel value={value} index={0} >

          <FHSReportsPreview Location={props.Location} ServerIp={IP}></FHSReportsPreview>

        </TabPanel >
        <TabPanel value={value} index={1} >
          <FHSReportsUpload Location={props.Location} ServerIp={IP}></FHSReportsUpload>
        </TabPanel>



      </Box>

    </>
  )
}

function FHSReportsPreview(props) {
  // console.log("5555555", props.ServerIp)
  const [SingleFileData, SetSingleFileData] = useState(null);
  const [AllFileData, SetAllFileData] = useState([]);
  const [ResponseData, SetResponseData] = useState({});
  const [filePath, SetfilePath] = useState(null);
  const [Deleted, SetDeleted] = useState(0);
  const [IP, SetIp] = useState(props.ServerIp)
  const [Dopen, setDOpen] = React.useState(false);
  let user = JSON.parse(localStorage.getItem("user"));

  var API = "/pdfdownload"
  var API2 = "/pdfdelete"
  var API3 = "/pdfuploadTable"
  var DownloadPdfURL = props.ServerIp + API
  var DeletePdfURL = props.ServerIp + API2
  var PdfUploadTable = props.ServerIp + API3
  // console.log("PdfUploadTablePdfUploadTable",PdfUploadTable)




  const HandleVideoPlayer = (event) => {


    const filteredData = AllFileData.filter((item, index) => {


      return (parseInt(item.id) === parseInt(event.target.id))
    }
    );

    SetSingleFileData(filteredData);
    setDOpen(true);
  };

  const downloadVideo = async (event) => {
    let pathUpdated = [];
    const filteredData = AllFileData.filter((item, index) => {


      return (parseInt(item.id) === parseInt(event.target.id))
    })
    pathUpdated.push(filteredData[0].FilePath + "\\" + filteredData[0].HardDiskFileName);



    // console.log("filtereddate from FSH REPORT PREVIEW",filteredData)
    fetch(
      DownloadPdfURL,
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
              DeletePdfURL,
              {
                method: "DELETE",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(pathUpdated)
              }
            );
            const data = await response.json();
            // console.log(data); // log the response data from the server
            SetDeleted(Deleted + 1);
            alert("Pdf Deleted");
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


  var GetDataTableURL = PdfUploadTable


  useEffect(() => {
    axios
      .get(GetDataTableURL)
      .then((response) => {
        // console.log("111111111",response.data.data);
        SetAllFileData(response.data.data)
      })
      .catch((error) => {
        console.error(error);
      });
  }, [Deleted]);

  return (
    <>
      <h1> </h1>
      <h1> </h1>

      {/* <h1 style={{ textAlign: "center", backgroundColor: "lavender" }}>List of All Pending Activities</h1> */}
      <div>
        <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>List of {props.Location} Reports Details</h2>
        <br></br>
        <Table>
          <TableHead>
            <TableRow style={{}}>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >SL.No</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >File Name</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Created By</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Date</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >View File</TableCell>

              {user != null && (
                <>


                  {(user.admin == "Yes" || user.userRole == "System Administrator") && (

                    <>
                      <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Delete File</TableCell>
                    </>


                  )}
                </>

              )}



              <TableCell style={{ fontWeight: "bolder", fontSize: '15px', backgroundColor: "white" }} >Download File</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {AllFileData[0] != undefined &&
              AllFileData.map((item, index) => (
                <>
                  {props.Location == item.Type && (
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

                  )}

                </>
              ))}
          </TableBody>
        </Table>

      </div>

      {SingleFileData != undefined && (
        <>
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

            <VideoPlayer SingleFileData={SingleFileData} ServerIp={IP}></VideoPlayer>

          </Dialog>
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
      <h2 style={{ marginTop: '1rem', marginBottom: '1rem', backgroundColor: "azure" }}>File Details View</h2>
      <Table>
        <TableHead>
          <TableRow style={{ backgroundColor: "lightblue" }}>
            <TableCell style={{ fontWeight: "bolder", fontSize: '16px', backgroundColor: "white" }} align="left">FileName</TableCell>
            <TableCell style={{ fontWeight: "bolder", fontSize: '16px', backgroundColor: "white" }} align="left">Type</TableCell>
            <TableCell style={{ fontWeight: "bolder", fontSize: '16px', backgroundColor: "white" }} align="left">Size</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item, index) => (
            <TableRow key={index}>
              <TableCell style={{ fontSize: '15px', backgroundColor: "white" }} >{item.name}</TableCell>
              <TableCell style={{ fontSize: '15px', backgroundColor: "white" }} >{item.type}</TableCell>
              <TableCell style={{ fontSize: '15px', backgroundColor: "white" }} >{item.size} bytes</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function ResponseDisplay(props) {
  return (
    <div>
      <h2>File Response View</h2>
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
                            <TableCell>{props.data[0].filename.split("$")[2]}</TableCell>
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
          {/* {props.data != undefined && props.data[0] != undefined && props.data[0].filename != undefined &&  (
            <>

            </>
          )} */}
        </TableBody>
      </Table>
    </div>
  );
}


function VideoPlayer(props) {
  const [url, setUrl] = useState("");
  // console.log("props.SingleFileData", props.SingleFileData[0].id)
  //const videopathpath=useState(props.path + "/"+ props.file);
  var API = "/pdf"
  var FetchPdfURL = props.ServerIp + API
  useEffect(() => {
    let pathUpdated = [];
    pathUpdated.push(props.SingleFileData[0].FilePath + "\\" + props.SingleFileData[0].HardDiskFileName);
    //console.log("videopathpath",videopathpath,pathUpdated)

    fetch(FetchPdfURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pathUpdated),
    })
      .then((response) => {
        if (!response.ok) {
          //throw new Error("Network response was not ok");
          console.error("Network response was not ok");
        }
        return response.blob();
      })
      .then((blob) => {
        setUrl(URL.createObjectURL(blob));
      })
      .catch((error) => {
        console.error("Error fetching video:", error);
      });
  }, [props.SingleFileData[0]]);

  return (
    <>


      {/* <h2></h2> */}

      <hr></hr>
      <Container
        style={{ width: "100%", paddingTop: "1rem", alignItems: "center" }}
      >
        <div>
          {url && (
            <object
              data={url}
              type="application/pdf"
              width="100%"
              height="1000px" // Adjust the height as needed
            >

            </object>
          )}
        </div>
      </Container>
    </>
  );
}

function FHSReportsUpload(props) {
  const [browsefile, setbrowsefile] = useState(null);
  const [data, setData] = useState([]);
  const [ResponseData, SetResponseData] = useState([]);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [PrsentDate, SetPrsentDate] = useState(new Date());

  var API = "/pdfuploadTable"
  var API2 = "/pdfupload"
  var SaveDataTableURL = props.ServerIp + API


  var SaveDataHardDiskURL = props.ServerIp + API2

  let user = JSON.parse(localStorage.getItem("user"));


  const handleSubmit = (event) => {


    event.preventDefault();
    // alert("pdf choosen")
    if (browsefile && user != null) {
      if (browsefile.type.includes("pdf")) {

        const formData = new FormData();

        const originalFileName = browsefile.name
        const newFileName = user.id + "$" + props.Location + "$" + originalFileName

        const updatedFile = new File([browsefile], newFileName, { type: browsefile.type });

        formData.append("video", updatedFile);

        let TodayDate = dayjs();
        let NewTodayDate = TodayDate.format('DD-MM-YYYY hh:mm:ss a');
        SetPrsentDate(NewTodayDate)



        fetch(SaveDataHardDiskURL, {
          method: "POST",
          body: formData,
        })
          .then((response) => response.json())
          .then((data) => {
            //console.log("res :8081/pdfupload", data);

            SetResponseData([data]);


            let datatosend = {

              "UserID": user.id,
              "UserName": user.username,
              "FileName": originalFileName,
              "FilePath": data.path,
              "HardDiskFileName": newFileName,
              "Type": props.Location,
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
      alert("Please Select pdf only or Server is Down");
    }


  };

  const handleFileChange = (event) => {
    if (event.target.files[0].type.includes("pdf")) {
      setbrowsefile(event.target.files[0]);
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
      alert("Please Select pdf only");
    }
  };




  return (
    <>

      {user != null && (

        <>
          {(user.admin == "Yes" || user.userRole == "System Administrator") && (

            <>

              <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}> Preview {props.Location} Report Details</h2>

              <div style={{ paddingTop: "2.7rem", paddingBottom: "0.3rem" }}>
                <form onSubmit={handleSubmit}>
                  <input type="file" onChange={handleFileChange} style={{ fontSize: "1rem" }} />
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
              <hr></hr>
              <div>
                {/* {browsefile && <FilePreview file={browsefile} />} */}
                {data.length > 0 && isButtonDisabled && <TableView data={data} />}
              </div>
              <hr></hr>

              {ResponseData.length > 0 && <ResponseDisplay data={ResponseData} />}
            </>

          )}

        </>

      )}

    </>


  )
}
export default FHSReports;