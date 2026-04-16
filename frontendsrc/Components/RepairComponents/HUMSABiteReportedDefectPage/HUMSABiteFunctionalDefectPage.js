import React, { useEffect, useState } from 'react';
import { Autocomplete, Button, CardContent, Grid, List, ListItem, ListItemButton, ListItemText, TablePagination, TextField, Container, InputAdornment } from '@mui/material';
import SearchIcon from "@mui/icons-material/Search"
import { positions } from '@mui/system';
import BDData from './BDData.json';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import Dialog from '@mui/material/Dialog';
import ReactPlayer from 'react-player'
import ImageIcon from '@mui/icons-material/Image';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import BarChartIcon from '@mui/icons-material/BarChart';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import IPData from "./IPData.json"
import axios from 'axios';
import { Card } from '@mui/material';
import DynamicblockCalled from './InteractiveProcedures';
import './Diagram.css';
import FireForm from '../../../CommonComponents/FireForm/FireForm';
import TroubleshootIcon from '@mui/icons-material/Troubleshoot';
import { CustomPdfReaderfromServerExtra } from '../../MaintenanceComponents/PeriodicMaintenance/PeriodicMaintenancePage';
import { useSelector } from 'react-redux';
import { IconButton } from '@mui/material';



function HUMSABiteFunctionalDefectPage() {

  // const [selected, setSelected] = useState([]);
  const [rows, setRows] = useState([]);
  const [searched, setSearched] = useState("");
  const [MenuOptions, SetMenuOptions] = React.useState([]);
  const [AgencyName, SetAgencyName] = React.useState('SY');
  const [bID, SetbID] = React.useState();
  const [FilteredName, SetFilteredName] = useState([]);
  const [dialogData, SetdialogData] = React.useState([]);
  const [Oid, setOid] = React.useState();
  const [FinalFucntData, SetFinalFucntData] = useState([]);
  const [Dopen, setDOpen] = React.useState(false);
  // const [selected, setSelected] = useState(CommonTroubleShootingData[0].name);
  const [selIndex, SetselIndex] = useState("1");
  const [path, setpath] = useState();

  const [Data, SetData] = useState();
  const [IData, SetIData] = useState();

  const [SearchedTextLen, SetSearchedTextLen] = useState(0);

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
          case "BDData":
            SetData(response.data.BDData)
            //console.log("@@@@@@@@@@@", response.data.FDData)

            break;


        }


      })
      .catch(function (error) {

        switch (Name) {
          case "BDData":
            SetData(BDData.BDData)
            //console.log("77777777777", BDData.BDData)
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
      getResponseNode("BDData.json");
      //getResponseNode("IPData.json");
    }

  }, [path]);
  // const [selIndex, SetselIndex] = useState(1);
  const requestSearch = (e) => {

    setSearched(e.target.value);
    let SearchText = e.target.value;
    SetSearchedTextLen(SearchText.length)

    if (SearchText.length >= 0) {
      const filteredRows = Data.filter((row) => {
        return row.label.toLowerCase().includes(SearchText.toLowerCase());
      });
      //console.log(filteredRows)
      setRows(filteredRows);

      const names = filteredRows.map(obj => ({ id: obj.id, label: obj.label }));
      //console.log(names)
      SetMenuOptions(names)


      if (filteredRows.length <= 0) {

        SetFinalFucntData([]);
      }
    }
    else {

      setRows([]);
      SetMenuOptions([])
      SetFinalFucntData([]);
    }




  };

  useEffect(() => {



  }, [FinalFucntData])

  useEffect(() => {

    // console.log("SearchedText in FD", SearchedTextLen)

  }, [SearchedTextLen])


  useEffect(() => {
    if (Data != undefined) {
      const names = Data.map(obj => ({ id: obj.id, label: obj.label }));
      //console.log(names)
      SetMenuOptions(names)
    }


  }, [Data])



  const cancelSearch = () => {
    setSearched("");
    requestSearch(searched)
  }

  function backtoHome() {
    window.location.href = "/"
  }

  const handleChange = (e) => {
    const selectedOption = MenuOptions.find(option => option.id === (e.target.value));
    //console.log(selectedOption)

    if (selectedOption != undefined) {
      const filteredRows = Data.filter((row) => {
        return (row.id === selectedOption.id)
      });
      // console.log("Menu hande change",filteredRows[0].label)
      SetFinalFucntData(filteredRows);



      // const filtered = IData.filter((item) => {
      //   return (item.Fid === selectedOption.id)
      // });
      //console.log("filtered from interactive diagram",filtered)
      // SetdialogData(filtered);
      SetselIndex(selectedOption.id);
    }
    else {

      SetFinalFucntData([]);
    }


  };

  return (
    <>

      {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>Functional Defect</h1> */}
      <center >
        <h2>Search Defect Topic</h2>
        <br></br>
        <TextField
          id="search"
          type="search"
          placeholder='Defect Topic'
          sx={{ width: 600 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <SearchIcon fontSize='large' color='Highlight' />
              </InputAdornment>

            ),
          }}
          value={searched}
          onChange={requestSearch}
          onCancelSearch={cancelSearch}

        />
        <div style={{ paddingTop: "1rem" }}>
          <select onClick={handleChange} style={{ fontSize: "large", color: "text.secondary", backgroundColor: "seashell", width: 600 }}>

            {SearchedTextLen <= 0 && (

              <option value="Select an option" style={{ fontSize: "large" }}>{"Select an option"}</option>

            )
            }



            {MenuOptions.map(option => (
              <option key={option.id} value={option.id} style={{ fontSize: "medium" }}>{option.label}</option>
            ))}

          </select>
        </div>

      </center>

      {/* <div style={{ paddingLeft: '5rem', paddingRight: '5rem', paddingTop: "3rem" }}>

        <TableContainer component={Paper} style={{ paddingTop: 15 ,border:'1px solid black'}}>
          <Table sx={{ minWidth: 400 }} aria-label="simple table" >

            <TableHead >
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} >ID</TableCell>
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} align="left" >Defect Name</TableCell>
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} align="left" >Details</TableCell>
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} align="left" >Description</TableCell>
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} align="left" >Items Required</TableCell>
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} align="left" >Tools Required</TableCell>


            </TableHead>
            <TableBody>



              {FinalFucntData.map((row) => (

                <>
                  <TableRow key={row.label}>
                    <TableCell >{row.id}</TableCell>
                    <TableCell align="left">{row.label}</TableCell>
                    <TableCell align="left">

                      {row.data[0].ItemDetails[0].details.map((item, index) => (
                        <>

                          <li>{item}</li>
                        </>
                      ))}




                    </TableCell>

                    <TableCell align="left">

                      {row.data[0].ItemDescription[0].description.map((item, index) => (
                        <>

                          <li> {item}</li>
                        </>
                      ))}
                    </TableCell>
                    <TableCell align="left">


                      {row.data[0].Itemrequired[0].items.map((item, index) => (
                        <>

                          <li>{item}</li>
                        </>
                      ))}
                    </TableCell>
                    <TableCell align="left">

                      {row.data[0].Toolsrequired[0].tools.map((item, index) => (
                        <>

                          <li>{item}</li>
                        </>
                      ))}

                    </TableCell>

                  </TableRow>
                </>
              ))}

            </TableBody>
          </Table>

        </TableContainer>
      </div> */}


      {
        FinalFucntData[0] != undefined && (


          <>
            <div style={{ paddingTop: '5rem', paddingLeft: "5rem" }}>
              {/* <h2 style={{ textAlign: "center", backgroundColor: "#8383e4", color: 'white'}}>{ FinalFucntData[0].label}</h2> */}
              <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>{FinalFucntData[0].label}</h2>
            </div>
            <Grid container direction="row" justifyContent="space-around" alignItems="center" style={{ paddingLeft: "5rem", paddingTop: "5rem" }} >
              <SupportDataComponent supportData={FinalFucntData} Data={dialogData} index={selIndex} ></SupportDataComponent>
            </Grid>

          </>
        )}
    </>
  )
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
      "id": "3",
      "name": "Click here for Complete Flow Chart",
      "icon": <PictureAsPdfIcon style={{ paddingRight: "2rem", minHeight: "5rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem", color: '#f96464' }} />
    },
    {
      "id": "4",
      "name": "Click here for Interactive Procedure",
      "icon": <AdsClickIcon style={{ paddingRight: "2rem", minHeight: "5rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem", color: 'black' }} />
    },
    {
      "id": "5",
      "name": "Rectified",
      "icon": <TroubleshootIcon style={{ paddingRight: "2rem", minHeight: "5rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem", color: "black" }} />
    }

  ]

  const [Dopen, setDOpen] = React.useState(false);
  const [dialogData, SetdialogData] = React.useState([]);
  const [bID, SetbID] = React.useState();
  const [FlowChartData, SetFlowChartData] = React.useState([]);
  const [selIndex, SetselIndex] = useState(0);
  const [ProjectPath, SetProjectPath] = useState()
  const [ProjectName, SetProjectName] = useState()

  //var ServerIp = "http://192.168.0.20:8081"
  var ServerIp = "http://127.0.0.1:8081"
  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {


        let data = response.data.project[0].current_project;
        SetProjectName(data)
        SetProjectPath(`${process.env.PUBLIC_URL}/Projects/${data}`)


      })
      .catch(function (error) {

        SetProjectPath(`${process.env.PUBLIC_URL}/Projects/LYNX/INS_TABAR`)
        SetProjectName('LYNX/INS_TABAR/')


      })
      .finally(function () {
        // always executed
      });
  }, []);




  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)

  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        ServerIp = configDetails.project[0].ServerIP[0].NodeServerIP

      }


    }

  }



  const handleClick = (event) => {
 
    const clickedId = event.currentTarget.id;
    setDOpen(true);
    SetbID(clickedId)
    SetdialogData(props.Data)



  };


  const handleCloseDialog = () => {
    setDOpen(false);
  }




  //console.log("props.Data!=undefined && props.Data.length",props.Data.length)



  return (
    <>


      {/* the button is mapped individually with id to maintain different style  */}
      {BtnProcedureName.map((item) => (
        <>

          {item.id === "5" && (
            <>
              <div style={{ paddingRight: "2rem", minHeight: "15rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} key={item.id} >
                <div style={{ textAlign: "center", backgroundColor: "rgb(255, 217, 181)" }}>
                  <IconButton
                    id={item.id}  // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft:'2rem'  }}
                  >
                    {item.icon}
                  </IconButton>

                </div>
                <div style={{ textAlign: "center" }}>
                  <button id={item.id} key={item.id} onClick={handleClick} style={{ color: "blue", backgroundColor: "rgb(255, 255, 240)", fontSize: '14px', fontFamily: 'inherit', width: '13rem' }}>{item.name}</button>
                </div>
              </div>
            </>
          )}

          {item.id === "4" && (
            <>


              <div style={{ paddingRight: "2rem", minHeight: "15rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} key={item.id}>
                {/* <div className="blink_me" style={{ textAlign: "center",backgroundColor:"white",border:'3px solid #FCA311' }}> */}
                <div className="blink_me" style={{ textAlign: "center", backgroundColor: "#fff891", border: '3px solid rgb(229,255,137)' }}>
                  <IconButton
                    id={item.id}  // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft:'2rem'  }}
                  >
                    {item.icon}
                  </IconButton>

                </div>
                <div style={{ textAlign: "center" }}>
                  <button id={item.id} key={item.id} onClick={handleClick} style={{ color: "blue", backgroundColor: "rgb(255, 255, 240)", fontSize: '14px', fontFamily: 'inherit', width: '13rem' }}>{item.name}</button>
                </div>
              </div>


            </>
          )}
          {item.id === "3" && (
            <>
              <div style={{ paddingRight: "2rem", minHeight: "15rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} key={item.id}>
                <div style={{ textAlign: "center", backgroundColor: "rgb(255, 217, 181)" }}>
                  <IconButton
                    id={item.id}  // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft:'2rem'  }}
                  >
                    {item.icon}
                  </IconButton>

                </div>
                <div style={{ textAlign: "center" }}>
                  <button id={item.id} key={item.id} onClick={handleClick} style={{ color: "blue", backgroundColor: "rgb(255, 255, 240)", fontSize: '14px', fontFamily: 'inherit', width: '13rem' }}>{item.name}</button>
                </div>
              </div>
            </>
          )}
          {item.id === "2" && (
            <>
              <div style={{ paddingRight: "2rem", minHeight: "15rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} key={item.id}>
                <div style={{ textAlign: "center", backgroundColor: "rgb(204, 182, 225)", border: "2px solid black" }}>
                  <IconButton
                    id={item.id}  // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft:'2rem'  }}
                  >
                    {item.icon}
                  </IconButton>

                </div>
                <div style={{ textAlign: "center" }}>
                  <button id={item.id} key={item.id} onClick={handleClick} style={{ color: "blue", backgroundColor: "white", fontSize: '10px', fontStyle: "inherit" }}>{item.name}</button>
                </div>
              </div>
            </>
          )}
          {item.id === "1" && (
            <>
              <div style={{ paddingRight: "2rem", minHeight: "15rem", maxHeight: "15rem", maxWidth: "15rem", minWidth: "15rem" }} key={item.id}>
                <div style={{ textAlign: "center", backgroundColor: "rgb(255, 217, 181)", border: "2px solid black" }}>
                  <IconButton
                    id={item.id}  // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ paddingLeft:'2rem'  }}
                  >
                    {item.icon}
                  </IconButton>

                </div>
                <div style={{ textAlign: "center" }}>
                  <button id={item.id} key={item.id} onClick={handleClick} style={{ color: "blue", backgroundColor: "white", fontSize: '10px', fontStyle: "inherit" }}>{item.name}</button>
                </div>
              </div>
            </>
          )}
        </>
      ))}


      <Dialog

        open={Dopen}
        fullScreen

        onClose={handleCloseDialog}


      >
        <DialogContent style={{ paddingBottom: "5rem" }}>
          {props.supportData.map((row) => (

            <>


              < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", }}>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
                </div>
                <div>
                  <h4 style={{ color: 'white', textAlign: "center" }}>{row.label}</h4>
                </div>
                <div style={{ textAlign: "right", color: 'white' }}>
                  <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
                </div>

              </div>
            </>
          ))}

        </DialogContent>

        {props.supportData[0] != undefined && (
          <>
            {bID === "1" && (

              <ImageDisplayComponent image={props.supportData[0].imageLink}></ImageDisplayComponent>

            )}
            {bID === "2" && (



              <VideoDisplayComponent video={props.supportData[0].videoLink}></VideoDisplayComponent>

            )}
            {bID === "3" && (

              // <CustomPdfReader pdfLink={ProjectPath + "/" + props.supportData[0].pdfLink}></CustomPdfReader>
              <>


                <CustomPdfReaderfromServerExtra HardDiskFileName={ProjectName + props.supportData[0].pdfLink} ServerIp={ServerIp}></CustomPdfReaderfromServerExtra>
              </>

            )}
            {bID === "4" && (
              <>

                {/* the flowchat component is called here in dilog */}
                {/* <center> */}
                {/* <DynamicblockCalled pageLink={props.supportData[0].pageLink} ></DynamicblockCalled> */}
                <iframe width='98%' height="98%" src={props.supportData[0].pageLink} style={{ marginTop: "-4rem" }}>  </iframe>
                {/* <VideoDisplayComponent video={props.supportData[0].videoLink}></VideoDisplayComponent> */}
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
        <DialogContent>
        </DialogContent>
      </Dialog>



    </>


  )
}

// To display supportdata in Image format
function ImageDisplayComponent(props) {

  return (

    <>
      <Container style={{ paddingTop: "5rem" }}>
        <center>
          <div >
            <img style={{ alignItems: "center" }} src={props.image}></img>
          </div>
        </center>

      </Container>

    </>

  )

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
            height='auto'
            controls={true}
          />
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
            paddingTop: "52.15%",  // This ensures a 16:9 aspect ratio
            height: 0,
            overflow: "hidden",
            maxWidth: "100%" // Prevents the player from overflowing the parent container
          }}>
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
                height: "100%" // Makes sure the player scales with the aspect ratio
              }}
            />
          </div>
        </div>
      </Container>
    </>
  )


}
// To display supportdata in pdf format
function CustomPdfReader(props) {
  return (
    <div style={{ height: "100%", width: "100%", top: "2rem" }}>

      <object data={props.pdfLink} type="application/pdf" style={{ height: "90%", width: "100%" }}>

      </object>
    </div>

  )

}
export default HUMSABiteFunctionalDefectPage;