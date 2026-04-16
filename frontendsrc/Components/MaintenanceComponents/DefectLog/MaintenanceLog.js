import * as React from 'react';
import axios from 'axios';
import { MAINTDATADEFAULT } from './HistoryPageData';
import { Button, Grid } from '@mui/material';
import { Container } from '@mui/material';
import DatePicker from "react-datepicker";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { useState, useEffect } from 'react';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import DialogContentText from '@mui/material/DialogContentText';
import Dialog from '@mui/material/Dialog';
import jsPDF from 'jspdf';
import { CSVLink } from 'react-csv';
import { format } from 'date-fns';
import { parse, } from 'date-fns';
import { useDispatch, useSelector } from "react-redux";
import Tooltip from '@mui/material/Tooltip';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { Box } from '@mui/system';


const BUTTONCOLOR = [

  {
    "id": 1,
    "color": "black",
    "bgcolor": "white",
    "name": "History",
  },
  {
    "id": 2,
    "color": "black",
    "bgcolor": "white",
    "name": "Forecast",
  },

]

// const baseURL = "http://192.168.0.20:8081/CriticalMaintHistory";
// const baseURLUPDATE = "http://192.168.0.20:8081/UpdateCriticalMaintHistory";

function MaintenanceLog(props) {


  const [MaintAllData, SetMaintAllData] = React.useState([])
  const [tabledata, setTabledata] = React.useState([])
  const [Bid, SetBid] = React.useState("1");
  const [BidName, SetBidName] = React.useState("History");
  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  var API = '/CriticalMaintHistory';
  var API2 = '/UpdateCriticalMaintHistory';
  //var baseURL = "http://192.168.0.20:8081" + API
  var baseURL = "http://127.0.0.1:8081" + API

  //var baseURLUPDATE = "http://192.168.0.20:8081" + API2
  var baseURLUPDATE = "http://127.0.0.1:8081" + API2

  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        baseURL = configDetails.project[0].ServerIP[0].NodeServerIP + API
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }

  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        baseURLUPDATE = configDetails.project[0].ServerIP[0].NodeServerIP + API2
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }
  React.useEffect(() => {
    axios.get(baseURL).then((response) => {

      if (response.data.MaintData != undefined) {

        SetMaintAllData(response.data.MaintData);
      }

      // console.log("HISTORYPAGEDATA",response.data.MaintData)

    }).catch((err) => {
      SetMaintAllData(MAINTDATADEFAULT)
      // console.log("Default data Set")
    })



  }, [])


  function dataSelection(event) {

    SetBid(event.target.id)
    SetBidName(event.target.name)

    // console.log("HISTORYPAGEDATA",HISTORYPAGEDATA)
    // console.log(MaintAllData.MaintData)

    const filteredData = MaintAllData.filter(item => {

      // console.log(item.Periodicity )  ///peridicocity 
      return (item.Periodicity === event.target.name);

    });

    // console.log(filteredData)
    setTabledata(filteredData)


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
                  size="medium"
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  style={{
                    color: Bid == item.id ? "black" : item.color,
                    backgroundColor: Bid == item.id ? "#beff7e" : item.bgcolor,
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

      {/* If button id is equal to 1 displays history table data */}
      {Bid === "1" && (

        <HistoryPageDataDisplay headingName={BidName} tableData={MaintAllData}></HistoryPageDataDisplay>

      )}
      {/* If button id is equal to 2 displays forcast table data */}
      {Bid === "2" && (

        <ForecastPageDataDisplay headingName={BidName} tableData={MaintAllData}></ForecastPageDataDisplay>

      )}

    </>
  )
}

const getMaxDate = () => {
  const today = new Date();
  today.setMonth(today.getMonth() + 1); // Set the date to 1 month after today
  today.setHours(0, 0, 0, 0); // Set time to midnight to avoid time issues
  return today;

};

// Table created for Forecast Page
function ForecastPageDataDisplay(props) {

  const dataIndex = [0, 4, 5, 6, 8]

  const [myData, setMyData] = React.useState([]);

  const currentDate = new Date()
  currentDate.setDate(currentDate.getMonth() - 1)
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(getMaxDate());

  const [selectedDate,setSelectedDate] = useState(getMaxDate())


  const [HeadTableData, SetHeadTableData] = useState([])

  const [ForeCastSubmitData, SetForeCastSubmitData] = React.useState([])



  React.useEffect(() => {

    setMyData(props.tableData)


    if (props.tableData[0] != undefined) {
      SetHeadTableData(Object.keys(props.tableData[0]))

    }

    // console.log("props.tableData",props.tableData)

  }, [props.tableData])





  function backtoHome() {
    window.location.href = "/"
  }

  const handlefromDateChange = (date) => {

    setFromDate(date);

  };
  const handleToDateChange = (date) => {

    setToDate(date);
    setSelectedDate(date);
    // console.log(date);
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    setFromDate(fromDate);
    setToDate(toDate);



    let fromDateFormat = format(fromDate, 'dd-MM-yyyy');
    let toDateFormat = format(toDate, 'dd-MM-yyyy');
    // fromDateFormat = fromDateFormat.replace('AM', '');
    // toDateFormat = toDateFormat.replace('AM', '');
    // fromDateFormat = fromDateFormat.replace('PM', '');
    // toDateFormat = toDateFormat.replace('PM', '');


    console.log("fromDate",fromDate)
    console.log("toDate",toDate)
    console.log("selectedDate",selectedDate)


    let date1 = parse(fromDateFormat, 'dd-MM-yyyy', new Date());
    let date2 = parse(toDateFormat, 'dd-MM-yyyy', new Date());

    if (date1 > date2) {

      alert("Please see End date")
    }





    const filtereddate = myData.filter((item, index) => {


      let NextActionDate = item.NextActionDate.replace('pm', '');
      NextActionDate = NextActionDate.replace('am', '');


      let NextActionDate1 = parse(NextActionDate, 'dd-MM-yyyy', new Date());
      let fromDateFormat2 = parse(fromDateFormat, 'dd-MM-yyyy', new Date());
      let toDateFormat3 = parse(toDateFormat, 'dd-MM-yyyy', new Date());

      // console.log("NextActionDate", NextActionDate1)
      // console.log("fromDateFormat:", fromDateFormat2);
      // console.log("toDateFormat:", toDateFormat3);




      if (NextActionDate1 >= fromDateFormat2 && NextActionDate1 <= toDateFormat3) {


        // console.log("NextActionDate",NextActionDate)
        // console.log("fromDateFormat:", fromDateFormat);
        // console.log("toDateFormat:", toDateFormat);
        return true; // Include the item in the filtered results
      }

    });


    let filtereddateSorted = filtereddate.sort((a, b) => {
      if (a.Unit < b.Unit) {
        return 1;
      }
      if (a.Unit > b.Unit) {
        return -1;
      }
      return 0;
    });

    SetForeCastSubmitData(filtereddateSorted)
    // console.log("hi", filtereddateSorted);

    if (filtereddateSorted[0] == undefined || filtereddateSorted.length < 1) {

      alert("No Data found")
    }

  };

  return (
    <>



      <div style={{ paddingLeft: '5rem', paddingRight: '5rem' }}>
        {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>{props.headingName}</h1> */}
        <h2 style={{ textAlign: "center", backgroundColor: "lavender", color: "black" }}>{props.headingName}</h2>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingLeft: "4rem" }}>

          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ alignItems: 'center', fontWeight: "bolder" }}>Start Date</label>
            {/* <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={fromDate}
              // dateFormat='dd-MM-yyyy hh:mm:ss a'
              dateFormat='dd-MM-yyyy '
              // showTimeSelect
              // timeFormat="HH:mm:ss"
              timeIntervals={1}
              timeCaption="Time" value={fromDate} onChange={handlefromDateChange} /> */}


            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={fromDate}
              dateFormat='dd-MM-yyyy'
              //minDate={new Date()}
              value={fromDate}
              onChange={handlefromDateChange} />
          </div>


          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ alignItems: 'center', fontWeight: "bolder" }}>End Date</label>
            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={selectedDate}
              dateFormat='dd-MM-yyyy '
              value={toDate}
              onChange={handleToDateChange} />
          </div>

          <div style={{ padding: "5px 5px 5px 5px" }}>
            <Button type="submit" style={{ color: "white", backgroundColor: '#107050', marginTop: "1.3rem" }} onClick={handleSubmit}><TaskAltIcon></TaskAltIcon></Button>
          </div>

        </div>



        <div>
          <br>
          </br>
        </div>


        {ForeCastSubmitData[0] != undefined && (
          <>
            <TableContainer component={Paper} style={{ paddingTop: 20, height: 600 }}>
              <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="simple table" >

                <TableHead >

                  {/* <TableCell style={{ fontWeight: "bolder" }} align="left">Id</TableCell> */}
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Unit</TableCell>
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left"> Activity Name</TableCell>
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Periodicity</TableCell>
                  {/* <TableCell style={{ fontWeight: "bolder" }} align="left">Date carried out </TableCell> */}
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left"> Due on </TableCell>
                  {/* <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Carried out by</TableCell> */}
                </TableHead>
                <TableBody>
                  {ForeCastSubmitData[0] != undefined && (
                    <>
                      {ForeCastSubmitData.map((item, index) => (

                        <>
                          <TableRow>
                            {/* <TableCell key={item} style={{}}>{item.ID}</TableCell> */}
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.Unit}</TableCell>
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.ActivityName}</TableCell>
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.Periodicity}</TableCell>
                            {/* <TableCell key={item} style={{}}>{item.ActionDoneDate}</TableCell> */}
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.NextActionDate}</TableCell>
                            {/* <TableCell key={item} style={{ fontSize: '14px' }}>{item.MaintainerName}</TableCell> */}
                          </TableRow>
                        </>
                      ))}
                    </>

                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {ForeCastSubmitData && <CSVLink data={ForeCastSubmitData} headers={['Unit', 'ActivityName', 'Periodicity', 'NextActionDate',]} filename="LogForecastData.csv" style={{ fontWeight: "bolder" }}>

                <Button>
                  <Tooltip title="View Csv">
                    <img src="/Icons/downloadcsv.png" alt="hi" style={{ width: '50px', height: '50px' }} />
                  </Tooltip>

                </Button>

              </CSVLink>}

              {ForeCastSubmitData && <MyPDFPreview data={ForeCastSubmitData} type="FORE"> </MyPDFPreview>}
            </div>
          </>
        )}


      </div>


    </>
  )
}
const getMinDate = () => {
  const today = new Date();
  today.setMonth(today.getMonth() - 1); // Set the date to 1 month after today
  today.setHours(0, 0, 0, 0); // Set time to midnight to avoid time issues
  return today;

};

