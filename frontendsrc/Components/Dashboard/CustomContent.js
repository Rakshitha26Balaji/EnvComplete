import {
  Dialog,
  DialogContent,
  Divider,
  Grid,
  Slide,
  Typography,
} from "@mui/material";
import React, { useEffect, useRef, useState } from "react";


import CustomDialog, {
  CustomDialogTitle,
} from "../../CommonComponents/Dialog/CustomDialog";

import ReactPlayer from "react-player";
import Button from "@restart/ui/esm/Button";
import { Container } from "@mui/system";
import DOMPurify from "dompurify";

import { ComponentData } from "../../Data/ComponentData/ComponentData";
import CustomeDocumentViewerCard from "../../CommonComponents/Card/CustomeDocumentViewerCard";
import CustomImageShowCard from "../../CommonComponents/Card/CustomImageShowCard";
import ImageCard from "../../CommonComponents/Card/ImageCard";
import VideoCard from "../../CommonComponents/Card/VideoCard";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";

import { CardActionArea, } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

import DialogActions from "@mui/material/DialogActions";

import DialogTitle from "@mui/material/DialogTitle";
// import SearchIcon from "@mui/icons-material/Search";
// import ReactDOM from "react-dom/client";
// import axios from "axios";

export default function CustomContent(props) {
  const [pathforDialog, setpathforDialog] = useState("");
  const [open, setopen] = useState(false);
  const [filePath, setfilePath] = useState("");
  const [image, setimage] = useState({});
  const [isRootNode, setRootNode] = useState(false);
  const [FileType, SetFileType] = useState(".pdf");
  const [serverdata, setserverdata] = useState(".pdf");
  // const [configpath, Setconfigpath] = useState();
  // const [requireSearchPath, SetrequireSearchPath] = useState("");


  const [description, Setdescription] = useState([]);

  const FileNameHandle = (filetype) => {
    SetFileType(filetype);
    //console.log("FileNameHandle", filetype);
  };

  useEffect(() => {

    if (props.data[0].descriptionAll) {
      //console.log("props.data[0].descriptionAll");
      Setdescription(props.data[0].descriptionAll);
    }

    setfilePath(props.data[0].path);



  }, [props.data, props.content]);

  // useEffect(() => {
  //   axios
  //     .get(`${process.env.PUBLIC_URL}/config.json`)
  //     .then(function (response) {
  //       // handle success
  //       //console.log("data", response.data.path);
  //       let data = response.data.path;
  //       console.log("path in content", data);
  //       Setconfigpath(data);

  //     })
  //     .catch(function (error) {
  //       // handle error
  //       console.log(error);
  //     })
  //     .finally(function () {
  //       // always executed
  //     });
  // }, []);

  function importAll() {

    let r = require.context(
      // `/public/Projects/`,
      "/public/Projects/",

      true,
      /\.(png|jpe?g|svg|pdf|mp4|txt|doc|rtf)$/
    );
    let images = {};

    r.keys().map((item, index) => {
      images[item.replaceAll("./", "")] = r(item);
    });
    //  console.log("r", images,props.header);
    // New Code
    // let filteredkeys=Object.keys(images)
    // let filteredimages=filteredkeys.filter((item)=>{
    //     return item.includes(props.header)
    // })
    // console.log("images Filtered",filteredimages)

    // New Code for filtered object
    const filteredObj = Object.keys(images)
      .filter((item) => item.includes(props.path))
      .filter((i) => i.includes(props.header))
      .reduce((obj, key) => {
        return {
          ...obj,
          [key]: images[key],
        };
      }, {});

    //console.log("filteredObj %%%%%%%%%%%%%%%%%555555555", filteredObj);
    return filteredObj;
  }

  const scrollDown = useRef();

  const OpenDialog = (ImagePath) => {
    setpathforDialog(ImagePath);
    setopen(true);
  };
  const handleClose = () => {
    setopen(false);
  };

  useEffect(() => {
    // console.log("props.content coming in useEffect", props.content);
    if (props.data[0].descriptionAll) {
      console.log("props.data[0].descriptionAll", props.data[0].descriptionAll);
      Setdescription(props.data[0].descriptionAll);
      setserverdata("yes")
    }

    handleChange(props.content);
  }, [props.content, filePath]);

  const findLastChild = (nodeId, searchdata) => {
    let check = 0;
    let lastChild = 0;
    //console.log("get inside findLast Child");
    searchdata.map((item) => {
      if (item.name == nodeId) {
        check = 1;

        if (item.children.length == 0) {
          lastChild = 1;
          // props.getSelectedNodes(nodeId);
          setfilePath(item.path);
          setserverdata(item.serverdata)


          // console.log("item.path@@@@@@@@@@@@@@@@@@@@@@@@@@", item.description);
          if (item.description == undefined) {
            Setdescription([]);
          } else {
            Setdescription(item.description);
          }
        }
      }

      if (check == 0 && lastChild == 0) {
        findLastChild(nodeId, item.children);
      }
    });
  };

  const handleChange = (nodeId) => {
    let images = {};
    images = importAll();

    //console.log("Node Recived",nodeId)
    setimage(images);
    props.data.map((item) => {
      if (item.name == nodeId) {
        //console.log("It is Root Node",nodeId);
        setRootNode(true);
        //setfilePath("");
      } else {
        setRootNode(false);
      }
    });
    // console.log("findLastChild", props.data);
    findLastChild(nodeId, props.data);
  };

  // New code on 20/12/2022
  useEffect(() => {
    Setdescription([]);
  }, [props.header]);

  return (
    <>
      <div
        style={{ textAlign: "center", fontSize: "20px", fontWeight: "bold" }}
      >
        {props.content}
      </div>

      <Divider style={{ backgroundColor: "red", height: "2px", textAlign: 'center', marginRight: "1rem", marginLeft: "1rem" }} />

      <Grid
        container
        spacing={2}
        style={{
          paddingTop: "15px",
          display: "flex",
          flexDirection: "row",
          marginBottom: "2rem",
        }}
      >
        {/* {console.log("FilePath0", filePath)} */}
        {/* {filePath != undefined && ( */}

        {filePath && (


          <ShowContents
            image={image}
            filePath={filePath}
            serverdata={serverdata}
            OpenDialog={(id) => OpenDialog(id)}
            SendFileName={FileNameHandle}
            RootNode={isRootNode}
            description={description}
            path={props.path}
          />
        )}
      </Grid>

      <div></div>

      <CustomDialog
        open={open}
        src={image[pathforDialog]}
        handleClose={handleClose}
        title={props.content}
      />
    </>
  );
}

