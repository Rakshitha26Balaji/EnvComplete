import React, { useState, useEffect } from 'react';
import {
  Button,
  FormControl,
  Grid,
  Box,
  InputLabel,
  MenuItem,
  TextField,
  Autocomplete,
  useScrollTrigger,
  DialogContent,
  Dialog,
  Typography,
  TableCell,
  TableBody,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  DialogContentText,
  Paper,
  tableCellClasses,
  Select

} from "@mui/material";
import { color, Container, style } from "@mui/system";
import { ALIGNMENTRECORDDATADEFAULT } from './data/AlignmentRecordandlogDefaultData';
import jsPDF from 'jspdf';
import dayjs from 'dayjs';
import axios from 'axios';
import { format } from 'date-fns';
import { parse, } from 'date-fns';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CSVLink } from 'react-csv';

import "../../App.css"
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { PDFDocument, rgb } from 'pdf-lib';
import { useDispatch, useSelector } from "react-redux";
import SaveIcon from "@mui/icons-material/Save";
import { DeleteForeverSharp } from '@mui/icons-material';
import Tooltip from '@mui/material/Tooltip';
import  TaskAltIcon  from '@mui/icons-material/TaskAlt';

// const FetchandPostUrl = "http://192.168.0.20:8081/getalignmentrecordloginfo";

// the whole below code is chatGPT


const BUTTONCOLOR = [

  {
    "id": 1,
    "color": "black",
    "bgcolor": "white",
    "name": "ALIGNMENT RECORD AND LOG",

  },
  {
    "id": 2,
    "color": "black",
    "bgcolor": "white",
    "name": "ALIGNMENT REPORT",
  },

]

function SampleAlignmentRecord(props) {

  
  const [Bid, SetBid] = React.useState("-1");
  const [BidName, SetBidName] = React.useState("");

  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
    var API='/getalignmentrecordloginfo';
    //var FetchandPostUrl = "http://192.168.0.20:8081"+API
    var FetchandPostUrl = "http://127.0.0.1:8081"+API
  
    if(configDetails!=undefined)
    {
  
      if(configDetails.project[0].ServerIP!=undefined ) 
      {
    
       
        if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
        {
  
          FetchandPostUrl=configDetails.project[0].ServerIP[0].NodeServerIP+API
          // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
          // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
        }
    
  
      }
    
    }


  let user = JSON.parse(localStorage.getItem("user"));

  if (user == null) {


    let createduser = {

      userid: 'B001',
      username: 'Lynx',
      userrole: 'Admin'

    }
    user = createduser

  }




  function dataSelection(event) {

    SetBid(event.target.id)
    // console.log("......///////", event.target.id) 1
    


  }

  return (
    <>
      <Container>
        <Grid
          direction="row"
          alignItems="center"
          justifyContent="center"
          style={{ display: "flex", paddingTop: "1rem", paddingBottom: "1rem" }}
        >

          {BUTTONCOLOR.map((item) => (
            <>
              <div style={{ paddingLeft: "1rem" }}>
                <Button
                  variant="contained"
                  size="large"
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  style={{
                  color: Bid == item.id ? "white" : item.color,
                  backgroundColor: Bid == item.id ? "green" : item.bgcolor,
                  alignSelf: "center",
                  height: "3rem",
                  fontWeight: 'bolder'
                  }}
                  onClick={dataSelection}
                >
                  {item.name}
                </Button>
              </div>
            </>
          ))}

        </Grid>
      </Container>
      {Bid === "1" && user != null && (
        <>
          <YourComponent user={user} Type={props.Type} Location={props.Location} data={props.Data} id={props.id}></YourComponent>
        </>

      )}
      {/* If button id is equal to 7 displays forcast table data */}
      {Bid === "2" && (
        <>
          <GetAlignmentRecord Type={props.Type} Location={props.Location} data={props.Data} id={props.id}></GetAlignmentRecord>
        </>
      )}
    </>
  )

}


