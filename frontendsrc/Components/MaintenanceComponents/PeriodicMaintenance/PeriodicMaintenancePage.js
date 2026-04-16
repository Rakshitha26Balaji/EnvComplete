import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { useCallback, useState, useEffect } from 'react';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Autocomplete, Button, CardContent, Grid, List, ListItem, ListItemButton, ListItemText, TablePagination } from '@mui/material';
import { Card } from '@mui/material';
import Stack from '@mui/material/Stack';
import { HISTORYPAGEDATA } from './HistoryPageData';
import { Container, padding, style, width } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import Dialog from '@mui/material/Dialog';
import { TextField } from '@mui/material';
import SupportData from './SupportData.json';
// import { SUPPORTDATA } from './SupportsData';
import ReactPlayer from 'react-player'
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';

import DescriptionIcon from '@mui/icons-material/Description';
import dayjs from 'dayjs';
import DatePicker from "react-datepicker";
import { Input } from '@mui/material';
import axios from 'axios';
import { MAINTDATADEFAULT } from './HistoryPageData';
import "react-datepicker/dist/react-datepicker.css";

import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import "jspdf-autotable";
import jsPDF from 'jspdf';
import { useDispatch, useSelector } from "react-redux";
import { PDFDownloadLink, Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import Tooltip from '@mui/material/Tooltip';
import { CSVLink } from 'react-csv';

import { parseISO, format } from 'date-fns';
import { parse, } from 'date-fns';
import { IconButton } from '@mui/material';


// import { Box } from "@mui/material";
// import { DateRangePicker } from "react-date-range";
// import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

//  Array Create for Displaying Button 
const BUTTONCOLOR = [

  {
    "id": 1,
    "color": "black",
    "bgcolor": "white",
    "name": "Weekly",
  },
  {
    "id": 2,
    "color": "black",
    "bgcolor": "white",
    "name": "Monthly",
  },
  {
    "id": 3,
    "color": "black",
    "bgcolor": "white",
    "name": "Quarterly",
  },
  {
    "id": 4,
    "color": "black",
    "bgcolor": "white",
    "name": "Half Yearly",
  },
  {
    "id": 5,
    "color": "black",
    "bgcolor": "white",
    "name": "Yearly",
  },
  {
    "id": 6,
    "color": "black",
    "bgcolor": "white",
    "name": "History",
  },
  {
    "id": 7,
    "color": "black",
    "bgcolor": "white",
    "name": "Forecast",
  },

]

// const baseURL = "http://192.168.0.150:8081/CriticalMaintHistory";
// const baseURLUPDATE = "http://192.168.0.150:8081/UpdateCriticalMaintHistory";

// const baseURL = "http://192.168.0.20:8081/CriticalMaintHistory";
// const baseURLUPDATE = "http://192.168.0.20:8081/UpdateCriticalMaintHistory";

//  Main component which is displayed(PeriodicMaintenancePage)

function PeriodicMaintenancePage() {


  const [MaintAllData, SetMaintAllData] = React.useState([])
  const [tabledata, setTabledata] = React.useState([])
  const [Bid, SetBid] = React.useState("-1");
  const [BidName, SetBidName] = React.useState("");
  const [JsonDataTable, SetJsonDataTable] = React.useState([]);
  const [UpdateData, SetUpdateData] = React.useState(0)


  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  var API = '/CriticalMaintHistory';
  var API2 = '/UpdateCriticalMaintHistory';
  // var baseURL = "http://192.168.0.20:8081" + API
  // var baseURLUPDATE = "http://192.168.0.20:8081" + API2

  var baseURL = "http://127.0.0.1:8081" + API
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

      //console.log("HISTORYPAGEDATA UpdateData",response.data.MaintData,UpdateData)

    }).catch((err) => {
      SetMaintAllData(MAINTDATADEFAULT)
      // console.log("Default data Set")
    })



  }, [UpdateData])


  function TaskCompletedDataRefresh() {

    SetUpdateData(UpdateData + 1)
    SetBid("-1")
  }


  function dataSelection(event) {

    SetBid(event.target.id)
    SetBidName(event.target.name)
    // console.log("HistoryPage......",event.target.name)
    // console.log("HISTORYPAGEDATA",HISTORYPAGEDATA)
    // console.log(MaintAllData.MaintData)

    const filteredData = MaintAllData.filter(item => {

      // console.log("periodicity....",item.Periodicity )  ///peridicocity 
      return (item.Periodicity === event.target.name);

    });

    // console.log(filteredData)
    setTabledata(filteredData)
  }


  if (!tabledata) return "No Data";

  return (

    <>
      <PendingMaintenanceActivitiesTable Data={MaintAllData}></PendingMaintenanceActivitiesTable>

      <hr></hr>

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

      {/* If button id is equal to 6 displays history table data */}
      {Bid === "6" && (

        <HistoryPageDataDisplay headingName={BidName} tableData={MaintAllData}></HistoryPageDataDisplay>

      )}
      {/* If button id is equal to 7 displays forcast table data */}
      {Bid === "7" && (

        <ForecastPageDataDisplay headingName={BidName} tableData={MaintAllData}></ForecastPageDataDisplay>

      )}
      {/* If button id is less than 6 displays other table data */}
      {(Bid < "6" && Bid != "-1") && (
        <WeeklyPageDataDisplay headingName={BidName} tableData={tabledata} TaskCompletedDataRefresh={TaskCompletedDataRefresh}></WeeklyPageDataDisplay>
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

function ForecastPageDataDisplay(props) {

  const dataIndex = [0, 4, 5, 6, 8]

  const [myData, setMyData] = React.useState([]);

  const currentDate = new Date()
  currentDate.setDate(currentDate.getMonth() - 1)
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(getMaxDate());


  const [HeadTableData, SetHeadTableData] = useState([])

  const [ForeCastSubmitData, SetForeCastSubmitData] = React.useState([])
  const [selectedDate,setSelectedDate] = useState(getMaxDate())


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
    // console.log("555555555555555", date);

  };
  const handleToDateChange = (date) => {

    setToDate(date);
    setSelectedDate(date);
    // console.log("66666666666666", date);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFromDate(fromDate);
    setToDate(toDate);
    setSelectedDate(selectedDate);

    console.log("fromDate",fromDate)
    console.log("toDate",toDate)
    console.log("selectedDate",selectedDate)





    let fromDateFormat = format(fromDate, 'dd-MM-yyyy ');
    let toDateFormat = format(toDate, 'dd-MM-yyyy ');
    // fromDateFormat = fromDateFormat.replace('AM', '');
    // toDateFormat = toDateFormat.replace('AM', '');
    // fromDateFormat = fromDateFormat.replace('PM', '');
    // toDateFormat = toDateFormat.replace('PM', '');





    let date1 = parse(fromDateFormat, 'dd-MM-yyyy ', new Date());
    let date2 = parse(toDateFormat, 'dd-MM-yyyy ', new Date());

    if (date1 > date2) {

      alert("Please see End date")
    }





    const filtereddate = myData.filter((item, index) => {


      let NextActionDate = item.NextActionDate.replace('pm', '');
      NextActionDate = NextActionDate.replace('am', '');


      let NextActionDate1 = parse(NextActionDate, 'dd-MM-yyyy', new Date());
      let fromDateFormat2 = parse(fromDateFormat, 'dd-MM-yyyy ', new Date());
      let toDateFormat3 = parse(toDateFormat, 'dd-MM-yyyy ', new Date());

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
      <hr></hr>


      <div style={{ paddingLeft: '5rem', paddingRight: '5rem' }}>
        <h2 style={{ textAlign: "center", backgroundColor: "lavender", color: 'black' }}>{props.headingName}</h2>



        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingLeft: "5rem" }}>

          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ alignItems: 'center', fontWeight: "bolder", fontSize: '18px' }}>Start Date</label>
            {/* <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={fromDate}
              dateFormat='dd-MM-yyyy'
              value={fromDate}
              onChange={handlefromDateChange} /> */}

            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={fromDate}
              dateFormat='dd-MM-yyyy'
              value={fromDate}
              onChange={handlefromDateChange} />

          </div>


          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ alignItems: 'center', fontWeight: "bolder", fontSize: '18px' }}>End Date</label>
            {/* <DatePicker slotProps={{ textField: { size: 'medium' } }} selected={toDate}
              dateFormat='dd-MM-yyyy'
              value={toDate}
              onChange={handleToDateChange} /> */}

            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={selectedDate}
              dateFormat='dd-MM-yyyy '
              value={toDate}
              onChange={handleToDateChange} />
          </div>

          <div style={{ padding: "5px 5px 5px 5px" }}>

            <Button type="submit" style={{ color: "white", backgroundColor: '#107050', marginTop: "0.5rem" }}
              onClick={handleSubmit}><TaskAltIcon></TaskAltIcon>
            </Button>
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
                  {/* <TableCell style={{ fontWeight: "bolder",fontSize:'15px' }} align="left">Carried out by</TableCell> */}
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
                            {/* <TableCell key={item} style={{fontSize:'14px'}}>{item.MaintainerName}</TableCell> */}
                          </TableRow>
                        </>
                      ))}
                    </>

                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <Grid container direction="row" alignItems="center" justifyContent="center" paddingTop="1rem">
              {ForeCastSubmitData && <CSVLink data={ForeCastSubmitData} headers={['Unit', 'ActivityName', 'Periodicity', 'NextActionDate',]} filename="LogForecastData.csv" >
                <Tooltip title="View Csv">
                  <img src="/Icons/downloadcsv.png" alt="hi" style={{ width: '50px', height: '50px' }} />
                </Tooltip>
              </CSVLink>}

              {ForeCastSubmitData && <MyPDFPreview data={ForeCastSubmitData} type="FORE"> </MyPDFPreview>}
            </Grid>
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

    //  console.log("props.tableData",props.tableData)

  }, [props.tableData])

  const dataIndex = [0, 4, 5, 6, 7]

  function backtoHome() {
    window.location.href = "/"
  }


  const handlefromDateChange = (date) => {


    setFromDate(date);
    setSelectedDate(date)
    //console.log(date);

  };
  const handleToDateChange = (date) => {

    setToDate(date);
    //console.log(date);
  };



  const handleSubmit = (e) => {
    e.preventDefault();
    setFromDate(fromDate);
    setToDate(toDate);
    setSelectedDate(selectedDate)

    console.log("fromDate",fromDate)
    console.log("toDate",toDate)
    console.log("selectedDate",selectedDate)


    let fromDateFormat = format(fromDate, 'dd-MM-yyyy ');
    let toDateFormat = format(toDate, 'dd-MM-yyyy ');
    // fromDateFormat = fromDateFormat.replace('AM', '');
    // toDateFormat = toDateFormat.replace('AM', '');
    // fromDateFormat = fromDateFormat.replace('PM', '');
    // toDateFormat = toDateFormat.replace('PM', '');





    let date1 = parse(fromDateFormat, 'dd-MM-yyyy ', new Date());
    let date2 = parse(toDateFormat, 'dd-MM-yyyy ', new Date());

    if (date1 > date2) {

      alert("Please see End date")
    }



    const filtereddate = myData.filter((item, index) => {


      let ActionDoneDate = item.ActionDoneDate.replace('pm', '');
      ActionDoneDate = ActionDoneDate.replace('am', '');
      // console.log("ActionDoneDate......",ActionDoneDate )

      let ActionDoneDate1 = parse(ActionDoneDate, 'dd-MM-yyyy ', new Date());
      let fromDateFormat2 = parse(fromDateFormat, 'dd-MM-yyyy ', new Date());
      let toDateFormat3 = parse(toDateFormat, 'dd-MM-yyyy ', new Date());

      // console.log("NextActionDate", ActionDoneDate1)
      // console.log("fromDateFormat:", fromDateFormat2);
      // console.log("toDateFormat:", toDateFormat3);




      if (ActionDoneDate1 >= fromDateFormat2 && ActionDoneDate1 <= toDateFormat3) {


        // console.log("NextActionDate",ActionDoneDate1)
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
      <hr></hr>

      <div style={{ paddingLeft: '5rem', paddingRight: '5rem' }}>
        {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>{props.headingName}</h1> */}
        <h2 style={{ textAlign: "center", backgroundColor: "lavender", color: 'black' }}>{props.headingName}</h2>

        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingLeft: "5rem" }}>

          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>

            <label style={{ fontWeight: "bolder", alignItems: 'center', fontSize: "18px" }}>Start Date</label>
            {/* <DatePicker slotProps={{ textField: { size: 'large' } }}
              selected={fromDate}
              dateFormat='dd-MM-yyyy'
              timeIntervals={1}
              maxDate={new Date()}
              value={fromDate} onChange={handlefromDateChange} /> */}

            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={selectedDate}
              dateFormat='dd-MM-yyyy'
              maxDate={new Date()}
              value={fromDate} onChange={handlefromDateChange} />
          </div>

          <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}>
            <label style={{ alignItems: 'center', fontWeight: "bolder", fontSize: "18px" }}>End Date</label>
            {/* <DatePicker slotProps={{ textField: { size: 'large' } }} selected={toDate}
              dateFormat='dd-MM-yyyy '
              value={toDate}
              onChange={handleToDateChange}
              maxDate={new Date()} /> */}

            <DatePicker slotProps={{ textField: { size: 'medium' } }}
              selected={toDate}
              dateFormat='dd-MM-yyyy'
              value={toDate}
              onChange={handleToDateChange}
              maxDate={new Date()}
            />
          </div>

          <div >
            <Button type="submit" style={{ color: "white", backgroundColor: '#107050', marginTop: "0.5rem" }} onClick={handleSubmit}>
              <TaskAltIcon></TaskAltIcon>
            </Button>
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

                  {/* <TableCell style={{ fontWeight: "bolder" }} align="left">Id</TableCell>  */}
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
            <Grid container direction="row" alignItems="center" justifyContent="center" paddingTop="1rem">
              {HistorySubmitData && <CSVLink data={HistorySubmitData} headers={['Unit', 'ActivityName', 'Periodicity', 'ActionDoneDate', 'MaintainerName']} filename="LogHistory.csv" style={{ fontWeight: "bolder" }}>
                <Tooltip title="View Csv">
                  <img src="/Icons/downloadcsv.png" alt="hi" style={{ width: '50px', height: '50px' }} />
                </Tooltip>
              </CSVLink>}

              {HistorySubmitData && <MyPDFPreview data={HistorySubmitData} type="HIS"> </MyPDFPreview>}
            </Grid>
          </>
        )}

      </div>




    </>
  )
}