export function ShowContents(props) {
  // console.log("props in ShowContents", props);



  const PictureFormat = [".jpg", ".jpeg", ".svg", ".png"];
  const [serverVideos, SetserverVideos] = useState([])
  const [serverVideosPath, SetserverVideosPath] = useState()

  //var baseURL = "http://192.168.0.20:8081"
  var baseURL = "http://127.0.0.1:8081"

  let [htmlFileString, sethtmlFileString] = useState();

  async function fetchHtml() {
    // console.log("props in fetch HTML ", props.description);
    if (props.description.length > 0) {
      sethtmlFileString(
        await (
          await fetch(
            `/Projects/${props.path}MrotData${props.filePath}${props.description[0].htmlPage}`
          )
        ).text()
      );
    }
  }
  useEffect(() => {
    if (props.description != undefined) {
      fetchHtml();
    }
  }, [props.description]);


  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)

  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        baseURL = configDetails.project[0].ServerIP[0].NodeServerIP

      }


    }

  }


  useEffect(() => {



    if (props.serverdata === "yes" || props.serverdata === undefined) {

      { console.log("filePath ", props.filePath, props.serverdata) }

      var TempbaseURL = baseURL + "/mrotappvideo"
      var TargetPath = `${props.path}MrotData${props.filePath}`

      axios
        .get(TempbaseURL, {
          params: {
            path: TargetPath
          }
        })
        .then((response) => {
          // Handle response
          //console.log("ShowContents Server Call Condition\n called and data received for ", TargetPath)


          const filteredData = {
            videos: [],
            pdfs: []
          };
          // Iterate through each item in the serverVideos array
          response.data.videos.forEach(fileName => {
            // Determine the type based on the file extension
            const extension = fileName.split('.').pop().toLowerCase();
            if (extension === 'pdf') {
              // Add PDF to the pdfs array
              filteredData.pdfs.push(fileName);
            } else if (extension === 'mp4' || extension === 'mov' || extension === 'avi' || extension === 'webm') {
              // Add video to the videos array
              filteredData.videos.push(fileName);
            }
            // Add more conditions as needed for other file types
          });
          // console.log(filteredData.videos)
          // console.log(filteredData.pdfs)
          // console.log(response.data.videos)

          SetserverVideos(filteredData)
          SetserverVideosPath(response.data.path)
        })
        .catch((error) => {
          // console.error(error);
          // console.log("ShowContents Server Call Condition\n called and error received for", TargetPath)
          SetserverVideos([])
          SetserverVideosPath()
        });

      // console.log("ShowContents Server Call Condition\n called abd sent for", TargetPath)


    }
    else {

      SetserverVideos([])
      SetserverVideosPath()
    }


  }, [props.filePath])


  useEffect(() => {

    // console.log("serverVideos", serverVideos)
  }, [serverVideos])


  const [openMax, setopenMax] = useState(false);
  const [maxcontent, setmaxcontent] = useState();

  const handleopenmaxdialog = (e) => {
    // console.log("Event", e.target.id);
    setopenMax(true);
    setmaxcontent(e.target.id);
  };

  const handleClosemax = () => {
    setopenMax(false);
  };

  const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
  });

  // const perf=require('./call.html')

  let FrontmainImagePath = `/Projects/${props.path}MrotData${props.filePath}/${props.description[0]?.frontimagename}`;

  //console.log("ajjjjjjjjjj", FrontmainImagePath);

  return (
    <>
      {/* {console.log("props.description", props.description)} */}
      {/* {maxcontent==undefined}  */}
      <div
        style={{
          display: "block",
          flexDirection: "row",
          textAlign: "center",
          width: "100%",
          padding: "10px 10px 5px 10px",


          // marginBottom:"10rem"
        }}
      >
        {props.description.length > 0 && (
          <div style={{ marginLeft: "1rem" }}>
            {console.log("component calling", props.description[0].component)}
            {props.description[0].component && (
              <div style={{ height: '80vh' }}>
                {props.description[0].maximize && props.description[0].maximize == "yes" && (
                  <div>
                    <Button
                      variant="contained"
                      id="ComponentPage"
                      style={{ color: "white", backgroundColor: 'royalblue', width: '10rem' }}
                      onClick={handleopenmaxdialog}
                    >
                      Maximize
                    </Button>


                  </div>
                )}

                <br></br>
                {ComponentData.map((item) => {
                  if (item.key == props.description[0].component) {
                    return item.component;

                  }
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div
        style={{
          display: "block",
          flexDirection: "row",
          textAlign: "center",
          width: "100%",
          padding: "10px 10px 5px 10px",
        }}
      >
        {props.description.length > 0 && (
          <>
            {props.description[0].textDisplay.length > 0 && (
              <>
                <Typography
                  style={{
                    maxHeight: "1rem",
                    fontSize: "18px",
                    overflow: "auto",
                    padding: "5px 5px 5px 5px",
                    paddingBottom: "50px",

                    color: "green",
                    fontWeight: "bold",
                    fontFamily: "Times New Roman",
                  }}
                >
                  {props.description[0].textDisplay}
                </Typography>
                <Divider
                  style={{ Color: "black", paddingBottom: "2rem" }}
                ></Divider>
              </>
            )}

            {props.description[0]?.frontimagename && (

              <div id={props.id}>
                <img width="98%" height="98%" src={FrontmainImagePath} id={props.id} />
              </div>
            )}

            {props.description[0].htmlPage && (
              <>
                <Container>
                  <div id="root1"></div>
                  <Button
                    variant="contained"
                    id={"htmlPage"}
                    onClick={handleopenmaxdialog}
                    style={{ color: "white", backgroundColor: 'royalblue', width: '10rem' }}
                  >
                    Maximize
                  </Button>

                  <br></br>
                  <br></br><br></br>
                  <br></br>
                  <br></br>


                  <div
                    style={{
                      width: "95vw",
                      height: "70vh",
                      border: "2px solid black",
                      marginTop: '1rem'
                    }}
                  >
                    <div
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(htmlFileString),
                      }}
                    ></div>
                    {/* { ReactDOM.createRoot(<p>Hello 123</p>, document.getElementById('root1'))} */}
                    {/* {ReactDOM.createRoot(document.getElementById('root')).render(<h6>Hello </h6>)} */}
                    {/* <iframe src="call.html"></iframe> */}
                  </div>
                </Container>
                {/* <iframe src="/public/Projects/LYNX/INS_AJAY/MrotData/Operation/Modes_of_opertn/Autonomous/Opt.philetc/call.html"></iframe> */}
              </>
            )}
            <br></br>
            {props.description[0].linkPage && (
              <>
                <div style={{ paddingLeft: "1rem", paddingRight: "0.2rem" }} >
                  {/* Code by Ria on 22/12/22 (Last Working DAy)*/}
                  <Button
                    variant="contained"
                    id="linkPage"
                    style={{ color: "white", backgroundColor: 'royalblue', width: '10rem' }}
                    onClick={handleopenmaxdialog}
                  >
                    Maximize
                  </Button>
                  <br></br>
                  <div
                    style={{
                      width: "95vw",
                      height: "70vh",
                      width: "100%",
                      border: "2px solid black",
                      overflow: 'auto',
                      marginTop: '1rem'
                    }}
                  >
                    <iframe
                      width="100%"
                      height="100%"
                      src={props.description[0].linkPage}
                    ></iframe>
                  </div>
                </div>
              </>
            )}

          </>
        )}
      </div>

      {/* //////////////////////////////////////////////// */}

      {/* {console.log("##################################", props.RootNode)} */}
      {Object.keys(props.image).map((keyVal) => {
        // props.image.map((keyVal)=>{

        let pathId = keyVal.split("/");
        //  console.log("pathId",pathId,keyVal)

        let fileName = pathId.pop();
        //  console.log("fileName",fileName)

        let final = pathId.join("/");
        // console.log("final",final)
        // let final1=final.split("/");
        // final1.shift();
        // final1.shift();
        // final1.shift();
        // let finalF=final1.join("/");

        let searchPath = props.filePath;
        let description = props.description;
        //console.log("ssearchPath",searchPath)
        //console.log("sfinal",final)

        // console.log("props.filePath", props.filePath);
        // console.log("final", finalF);
        // console.log("searchPath",searchPath,final)
        // props.SendFileName(fileName)
        //if ( props.RootNode|| props.filePath.includes(final) || props.filePath == "" )

        if (final.includes(searchPath)) {
          //console.log("props custome contrent", searchPath, description);
          return (
            <div
              style={{
                display: "block",
                flexDirection: "row",
                textAlign: "center",
                padding: "10px 10px 5px 10px",
              }}
            >
              {description != undefined && description.length > 0 && (
                <>
                  {/* <Typography
                   
                    style={{
                      maxHeight: "1rem",
                      fontSize: "22px",
                      overflow: "auto",
                      padding:"10px 10px 10px 10px",
                      paddingBottom:"50px",
                      
                      color: "green",
                      fontWeight: "bold",
                      fontFamily:"Times New Roman"

                    }}
                  >

                    { props.description[0].textDisplay }
                  </Typography>
                  <Divider  style={{Color:'black' ,paddingBottom:"2rem"}}></Divider> */}

                  {/* { props.description[0].htmlPage && (
                    <>
                    <Container>
                      <div style={{width:'60vw',height:"70vh",border:'2px solid black'}}>
                    <div dangerouslySetInnerHTML={{__html:htmlFileString}}></div>
                       </div>
                    </Container>
                   
                    </>
                  ) } */}
                  <br></br>
                  {/* need to be uncommented */}
                  {/* { props.description[0].linkPage && (
                   <>
                  
                   <Container>
                   <div style={{width:'60vw',height:"70vh",border:'2px solid black'}}>
                    <iframe width='100%' height="100%" src={props.description[0].linkPage}></iframe>
                    </div>
                    </Container>
                 
                    </>
                  ) } */}
                </>
              )}
              <br></br>
              <Container>
                <Grid
                  item
                  xs={12}
                  sm={12}
                  md={6}
                  xl={4}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    textAlign: "center",
                    marginBottom: "5rem",
                  }}
                >
                  {(PictureFormat.some((x) => fileName.includes(x)) && !props.description[0]?.frontimagename) && (
                    <>
                      <ImageCard
                        picture={props.image[keyVal]}
                        title={fileName}
                        id={keyVal}
                        onClick={(id) => {
                          props.OpenDialog(keyVal);
                        }}
                      />
                      <p>{props.content}</p>
                    </>
                  )}
                  {fileName.includes(".mp4") && (
                    <>
                      {/* {console.log("MP4 document", keyVal)} */}
                      <VideoCard
                        picture={props.image[keyVal]}
                        title={fileName}
                        id={keyVal}
                      />
                    </>
                  )}
                  {fileName.includes(".pdf") && (
                    <>
                      {/* {console.log("MP4 document", keyVal)} */}
                      <CustomImageShowCard
                        picture={props.image[keyVal]}
                        title={fileName}
                        id={keyVal}
                        onClick={(id) => {
                          props.OpenDialog(keyVal);
                        }}
                      />
                    </>
                  )}
                  {fileName.includes(".txt") && (
                    <>
                      {/* {console.log("MP4 document", keyVal)} */}
                      <CustomImageShowCard
                        picture={props.image[keyVal]}
                        title={fileName}
                        id={keyVal}
                        onClick={(id) => {
                          props.OpenDialog(keyVal);
                        }}
                      />
                    </>
                  )}
                  {fileName.includes(".rtf") && (
                    <>
                      {/* {console.log("MP4 document", keyVal)} */}
                      <CustomeDocumentViewerCard
                        picture={props.image[keyVal]}
                        title={fileName}
                        id={keyVal}
                        onClick={(id) => {
                          props.OpenDialog(keyVal);
                        }}
                      />
                    </>
                  )}
                </Grid>
              </Container>


            </div>
          );
        }
      })}


      {/* Dialog to be opened when maximised button is clicked */}
      <Dialog
        // minWidth={200}
        fullScreen
        // maxWidth={window.innerWidth}
        fullWidth={true}
        maxWidth={"xl"}
        // onScroll={true}

        // classes={{paperFullWidth:classes.dialogCustomizedWidth}}
        open={openMax}
        //TransitionComponent={Transition}
        // keepMounted
        onClose={handleClosemax}
      //aria-describedby="alert-dialog-slide-description"
      >
        <CustomDialogTitle title={""} onClick={handleClosemax} />
        <DialogContent>
          {/* {console.log("maxcontent", maxcontent)} */}

          {maxcontent == "htmlPage" && (
            <div
              style={{
                display: "block",
                //  flexDirection: "row",
                textAlign: "center",
                padding: "15px 15px 5px 15px",
              }}
            >
              {props.description.length > 0 && (
                <>
                  <Typography
                    style={{
                      maxHeight: "1rem",
                      fontSize: "22px",
                      overflow: "auto",
                      padding: "10px 10px 10px 10px",
                      paddingBottom: "50px",

                      color: "green",
                      fontWeight: "bold",
                      fontFamily: "Times New Roman",
                    }}
                  >
                    {props.description[0].textDisplay}
                  </Typography>
                  <Divider
                    style={{ Color: "black", paddingBottom: "2rem" }}
                  ></Divider>

                  {props.description[0].htmlPage && (
                    <>
                      <div
                        style={{
                          width: "95vw",
                          height: "90vh",
                          border: "2px solid black",

                        }}
                      >
                        <div
                          dangerouslySetInnerHTML={{ __html: htmlFileString }}
                        ></div>
                      </div>
                    </>
                  )}
                  <br></br>
                </>
              )}
            </div>
          )}

          {maxcontent == "linkPage" && (
            <>
              {props.description.length > 0 && (
                <>
                  {props.description[0].linkPage && (
                    <>
                      {/* <Container> */}

                      <div
                        style={{
                          width: "95vw",
                          height: "90vh",
                          border: "2px solid black",
                          textAlign: "center",

                        }}
                      >
                        <iframe
                          width="100%"
                          height="100%"
                          src={props.description[0].linkPage}
                        ></iframe>
                      </div>
                      {/* </Container> */}
                    </>
                  )}
                </>
              )}
            </>
          )}


          {maxcontent == "ComponentPage" && (
            //<center style={{marginLeft:"20rem",}}>
            <>
              {props.description.length > 0 && (
                <>

                  {props.description[0].component && (
                    <>


                      {ComponentData.map((item) => {
                        if (item.key == props.description[0].component) {
                          return item.component;

                        }
                      })}
                    </>
                  )}
                </>
              )}
            </>
          )}



        </DialogContent>
      </Dialog>


      {serverVideos.videos !== undefined && (
        <>
          {serverVideos.videos.map((video, index) => (

            <VideoPlayerFromServer id={video} title={video} ServerIp={baseURL} serverVideosPath={serverVideosPath}></VideoPlayerFromServer>
          ))}
        </>

      )}

      {serverVideos.pdfs !== undefined && (
        <>
          {serverVideos.pdfs.map((video, index) => (

            <PdfPlayerFromServer id={video} title={video} ServerIp={baseURL} serverVideosPath={serverVideosPath}></PdfPlayerFromServer>
          ))}
        </>

      )}

    </>
  );
}


function VideoPlayerFromServer(props) {
  const [Open, SetOpen] = React.useState(false);

  function ClickedCard(event) {
    console.log("VideoPlayerFromServer", event.target.textContent)

    SetOpen(true);
  }

  function handleClose() {
    SetOpen(false);
  }
  return (
    <div style={{ paddingLeft: "1.5rem", paddingBottom: "2rem", paddingRight: "0.2rem", paddingTop: "2rem" }}>
      <Card
        sx={{
          minWidth: 400,
          maxWidth: 400,
          color: "orangered",
          borderBottom: "2px solid red",
          // overflow:'auto'
        }}
      >
        <CardActionArea id={props.id} onClick={ClickedCard}>

          <div style={{ height: 100 }} id={props.id}>
            {/* <object width="100%" height="100%" data={props.picture} id={props.id}>
            <param name="Muted" value="false"></param>
          </object> */}

            <center>
              <OndemandVideoIcon style={{ minHeight: "5rem", maxHeight: "15rem", maxWidth: "18rem", minWidth: "18rem" }} ></OndemandVideoIcon>
            </center>

          </div>
          <Divider style={{ height: "0.5px", backgroundColor: "orangered" }} />
          <CardContent
            style={{
              backgroundColor: "rgba(217, 181, 144, 0.23)",
              color: "black",
              paddingLeft: "0.5rem",
              paddingRight: "0.5rem",
              textAlign: "center"
            }}
          >
            {props.title}
          </CardContent>
        </CardActionArea>
      </Card>

      {Open && (
        <>
          <Dialog
            // minWidth={200}
            fullScreen
            // maxWidth={window.innerWidth}
            fullWidth={true}
            maxWidth={"xl"}
            open={true}
            keepMounted
            onClose={handleClose}
            aria-describedby="alert-dialog-slide-description"
          >
            <DialogTitle style={{ zIndex: 23 }}>
              <div
                style={{
                  alignItems: "center",
                  backgroundColor: "#536e99",
                  justifyContent: "space-between",
                  display: "flex",

                  size: "14px"
                }}
              >
                <div style={{ textAlign: "right", color: "white" }}>
                  <Button
                    style={{ backgroundColor: "orange", color: "black", marginRight: "1.5rem", marginLeft: "0.5rem", textAlign: "center" }}
                    onClick={handleClose}
                  >
                    X
                  </Button>
                </div>

                <div>
                  <h4 style={{ color: "white", textAlign: "center" }}>
                    {props.title}
                  </h4>
                </div>
                <div style={{ textAlign: "right", color: "white", }}>
                  <Button
                    style={{ backgroundColor: "orange", color: "black", marginRight: "1.9rem", marginLeft: "0.2rem", textAlign: "center" }}
                    onClick={handleClose}
                  >
                    X
                  </Button>
                </div>
              </div>
            </DialogTitle>
            <DialogContent>

              <VideoPlayerforServer ServerIp={props.ServerIp} serverVideosPath={props.serverVideosPath} HardDiskFileName={props.title} ></VideoPlayerforServer>
            </DialogContent>

            <DialogActions></DialogActions>


          </Dialog>
        </>
      )}
    </div>
  )


}

function VideoPlayerforServer(props) {
  const [url, setUrl] = useState("");

  var API = "/video"
  var VideoUpload = props.ServerIp + API
  console.log("Video ", VideoUpload)
  useEffect(() => {

    const fetchData = () => {
      let pathUpdated = [];
      pathUpdated.push(props.serverVideosPath + "\\" + props.HardDiskFileName);
      console.log("videopathpath from VideoPlayerforServer", props.file)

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
      <center>
        {/* <div style={{paddingLeft:"1rem"}}>
          <ReactPlayer url={url} controls={true} width="67vw"  height="auto" />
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

      </center>


    </>
  );
}


function PdfPlayerFromServer(props) {
  const [Open, SetOpen] = React.useState(false);

  function ClickedCard(event) {
    console.log("PdfPlayerFromServer", event.target.textContent)

    SetOpen(true);
  }

  function handleClose() {
    SetOpen(false);
  }
  return (
    <div style={{ paddingLeft: "1.5rem", paddingBottom: "2rem", paddingRight: "0.2rem", paddingTop: "2rem" }}>
      <Card
        sx={{
          minWidth: 400,
          maxWidth: 400,
          color: "orangered",
          borderBottom: "2px solid red",
          // overflow:'auto'
        }}
      >
        <CardActionArea id={props.id} onClick={ClickedCard}>

          <div style={{ height: 100 }} id={props.id}>
            {/* <object width="100%" height="100%" data={props.picture} id={props.id}>
            <param name="Muted" value="false"></param>
          </object> */}

            <center>
              <PictureAsPdfIcon style={{ minHeight: "5rem", maxHeight: "15rem", maxWidth: "18rem", minWidth: "18rem" }} ></PictureAsPdfIcon>
            </center>

          </div>
          <Divider style={{ height: "0.5px", backgroundColor: "orangered" }} />
          <CardContent
            style={{
              backgroundColor: "rgba(217, 181, 144, 0.23)",
              color: "black",
              paddingLeft: "0.5rem",
              paddingRight: "0.5rem",
              textAlign: "center"
            }}
          >
            {props.title}
          </CardContent>
        </CardActionArea>
      </Card>

      {Open && (
        <>
          <Dialog
            // minWidth={200}
            fullScreen
            // maxWidth={window.innerWidth}
            fullWidth={true}
            maxWidth={"xl"}
            open={true}
            keepMounted
            onClose={handleClose}
            aria-describedby="alert-dialog-slide-description"
          >
            <DialogTitle style={{ zIndex: 23 }}>
              <div
                style={{
                  alignItems: "center",
                  backgroundColor: "#536e99",
                  justifyContent: "space-between",
                  display: "flex",

                  size: "14px"
                }}
              >
                <div style={{ textAlign: "right", color: "white" }}>
                  <Button
                    style={{ backgroundColor: "orange", color: "black", marginRight: "1.5rem", marginLeft: "0.5rem", textAlign: "center" }}
                    onClick={handleClose}
                  >
                    X
                  </Button>
                </div>

                <div>
                  <h4 style={{ color: "white", textAlign: "center" }}>
                    {props.title}
                  </h4>
                </div>
                <div style={{ textAlign: "right", color: "white", }}>
                  <Button
                    style={{ backgroundColor: "orange", color: "black", marginRight: "1.9rem", marginLeft: "0.2rem", textAlign: "center" }}
                    onClick={handleClose}
                  >
                    X
                  </Button>
                </div>
              </div>
            </DialogTitle>
            <DialogContent>

              <PdfPlayerforServer ServerIp={props.ServerIp} serverVideosPath={props.serverVideosPath} HardDiskFileName={props.title} ></PdfPlayerforServer>
            </DialogContent>

            <DialogActions></DialogActions>


          </Dialog>
        </>
      )}
    </div>
  )


}


function PdfPlayerforServer(props) {
  const [url, setUrl] = useState("");
  // console.log("props.SingleFileData", props.SingleFileData[0].id)
  //const videopathpath=useState(props.path + "/"+ props.file);
  var API = "/pdf"
  var FetchPdfURL = props.ServerIp + API

  //var FetchPdfURL = "http://127.0.0.1:5142" + API

  useEffect(() => {

    const fetchData = () => {
      let pathUpdated = [];
      pathUpdated.push(props.serverVideosPath + "\\" + props.HardDiskFileName);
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
          console.error("Error fetching pdf:", error);
        });
    }
    const timerId = setTimeout(fetchData, 100); // Delay execution by 500ms

    return () => clearTimeout(timerId); // Cleanup function


  }, [props.HardDiskFileName]);
  

  return (
    <>


      {/* <h2></h2> */}

      <hr></hr>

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

    </>
  );
}