const YourComponent = (props) => {
  const [rows, setRows] = useState([
    {
      ParameterName: 'Select an option',
      TestPoints: 'Select an option',
      column3: '',
      column4: '',
      column5: '',
      column6: '',
      column7: '',
    },
  ]);

  const [alignmentRecordData, setAlignmentRecordData] = useState(props.data);
  const [Id, setId] = useState(props.id);
  const [filteredData, SetfilteredData] = useState([]);
  const [filterrow, Setfilterrow] = useState([]);
  const [TestingType, SetTestingType] = React.useState(props.Type);
  const [TestingLocation, SetTestingLocation] = React.useState(props.Location);
  const [DialogData, SetDialogData] = useState([]);
  const [PrsentDate, SetPrsentDate] = useState(new Date());
  const [path, setpath] = useState();
  const [error, setError] = useState(false);
  const [DOpen, SetDOpen] = useState(false)

  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
  var API='/getalignmentrecordloginfo';
  // var FetchandPostUrl = "http://192.168.0.20:8081"+API
  var FetchandPostUrl = "http://127.0.0.1:8081"+API
  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {
        FetchandPostUrl=configDetails.project[0].ServerIP[0].NodeServerIP+API
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }
  const handleDeleteRow = (rowIndex) => {
    const updatedRows = [...rows];
    updatedRows.splice(rowIndex, 1);
    setRows(updatedRows);
    
  };

  const handleInputChange = (e, rowIndex, columnName) => {
    const updatedRows = [...rows];
    updatedRows[rowIndex][columnName] = e.target.value;

    setRows(updatedRows);

  };

  const handleChange = (e, rowIndex) => {
    const selectedValue = e.target.value;
    const updatedRows = [...rows];
    updatedRows[rowIndex]['ParameterName'] = selectedValue;
    //setRows(updatedRows);
    let data = alignmentRecordData.filter((item) => {
     
      return (item.ParameterName === e.target.value)
    })


    SetfilteredData(data)


  };

  const handlefilterData = (e, rowIndex) => {
    const selectedValue = e.target.value;
    const updatedRows = [...rows];
    updatedRows[rowIndex]['TestPoints'] = selectedValue;
    //setRows(updatedRows);
    let data = filteredData.filter((item) => {
      return (item.TestPoints === e.target.value)
    })



    Setfilterrow(data)

    updatedRows[rowIndex]['column3'] = data[0].Predefined_Min_Value;
    updatedRows[rowIndex]['column4'] = data[0].Predefined_Max_Value
    updatedRows[rowIndex]['column5'] = data[0].Unit
    setRows(updatedRows);
  };
  const isRowsDataValid = () => {
    for (const row of rows) {
      if (
        !row.ParameterName ||
        !row.TestPoints ||
        !row.column3 ||
        !row.column4 ||
        !row.column5 ||
        !row.column6 ||
        !row.column7
      ) {
        return false;
      }
    }
    return true;
  };

  const addRow = () => {
    if (isRowsDataValid()) {
      setError(false); // Reset the error state
      SetDOpen(false)
      // Add a new row to the 'rows' state
      // Your existing logic to add a row...
    } else {
      setError(true); // Set the error state to true
      SetDOpen(true)
    }
  
    const lastRow = rows[rows.length - 1];
    if (lastRow.ParameterName !== 'Select an option' && lastRow.TestPoints !== 'Select an option' && lastRow.column6.trim() !== '' &&
      lastRow.column7.trim() !== '') {
      const newRow = {
        ParameterName: 'Select an option',
        TestPoints: 'Select an option',
        column3: '',
        column4: '',
        column5: '',
        column6: '',
        column7: '',
      };


      setRows((prevRows) => [...prevRows, newRow]);
    }
    SetfilteredData([])
  };

  const sendDataToServer = () => {
    var TodayDate = dayjs(new Date());
    let NewTodayDate = TodayDate.format('DD-MM-YYYY ');
    // SetPrsentDate(NewTodayDate)
    rows.map((item, index) => {

      // console.log(index)
      // console.log(item)

      let datatosend = {

        "OperatorId": props.user.id,
        "OperatorName": props.user.username,
        "OperatorRole": props.user.userRole,
        "ParameterName": item.ParameterName,
        "TestPoints": item.TestPoints,
        "Predefined_Min_Value": item.column3,
        "Predefined_Max_Value": item.column4,
        "Unit": item.column5,
        "ObservedValue": item.column6,
        "Remarks": item.column7,
        "Date": NewTodayDate,
        "TestingType": TestingType,
        "TestingLocation": TestingLocation,
      }
      axios
        .post(FetchandPostUrl, datatosend)
        .then(response => {
          // console.log('Data sent successfully:', response.data);
          // Handle the response from the server if needed
        })
        .catch(error => {
          // console.error('Error sending data:', error);
          // Handle the error if needed
        });
      // console.log(rows)
      // console.log(datatosend)
      SetDialogData(datatosend)
    })




  };

let uniqueNames=[]
if(alignmentRecordData!=undefined)
{
  uniqueNames = [...new Set(alignmentRecordData.map((option) => option.ParameterName))];
}


  useEffect(() => {

   
  }, [rows])

  useEffect(() => {


  }, [Id])

  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.project[0].current_project;
        setpath(data);

      

      })
      .catch(function (error) {
        // handle error
        setpath("LYNX/INS_TABAR/"); //Default value

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);
  const closeHandle = () => {

    SetDOpen(false)
  }
  // const getResponseNode = (dataName) => {
  //   let Name = dataName.split(".")[0];
  //   axios
  //     .get(`${process.env.PUBLIC_URL}/Projects/${path}ARL/Data/${dataName}`)
  //     .then(function (response) {
  //       switch(Name)
  //       {
  //        case "FMData":
  //           SetData(response.data.FMData)
  //           console.log("88888888888",response.data.FMData)
  //           break;
  //        case "HMData":
  //           SetData(response.data.HMData)
  //           console.log("88888888888",response.data.HMData)
  //           break;
  //        case "MRGMData":
  //           SetData(response.data.MRGMData)
  //           console.log("88888888888",response.data.MRGMData)
  //           break;
  //        case "SRGMData":
  //           SetData(response.data.SRGMData)
  //           console.log("88888888888",response.data.SRGMData)
  //           break;
  //       }

  //     })
  //     .catch(function (error) {
  //       switch(Name)
  //       {
  //        case "FMData":
  //           SetData(FMData.FMData)
  //           console.log("22222222222222",FMData.FMData)
  //           break;
  //        case "HMData":
  //           SetData(HMData.HMData)
  //           console.log("333333333333333",HMData.HMData)
  //           break;
  //        case "MRGMData":
  //           SetData(MRGMData.MRGMData)
  //           console.log("44444444444444",MRGMData.MRGMData)
  //           break;
  //        case "SRGMData":
  //           SetData(SRGMData.SRGMData)
  //           console.log("5555555555555",SRGMData.SRGMData)
  //           break;

  //       }

  //     })
  //     .finally(function () {
  //       // always executed
  //     });
  // };


  // useEffect(() => {
  //   if (path != undefined) {
  // getResponseNode("FMData.json");
  // getResponseNode("HMData.json");
  // getResponseNode("MRGMData.json");
  // getResponseNode("SRGMData.json");
  //   }

  // }, [path]);

  return (
    <center>
      <div style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
     
        <Grid container spacing={{ xs: 2, md: 2 }} columns={{ xs: 2, sm: 9, md: 9, lg: 16, xl: 15 }}>
        {error && (
          <center>
          <Dialog
           open={DOpen}
           >
             <DialogContentText>
          < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", paddingBottom: "0.1rem" }}>
            <div>
            </div>
            <div>
             
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
            </div>

          </div>

          <div style={{ paddingTop: "1rem" }}>

          </div>
          <h2 style={{ color: 'red',textAlign:'center',marginLeft:'2rem'  ,marginRight:'2rem'}}>Fill  the all required field</h2>
          </DialogContentText>
          </Dialog>
      
          </center>
          
        )}
          <Grid xs={2} sm={9} md={9} lg={16} xl={15} style={{ paddingLeft: "2rem", paddingRight: "2rem", paddingTop: "2rem", paddingBottom: "2rem" }}>
            {/* <h2 style={{ textAlign: "center", backgroundColor: "purple", color: 'white' }}>ALIGNMENT RECORD AND LOG FORM</h2> */}
            <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>ALIGNMENT RECORD AND LOG FORM</h2>
            <TableContainer component={Paper} style={{ paddingTop: 20, height: 550 }}>

              <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Parameter Name
                    </TableCell>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Test Points
                    </TableCell>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Predefined-Min Value
                    </TableCell>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Predefined-Max Value
                    </TableCell>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Unit
                    </TableCell>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Observed Value
                    </TableCell>
                    <TableCell style={{ fontWeight: 'bolder' }} align="left">
                      Remarks
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      <TableCell style={{ paddingLeft: '1rem' }}>
                        <Select
                          value={row.ParameterName}
                          onChange={(e) => handleChange(e, rowIndex)}
                          style={{
                            fontSize: 'medium',
                            color: 'text.secondary',
                            backgroundColor: 'blanchedalmond',
                            width: 150,


                          }}
                          disabled={rowIndex !== rows.length - 1}
                        >

                          <MenuItem value="Select an option" style={{ fontSize: 'large', }}>
                            Select an option
                          </MenuItem >
                          {uniqueNames.map((name, index) => (
                            <MenuItem
                              key={index}
                              value={name}
                              style={{ fontSize: 'medium' }}
                            >
                              {name}
                            </MenuItem>
                          ))}
                        </Select>
                      </TableCell>

                      <TableCell>
                        {rowIndex != rows.length - 1 && (
                          <>
                            <TextField
                              type="text"
                              // value={row.column3}
                              // value={filterrow[rowIndex]?.column3 || ''} // Use filterrow data for column3
                              value={row.TestPoints}
                              variant="standard"
                              disabled={rowIndex !== rows.length - 1}
                              required
                            />
                          </>

                        )}
                        {rowIndex == rows.length - 1 && (

                          <>
                            <Select
                              value={row.TestPoints}
                              onChange={(e) => handlefilterData(e, rowIndex)}
                              style={{

                                color: 'text.secondary',
                                backgroundColor: 'blanchedalmond',
                                width: 150,
                              }}
                              disabled={rowIndex !== rows.length - 1}
                            >
                              <MenuItem value="Select an option" style={{ fontSize: 'large', }}>
                                Select an option
                              </MenuItem>
                              {filteredData.map((option) => (
                                <MenuItem
                                  key={option.TestPoints}
                                  value={option.TestPoints}
                                  style={{ fontSize: 'medium' }}
                                >
                                  {option.TestPoints}
                                </MenuItem>
                              ))}
                            </Select>
                          </>
                        )}

                      </TableCell>

                      <TableCell>
                        <TextField
                          type="text"
                          // value={row.column3}
                          // value={filterrow[rowIndex]?.column3 || ''} // Use filterrow data for column3
                          value={row.column3}
                          variant="standard"
                          onChange={(e) => handleInputChange(e, rowIndex, 'column3')}

                          required
                          disabled={true}
                        />

                      </TableCell>

                      <TableCell>
                        <TextField
                          type="text"
                          // value={row.column4}
                          value={row.column4}
                          variant="standard"
                          onChange={(e) => handleInputChange(e, rowIndex, 'column4')}
                          required
                          disabled={true}
                        />
                      </TableCell>

                      <TableCell>
                        <TextField
                          type="text"
                          // value={row.column5}
                          value={row.column5}
                          variant="standard"
                          onChange={(e) => handleInputChange(e, rowIndex, 'column5')}
                          required
                          disabled={true}
                        />
                      </TableCell>

                      <TableCell>
                        <TextField
                          type="text"
                          value={row.column6}
                          variant="standard"
                          onChange={(e) => handleInputChange(e, rowIndex, 'column6')}
                          required
                          error={!/^\d*$/.test(row.column6)}
                          helperText={!/^\d*$/.test(row.column6) ? 'Only numbers are allowed' : ''}
                        />
                      </TableCell>

                      <TableCell>
                        <TextField
                          type="text"
                          value={row.column7}
                          variant="standard"
                          onChange={(e) => handleInputChange(e, rowIndex, 'column7')}
                          required
                          error={!/^[A-Za-z]*$/.test(row.column7)}
                          helperText={!/^[A-Za-z]*$/.test(row.column7) ? 'Only letters are allowed' : ''}
                        />
                      </TableCell>

                      <TableCell>
                        <div>
                          <br />
                        </div>
                        <Button
                          onClick={() => handleDeleteRow(rowIndex)}
                          style={{
                 
                            color: 'white',
                            fontWeight: 'bolder',
                            marginLeft: '1rem',
                          }}
                          disabled={rowIndex>0?rowIndex=== rows.length:true}
                        >
                           <img src="/Icons/delete.png" alt="hi"  style={{width:'40px',height:'40px'}} /> 
                         {/* <DeleteForeverSharp></DeleteForeverSharp> */}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
{/* <Grid container direction="row" alignItems="start" justifyContent="flex-start" paddingTop="1rem">
              <Button 
                onClick={addRow} style={{  color: "white", fontWeight: "bolder" }}>
                   <img src="/Icons/addrow1.png" alt="hi" />
              </Button>
            </Grid> */}
            <Grid container direction="row" alignItems="center" justifyContent="center" paddingTop="1rem">
            <Tooltip title="Add Row">
              <Button 
                onClick={addRow} style={{  color: "white", fontWeight: "bolder", width: "1rem", height: "10px"}}>
               <img src="/Icons/add.png" alt="hi" style={{width:'50px',height:'50px'}} /> 
                  </Button>
            </Tooltip>
            <Tooltip title="Save">
              <Button style={{ color: "white", width: "2rem", height: "2rem" }} onClick={sendDataToServer} >
                
              <img src="/Icons/save1.png" alt="hi" style={{width:'50px',height:'50px'}} /> 
                </Button>
                </Tooltip>
        
              {/* <SaveIcon  style={{ color: "white", "backgroundColor": "#107050", fontWeight: "bolder", width: "2rem", height: "2rem" ,cursor:"pointer"}} onClick={sendDataToServer}></SaveIcon> */}

        


              {props.user != null && (
                <>

                  {rows && <MyPDFPreview2 data={rows} date={PrsentDate} testingtype={TestingType} Location={TestingLocation} user={props.user}></MyPDFPreview2>}
                </>


              )}
            </Grid>

            <Grid container direction="row" justifyContent="flex-end" alignItems="center" spacing={1}>

            </Grid>

          </Grid>
        </Grid>
      </div>

    </center>
  );
};



  const MyPDFPreview2 = ({ data, date, testingtype, Location, user },props) => {
  const [pdfData, setPdfData] = useState(null);
  const [DOpen, SetDOpen] = useState(false)
  const [PrsentDate, SetPrsentDate] = useState(new Date());


  let arr = [[...data]];

  let obj = Object.fromEntries(arr)



  const userData = {

    id: user.id,
    username: user.username,
    userRole: user.userRole,
    date: date,

  };
  const userData1 = {


    testingtype: testingtype,
    Location: Location,
   

    ...data.reduce((accumulator, currentRow) => {
      return { ...accumulator, ...currentRow };
    }, {}),


  };
  const combinedArray1 = data.map(row => ({ ...userData }));
  // const combinedArray = [userData];
  const combinedArray = data.map(row => ({ ...userData1, ...row }));

  //console.log("Object.keys(data[0])]", Object.keys(data[0]))

  const closeHandle = () => {

    SetDOpen(false)
  }



  const generatePDF = async () => {
    
    SetDOpen(true)
    // Create a new PDF document
    const doc = new jsPDF();
   
    // Add the α symbol to the PDF using Unicode

    // Replace this with your column names of interest
    const interestedColumns = ['Testingtype', 'TestingLocation', 'ParameterName', 'TestPoints', 'Predefined-MinValue', 'Predefined-MaxValue', 'Unit', 'ObservedVale', 'Remarks'];
    const interestedColumns1 = ['OperatorId', 'αOperatorName', 'OperatorRole','Date'];

    // console.log("9999999999999999999", data)

    const columnNames = interestedColumns.map((column) => column);
    const columnNames1 = interestedColumns1.map((column) => column);

    // const boldFontPath = `${process.env.PUBLIC_URL}/fonts/`;
    const fontSize = 7;
    const font = 'helvetica'// Replace with your desired font family
    const fontStyle = 'bold'; // Replace with your desired font style
    const styles = {
      fontSize: fontSize,
      font: font,
      fontStyle: fontStyle,
    };

    const uniqueData = combinedArray1.filter((value, index, self) => {
      return self.findIndex((item) => item.name === value.name) === index;
    });
    if (combinedArray1.length >= 1) {
      doc.autoTable({


        head: [columnNames1],

        body: uniqueData.map((row) => Object.values(row)),

        styles: styles, // Apply font style for all row data


      });

    }


    doc.autoTable({


      head: [columnNames],

      body: combinedArray.map((row) => Object.values(row)),

      styles: styles, // Apply font style for all row data


    });



    // Get the PDF data as a base64-encoded string
    const pdfBase64 = doc.output("datauristring");

    // // Set the PDF data as the state
    setPdfData(pdfBase64);
    // doc.save('table.pdf')
    // console.log("pdfBase64", pdfBase64); // Check the PDF data in the console

  };

  return (
    <div>


      <Tooltip title=" View Pdf">
      <Button onClick={generatePDF} size="large" style={{ color: "white", fontWeight: "bolder"}} >
       <img src="/Icons/pdf.png" alt="hi"  style={{width:'50px',height:'50px'}} /> 
      </Button>
      </Tooltip>      
      {/* <PictureAsPdfIcon onClick={generatePDF} style={{ color: "white", "backgroundColor": "orangered", fontWeight: "bolder", width: "2rem", height: "2rem", marginLeft: '1rem' }}></PictureAsPdfIcon> */}


      {pdfData && <Dialog
        fullScreen
        open={DOpen}
      >


        <DialogContentText>

          < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex",  }}>
          <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>
            
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>Alignment Record and Log</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>

          </div>
 

         
        </DialogContentText>


        <>
        {/* <center>
        <img src="/Icons/pdf.png" alt="hi" style={{height:'50px',width:"50px"}}  /> 
        </center> */}
         
        {/* <h6 style={{ fontSize: "18px", color: "blanchedalmond" }}>
                      Today's Date:{" "}{PrsentDate}
                    </h6> */}

          
        
          {pdfData && (
            <div style={{paddingBottom:"100rem" ,height: "100rem", width: "auto", border: "none"}}>
            
              <iframe
                src={pdfData}
                style={{ height: "100rem", width: "auto", border: "none" }}

              />
            </div>
          )}

        </>
    

      </Dialog>
      }

    </div>
  );
};