// Table created for History Page
function HistoryPageDataDisplay(props) {

  const [myData, setMyData] = React.useState([]);

  const currentDate = new Date()
  currentDate.setDate(currentDate.getMonth() - 1)
  const [fromDate, setFromDate] = useState(getMinDate());


  const [toDate, setToDate] = useState(new Date());
  const [HistorySubmitData, SetHistorySubmitData] = React.useState([])

  const [selectedDate,setSelectedDate] = useState(getMinDate())
  const [HeadTableData, SetHeadTableData] = useState([])

  React.useEffect(() => {

    setMyData(props.tableData)


    if (props.tableData[0] != undefined) {
      SetHeadTableData(Object.keys(props.tableData[0]))

    }

    // console.log("props.tableData",props.tableData)

  }, [props.tableData])

  const dataIndex = [0, 4, 5, 6, 7]

  function backtoHome() {
    window.location.href = "/"
  }


  const handlefromDateChange = (date) => {


    setFromDate(date);
    setSelectedDate(date);

  };
  const handleToDateChange = (date) => {

    setToDate(date);
    // console.log(date);
  };


  // const getMaxDate = () => {
  //   const today = new Date();
  //   today.setMonth(today.getMonth() + 1); // Set the date to 1 month after today
  //   today.setHours(0, 0, 0, 0); // Set time to midnight to avoid time issues
  //   return today;

  // };


  const handleSubmit = (e) => {
    e.preventDefault();
    setFromDate(fromDate);
    setToDate(toDate);
    console.log("fromDate",fromDate)
    console.log("toDate",toDate)
    console.log("selectedDate",selectedDate)



    let fromDateFormat = format(fromDate, 'dd-MM-yyyy ');
    let toDateFormat = format(toDate, 'dd-MM-yyyy ');
    // fromDateFormat = fromDateFormat.replace('AM', '');
    // toDateFormat = toDateFormat.replace('AM', '');
    // fromDateFormat = fromDateFormat.replace('PM', '');
    // toDateFormat = toDateFormat.replace('PM', '');





    let date1 = parse(fromDateFormat, 'dd-MM-yyyy', new Date());
    let date2 = parse(toDateFormat, 'dd-MM-yyyy', new Date());

    if (date1 > date2) {

      alert("Please see End date")
    }



    const filtereddate = myData.filter((item, index) => {


      let ActionDoneDate = item.ActionDoneDate.replace('pm', '');
      ActionDoneDate = ActionDoneDate.replace('am', '');


      let ActionDoneDate1 = parse(ActionDoneDate, 'dd-MM-yyyy', new Date());
      let fromDateFormat2 = parse(fromDateFormat, 'dd-MM-yyyy', new Date());
      let toDateFormat3 = parse(toDateFormat, 'dd-MM-yyyy', new Date());

      // console.log("NextActionDate", NextActionDate1)
      // console.log("fromDateFormat:", fromDateFormat2);
      // console.log("toDateFormat:", toDateFormat3);




      if (ActionDoneDate1 >= fromDateFormat2 && ActionDoneDate1 <= toDateFormat3) {


        // console.log("NextActionDate",NextActionDate)
        // console.log("fromDateFormat:", fromDateFormat);
        // console.log("toDateFormat:", toDateFormat);
        return true; // Include the item in the filtered results
      }

    });

    let filtereddateSorted = filtereddate.sort((a, b) => {
      if (a.Unit < b.Unit) {
        return 1;
      }
      if (a.Unit > b.Unit) {
        return -1;
      }
      return 0;
    });

    SetHistorySubmitData(filtereddateSorted)
    // console.log("hi in history", filtereddateSorted);

    if (filtereddateSorted[0] == undefined || filtereddateSorted.length < 1) {

      alert("No Data found")
    }


  };

  return (
    <>

      <div style={{ paddingLeft: '5rem', paddingRight: '5rem' }}>
        {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>{props.headingName}</h1> */}
        <h2 style={{ textAlign: "center", backgroundColor: "lavender", color: 'black' }}>{props.headingName}</h2>


        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingLeft: "4rem" }}>

          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ fontWeight: "bolder", alignItems: 'center' }}>Start Date</label>

            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={selectedDate}
              dateFormat='dd-MM-yyyy'
              maxDate={new Date()}
              value={fromDate} onChange={handlefromDateChange} />
          </div>



          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ alignItems: 'center', fontWeight: "bolder" }}>End Date</label>
            <DatePicker slotProps={{ textField: { size: 'medium' } }} selected={toDate}
              dateFormat='dd-MM-yyyy'
              value={toDate}
              onChange={handleToDateChange}
              maxDate={new Date()}
            />
          </div>

          <div >
            <Button type="submit" style={{ color: "white", backgroundColor: '#107050', marginTop: "1.3rem" }} onClick={handleSubmit}><TaskAltIcon></TaskAltIcon></Button>
          </div>

        </div>

        <div>
          <br>
          </br>
        </div>


        {HistorySubmitData[0] != undefined && (
          <>
            <TableContainer component={Paper} style={{ paddingTop: 20, height: 600 }}>
              <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="simple table" >

                <TableHead >

                  {/* <TableCell style={{ fontWeight: "bolder" }} align="left">Id</TableCell> */}
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Unit</TableCell>
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left"> Activity Name</TableCell>
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Periodicity</TableCell>
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Date carried out</TableCell>
                  {/* <TableCell style={{ fontWeight: "bolder" }} align="left">Next Due On</TableCell> */}
                  <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Carried out by</TableCell>
                </TableHead>
                <TableBody>
                  {HistorySubmitData[0] != undefined && (
                    <>
                      {HistorySubmitData.map((item, index) => (

                        <>
                          <TableRow>
                            {/* <TableCell key={item} style={{}}>{item.ID}</TableCell> */}
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.Unit}</TableCell>
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.ActivityName}</TableCell>
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.Periodicity}</TableCell>
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.ActionDoneDate}</TableCell>
                            {/* <TableCell key={item} style={{}}>{item.NextActionDate}</TableCell> */}
                            <TableCell key={item} style={{ fontSize: '14px' }}>{item.MaintainerName}</TableCell>
                          </TableRow>
                        </>
                      ))}
                    </>

                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <hr style={{ marginBottom: "2rem" }}></hr>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>


              {HistorySubmitData && <CSVLink data={HistorySubmitData} headers={['Unit', 'ActivityName', 'Periodicity', 'ActionDoneDate', 'MaintainerName']} filename="LogHistory.csv" style={{ fontWeight: "bolder" }}>
                <Tooltip title="View CSV">
                  <img src="/Icons/downloadcsv.png" alt="hi" style={{ width: '50px', height: '50px' }} />
                </Tooltip>
              </CSVLink>}


              {HistorySubmitData && <MyPDFPreview data={HistorySubmitData} type="HIS"> </MyPDFPreview>}
            </div>
          </>
        )}
      </div>


    </>
  )
}