// Table create for other Weekly Page Data
function WeeklyPageDataDisplay(props) {
  const [Copen, SetCOpen] = React.useState(false);
  function backtoHome1() {
    window.location.href = "/"
  }
  const [myData, setMyData] = React.useState([]);

  const [FilterColName, SetFilterColName] = useState(["Id"]);
  const [togCnt, SettogCnt] = useState(0);


  const options = [
    { label: "SY" },
    { label: "DYD" },
    { label: "NAD" },
    { label: "Others" }
  ]
  const [dialogdata, setdialogData] = React.useState([""])
  const [supportfileData, setsupportFileData] = React.useState([""])
  const [Dopen, setDOpen] = React.useState(false);

  const [overDuesData, SetoverDuesData] = useState([""])

  const [LastDate, SetLastDate] = useState([""]);
  const [LastDateNext, SetLastDateNext] = useState([""]);

  const [clockvalue, setClockValue] = useState(new Date());
  const [NextDate, SetNextDate] = useState([""]);
  const [ActionDate, SetActionDate] = useState([""])
  const [startDate, setStartDate] = useState(new Date());
  const [PrsentDate, SetPrsentDate] = useState(new Date());
  const [value, setValue] = React.useState(options[0]);
  const [AgencyName, SetAgencyName] = React.useState('SY');
  const [MainterName, SetMainterName] = React.useState('');
  const [UserRemarks, SetUserRemarks] = React.useState('');
  const [path, setpath] = useState();
  const [Data, SetData] = useState();

  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  var API = '/CriticalMaintHistory';
  var API2 = '/UpdateCriticalMaintHistory';
  // var baseURL = "http://192.168.0.20:8081" + API
  // var baseURLUPDATE = "http://192.168.0.20:8081" + API2

  var baseURL = "http://127.0.0.1:8081" + API
  var baseURLUPDATE = "http://127.0.0.1:8081" + API2


  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {

      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        baseURLUPDATE = configDetails.project[0].ServerIP[0].NodeServerIP + API2
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }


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

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);

  const getResponseNode = (dataName) => {
    let Name = dataName.split(".")[0];
    axios
      .get(`${process.env.PUBLIC_URL}/Projects/${path}PM/Data/${dataName}`)
      .then(function (response) {
        switch (Name) {
          case "SupportData":
            SetData(response.data.SupportData)
            // console.log("88888888888",response.data.SupportData)
            break;
        }

      })
      .catch(function (error) {
        switch (Name) {
          case "SupportData":
            SetData(SupportData.SupportData)
            // console.log("77777777777",SupportData.SupportData)
            break;

        }

      })
      .finally(function () {
        // always executed
      });
  };


  useEffect(() => {
    if (path != undefined) {
      getResponseNode("SupportData.json");
    }

  }, [path]);

  // useEffect(()=>{
  //   console.log("hhhhhhhhhhhhhhh",Data)
  // },[Data]);


  const handleClick = () => {


    setDOpen(true);
  };



  function getNextActionDate(currentDate, NoOfDays, DateNumber, monthNumber) {
    var date = new Date(currentDate);
    var nextDate = new Date(date);


    if (NoOfDays >= 30) {

      if (monthNumber == 2) {
        if (DateNumber == 28 || DateNumber == 29) {


          nextDate.setMonth(date.getMonth() + 1, NoOfDays);
        }
        else {

          nextDate.setDate(28);
        }

      }

      else {
        if (DateNumber == 30 || DateNumber == 31) {

          if (monthNumber == 1) {
            nextDate.setMonth(date.getMonth() + 1, 28);

          }
          else {
            nextDate.setMonth(date.getMonth() + 1, NoOfDays);
          }

        }
        else {

          nextDate.setDate(30);
        }

      }


    }
    if (NoOfDays == 7) {


      if (DateNumber < 7) {


        nextDate.setDate(7);
      }
      else if (DateNumber >= 7 && DateNumber < 14) {

        nextDate.setDate(14);
      }

      else if (DateNumber >= 14 && DateNumber < 21) {

        nextDate.setDate(21);
      }
      else if (DateNumber >= 21 && DateNumber < 28) {

        nextDate.setDate(28);
      }
      else if (DateNumber > 28) {

        nextDate.setMonth(date.getMonth() + 1, 7);
      }



    }


    return nextDate;
  }




  const handleCloseDialog = () => {
    setDOpen(false);
  };

  const ontableclick = (event) => {

    // console.log("hi",event.target.parentNode.id)
    const filtered = props.tableData.filter(item => {
      // console.log("WeeklyPageDataDisplay dialog",item)
      return (item.ID === event.target.parentNode.id);

    });
    // console.log("hidata",filtered)


    if (filtered[0] != undefined) {

      setdialogData(filtered)

      // Code for Date Last Carried Out
      let resultDate = filtered[0].ActionDoneDate.split("-")
      let TodayDate = dayjs(resultDate[1] + "/" + resultDate[0] + "/" + resultDate[2]);
      let NewTodayDate = TodayDate.format('DD-MM-YYYY ');
      SetLastDate(NewTodayDate)


      const filteredsupportdata = Data.filter(item => {
        return (item.Sl_no === event.target.parentNode.id)


      });


      // console.log("filtered filtered filtered", filteredsupportdata)




      if (filteredsupportdata.length <= 0) {

        setDOpen(false);
        alert("Data is not provided in support data files")
        return
      }

      setsupportFileData(filteredsupportdata)
      // console.log("filteredsupportdata", filteredsupportdata[0].Itemrequired[0].items)

      //  Code for Date Next Due
      let FutureDate = TodayDate.add(filteredsupportdata[0].days, 'day'); // add  days with current from date




      let NewFutureDate = FutureDate.format('DD-MM-YYYY ');
      // let NewFutureDate = FutureDate.format('DD-MM-YYYY hh:mm:ss a');
      SetLastDateNext(NewFutureDate)

      // Code to set Action Data
      TodayDate = dayjs(startDate);
      NewTodayDate = TodayDate.format('DD-MM-YYYY ');
      // In console it will display today's date
      // console.log(NewTodayDate)
      // Code for Next Due Date

      FutureDate = TodayDate.add(filteredsupportdata[0].days, 'day'); // add  days with current from date
      NewFutureDate = FutureDate.format('DD-MM-YYYY ');
      SetNextDate(NewFutureDate);
      SetActionDate(NewTodayDate);

      // Code for Today's Date
      TodayDate = dayjs();
      NewTodayDate = TodayDate.format('DD-MM-YYYY ');
      SetPrsentDate(NewTodayDate)
      // console.log("5555555", PrsentDate)



      /***********************************************************************/

      // var date = new Date(startDate);
      // var monthNumber = date.getMonth() + 1; // A
      // var DateNumber = date.getDate(); // A
      // var currentDate = new Date(startDate); // Assuming the current date is 05-02-2024
      // var TnextActionDate = getNextActionDate(currentDate,filteredsupportdata[0].days,DateNumber,monthNumber);


      // const TempNextActionDate = dayjs(TnextActionDate);
      // const formattedDate = TempNextActionDate.format('DD-MM-YYYY');
      // // console.log("From Hyperlink",TnextActionDate,DateNumber,monthNumber,formattedDate)
      // SetNextDate(formattedDate);




    }

  };



  React.useEffect(() => {

    var TodayDate = dayjs(startDate);
    let NewTodayDate = TodayDate.format('DD-MM-YYYY ');
    // console.log(NewTodayDate)
    const FutureDate = TodayDate.add(supportfileData[0].days, 'day'); // add 6 days with current from date
    let NewFutureDate = FutureDate.format('DD-MM-YYYY');
    SetNextDate(NewFutureDate);
    SetActionDate(NewTodayDate);

    TodayDate = dayjs();
    NewTodayDate = TodayDate.format('DD-MM-YYYY ');
    SetPrsentDate(NewTodayDate);

    /******************************************************************/
    //   var date = new Date(startDate);
    //   var numberOfDaysToAdd=6;
    //   var result=date.setDate(date.getDate()+numberOfDaysToAdd);
    //   console.log("vvvvvvvv",new Date(result))

    // // /**************************************************************/  

    // var someDate=new Date('2014-05-14');
    // someDate.setDate(someDate.getDate()+15);
    // var dateFormatted = someDate.toISOString().substring(0,10);
    // console.log("cccccccc",dateFormatted)


    /******************************************************************/
    // var date = new Date(startDate);
    // var monthNumber = date.getMonth() + 1; // A
    // var DateNumber = date.getDate(); // A
    //     var currentDate = new Date(startDate); // Assuming the current date is 05-02-2024
    //     var TnextActionDate = getNextActionDate(currentDate,supportfileData[0].days,DateNumber,monthNumber);


    //     const TempNextActionDate = dayjs(TnextActionDate);

    //     // Format the date in the desired format
    //     const formattedDate = TempNextActionDate.format('DD-MM-YYYY');
    //     //console.log(TnextActionDate,DateNumber,monthNumber,formattedDate)
    //     SetNextDate(formattedDate);



  }, [startDate])



  function updatedata() {



    // console.log(dialogdata)image/image8.PNG

    if (MainterName.length < 5) {
      alert("Please Type Maintainer's Full Name")
      return
    }
    if (UserRemarks.length < 5 || UserRemarks.length > 100) {
      alert("Please Type Remarks maximum 20 words minimum 5")
      return
    }


    let data = {

      "ID": dialogdata[0].ID,
      "data": {
        "ID": dialogdata[0].ID,
        "ActionDoneDate": ActionDate,
        "NextActionDate": NextDate,
        "AgencyName": AgencyName,
        "MaintainerName": MainterName,
        "Remarks": UserRemarks
      }

    }
    // console.log(data);



    axios.put(baseURLUPDATE, data)
      .then((response) => {
        // console.log(response);

      })
      .then((data) => {
        // console.log(data);
        alert("Updated Sucessfully");


        props.TaskCompletedDataRefresh()

        /**********************************/
        // <TaskCompletedDataRefresh></TaskCompletedDataRefresh>
        // props.TaskCompletedDataRefresh()

        // let T1= new PeriodicMaintenancePage();
        // T1.TaskCompletedDataRefresh();

        // let T1= new updatedata();
        // T1.TaskCompletedDataRefresh();
        /**********************************/

      })
      .catch((error) => {
        // console.log(error);
        alert(" Not Updated Sucessfully,Error");
      })





  }

  function mainternamechange(event) {
    SetMainterName(event.target.value)
    if (MainterName.length < 5) {
      // console.log("Please Type Maintainer Name")
    }

  }

  function useremarkschange(event) {
    SetUserRemarks(event.target.value)
    if (UserRemarks.length < 5 || UserRemarks.length > 20) {
      // console.log("Please Type User Remarks minumum 5 character and maximum 20 character")
    }
  }


  function UpdateDuesData() {

    const moment = require('moment-timezone');
    const formatString = 'DD-MM-YYYY ';
    const timezoneString = 'Asia/Kolkata';
    const today = new Date();
    const Todaytimestamp = Math.floor(today.getTime() / 1000);


    const OverDuesData = props.tableData.filter((item, index) => {


      let dateString = item.NextActionDate
      let Nexttimestamp = moment.tz(dateString, formatString, timezoneString).unix();

      if (Todaytimestamp > Nexttimestamp) {
        return item
      }

    })


    // console.log("OverDuesData.....", OverDuesData);
    return OverDuesData;
  }

  React.useEffect(() => {


    SetoverDuesData(UpdateDuesData());

  }, [props])



  function filterTableData(event) {

    const filterName = event.target.textContent;
    SettogCnt(togCnt + 1);
    let sortedData = [];
    switch (filterName) {

      case "Id":
        if (togCnt % 2 == 0) {
          sortedData = props.tableData.sort((a, b) => a.ID - b.ID);
          setMyData(sortedData);
        }

        else {
          sortedData = props.tableData.sort((a, b) => b.ID - a.ID);
          setMyData(sortedData);
        }
        break;
      case "Unit":
        if (togCnt % 2 == 0) {
          sortedData = props.tableData.sort((a, b) => {
            if (a.Unit < b.Unit) {
              return -1;
            }
            if (a.Unit > b.Unit) {
              return 1;
            }
            return 0;
          });

          setMyData(sortedData);
        }

        else {

          sortedData = props.tableData.sort((a, b) => {
            if (a.Unit < b.Unit) {
              return 1;
            }
            if (a.Unit > b.Unit) {
              return -1;
            }
            return 0;
          });

          setMyData(sortedData);

        }
        break;
    }
    // console.log("props.tableData in switch", myData);

    SetFilterColName(filterName);

  }

  React.useEffect(() => {
    // console.log("props.tableData filtered", myData)
  }, [togCnt])

  return (
    <>
      <hr></hr>

      <div style={{ paddingLeft: '8rem', paddingRight: '5rem', }}>
        {
          props.tableData[0] != undefined && (
            <>
              {/* <h2 style={{ textAlign: "center", backgroundColor: "#8383e4", color: 'white' }}>{props.headingName}</h2> */}
              <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>List Of {props.headingName} Activities</h2>
              {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>{props.headingName}</h1> */}
              <TableContainer component={Paper} style={{ paddingTop: 10, height: 350 }}>
                <Table sx={{ minWidth: 650, height: 'max-content', }} aria-label="simple table" >


                  <TableHead >
                    <TableRow  >
                      <TableCell style={{ fontWeight: "bolder", cursor: 'pointer', fontSize: '15px' }} align="left" onClick={filterTableData}>Id</TableCell>
                      <TableCell style={{ fontWeight: "bolder", cursor: 'pointer', fontSize: '15px' }} align="left" onClick={filterTableData}>Unit</TableCell>
                      <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Activity Name</TableCell>
                      <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Date Last Carried Out</TableCell>
                      <TableCell style={{ fontWeight: "bolder", fontSize: '15px' }} align="left">Date Next Due</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody  >
                    {props.tableData.map((row) => (

                      <TableRow
                        key={row.ID}
                        id={row.ID}
                        sx={{ '&:last-child td, &:last-child th': { border: '' } }}
                        onClick={ontableclick}
                      >

                        <TableCell component="th" scope="row" align="left" style={{ fontSize: '16px' }} >
                          {row.ID}
                        </TableCell>
                        <TableCell align="left" style={{ fontSize: '14px' }}>{row.Unit}</TableCell>
                        <TableCell align="left" onClick={handleClick} style={{ color: "blue", textDecoration: "underline", cursor: "pointer", fontSize: '14px' }} >{row.ActivityName}</TableCell>
                        <TableCell align="left" style={{ fontSize: '14px' }}>{row.ActionDoneDate}</TableCell>
                        <TableCell align="left" style={{ fontSize: '14px' }}>{row.NextActionDate}</TableCell>
                      </TableRow>
                    ))}
                    <div style={{ paddingTop: "2rem" }}></div>
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}

      </div>


      <div style={{ paddingLeft: '8rem', paddingRight: '5rem', paddingTop: '1rem' }}>
        <div style={{ alignItems: "center", display: "flex", justifyContent: "center" }}>


          {
            props.tableData[0] != undefined && (
              <>
                < div style={{ alignItems: "center", backgroundColor: "white", height: "15rem", width: "100%" }}>
                  <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>List Of {props.headingName} Pending Activities</h2>
                  <PendingListInfo name={"A"} overDuesData={overDuesData} handleClick={handleClick} ontableclick={ontableclick}></PendingListInfo>
                </div>
              </>
            )}



        </div>
      </div>


      {
        dialogdata[0] != undefined && (
          <>

            <Dialog
              fullScreen
              open={Dopen}
              onClose={handleCloseDialog}

            >


              <DialogContent>
                <DialogContentText >


                  <div
                    style={{
                      alignItems: "center",
                      backgroundColor: "rgb(64, 95, 189)",
                      justifyContent: "space-between",

                      display: "flex",
                    }}
                  >
                    <div
                      style={{
                        textAlign: "right",
                        color: "white",
                        paddingRight: "0rem",
                      }}
                    >
                      <Button
                        style={{ backgroundColor: "orange", color: "black" }}
                        onClick={handleCloseDialog}
                      >
                        X
                      </Button>

                    </div>
                    <div>
                      <h4
                        style={{
                          color: "white",
                          textAlign: "left",
                          paddingLeft: "1rem",
                        }}
                      >
                        {dialogdata[0].Periodicity}
                      </h4>
                    </div>
                    <div>
                      <h4 style={{ color: "white", textAlign: "center" }}>

                        {dialogdata[0].Unit}:
                        {" "}
                        {" "}
                        {" "}
                        {" "}

                        {dialogdata[0].ActivityName}
                      </h4>
                    </div>


                    <h6 style={{ fontSize: "18px", color: "blanchedalmond" }}>
                      Today's Date:{" "}{PrsentDate}
                    </h6>

                    <div
                      style={{
                        textAlign: "right",
                        color: "white",
                        paddingRight: "0rem",
                      }}
                    >
                      <Button
                        style={{ backgroundColor: "orange", color: "black" }}
                        onClick={handleCloseDialog}
                      >
                        X
                      </Button>

                    </div>
                  </div>
                  <hr></hr>

                  <div style={{ width: "87vw", display: "flex", paddingLeft: "1rem", paddingRight: "1rem" }}>

                    <Grid
                      container
                      spacing={{ xs: 2, md: 2 }}
                      columns={{ xs: 2, sm: 8, md: 9, lg: 12, xl: 15 }}
                      direction="row"
                      justifyContent="space-evenly"
                      alignItems="center"
                    >
                      <Grid
                        xs={2}
                        sm={4}
                        md={3}
                        lg={3}
                        xl={3}
                        style={{
                          paddingLeft: "2rem",
                          paddingRight: "2rem",
                          paddingTop: "2rem",
                          paddingBottom: "2rem",
                          alignItems: "center",
                        }}
                      >
                        <Card style={{ maxHeight: "16rem", minHeight: "16rem" }}>
                          <CardContent>
                            <h3 style={{ color: "blue" }}>
                              Date Last Carried Out:
                            </h3>
                            <br></br>
                            {LastDate}
                            <div>
                              <br></br>
                            </div>
                            <h3 style={{ color: "blue" }}> Last Due Date: </h3>
                            <br></br>
                            {LastDateNext}
                          </CardContent>
                        </Card>
                      </Grid>

                      <Grid
                        xs={2}
                        sm={4}
                        md={3}
                        lg={3}
                        xl={3}
                        style={{
                          paddingLeft: "2rem",
                          paddingRight: "2rem",
                          paddingTop: "2rem",
                          paddingBottom: "2rem",
                          alignItems: "center",
                        }}
                      >
                        <Card style={{ maxHeight: "16rem", minHeight: "16rem" }}>
                          <CardContent>
                            <h3 style={{ color: "blue" }}>Action Date:</h3>
                            <br></br>
                            <DatePicker
                              slotProps={{ textField: { size: "medium" } }}
                              selected={startDate}
                              onChange={(date) => setStartDate(date)}
                              maxDate={new Date()}
                            />
                            {/* {console.log(LastDate)}
                            {console.log(new Date())} */}
                            <div>
                              <br></br>
                            </div>
                            <h3 style={{ color: "blue" }}> Date Next Due: </h3>
                            <br></br>
                            {NextDate}
                          </CardContent>
                        </Card>
                      </Grid>
                      <Grid
                        xs={2}
                        sm={4}
                        md={3}
                        lg={3}
                        xl={3}
                        style={{
                          paddingLeft: "2rem",
                          paddingRight: "2rem",
                          paddingTop: "2rem",
                          paddingBottom: "2rem",
                          alignItems: "center",
                        }}
                      >
                        <Card style={{ maxHeight: "16rem", minHeight: "16rem" }}>
                          <CardContent>
                            <h3 style={{ color: "blue", fontWeight: "bolder" }}>
                              Agency
                            </h3>
                            <br></br>

                            <Autocomplete
                              disableClearable
                              value={value}
                              onChange={(event, value) => setValue(value)}
                              onInputChange={(event, newInputValue) => {
                                SetAgencyName(newInputValue);
                              }}
                              options={options}
                              sx={{ width: 180 }}
                              size="small"
                              renderInput={(params) => (
                                <TextField {...params} label="Agency" />
                              )}
                            />
                            <br></br>
                            <h3 style={{ color: "blue", fontWeight: "bolder" }}>
                              Maintainer's Name
                            </h3>
                            <br></br>

                            <TextField
                              value={MainterName}
                              size="small"
                              style={{ width: "180px" }}
                              onChange={mainternamechange}
                            ></TextField>
                          </CardContent>
                        </Card>
                      </Grid>
                    </Grid>

                  </div>
                  <hr></hr>
                  <Grid
                    container
                    spacing={{ xs: 2, md: 2 }}
                    columns={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}
                    direction="row"
                    justifyContent="space-evenly"
                  >
                    <Grid
                      xs={12}
                      sm={12}
                      md={12}
                      lg={12}
                      xl={3}

                      style={{
                        paddingLeft: "2rem",
                        paddingRight: "2rem",
                        paddingTop: "2rem",
                        paddingBottom: "2rem",
                        alignItems: "center",

                      }}
                    >
                      <Card style={{ height: "16rem" }}>
                        <h4
                          style={{
                            color: "white",
                            textAlign: "center",
                            backgroundColor: "Highlight",
                          }}
                        >
                          Tools/Accessories/Consumable Required
                        </h4>
                        {supportfileData[0] != undefined &&
                          supportfileData[0].Itemrequired != undefined && (
                            <div style={{ paddingLeft: "2rem" }}>
                              {supportfileData[0].Itemrequired[0].items.map(
                                // (item, index) => (
                                (item) => (
                                  <>
                                    <li>
                                      {/* {index + 1} : {item} */}
                                      {item}
                                    </li>
                                  </>
                                )
                              )}
                            </div>
                          )}
                      </Card>
                    </Grid>
                    <Grid
                      xs={12}
                      sm={12}
                      md={12}
                      lg={12}
                      xl={9}
                      style={{
                        paddingLeft: "2rem",
                        paddingRight: "2rem",
                        paddingTop: "2rem",
                        paddingBottom: "2rem",
                        alignItems: "center",
                      }}
                      minHeight="18rem"
                    >

                      <Card style={{ height: "16rem" }}>
                        <h4
                          style={{
                            color: "white",
                            textAlign: "center",
                            backgroundColor: "Highlight",

                          }}
                        >
                          Details
                        </h4>

                        <SupportDataComponent supportData={supportfileData}>
                          Test Procedure
                        </SupportDataComponent>
                      </Card>

                    </Grid>


                  </Grid>

                </DialogContentText >

                <DialogContentText >
                  <Card>
                    <CardContent>
                      <div>
                        <Card>
                          <Stack
                            spacing={5}
                            direction="row"
                            justifyContent={"center"}
                          >
                            <h4
                              style={{
                                backgroundColr: "black",
                                paddingTop: "2rem",
                              }}
                            >
                              Remarks
                            </h4>
                            <TextField
                              value={UserRemarks}
                              style={{
                                backgroundColr: "black",
                                paddingTop: "1rem",
                                paddingBottom: "1rem",
                              }}
                              onChange={useremarkschange}
                            ></TextField>


                            <div style={{ display: "flex" }}>
                              <div
                                style={{
                                  paddingTop: "1rem",
                                  textAlign: "center",
                                }}
                              >
                                <Button
                                  onClick={updatedata}
                                  style={{
                                    backgroundColor: "#107050",
                                    color: "white",
                                    textTransform: "None",
                                    marginTop: "1rem",
                                  }}
                                >

                                  <TaskAltIcon>
                                  </TaskAltIcon>
                                </Button>
                              </div>

                              <div
                                style={{
                                  paddingTop: "1rem",
                                  textAlign: "center",
                                  paddingLeft: "1rem",
                                  marginTop: "1rem",
                                }}
                              >
                                <Button
                                  style={{
                                    backgroundColor: "tomato",
                                    color: "white",
                                    textTransform: 'none'
                                  }}
                                  onClick={handleCloseDialog}
                                >
                                  <ArrowBackIcon></ArrowBackIcon>

                                </Button>
                              </div>
                            </div>
                          </Stack>
                        </Card>
                      </div>
                    </CardContent>
                  </Card>

                </DialogContentText>
              </DialogContent>

            </Dialog>
          </>
        )
      }
    </>
  )

}