// Table created for History Page
function GetAlignmentRecord(props) {
  const [TabelData, SetTableData] = useState([])
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());

  const [FinalData, SetFinalData] = React.useState([]);
  const [AlignmentRecordData, SetAlignmentRecordData] = React.useState(props.data);

  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
  var API='/getalignmentrecordloginfo';
  // var FetchandPostUrl = "http://192.168.0.20:8081"+API
  var FetchandPostUrl = "http://127.0.0.1:8081"+API

  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        FetchandPostUrl=configDetails.project[0].ServerIP[0].NodeServerIP+API
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }

  React.useEffect(() => {
    axios.get(FetchandPostUrl).then((response) => {
      // if (response.data.data[0].OperatorId != undefined) {
      //   SetTableData(response.data.data)

      // }
      if (response.data.data[0].OperatorId != undefined) {


        const filteredData = response.data.data.filter(item => {


          return item.TestingType === props.Type && item.TestingLocation === props.Location;

        });
        SetTableData(filteredData)
        // console.log(filteredData)

      }

    }).catch((err) => {

      const filteredData = AlignmentRecordData.filter(item => {


        return item.TestingType === props.Type && item.TestingLocation === props.Location;

      });
      SetTableData(filteredData)
      // console.log("no name of pdf")

    })
  }, [])

  const handlefromDateChange = (date) => {

    setFromDate(date);

  };
  const handleToDateChange = (date) => {


    setToDate(date);

  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("TableDataTableData",TabelData)

    const filteredData = TabelData.filter(item => {


      return item.TestingType === props.Type && item.TestingLocation === props.Location;

    });

    setFromDate(fromDate);
    setToDate(toDate);
    SetTableData([]);
    let fromDateFormat = format(fromDate, 'dd-MM-yyyy ');
    let toDateFormat = format(toDate, 'dd-MM-yyyy ');
    // fromDateFormat = fromDateFormat.replace('AM', '');
    // toDateFormat = toDateFormat.replace('AM', '');
    // fromDateFormat = fromDateFormat.replace('PM', '');
    // toDateFormat = toDateFormat.replace('PM', '');

    //console.log("fromDateFormat",fromDateFormat)
    //console.log("toDateFormat",toDateFormat)





    let date1 = parse(fromDateFormat, 'dd-MM-yyyy ', new Date());
    let date2 = parse(toDateFormat, 'dd-MM-yyyy ', new Date());

    //console.log("ddddddddddddddddddd",date1)
    //console.log("eeeeeeeeeeeeeeeeee",date2)

    if (fromDateFormat > toDateFormat) {

      alert("Please see End date")
    }





    const filtereddate = filteredData.filter((item, index) => {
      // console.log("TabelDataTabelDataTabelData",TabelData)

      let DateFormat = item.Date.replace('am', '');
      DateFormat = DateFormat.replace('pm', '');
      let date3 = parse(DateFormat, 'dd-MM-yyyy', new Date());
      //console.log("date3date3date3",date3)




      // let NextActionDate1 = parse(Date, 'dd-MM-yyyy', new Date());
      let fromDateFormat2 = parse(fromDateFormat, 'dd-MM-yyyy', new Date());
      let toDateFormat3 = parse(toDateFormat, 'dd-MM-yyyy', new Date());


      //console.log("date3", date3)
      //console.log("fromDateFormat:", fromDateFormat2);
      //console.log("toDateFormat:", toDateFormat3);



      if (date3 >= fromDateFormat2 && date3 <= toDateFormat3) {


        return true;
      }

    });


    let filtereddateSorted = filtereddate.sort((a, b) => {
      if (a.ParameterName < b.ParameterName) {
        return 1;
      }
      if (a.ParameterName > b.ParameterName) {
        return -1;
      }
      return 0;
    });

    SetFinalData(filtereddateSorted)
    // console.log("***************", filtereddateSorted);

    if (filtereddateSorted[0] == undefined || filtereddateSorted.length < 1) {

      alert("No Data found")
    }

  };
  return (
    <>
         
      <div style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
      <hr style={{marginBottom:"1rem"}}></hr>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingLeft: "10rem" }}>
       

          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{textAlign:"center", fontWeight: "bolder" }}>Start Date</label>
            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={fromDate}
              dateFormat='dd-MM-yyyy'
              // showTimeSelect
              // timeFormat="HH:mm:ss"
              timeIntervals={1}
              // timeCaption="Time" 
              value={fromDate} onChange={handlefromDateChange} />
          </div>


          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ textAlign:"center", fontWeight: "bolder" }}>End Date</label>
            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={toDate}
              dateFormat='dd-MM-yyyy' 
              // showTimeSelect 
              // timeFormat="HH:mm:ss"
              value={toDate} onChange={handleToDateChange} />
          </div>

          <div style={{ padding: "5px 5px 5px 5px" }} >
             <Button type="submit" style={{ color: "white", backgroundColor: '#107050', marginTop: "0.5rem" }} onClick={handleSubmit}><TaskAltIcon> 
               </TaskAltIcon> </Button> 
          </div>

        </div>
       
        <hr style={{marginTop:"1rem"}}></hr>

        <div>
          <br>
          </br>
     
        </div>


        {TabelData[0] != undefined && (
          <>
            {/* <h2 style={{ textAlign: "center", backgroundColor: "darkmagenta", color: 'white' }}>LIST OF ALL ALIGNMENT RECORD AND LOG INFO</h2> */}
            <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>LIST OF ALL ALIGNMENT RECORD AND LOG INFO</h2>
            <TableContainer component={Paper} style={{ paddingTop: "1rem", height: 400 }}>
              <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >OperatorId</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >OperatorName</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >OperatorRole</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Parameter Name</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Test Points</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Predefined-Min Value</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Predefined-Max Value</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Unit</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Observed Value</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Remarks</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Testing Type</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Testing Location</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }} > Date</TableCell>
                  </TableRow>
                </TableHead>


                {TabelData[0] != undefined && (
                  <>
                    {TabelData.map((item, index) => (
                      <>

                        <TableBody>



                          <TableRow key={item.id} >
                            <TableCell key={item} align="left" style={{}}>{item.OperatorId}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.OperatorName}</TableCell>
                            <TableCell id={item.id} align="left" style={{}} >{item.OperatorRole}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.ParameterName}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.TestPoints}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.Predefined_Min_Value}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.Predefined_Max_Value}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.Unit}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.ObservedValue}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.Remarks}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.TestingType}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.TestingLocation}</TableCell>
                            <TableCell key={item} align="left" style={{}}>{item.Date}</TableCell>
                          </TableRow>

                        </TableBody>
                      </>


                    ))}
                  </>

                )}



              </Table>
            </TableContainer>
          </>
        )}




        <br></br>
        <br></br>
        <br></br>


        {FinalData[0] != undefined && (
          <>
            <h2 style={{ textAlign: "center", backgroundColor: "lavender", color: 'black' }}>LIST OF FILTERED ALIGNMENT RECORD AND LOG INFO</h2>
            <TableContainer component={Paper} style={{ paddingTop: "1rem", height: 300 }}>
              <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Parameter Name</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Test Points</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Predefined-Min Value</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Predefined-Max Value</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Unit</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Observed Value</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Remarks</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Testing Type</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}>Testing Location</TableCell>
                    <TableCell align="left" style={{ fontWeight: 'bolder' }}> Date</TableCell>
                  </TableRow>
                </TableHead>


                {FinalData[0] != undefined && (
                  <>
                    {FinalData.map((item, index) => (
                      <>

                        <TableBody>



                          <TableRow key={item.id} >

                            <TableCell key={item} align="left">{item.ParameterName}</TableCell>
                            <TableCell key={item} align="left">{item.TestPoints}</TableCell>
                            <TableCell key={item} align="left" >{item.Predefined_Min_Value}</TableCell>
                            <TableCell key={item} align="left">{item.Predefined_Max_Value}</TableCell>
                            <TableCell key={item} align="left">{item.Unit}</TableCell>
                            <TableCell key={item} align="left">{item.ObservedValue}</TableCell>
                            <TableCell key={item} align="left">{item.Remarks}</TableCell>
                            <TableCell key={item} align="left">{item.TestingType}</TableCell>
                            <TableCell key={item} align="left">{item.TestingLocation}</TableCell>
                            <TableCell key={item} align="left">{item.Date}</TableCell>
                          </TableRow>

                        </TableBody>
                      </>



                    ))}
                  </>

                )}
              </Table>
            </TableContainer>
            <Grid 
                      direction="row"
                      alignItems="center"
                      justifyContent="center"
                      style={{ display: "flex", paddingRight: "2rem"}} >
            {FinalData && 

            <CSVLink data={FinalData} headers={['OperatorId', 'OperatorName', 'OperatorRole', 'ParameterName', 'TestPoints', 'Predefined_Min_Value', 'Predefined_Max_Value', 'Unit', 'ObservedValue', 'Remarks', 'TestingType', 'TestingLocation', 'Date']} 
            filename="AlignmentReport.csv" style={{ fontWeight: "bolder" }}>
            <Tooltip title="View Csv">
            <img src="/Icons/downloadcsv.png" alt="hi"  style={{paddingTop:"0.5rem"}} />
            </Tooltip>
              
              
              </CSVLink>}
            {FinalData && <MyPDFPreview1 data={FinalData} />}
            </Grid> 

          </>
        )}



      </div>
    </>
  )

}


