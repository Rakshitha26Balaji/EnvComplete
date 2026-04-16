import { Box, Container } from "@mui/system";
import { alpha, styled } from "@mui/material/styles";
import React, { Component, useCallback, useEffect, useState } from "react";

import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import ReactFileReader from "react-file-reader";
import { Base64 } from "js-base64";
import axios from "axios";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  CircularProgress,
  Divider,
  Grid,
  MenuItem,
  Paper,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Card,
  CardContent,
  DialogTitle,
  Dialog,
  DialogContentText,
  DialogContent,
  CardActions
} from "@mui/material";
import ReactPlayer from 'react-player';
import { Table } from "react-bootstrap";
import BasicCard, { AdvancedCard, BasicCardDocx, BasicCardExtra } from "./SearchCard";
import SearchPic from "@mui/icons-material/Search";
import "../CommonComponents/FireForm/fireform.css";
import Button from "@mui/material/Button";
import { Navigate, useNavigate } from "react-router";
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import authHeader from '../Services/auth-header'
import { useDispatch, useSelector } from "react-redux";
import { CustomPdfReaderfromServer } from "..//CommonComponents//CorrectionForm//CorrectionForm"



const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",

  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: "100%",
      "&:focus": {
        width: "100%",
      },
    },
  },
}));

export default function ExperimentonSearch(props) {


  const [searchquery, setSearchQuery] = useState("");
  const [responsefound, setResponsefound] = useState([]);
  const [finaldata, setFinalData] = useState([]);
  const [startedSearch, setstartedSearch] = useState("");
  const [search, setsearch] = useState(false);
  const [Doctype, setDocType] = useState("ALL");
  const [PythonExtraDOCS, setPythonExtraDOCS] = useState([]);
  const [finalPythonPDF, setfinalPythonPDF] = useState([]);
  const [PythonDocx, setPythonDocx] = useState([])
  const [PythonVideo, setPythonVideo] = useState([])
  const [Dopen, SetDopen] = React.useState(false);
  const [filteredVideoData, SetfilteredVideoData] = React.useState();
  const [filteredPDFData, SetfilteredPDFData] = React.useState();
  const [PdforVdieo, SetPdforVdieo] = React.useState(0);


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
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }



  const [accessToken, setaccessToken] = useState("")
  const [userID, SetuserID] = useState("")

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem('user'));
    //console.log("AJAY CHANGED SEARCH PATH LOGIC", props.path, Doctype,user);
    if (user && user.accessToken) {

      setaccessToken(user.accessToken)
      SetuserID(user.id)
    }
    else {
      setaccessToken("")
      SetuserID("")
    }


    setFinalData([]);
    setPythonDocx([]);
    setPythonExtraDOCS([]);
    setfinalPythonPDF([]);
    setPythonVideo([]);
    setstartedSearch("");


    if (Doctype == "PDF" || Doctype == "ALL") {
      if (search) {

        axios
          .post(PythonServerIP + "pdfsearch", {
            // headers: authHeader(),
            key: searchquery,
            doc: "pdf",
            path: props.path,
            userid: userID,
            token: accessToken
          })
          .then((response) => {

            if (response.data.result != undefined) {
              createPdfDataFromPython(response.data.result);
              //console.log("response.data.result from pdfsearch from python",response.data.result)
            }
            //{
            else {
              setstartedSearch("No Such Data Found");
            }
          });
      }
    }



    if (Doctype == "ALL") {
      if (search) {


        axios
          .post(PythonServerIP + "videosearch", {
            // headers: authHeader(),
            key: searchquery,
            doc: "video",
            path: props.path,
            userid: userID,
            token: accessToken
          })
          .then((response) => {
            console.log(
              "response for search Video from Python Video",
              response.data.result
            );

            if (response.data.result != undefined) {

              createVideoDataFromPython(response.data.result);
              // console.log(response.data.result)

            }
            else {
              setstartedSearch("No Such Data Found");
            }

            // }

          });
      }
    }
  }, [search]);

  // useEffect(()=>{
  //   if(searchquery==""){
  //     setFinalData([])
  //   }
  // },[searchquery])

  const createDataAccToUI = (data) => {
    let datastructArr = [];

    data.map((item, index) => {
      let datastruct = {};
      let pathName = item.doc.split("\\");
      let ind = pathName.findIndex((item) => {
        return item == "Projects";
      });

      let finalPath = pathName.slice(ind).join("/");
      finalPath = "/" + finalPath;

      //console.log("Index of projects", finalPath);
      let fileName = item.doc.split("\\").pop();
      datastruct.id = index;
      datastruct.pdfName = fileName;
      datastruct.path = finalPath;
      datastruct.content = item.result;
      datastructArr.push(datastruct);
    });

    setPythonDocx(datastructArr);

    //console.log("Final response", datastructArr);
  };

  // For Python Server

  const createPdfDataFromPython = (data) => {
    // console.log("data", data);
    let FileNames = [];
    let searchdata = [];
    // console.log("data", data);
    FileNames = Object.values(data["FileName"]);
    searchdata = Object.values(data["SearchData"]);

    let datastructArr = [];
    // console.log(",data", data);

    FileNames.map((fileName, index) => {
      let datastruct = {};
      let file = fileName.split("\\").pop();
      //console.log("file fileName",fileName,file)

      // let pathName = fileName.split("\\");
      // let ind = pathName.findIndex((item) => {
      //   return item == "Projects";
      // });

      // let finalPath = pathName.slice(ind).join("/");
      // finalPath = "/" + finalPath;

      // console.log("file is ", file);

      datastruct.id = index;
      datastruct.pdfName = file;
      datastruct.path = fileName;

      datastruct.content = searchdata[index];
      datastructArr.push(datastruct);
    });




    // datastructArr  it was used for pdf
    // New Code
    let localdatastructArr = [];

    let keysFileName = [];
    let keysFilePath = [];

    datastructArr.map((files, index) => {
      keysFileName.push(files.pdfName);
      keysFilePath.push(files.path);
    });

    keysFileName = Array.from(new Set(keysFileName));
    keysFilePath = Array.from(new Set(keysFilePath));

    keysFileName.map((fileName, index) => {
      var content = [];
      let localdatastruct = {};
      let filePath = [];

      datastructArr.map((files, index) => {
        if (fileName === files.pdfName) {
          // console.log("keysFileName", fileName);
          content.push(files.content);
          filePath.push(files.path);
        }
      });
      localdatastruct.pdfName = fileName;
      localdatastruct.path = filePath;
      localdatastruct.id = index

      localdatastruct.content = content;
      // localdatastruct.path=filePath[index]
      localdatastructArr.push(localdatastruct);
    });
    //console.log("wahhhhhhhhh", localdatastructArr);

    // localdatastructArr.map((fileName, index) => {
    //   console.log("Python final pdf Name", fileName.pdfName);
    //   console.log("Python final Pdf Path", fileName.path);

    // })
    setfinalPythonPDF(localdatastructArr);
  };

  const createDocsExtraDataFromPython = (data) => {
    let FileNames = [];
    let searchdata = [];
    let key = [];
    //console.log("data", data);
    FileNames = Object.values(data["doc"]);
    searchdata = Object.values(data["result"]);
    key = Object.values(data["key"]);
    // console.log("FileNames in Docx Extra", FileNames);
    let datastructArr = [];
    // console.log(",data", data);


    FileNames.map((fileName, index) => {
      let datastruct = {};
      let file = fileName.split("\\").pop();
      //console.log("file is ", file);
      datastruct.id = index;
      datastruct.subheading = key[index];
      datastruct.pdfName = file;
      datastruct.path = fileName;
      datastruct.content = searchdata[index];
      datastructArr.push(datastruct);
    });


    //console.log("Final Data of Docx Extra",datastructArr)

    //  New code for multiple files
    let localdatastructArr = [];

    let keysFileName = [];
    let keysFilePath = [];

    datastructArr.map((files, index) => {
      keysFileName.push(files.pdfName);
      keysFilePath.push(files.path);
    });

    let UniqueFileNames = Array.from(new Set(keysFileName))


    // console.log("UniqueFileNames", UniqueFileNames)

    UniqueFileNames.map((fileName, index) => {
      var content = [];
      let localdatastruct = {};
      let filePath = [];
      // let subheading=[];

      datastructArr.map((files, index) => {
        if (fileName === files.pdfName) {
          // console.log("keysFileName", fileName);
          content.push({ "content": files.content, "subheading": files.subheading });
          filePath.push(files.path);
          // subheading.push(files.subheading);
        }
      });
      localdatastruct.pdfName = fileName;
      localdatastruct.path = filePath;

      localdatastruct.content = content;
      // localdatastruct.subheading=subheading;


      localdatastructArr.push(localdatastruct);
    });


    //console.log("Final DATTTTTTTTTaaaa",localdatastructArr)

    setPythonExtraDOCS(localdatastructArr);
  };




  const createVideoDataFromPython = (data) => {


    //console.log("create VideoData FromPython", data);
    setPythonVideo(data)




  };



  // To display supportdata in video format
  function VideoDisplayComponent(props) {

    console.log("VideoDisplayComponent from Search", props)

    return (

      <>
        <Container style={{ width: "90%" }}>
          <div style={{ alignItems: "center" }}>
            <ReactPlayer

              url={props.video}
              width='100%'
              height='auto'
              controls={true}




            />

            {/* <video controls >
            <source src={props.video} type="video/mp4"></source>
          </video> */}


          </div>
        </Container>
      </>
    )


  }



  const createData = (data) => {
    var Lfinaldata = [];
    let responseData = data;
    // console.log("data", responseData);

    let responsearr = responseData["responseArr"];
    // console.log("responsearr", responsearr);

    if (responsearr.length > 0) {
      for (let i = 0; i < responsearr.length; i++) {
        let datastruct = {
          id: "",
          pdfName: "",
          content: "",
          path: "",
        };
        let splitarr = responsearr[i];
        var localname = splitarr.split("/").pop();
        let splitarr2 = responsearr[i];
        var pathname = splitarr2.split("/");
        for (let j = 0; j < 6; j++) {
          pathname.shift();
        }
        let path = pathname.join("/");
        path = "/" + path;
        // console.log("pdfName", path);

        datastruct.id = i;
        datastruct.pdfName = localname;
        datastruct.path = path;
        datastruct.content = responseData["content"][i];
        //console.log("localname",datastruct);

        Lfinaldata[i] = datastruct;
        // console.log(".............i", i);
        // console.log("localname", Lfinaldata[i]);
      }
    }
    // console.log("Lfinaldata", Lfinaldata);
    setFinalData(Lfinaldata);
  };

  const handlechange = (e) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    if (search == false) {
      setDocType("ALL");
    }
  }, [search]);

  const debounce = (func) => {
    let timer;
    return function (...args) {
      const context = this;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        func.apply(context, args);
      }, 2000);
    };
  };

  const optimezedFn = useCallback(debounce(setSearchQuery));
  const SearchQueryMROT = () => {
    if (searchquery.length > 0) {
      setsearch(true);
    }
  };

  // console.log("responsefound", responsefound);

  const DocType = ["ALL"];

  const navigate = useNavigate();

  function handelClickforVideo(event) {
    // alert("hi")
    SetDopen(true);
    SetPdforVdieo(2)
    // console.log("PythonVideoPythonVideoPythonVideo", PythonVideo)
    // filter code to be added
    const filteredData = PythonVideo.filter(item => {
      // console.log("WeeklyPageDataDisplay dialog",item)
      return (parseInt(item.id) === parseInt(event.target.id));

    });


    //console.log("filteredData PythonVideoPythonVideoPythonVideo", filteredData[0].path)
    if (filteredData != undefined) {

      SetfilteredVideoData(filteredData[0].path)
    }
  }
  function handelClickforPDF(event) {

    SetDopen(true);
    SetPdforVdieo(1)
    console.log(event.target.id)

    const filteredData = finalPythonPDF.filter(item => {

      return (parseInt(item.id) === parseInt(event.target.id));

    });


    //console.log("filteredData Python PdF Path", filteredData[0].pdfName)
    // console.log("filteredData Python PdF Path", filteredData[0].path[0])
    //console.log("filteredData Python PdF Path", filteredData[0].content)
    if (filteredData[0] != undefined) {

      SetfilteredPDFData(filteredData)
    }
  }


  function handleCloseDialog() {
    SetDopen(false)
    SetPdforVdieo(0)
  }
  return (
    <>
      <div>
        {search == false && (

          <Container>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "30vh",
              }}
            >
              <Grid
                container
                spacing={2}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  // marginTop: "40vh",
                  textAlign: "center",
                }}
              >
                <Grid item xs={12}>
                  <div
                    style={{ fontSize: 95, fontWeight: "bold", color: "#2aa02a" }}
                  >
                    MROT
                    <SearchPic style={{ fontSize: 75, color: "red" }} />
                    {/* <TextField select style={{marginTop:'25px'}} defaultValue={DocType[0]}>
                    {DocType.map((option, index) => (
                  <MenuItem key={option} id={option} value={option} onClick={(e)=>setDocType(e.target.id)}>
                    {option}
                  </MenuItem>
                ))}</TextField> */}
                  </div>
                </Grid>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      flexGrow: 2,
                      borderBlock: "2px solid orange",
                      borderRadius: "5px",
                      // maxWidth: 620,
                      marginLeft: "10rem",
                      marginRight: "10rem",
                    }}
                  >
                    <Search style={{ color: "red", borderColor: "yellow" }}>
                      <SearchIconWrapper>
                        <SearchIcon />
                      </SearchIconWrapper>
                      <StyledInputBase
                        maxRows={6}
                        placeholder="MROT Advanced Search here…."
                        inputProps={{ "aria-label": "search" }}
                        // onInputCapture={()=>setstartedSearch(true)}
                        onChange={handlechange}
                        // onChange={(e) => optimezedFn(e.target.value)}
                        style={{
                          color: "red",
                          borderColor: "yellow",
                          width: "100%",
                        }}
                      />
                    </Search>
                  </Box>

                  <br></br>

                  <div
                    style={{
                      display: "none",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <TextField select defaultValue={DocType[0]} size="small">
                      {DocType.map((option, index) => (
                        <MenuItem
                          key={option}
                          id={option}
                          value={option}
                          onClick={(e) => setDocType(e.target.id)}
                        >
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>
                  </div>
                  {/* <Divider /> */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: "1rem"
                    }}
                  >
                    <Button
                      variant="contained"
                      size="medium"
                      endIcon={<SearchPic />}
                      onClick={SearchQueryMROT}
                      style={{ width: '7rem' }}

                    >
                      Search
                    </Button>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "end",
                        alignItems: "end",
                        paddingLeft: "20px",
                      }}
                    >
                      {/* <Button
                        fullWidth
                        variant="contained"
                        size="medium"
                        onClick={() => {
                          setsearch(false);
                          navigate("/Main");
                        }}
                      >
                        Back to Home
                      </Button> */}
                      <Button
                        style={{
                          backgroundColor: "tomato",
                          color: "white",
                          textTransform: 'none'
                        }}
                        onClick={() => {
                          setsearch(false);
                          navigate("/Main");
                        }}

                      >
                        <ArrowBackIcon></ArrowBackIcon>

                      </Button>
                    </div>
                  </div>
                </Grid>
              </Grid>
            </div>
          </Container>
        )}

        {search && searchquery.length > 0 && (
          <fieldset id="fieldset">
            <legend id="legendCoverMedium">MROT Advanced Search</legend>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button
                variant="contained"
                size="medium"
                endIcon={<SearchPic />}
                onClick={() => {
                  setsearch(false);
                  navigate("/AdvancedSearch");
                }}
              >
                Search Again
              </Button>
              <div
                style={{
                  display: "flex",
                  justifyContent: "end",
                  alignItems: "end",
                  paddingLeft: "20px",
                }}
              >
                <Button
                  fullWidth
                  variant="contained"
                  size="medium"
                  onClick={() => {
                    setsearch(false);
                    navigate("/Main");
                  }}
                >
                  <ArrowBackIcon></ArrowBackIcon>
                </Button>
              </div>
            </div>





            <Grid container spacing={{ xs: 2, md: 2 }} columns={{ xs: 2, sm: 8, md: 9, lg: 12, xl: 15 }} direction="row" justifyContent="space-evenly" alignItems="center">


              <Grid xs={12} sm={12} md={12} lg={12} xl={12} style={{ paddingLeft: "2rem", paddingRight: "2rem", paddingTop: "2rem", paddingBottom: "2rem", alignItems: "center" }}>

                <div style={{ 'display': 'flex' }}>
                  <div style={{ maxHeight: '45rem', overflow: 'auto', paddingLeft: "1rem", paddingRight: "1rem" }}>
                    <Card>


                      {finalPythonPDF.length > 0 && searchquery && (
                        <>
                          <h2 style={{ textAlign: "center", backgroundColor: "paleturquoise", marginTop: "1rem" }}>RESULTS FOUND FOR PDF ( {finalPythonPDF.length})</h2>
                          {finalPythonPDF.map((item, index) => (
                            <>
                              {/* <AdvancedCard
                                content={item.content}
                                filename={item.pdfName}
                                path={item.path[0]}
                                subheading={""}
                                searchquery={searchquery}
                              /> */}

                              <Card sx={{ minWidth: "40vw", maxWidth: "40vw", overflow: "auto" }}>
                                <Typography gutterBottom sx={{ fontSize: 15 }}
                                  style={{ color: "blue", cursor: "pointer", fontSize: 15, fontWeight: "bold", textDecoration: "underline", paddingLeft: "2rem" }}
                                  id={index}
                                  onClick={handelClickforPDF}>
                                  {item.pdfName}
                                </Typography>
                                <CardActions></CardActions>

                              </Card>
                            </>
                          ))}
                        </>
                      )}

                      {finalPythonPDF.length <= 0 && searchquery && (
                        <>
                          <div style={{ minWidth: '45rem', maxWidth: '45rem' }}>

                            <h3 style={{ textAlign: "center", backgroundColor: "lightpink", marginTop: "1rem" }}>No Result Found For Pdf</h3>

                          </div>
                        </>
                      )}

                    </Card>


                  </div>


                  {/* Creating Card for Video */}
                  <div style={{ maxHeight: '42rem', overflow: 'auto', paddingLeft: "1rem", paddingRight: "1rem", minWidth: "40vw", maxWidth: "40vw" }} >


                    <Card style={{ minHeight: '22rem', }}>


                      {PythonVideo.length > 0 && searchquery && (
                        <>
                          <h2 style={{ backgroundColor: "paleturquoise", marginTop: "1rem", textAlign: "center" }}>RESULTS FOUND FOR VIDEO ( {PythonVideo.length})</h2>

                          {PythonVideo.map((item, index) => (
                            <>
                              <Card sx={{ minWidth: "40vw", maxWidth: "40vw", overflow: "auto" }}>
                                <Typography
                                  gutterBottom sx={{ fontSize: 15 }} style={{
                                    color: "blue", cursor: "pointer",
                                    fontSize: 15, fontWeight: "bold", textDecoration: "underline", paddingLeft: "2rem"
                                  }}
                                  id={index + 1}
                                  onClick={handelClickforVideo}>{item.name}
                                </Typography>
                                <CardActions></CardActions>

                              </Card>

                            </>

                          ))}
                        </>
                      )}
                      {PythonVideo.length <= 0 && searchquery && (
                        <>
                          <div style={{ textAlign: "center", minWidth: '45rem', maxWidth: '45rem' }}>
                            <h3 style={{ textAlign: "center", backgroundColor: "lightpink", marginTop: "1rem" }}>No Results Found for Video</h3>
                          </div>


                        </>
                      )}

                    </Card>
                  </div>


                </div>
              </Grid>


            </Grid>

            {/* when we click on video name dialog should open */}

            {/* .................... */}
            {finaldata.length > 0 && searchquery && (
              <Grid container spacing={2}>
                <br></br>
                <h1 style={{ paddingLeft: "10rem", paddingTop: "2rem" }}>
                  Summary
                </h1>
                {finaldata.map((item) => (
                  <Grid item xs={12}>
                    {/* {console.log("pdfName",item.pdfName)} */}
                    <BasicCard
                      content={item.content}
                      filename={item.pdfName}
                      path={item.path}
                      subheading={""}
                      searchquery={searchquery}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
            {/* This is used  */}
            {/* ..................... */}
            {PythonDocx.length > 0 && searchquery && (
              <Grid container spacing={2}>
                <br></br>
                {/* <h1 style={{ paddingLeft: "10rem", paddingTop: "2rem" }}>
                  Summary
                </h1> */}
                {PythonDocx.map((item) => (
                  <Grid item xs={12}>
                    {/* {console.log("pdfName",item.pdfName)} */}
                    <BasicCardDocx
                      content={item.content}
                      filename={item.pdfName}
                      path={item.path}
                      subheading={""}
                      searchquery={searchquery}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
            {/* PythonDocx */}
            {/* {finaldata.length == 0 && searchquery && (
              <div>
                Searching.....{startedSearch == "" && <CircularProgress />}
                {startedSearch}
              </div>
            )} */}
          </fieldset>
        )}
      </div>

      <div>
        <Dialog
          open={Dopen}
          fullScreen
          onClose={handleCloseDialog}

        >

          <DialogContentText>
            <div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
              <div>
              </div>
              <div>
                <h4 style={{ color: 'white', textAlign: "center" }}> Search Display Window</h4>
              </div>
              <div style={{ textAlign: "right", color: 'white' }}>
                <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
              </div>

            </div>

            <div style={{ paddingTop: "1rem" }}>

            </div>
          </DialogContentText>


          <DialogContent>
            <>
              <center style={{ paddingTop: '0.1rem' }}>


                {PdforVdieo === 2 && (
                  <>

                    <VideoPlayerforServerExSearch path={filteredVideoData} ServerIp={ServerIp}></VideoPlayerforServerExSearch>
                  </>
                )}

                {PdforVdieo === 1 && (
                  <>


                    <CustomPdfReaderfromServer HardDiskFileName={filteredPDFData[0].path[0]} ServerIp={ServerIp}></CustomPdfReaderfromServer>
                  </>
                )}

              </center>


            </>

          </DialogContent>

        </Dialog>
      </div>




    </>
  );
}
function VideoPlayerforServerExSearch(props) {
  const [url, setUrl] = useState("");

  var API = "/video"
  var VideoUpload = props.ServerIp + API
  console.log("Video ", VideoUpload)
  useEffect(() => {



    const fetchData = () => {
      let pathUpdated = [];
      pathUpdated.push(props.path);
      console.log("videopathpath from VideoPlayerforServer for search", pathUpdated)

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
    }

    const timerId = setTimeout(fetchData, 100); // Delay execution by 500ms

    return () => clearTimeout(timerId); // Cleanup function


  }, [props.file]);

  return (
    <>
      {/* <h3>Welcome to Learning Page</h3> */}
      <hr></hr>
      {/* <h2> {props.SingleFileData[0].FileName} </h2> */}
      {/* <h5>Palying {props.path} </h5> */}
      <hr></hr>

      {/* <div style={{ paddingLeft: "1rem" }}>
        <ReactPlayer url={url} controls={true} height="auto" width="75%" />
      </div> */}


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