// function for displaying pending activities in table form
function PendingMaintenanceActivitiesTable(props) {
  const [togCnt, SettogCnt] = useState(0);
  const [overDuesData, SetoverDuesData] = useState([""]);
  const [myData, setMyData] = React.useState([]);
  const [FilterColName, SetFilterColName] = useState(["Id"]);
  function UpdateDuesData() {

    const moment = require('moment-timezone');
    const formatString = 'DD-MM-YYYY hh:mm:ss a';
    const timezoneString = 'Asia/Kolkata';
    const today = new Date();
    const Todaytimestamp = Math.floor(today.getTime() / 1000);


    const OverDuesData = props.Data.filter((item, index) => {


      let dateString = item.NextActionDate
      let Nexttimestamp = moment.tz(dateString, formatString, timezoneString).unix();

      if (Todaytimestamp > Nexttimestamp) {
        return item
      }

    })


    // console.log("OverDuesData.....", OverDuesData);
    return OverDuesData;
  }

  React.useEffect(() => {

    SetoverDuesData(UpdateDuesData());

  }, [props])




  function filterTableData(event) {

    const filterName = event.target.textContent;
    SettogCnt(togCnt + 1);
    let sortedData = [];
    switch (filterName) {

      case "Id":
        if (togCnt % 2 == 0) {
          sortedData = overDuesData.sort((a, b) => a.ID - b.ID);
          setMyData(sortedData);
        }

        else {
          sortedData = overDuesData.sort((a, b) => b.ID - a.ID);
          setMyData(sortedData);
        }
        break;
      case "Unit":
        if (togCnt % 2 == 0) {
          sortedData = overDuesData.sort((a, b) => {
            if (a.Unit < b.Unit) {
              return -1;
            }
            if (a.Unit > b.Unit) {
              return 1;
            }
            return 0;
          });

          setMyData(sortedData);
        }

        else {

          sortedData = overDuesData.sort((a, b) => {
            if (a.Unit < b.Unit) {
              return 1;
            }
            if (a.Unit > b.Unit) {
              return -1;
            }
            return 0;
          });

          setMyData(sortedData);

        }
        break;

      case "Periodicity":
        if (togCnt % 2 == 0) {
          sortedData = overDuesData.sort((a, b) => {
            if (a.Periodicity < b.Periodicity) {
              return -1;
            }
            if (a.Periodicity > b.Periodicity) {
              return 1;
            }
            return 0;
          });

          setMyData(sortedData);
        }

        else {

          sortedData = overDuesData.sort((a, b) => {
            if (a.Periodicity < b.Periodicity) {
              return 1;
            }
            if (a.Periodicity > b.Periodicity) {
              return -1;
            }
            return 0;
          });

          setMyData(sortedData);

        }
        break;


    }
    // console.log("props.tableData in switch", myData);

    SetFilterColName(filterName);

  }



  React.useEffect(() => {


    // console.log("props.tableData filtered", myData)

  }, [togCnt])

  return (
    <>
      <div style={{ paddingLeft: '5rem', paddingRight: '1rem' }}>
        {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>List of All Pending Activities</h1> */}
        <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>List Of All Pending Activities</h2>


        <TableContainer component={Paper} style={{ paddingTop: 15, height: 350 }}>
          <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="simple table" >
            <TableHead >
              {/* <TableCell style={{ fontWeight: "bolder", cursor: 'pointer' }} onClick={filterTableData}>Id</TableCell> */}
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer', fontSize: '16px' }} align="left" onClick={filterTableData}>Unit</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '16px' }} align="left">Activity Name</TableCell>
              <TableCell style={{ fontWeight: "bolder", cursor: 'pointer', fontSize: '16px' }} align="left" onClick={filterTableData}>Periodicity</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '16px' }} align="left">Pending Since</TableCell>
              <TableCell style={{ fontWeight: "bolder", fontSize: '16px' }} align="left">Maintainer's Name</TableCell>
            </TableHead>
            <TableBody>
              {overDuesData != undefined && (
                <>
                  {overDuesData.map((item, index) => (

                    <>
                      <TableRow>
                        {/* <TableCell key={item} style={{}}>{item.ID}</TableCell> */}
                        <TableCell key={item} style={{ fontSize: '15px' }}>{item.Unit}</TableCell>
                        <TableCell key={item} style={{ fontSize: '15px' }}>{item.ActivityName}</TableCell>
                        <TableCell key={item} style={{ fontSize: '15px' }}>{item.Periodicity}</TableCell>
                        <TableCell key={item} style={{ fontSize: '15px' }}>{item.ActionDoneDate}</TableCell>
                        <TableCell key={item} style={{ fontSize: '15px' }}>{item.MaintainerName}</TableCell>
                      </TableRow>
                    </>
                  ))}

                </>
              )}

            </TableBody>
          </Table>
        </TableContainer>
      </div>




    </>
  )
}