const MyPDFPreview1 = ({ data }) => {
  const [pdfData, setPdfData] = useState(null);
  const [DOpen, SetDOpen] = useState(false)

  //console.log("Object.keys(data[0])]", Object.keys(data[0]))

  const closeHandle = () => {

    SetDOpen(false)
  }
  const generatePDF = () => {
    SetDOpen(true)
    // Create a new PDF document
    const doc = new jsPDF();


    // Replace this with your column names of interest
    const interestedColumns = ['OperatorId', 'OperatorName', 'OperatorRole', 'ParameterName', 'TestPoints', 'Predefined_Min_Value', 'Predefined_Max_Value', 'Unit', 'ObservedValue', 'Remarks', 'TestingType', 'TestingLocation', 'Date'];

    const filteredData = data.map((row) => {
      const filteredRow = {};
      interestedColumns.forEach((column) => {
        if (row.hasOwnProperty(column)) {
          filteredRow[column] = row[column];
        }
      });
      return filteredRow;
    });

    // console.log("filteredData", filteredData);


    const columnNames = interestedColumns.map((column) => column);

    const tableData = filteredData.map((row) => interestedColumns.map((column) => row[column]));


    const fontSize = 5;
    const font = 'helvetica'; // Replace with your desired font family
    const fontStyle = 'normal'; // Replace with your desired font style
    const styles = {
      fontSize: fontSize,
      font: font,
      fontStyle: fontStyle,

    };

    doc.autoTable({
      head: [columnNames],
      body: tableData,
      styles: styles, // Apply font style for all row data

    });

    //doc.save('tableData.pdf');

    // Get the PDF data as a base64-encoded string
    const pdfBase64 = doc.output("datauristring");

    // Set the PDF data as the state
    setPdfData(pdfBase64);


  };

  return (
    <div>



      <h4 onClick={generatePDF} style={{ color: "white", color: "blue", textDecoration: "underline", cursor: "pointer" }} >
        {/* <PictureAsPdfIcon style={{width:'4rem',marginTop:'1rem'}}/>PREVIEW   IN   PDF</h4> */}
         <Button onClick={generatePDF} style={{ color: "white", fontWeight: "bolder", marginLeft: '1rem' }}>
        <Tooltip title="View Pdf">
        <img src="/Icons/pdf.png" alt="hi" style={{height:'50px',width:"50px"}}  /> 
        </Tooltip>
        </Button> 
        </h4>

      {pdfData && <Dialog
        fullScreen
        open={DOpen}
      >


        <DialogContentText>
        < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex",  }}>
          <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>Alignment Report</h4> 
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>

          </div>
        </DialogContentText>


        <>
 
          {pdfData && (
            <>
               

            <iframe
              src={pdfData}
              style={{ height: "100rem", width: "auto", border: "none" }}
            />

           </>
          )}
        </>

      </Dialog>
      }

    </div>
  );
};


export default SampleAlignmentRecord;