//table data in pdf format
const MyPDFPreview = ({ data, type }) => {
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

    let interestedColumns = ['Unit', 'ActivityName', 'Periodicity', 'ActionDoneDate', 'NextActionDate', 'MaintainerName', "Remarks"];

    if (type != "HIS") {

      interestedColumns = ['Unit', 'ActivityName', 'Periodicity', 'ActionDoneDate', 'NextActionDate'];

    }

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


    const fontSize = 7;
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



      {/* <h4 onClick={generatePDF} style={{ color: "white",color: "blue", textDecoration: "underline", cursor: "pointer" }} >PREVIEW   IN   PDF</h4> */}
      <Button onClick={generatePDF} style={{ color: "white" }} >
        <Tooltip title="View Pdf">
          <img src="/Icons/pdf.png" alt="hi" style={{ width: '50px', height: '50px' }} />
        </Tooltip>
      </Button>

      {pdfData && <Dialog
        fullScreen
        open={DOpen}
      >


        <DialogContentText>
          {/* < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", paddingBottom: "1rem" }}>
            <div>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>Download Pdf</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
            </div>

          </div>

          <div style={{ paddingTop: "1rem" }}>

          </div> */}

          < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", }}>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>Download Pdf</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={closeHandle} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
            </div>

          </div>
        </DialogContentText>


        <>
          {pdfData && (


            <iframe
              src={pdfData}
              style={{ height: "100rem", width: "auto", border: "none" }}
            />


          )}
        </>

      </Dialog>
      }

    </div>
  );
};

export default MaintenanceLog;