//  function for display Text Procedure Icon and Data
function SupportDataComponent(props) {


  const BtnProcedureName = [
    // {
    //   id: "1",
    //   name: "Click here To View More In Diagram",
    //   icon: (
    //     <ImageIcon
    //       style={{
    //         alignItems: "center",
    //         height: "70px",
    //         width: "70px",
    //         justifyContent: "center",
    //       }}
    //     />
    //   ),
    // },
    {
      id: "3",
      name: "Procedure",
      icon: (
        <DescriptionIcon
          style={{
            alignItems: "center",
            height: "70px",
            width: "70px",
            justifyContent: "center",
            color: "black"
          }}
        />
      ),
    },
    {
      id: "2",
      name: "Video",
      icon: (
        <OndemandVideoIcon
          style={{
            alignItems: "center",
            height: "70px",
            width: "70px",
            justifyContent: "center",
            color: "black"
          }}
        />
      ),
    },

    // {
    //   id: "4",
    //   name: "Click here To Read Pdf",
    //   icon: (
    //     <PictureAsPdfIcon
    //       style={{
    //         alignItems: "center",
    //         height: "70px",
    //         width: "70px",
    //         justifyContent: "center",
    //       }}
    //     />
    //   ),
    // },
  ];
  const [Dopen, setDOpen] = React.useState(false);

  const [bID, SetbID] = React.useState();
  const [Contextdata, SetData] = React.useState([]);
  const [ProjectPath, SetProjectPath] = useState()
  const [ProjectName, SetProjectName] = useState()

  //var ServerIp = "http://192.168.0.20:8081"

  var ServerIp = "http://127.0.0.1:8081"
  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {

      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        ServerIp = configDetails.project[0].ServerIP[0].NodeServerIP

      }

    }

  }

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


      })
      .finally(function () {
        // always executed
      });
  }, []);


  const handleClick = (event) => {
    setDOpen(true);
    // console.log(event.target.id)
    // SetbID(event.target.id)
    const clickedId = event.currentTarget.id;
    SetbID(clickedId)

  };

  const handleCloseDialog = () => {
    setDOpen(false);
  }

  useEffect(() => {

    let Name = props.supportData[0].Support[0].textContent.split("$");
    SetData(Name)


  }, [props])


  // useEffect(() => {


  //   Contextdata.map((item) => {
  //     console.log("datadatadatadatadatadata", item)

  //   })




  // }, [Contextdata])

  return (
    <>

      <Grid
        container
        spacing={{ xs: 2, md: 2 }}
        columns={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}
        direction="row"
        justifyContent="space-evenly"
        alignItems="center"
        paddingLeft="1rem"


      >
        {BtnProcedureName.map((item) => (
          <>
            <Grid
              paddingTop="2rem"
              paddingBottom="2rem"
              paddingLeft="1rem"
              paddingRight="1rem"
              xs={4}
              sm={4}
              md={4}
              lg={3}
              xl={3}


            >

              <Card className='card1' style={{ height: "8rem", backgroundColor: "rgb(255, 255, 240)" }}
              >

                <div
                  style={{
                    textAlign: "center",
                    // backgroundColor: "rgb(204, 182, 225)",
                    backgroundColor: "rgb(255, 217, 181)",

                  }}
                >

                  <IconButton
                    id={item.id}  // Ensure `id` is correctly passed here
                    onClick={handleClick}
                    style={{ fontSize: 30 }}
                  >
                    {item.icon}
                  </IconButton>
                </div>
                <div style={{ textAlign: "center", }}>
                  <Button
                    id={item.id}
                    key={item.id}
                    onClick={handleClick}
                    style={{ color: "blue", }}
                  >
                    {item.name}
                  </Button>
                </div>
              </Card>


            </Grid>
          </>
        ))}
      </Grid>
      <Dialog

        open={Dopen}
        fullScreen

        onClose={handleCloseDialog}


      >

        {/* < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
            <div>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}></h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button style={{ backgroundColor: "gray", color: "black" }} onClick={handleCloseDialog}>X</Button>
            </div>

          </div> */}

        < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", }}>
          <div style={{ textAlign: "right", color: 'white' }}>
            <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
          </div>
          <div>
            <h4 style={{ color: 'white', textAlign: "center" }}></h4>
          </div>
          <div style={{ textAlign: "right", color: 'white' }}>
            <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
          </div>

        </div>

        {props.supportData[0] != undefined && (
          <>
            {/* {bID === "1" && (

              <ImageDisplayComponent image={props.supportData[0].Support[0].imageLink}></ImageDisplayComponent>

            )} */}


            {bID === "2" && (


              /* <VideoDisplayComponent video={ProjectPath + "/" + props.supportData[0].Support[0].videoLink}></VideoDisplayComponent> */


              <CustomVideoPlayerfromServerExtra video={ProjectName + props.supportData[0].Support[0].videoLink} ServerIp={ServerIp}></CustomVideoPlayerfromServerExtra>


            )}


            {bID === "3" && (
              <>
                {/* <div style={{paddingLeft:'5rem',marginTop:'5rem'}}>
                <h1 style={{color:'blue',textDecoration:'underline' }}>PROCEDURE :</h1>

                {Contextdata.map((item,index) => (
                  <>
                  
                
                  <h3 key={index} style={{    
                    color:index%2 == 1  ? "black" : "black"
                    
                    }}>{item}</h3>
                
                  </>
                ))}

              </div> */}
                {/* <h1 style={{color:'blue',textDecoration:'underline',textAlign:"center" , marginBottom:"-4rem",marginTop:'2rem'}}>PROCEDURE</h1> */}
                {/* <ImageDisplayComponent  image={ProjectPath + "/" + props.supportData[0].Support[0].textContent}></ImageDisplayComponent> */}

                <CustomPdfReaderfromServerExtra HardDiskFileName={ProjectName + props.supportData[0].Support[0].pdfLink} ServerIp={ServerIp}></CustomPdfReaderfromServerExtra>




                {/* <p>{props.supportData[0].Support[0].textContent}</p>  */}



              </>
            )}

            {/* {bID === "4" && (

              <CustomPdfReader pdfLink={props.supportData[0].Support[0].pdfLink}></CustomPdfReader>

            )} */}
          </>


        )}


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
          <div>
            <img width='90%' height='80%' src={props.image}></img>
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
      <Container style={{ width: "80%", marginTop: "5rem" }}>
        <div style={{ alignItems: "center" }}>
          <ReactPlayer

            url={props.video}
            width='100%'
            height='auto'
            controls={true}

          />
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


//To get Custom Dates

function CustomGetDate(PendingSince, days) {
  let TodayDate = dayjs(PendingSince);
  let NewTodayDate = TodayDate.format('DD-MMM-YYYY hh:mm:ss a');
  let FutureDate = TodayDate.add(days, 'day'); // add  days with current from date
  let NewFutureDate = FutureDate.format('DD-MMM-YYYY hh:mm:ss a');
  return NewFutureDate

}

//To add number of days
function CustomeAddDays(date, days) {

  var result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;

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


    // const interestedColumns = ['Unit', 'ActivityName', 'Periodicity', 'ActionDoneDate', 'NextActionDate', ];
    let interestedColumns = ['Unit', 'ActivityName', 'Periodicity', 'ActionDoneDate', 'NextActionDate', 'MaintainerName', 'Remarks'];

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



      {/* <h4 onClick={generatePDF} style={{ color: "white", color: "blue", textDecoration: "underline", cursor: "pointer" }} >PREVIEW   IN   PDF</h4> */}
      <h6 onClick={generatePDF} style={{ color: "white" }} >
        <Tooltip title="View Pdf">
          <img src="/Icons/pdf.png" alt="hi" style={{ width: '50px', height: '50px' }} />
        </Tooltip>
      </h6>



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

          </div>







 */}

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
// To display list of Pending Activities
function PendingListInfo(props) {

  return (
    <>

      <TableContainer component={Paper} style={{ paddingTop: 15, height: 300 }}>
        <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="simple table" >
          {/* <Grid container spacing={{ xs: 2, md: 2 }} columns={{ xs: 2, sm: 4, md: 9, lg: 16, xl: 15 }}> */}
          <Grid
            container
            spacing={{ xs: 2, md: 2 }}
            columns={{ xs: 2, sm: 4, md: 8, lg: 8, xl: 12 }}
          >
            {props.overDuesData.map((row, index) => (
              // <Grid xs={2} sm={2} md={3} lg={4} xl={3} key={index} style={{ paddingLeft: "2rem", paddingRight: "2rem", paddingTop: "2rem", paddingBottom: "2rem" }}>
              <Grid
                xs={2}
                sm={4}
                md={4}
                lg={4}
                xl={4}
                key={index}
                style={{
                  paddingLeft: "2rem",
                  paddingRight: "2rem",
                  paddingTop: "2rem",
                  paddingBottom: "2rem",
                }}

              >
                <Card className='card1' style={{ backgroundColor: 'rgb(253, 241, 235)' }}>
                  <>
                    <List >
                      <ListItem disablePadding>
                        <ListItem>
                          {props.name === "H" && (
                            <ListItemText primary={row.Unit + "-" + row.Periodicity} style={{ textAlign: 'center', backgroundColor: 'white', color: 'black', fontSize: '16px' }} />
                            // <ListItemText primary={row.Unit + "-" + row.Periodicity} style={{ textAlign: 'center', backgroundColor: 'rgb(245, 251, 247)', color: 'black', fontSize: '16px' }} />
                          )}
                          {props.name === "A" && (
                            <ListItemText primary={row.Unit} style={{ textAlign: 'center', backgroundColor: 'white', color: 'black', fontSize: '16px' }} />
                            // <ListItemText primary={row.Unit + "-" + row.Periodicity} style={{ textAlign: 'center', backgroundColor: '#84ffff', color: 'black', fontSize: '16px' }} />
                          )}
                        </ListItem>
                      </ListItem>
                    </List>

                    <List>

                      <List>
                        <ListItem disablePadding >
                          <ListItem>
                            {props.name === "H" && (

                              <ListItemText primary={row.ActivityName}
                                // style={{ color: "red" }}
                                style={{ color: "red", textDecoration: "underline", fontSize: '16px', cursor: 'pointer', textAlign: 'center' }}
                                onClick={props.handleClick}
                                onMouseMove={props.ontableclick}

                              />



                            )}

                            {props.name === "A" && (

                              <ListItemText primary={row.ActivityName}
                                style={{ color: "blue", textDecoration: "underline", fontSize: '16px', cursor: 'pointer', textAlign: 'center' }}
                                id={row.ID}
                                onClick={props.handleClick}
                                onMouseMove={props.ontableclick}

                              />

                            )}

                          </ListItem>
                        </ListItem>
                      </List>
                      <ListItem disablePadding >
                        <ListItem>
                          {/* <ListItemText primary={"Due:"} /> */}
                          {/* <ListItemText primary={"Due:" + " " + row.NextActionDate} style={{ backgroundColor: '#ffcdd2', color: 'black', fontSize: '16px', textAlign: 'center' }} /> */}
                          <ListItemText primary={"Due:" + " " + row.NextActionDate} style={{ backgroundColor: '#FFCAD4', color: 'black', fontSize: '16px', textAlign: 'center' }} />
                        </ListItem>
                      </ListItem>
                    </List>


                  </>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Table>
      </TableContainer>

    </>
  )

}






// To display supportdata in video format
export function CustomVideoPlayerfromServerExtra(props) {


  const [url, setUrl] = useState("");

  var API = "/videoextra"
  var VideoUpload = props.ServerIp + API

  useEffect(() => {

    const fetchData = () => {

      // console.log("videoextra ", VideoUpload)
      let pathUpdated = [];
      pathUpdated.push(props.video);
      // console.log("VideoDisplayComponent from Periodic Maintennace",pathUpdated)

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
          // console.error("Error fetching video:", error);
        });

    }

    const timerId = setTimeout(fetchData, 500); // Delay execution by 500ms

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
        {/* <div style={{ paddingLeft:"2rem"}}>
          <ReactPlayer url={url} controls={true} playing={true} height="auto" width="75%" />
     
        </div> */}
        {/* <div style={{ paddingLeft: "2rem", position: "relative", width: "100%", paddingBottom: "56.25%" }}>
  <ReactPlayer
    url={url}
    controls={true}
    playing={true}
    height="100%" 
    width="100%" 
    style={{ position: "absolute", top: 0, left: 0 }}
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

// To display supportdata in pdf format
export function CustomPdfReaderfromServerExtra(props) {
  const [url, setUrl] = useState("");

  //const videopathpath=useState(props.path + "/"+ props.file);
  var API = "/pdfextra"
  var FetchPdfURL = props.ServerIp + API



  //var FetchPdfURL = "http://127.0.0.1:5142" + API

  useEffect(() => {


    const fetchData = () => {

      let pathUpdated = [];
      pathUpdated.push(props.HardDiskFileName);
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
            // console.error("Network response was not ok");
          }
          return response.blob();
        })
        .then((blob) => {
          setUrl(URL.createObjectURL(blob));
        })
        .catch((error) => {
          // console.error("Error fetching pdf:", error);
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



export default PeriodicMaintenancePage;




