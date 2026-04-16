import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Autocomplete, Button, CardContent, Grid, List, ListItem, ListItemButton, ListItemText, TablePagination, TextField, Container, InputAdornment } from '@mui/material';
import SearchIcon from "@mui/icons-material/Search"
import React, { useEffect, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import jsPDF from 'jspdf';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from "react-redux";
import { format } from 'date-fns';
import { parse, } from 'date-fns';

import "react-datepicker/dist/react-datepicker.css";
import MyLocationIcon from '@mui/icons-material/MyLocation';
import HandymanIcon from '@mui/icons-material/Handyman';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import TrackChangesIcon from '@mui/icons-material/TrackChanges';

import ReactPlayer from 'react-player'
import ImageIcon from '@mui/icons-material/Image';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

import BarChartIcon from '@mui/icons-material/BarChart';

import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';

import axios from 'axios';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import TiltMeasurementList from './TiltMeasurementList.json';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import DatePicker from "react-datepicker";
import { useForm } from "react-hook-form";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import "../../../../..//App.css";
import Tooltip from '@mui/material/Tooltip';
import { CSVLink } from 'react-csv';
import useFormItemStatus from 'antd/es/form/hooks/useFormItemStatus';

const BUTTONCOLOR = [

    {
        "id": 1,
        "color": "black",
        "bgcolor": "white",
        "name": "RECORD AND LOG",

    },
    {
        "id": 2,
        "color": "black",
        "bgcolor": "white",
        "name": "REPORT",
    },

]

export default function TiltMeasurementCoarse(props) {

    const [Bid, SetBid] = React.useState("-1");

    function dataSelection(event) {

        SetBid(event.target.id)
        // console.log("......///////", event.target.id) 1



    }

    return (
        <>
            <Container>
                <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>Tilt Measurement Window</h2>
                <Grid direction="row"
                    alignItems="center"
                    justifyContent="center"
                    style={{ display: "flex", paddingTop: "1rem", paddingBottom: "1rem" }}>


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

            {Bid == "1" && <TiltMeasurementRecordLog ShipName={props.ShipName} FetchandPostUrl={props.FetchandPostUrl}></TiltMeasurementRecordLog>}
            {Bid == "2" && <TiltMeasurementRecordLogReport ShipName={props.ShipName} FetchandPostUrl={props.FetchandPostUrl}></TiltMeasurementRecordLogReport>}

        </>
    )
}


const getMinDate = () => {
    const today = new Date();
    today.setMonth(today.getMonth() - 1); // Set the date to 1 month after today
    today.setHours(0, 0, 0, 0); // Set time to midnight to avoid time issues
    return today;

};

function TiltMeasurementRecordLogReport(props) {

    const currentDate = new Date()
    currentDate.setDate(currentDate.getMonth() - 1)
    const [fromDate, setFromDate] = useState(getMinDate());

    const [toDate, setToDate] = useState(new Date());
    const [TabelData, SetTableData] = useState([])

    const [ResponseData, SetResponseData] = useState([])
    const [ReportHeading, SetReportHeading] = useState("Default Reports")
    const [selectedDate,setSelectedDate] = useState(getMinDate())

    const [pdfData, setPdfData] = useState(null);
    const [Dopen, SetDopen] = useState(false);



    const handlefromDateChange = (date) => {

        setFromDate(date);
        setSelectedDate(date);

    };

    const handleToDateChange = (date) => {


        setToDate(date);

    };


    const handleSubmitReset = () => {

        SetTableData(ResponseData)

        SetReportHeading("Default Reports")

    }
    const handleSubmit = (e) => {
        e.preventDefault();
        let fromDateFormat = format(fromDate, 'dd-MM-yyyy ');
        let toDateFormat = format(toDate, 'dd-MM-yyyy ');

        let dateFrom = parse(fromDateFormat, 'dd-MM-yyyy ', new Date());
        let dateTo = parse(toDateFormat, 'dd-MM-yyyy ', new Date());

        console.log("fromDate",fromDate)
        console.log("toDate",toDate)
        console.log("selectedDate",selectedDate)

        let SortedData = ResponseData.sort((b, a) => {
            return new Date(a.ReportDate) - new
                Date(b.ReportDate)
        })

        //console.log("Sorted Data",SortedData)    

        if (dateFrom > dateTo) {

            alert("From Date can not be greater than End date")
        }
        else {


            const filtereddate = SortedData.filter((item, index) => {



                let TableDataDate = parse(item.ReportDate, 'yyyy-MM-dd', new Date());
                // console.log("TableDataDate", TableDataDate, dateFrom, dateTo)

                if (TableDataDate >= dateFrom && TableDataDate <= dateTo) {


                    return true;
                }




            });
            //console.log("Date filtered from fine repotrt",filtereddate)
            SetTableData(filtereddate)
            SetReportHeading("Filtered Reports")



        }


    };

    React.useEffect(() => {
        axios.get(props.FetchandPostUrl).then((response) => {

            if (response.data.data[0].OperatorId != undefined) {



                SetTableData(response.data.data)
                //console.log("AlignmentSensorRecordLogReport", response.data.data)
                SetResponseData(response.data.data)

            }
            else {
                // console.log("AlignmentSensorRecordLogReport with null", response.data.data)
            }

        }).catch((err) => {


            SetTableData([])
            SetResponseData([])

            // console.log("no name of pdf")

        })
    }, [])

    function pdfGenerate() {
        SetDopen(true)
        const doc = new jsPDF();

        // Add the α symbol to the PDF using Unicode
        // let C = String.fromCharCode(\u03B1)
        // Replace this with your column names of interest
        const interestedColumns = ['id', 'OperatorId', 'OperatorName ', 'OperatorRole', 'Serial Number', 'Date', 'Location', 'Ship', 'X(°)', 'Y(°)', 'Z(°)', 'O(°)', 'Training(°)', 'Elevation(°)', 'Sensor Name'];
        // String.fromCharCode(\u03B1) to display  α but not working


        const columnNames = interestedColumns.map((column) => column);

        // const boldFontPath = `${process.env.PUBLIC_URL}/fonts/`;
        const fontSize = 6;
        const font = 'helvetica'// Replace with your desired font family
        const fontStyle = 'bold'; // Replace with your desired font style
        const styles = {
            fontSize: fontSize,
            font: font,
            fontStyle: fontStyle,
        };


        // const uniqueData = TabelData.filter((value, index, self) => {
        //     return self.findIndex((item) => item.name === value.name) === index;
        // });



        doc.autoTable({

            head: [columnNames],
            body: TabelData.map((row) => Object.values(row)),
            styles: styles, // Apply font style for all row data

        });



        // Get the PDF data as a base64-encoded string
        const pdfBase64 = doc.output("datauristring");

        // // Set the PDF data as the state
        setPdfData(pdfBase64);


    }



    function handleCloseDialog() {

        SetDopen(false)
    }




    const headersToBeSent = ['OperatorId', 'OperatorName', 'OperatorRole', 'SerialNumber', 'ItemLocation', 'ShipName', 'SensorName', 'XCLA', 'YCLA', 'ZCLA', 'OElevation', 'BTraining', 'BElevation']



  

    return (


        <>

            <div style={{ paddingLeft: '1rem', paddingRight: '1rem' }}>
                <hr style={{ marginBottom: "1rem" }}></hr>
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", paddingLeft: "10rem" }}>

                    <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px", textAlign: "center", }}>
                        <label style={{ textAlign: "center", fontWeight: "bolder" }}>Start Date</label>
                        {/* <DatePicker slotProps={{ textField: { size: 'medium' } }}
                            selected={fromDate}
                            dateFormat='dd-MM-yyyy'
                            timeIntervals={1}
                            maxDate={new Date()}
                            value={fromDate}
                            onChange={handlefromDateChange}
                        /> */}

                        <DatePicker slotProps={{ textField: { size: 'medium' } }}
                            selected={selectedDate}
                            dateFormat='dd-MM-yyyy'
                            maxDate={new Date()}
                            value={fromDate} onChange={handlefromDateChange} />
                    </div>


                    <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px", textAlign: "center", }}>
                        <label style={{ textAlign: "center", fontWeight: "bolder" }}>End Date</label>
                        {/* <DatePicker slotProps={{ textField: { size: 'medium' } }}
                            selected={toDate}
                            dateFormat='dd-MM-yyyy'
                            maxDate={new Date()}
                            value={toDate} onChange={handleToDateChange} /> */}
                        <DatePicker slotProps={{ textField: { size: 'medium' } }} selected={toDate}
                            dateFormat='dd-MM-yyyy'
                            value={toDate}
                            onChange={handleToDateChange}
                            maxDate={new Date()}
                        />
                    </div>

                    <div style={{ padding: "20px 5px 5px 15px" }} >
                        <Button type="submit" style={{ color: "white", backgroundColor: '#107050', marginTop: "0.5rem" }} onClick={handleSubmit}><TaskAltIcon>
                        </TaskAltIcon> </Button>
                    </div>

                    <div style={{ padding: "20px 5px 5px 15px" }} >
                        <Button type="submit" style={{ color: "white", backgroundColor: 'red', marginTop: "0.5rem" }} onClick={handleSubmitReset}>
                            X </Button>
                    </div>


                </div>
            </div>
            <br></br>
            <hr></hr>


            {TabelData[0] != undefined && (


                <>
                    {/* <h2 style={{ textAlign: "center", backgroundColor: "darkmagenta", color: 'white' }}>LIST OF ALL ALIGNMENT RECORD AND LOG INFO</h2> */}
                    <br></br>
                    <h3 style={{ textAlign: "center", backgroundColor: "lavender" }}>{ReportHeading}</h3>
                    <TableContainer component={Paper} style={{ paddingTop: "1rem", height: 400 }}>
                        <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="customized table">
                            <TableHead>
                                <TableRow>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Operator Id</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Operator Name</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Operator Role</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Serial Number</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Location</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Ship</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Sensor Name</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >X(°)</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Y(°)</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Z(°)</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >O(°)</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Training(°)</TableCell>
                                    <TableCell align="left" style={{ fontWeight: 'bolder' }} >Elevation(°)</TableCell>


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
                                                    <TableCell id={item.id} align="left" style={{}} >{item.SerialNumber}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.ItemLocation}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.ShipName}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.SensorName}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.XCLA}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.YCLA}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.ZCLA}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.OElevation}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.BTraining}</TableCell>
                                                    <TableCell id={item.id} align="left" style={{}} >{item.BElevation}</TableCell>

                                                    <TableCell key={item} align="left" style={{}}>{item.ReportDate}</TableCell>
                                                </TableRow>

                                            </TableBody>
                                        </>


                                    ))}
                                </>

                            )}



                        </Table>
                    </TableContainer>

                    <div style={{ display: 'flex', marginTop: "1rem" }}>

                        <div style={{ maxWidth: "3rem", marginRight: "1rem" }}>
                            <Button onClick={pdfGenerate}><img src="/Icons/pdf.png" alt="hi" style={{ width: '50px', height: '50px' }} /></Button>
                        </div>
                        <div style={{ maxWidth: "3rem" }}>
                            {TabelData && <CSVLink data={TabelData} headers={headersToBeSent} filename="TiltMeasurementRecordLogReport.csv" style={{ fontWeight: "bolder" }}>

                                <Button>

                                    <img src="/Icons/downloadcsv.png" alt="hi" style={{ width: '50px', height: '50px' }} />


                                </Button>

                            </CSVLink>}
                        </div>
                    </div>


                    <Dialog open={Dopen}
                        fullScreen

                        onClose={handleCloseDialog}>

                        <DialogContent style={{ paddingBottom: "5rem" }}>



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

                                <h6 style={{ fontSize: "18px", color: "blanchedalmond" }}>
                                    Tilt Measurement Report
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


                        </DialogContent>


                        {pdfData && (
                            <>

                                <iframe
                                    src={pdfData}
                                    style={{ height: "100%", width: "100%", border: "none" }}

                                />
                            </>
                        )}
                    </Dialog>

                </>
            )}


        </>
    )



}

function TiltMeasurementRecordLog(props) {




    const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)

    // console.log("configDetails",configDetails.project[0].current_project+"Alignment/Static_Coarse/TM/data/")

    const [searched, setSearched] = useState("");
    const [MenuOptions, SetMenuOptions] = React.useState(TiltMeasurementList.TiltMeasurementList);
    const [Data, SetData] = useState(TiltMeasurementList.TiltMeasurementList);

    const [FinalFucntData, SetFinalFucntData] = useState([]);

    const [SearchedTextLen, SetSearchedTextLen] = useState(0);

    const [rows, setRows] = useState([]);

    const [selIndex, SetselIndex] = useState("1");

    const [formData, SetformData] = useState(null)
    const user = JSON.parse(localStorage.getItem("user"));


    const getResponseData = (dataName) => {

        let Name = dataName.split(".")[0];
        axios
            .get(`${process.env.PUBLIC_URL}/Projects/${configDetails.project[0].current_project}Alignment/Static_Coarse/TM/data/${dataName}`)
            .then(function (response) {

                switch (Name) {

                    case "TiltMeasurementList":
                        //   console.log("from Public TM",response.data.TiltMeasurementList)  
                        SetData(response.data.TiltMeasurementList)
                        SetMenuOptions(response.data.TiltMeasurementList)
                        break;

                }


            })
            .catch(function (error) {


            })
            .finally(function () {
                // always executed
            });
    };

    useEffect(() => {
        if (configDetails != undefined) {

            getResponseData("TiltMeasurementList.json");
        }

    }, [configDetails]);




    const requestSearch = (e) => {

        setSearched(e.target.value);
        let SearchText = e.target.value;
        SetSearchedTextLen(SearchText.length)

        if (SearchText.length >= 0) {
            const filteredRows = Data.filter((row) => {
                return row.label.toLowerCase().includes(SearchText.toLowerCase());
            });

            setRows(filteredRows);

            const names = filteredRows.map(obj => ({ id: obj.id, label: obj.label }));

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

    const cancelSearch = () => {
        setSearched("");
        requestSearch(searched)
    }

    const handleChange = (e) => {
        SetformData(null)
        reset()
        const selectedOption = MenuOptions.find(option => option.id === (e.target.value));
        //console.log(selectedOption)

        if (selectedOption != undefined) {
            const filteredRows = Data.filter((row) => {
                return (row.id === selectedOption.id)
            });
            // console.log("Menu hande change",filteredRows[0].label)
            SetFinalFucntData(filteredRows);


            // console.log("FinalFucntData from menu from fine alignment", filteredRows[0].label)
            SetselIndex(selectedOption.id);
        }
        else {

            SetFinalFucntData([]);
            SetformData(null)
        }


    };

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ mode: "onBlur" });

    const handleError = (errors) => { };

    const handleRegistration = (data) => {


        let array = Object.entries(data);

        let datatosend = Object.fromEntries(array)
        datatosend.OperatorId = user.id
        datatosend.OperatorName = user.username
        datatosend.OperatorRole = user.userRole
        datatosend.SensorName = FinalFucntData[0].label
        datatosend.SensorKey = FinalFucntData[0].key

        SetformData(datatosend)


        let FetchandPostUrl = props.FetchandPostUrl
        axios
            .post(FetchandPostUrl, datatosend)
            .then(response => {
                //console.log("finalArray from AlignmentSensorRecordLog", datatosend)
                //console.log('Data sent successfully:', response.data);
                // Handle the response from the server if needed
                alert("Data Saved successfully")
            })
            .catch(error => {
                //console.error('Error sending data:', error);
                alert("Error in sending data ")

            });

    };



    return (


        <>
            <center>
                <hr></hr>
                <br></br>

                {/* <h3 style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>Search Sensor Los Test Value</h3> */}
                <TextField style={{ marginTop: "-1rem" }}
                    id="search"
                    type="search"
                    placeholder='Search Tilt Measurement Topic'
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




                        {/* <option  style={{ fontSize: "medium" }}>hi</option> */}
                        {MenuOptions.map(option => (
                            <option key={option.id} value={option.id} style={{ fontSize: "medium" }}>{option.label}</option>
                        ))}


                    </select>
                </div>

                {(FinalFucntData != undefined && FinalFucntData[0] != undefined) && (


                    <>

                        <br>
                        </br>
                        <fieldset id="fieldsetbig" style={{ marginTop: "-1rem" }}>
                            <legend id="legendCoverMedium">
                                {FinalFucntData[0].label}
                            </legend>



                            <form onSubmit={handleSubmit(handleRegistration, handleError)}>
                                <Container style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>

                                        </Grid>
                                        <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                            <fieldset id="fieldsetWithoutBorder">
                                                <legend id="legendCoverSmall">
                                                    Serial Number
                                                </legend>


                                                <TextField
                                                    id="SerialNumber"
                                                    fullWidth
                                                    type="string"
                                                    style={{ marginBlock: '1rem' }}
                                                    // label="Serial Number"
                                                    //   disabled={submitStatus}
                                                    {...register("SerialNumber", {
                                                        required: "Please enter Serial Number",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("SerialNumber")
                                                                ? errors.SerialNumber.message
                                                                    ? errors.SerialNumber.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("SerialNumber")
                                                                ? errors.SerialNumber.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>


                                            </fieldset>
                                        </Grid>

                                        <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                            <fieldset id="fieldsetWithoutBorder">
                                                <legend id="legendCoverSmall">
                                                    Date
                                                </legend>


                                                <TextField
                                                    id="ReportDate"
                                                    style={{ marginBlock: '1rem' }}
                                                    fullWidth
                                                    type="Date"
                                                    InputLabelProps={{
                                                        shrink: true,
                                                    }}
                                                    InputProps={{
                                                        inputProps: {
                                                            max: new Date().toISOString().split("T")[0], // Set max date to today
                                                        },
                                                        // style: {
                                                        //     color: 'red',  // Change the color to your desired color
                                                        // },
                                                    }}
                                                    defaultValue={new Date().toISOString().split("T")[0]} // Set default value to today's date

                                                    //   disabled={submitStatus}
                                                    {...register("ReportDate", {
                                                        //  required: "Please enter BMIP Number X",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("ReportDate")
                                                                ? errors.ReportDate.message
                                                                    ? errors.ReportDate.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("ReportDate")
                                                                ? errors.ReportDate.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </fieldset>
                                        </Grid>

                                        <Grid item xs={12} lg={4} xl={4} md={4} sm={4}>

                                        </Grid>

                                    </Grid>

                                    {/* <br></br> */}

                                    <Grid container spacing={2} style={{ marginTop: "-3rem" }}>
                                        <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>

                                        </Grid>
                                        <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                            <fieldset id="fieldsetWithoutBorder">
                                                <legend id="legendCoverSmall">
                                                    Location
                                                </legend>


                                                <TextField
                                                    id="ItemLocation"
                                                    fullWidth
                                                    type="name"
                                                    style={{ marginBlock: '1rem' }}
                                                    // label="Location"
                                                    //   disabled={submitStatus}
                                                    {...register("ItemLocation", {
                                                        required: "Please enter Location",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("ItemLocation")
                                                                ? errors.ItemLocation.message
                                                                    ? errors.ItemLocation.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("ItemLocation")
                                                                ? errors.ItemLocation.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>


                                            </fieldset>
                                        </Grid>

                                        <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                            <fieldset id="fieldsetWithoutBorder">
                                                <legend id="legendCoverSmall">
                                                    Ship
                                                </legend>


                                                <TextField
                                                    id="ShipName"
                                                    fullWidth
                                                    type="name"
                                                    style={{ marginBlock: '1rem' }}
                                                    value={props.ShipName}


                                                    //   disabled={submitStatus}
                                                    {...register("ShipName", {
                                                        required: "Please enter Ship Name",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("ShipName")
                                                                ? errors.ShipName.message
                                                                    ? errors.ShipName.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("ShipName")
                                                                ? errors.ShipName.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </fieldset>
                                        </Grid>

                                        <Grid item xs={12} lg={4} xl={4} md={4} sm={4}>

                                        </Grid>

                                    </Grid>



                                    {/* <br></br> */}

                                    <Grid container spacing={2} style={{ marginTop: "-3rem" }}>

                                        <Grid item xs={12} lg={6} xl={6} md={6} sm={6}>
                                            <fieldset id="fieldsetWithoutBorder">
                                                <legend id="legendCoverSmall">
                                                    TM Tilt/CLA
                                                </legend>
                                                <Grid item xs={12} lg={10} xl={10} md={10} sm={10}>
                                                    <fieldset id="fieldsetWithoutBorder">
                                                        <legend id="legendCoverSmall">
                                                            X(°)
                                                        </legend>


                                                        <TextField
                                                            id="XCLA"
                                                            fullWidth
                                                            type="number"
                                                            style={{ marginBlock: '1rem' }}

                                                            inputProps={{ step: 0.01 }}
                                                            //   disabled={submitStatus}
                                                            {...register("XCLA", {
                                                                required: "Please enter X Value",
                                                            })}
                                                            helperText={
                                                                Object.keys(errors).length == 0
                                                                    ? " "
                                                                    : Object.keys(errors).includes("XCLA")
                                                                        ? errors.XCLA.message
                                                                            ? errors.XCLA.message
                                                                            : " "
                                                                        : " "
                                                            }
                                                            error={
                                                                Object.keys(errors).length == 0
                                                                    ? false
                                                                    : Object.keys(errors).includes("XCLA")
                                                                        ? errors.XCLA.message.length > 0
                                                                            ? true
                                                                            : false
                                                                        : false
                                                            }
                                                            required
                                                        >

                                                        </TextField>


                                                    </fieldset>
                                                </Grid>

                                                <Grid item xs={12} lg={10} xl={10} md={10} sm={10}>
                                                    <fieldset id="fieldsetWithoutBorder">
                                                        <legend id="legendCoverSmall">
                                                            Y(°)
                                                        </legend>
                                                        <TextField
                                                            id="YCLA"
                                                            fullWidth
                                                            type="number"
                                                            style={{ marginBlock: '1rem' }}

                                                            inputProps={{ step: 0.01 }}
                                                            //   disabled={submitStatus}
                                                            {...register("YCLA", {
                                                                required: "Please enter Y Value",
                                                            })}
                                                            helperText={
                                                                Object.keys(errors).length == 0
                                                                    ? " "
                                                                    : Object.keys(errors).includes("YCLA")
                                                                        ? errors.YCLA.message
                                                                            ? errors.YCLA.message
                                                                            : " "
                                                                        : " "
                                                            }
                                                            error={
                                                                Object.keys(errors).length == 0
                                                                    ? false
                                                                    : Object.keys(errors).includes("YCLA")
                                                                        ? errors.YCLA.message.length > 0
                                                                            ? true
                                                                            : false
                                                                        : false
                                                            }
                                                            required
                                                        >

                                                        </TextField>

                                                    </fieldset>
                                                </Grid>



                                                <Grid item xs={12} lg={10} xl={10} md={10} sm={10} style={{ marginTop: "-1rem" }}>

                                                    <fieldset id="fieldsetWithoutBorder">
                                                        <legend id="legendCoverSmall">
                                                            Z(°)
                                                        </legend>


                                                        <TextField
                                                            id="ZCLA"
                                                            fullWidth
                                                            type="number"
                                                            style={{ marginBlock: '1rem' }}

                                                            inputProps={{ step: 0.01 }}
                                                            //   disabled={submitStatus}
                                                            {...register("ZCLA", {
                                                                required: "Please enter Z Value",
                                                            })}
                                                            helperText={
                                                                Object.keys(errors).length == 0
                                                                    ? " "
                                                                    : Object.keys(errors).includes("ZCLA")
                                                                        ? errors.ZCLA.message
                                                                            ? errors.ZCLA.message
                                                                            : " "
                                                                        : " "
                                                            }
                                                            error={
                                                                Object.keys(errors).length == 0
                                                                    ? false
                                                                    : Object.keys(errors).includes("ZCLA")
                                                                        ? errors.ZCLA.message.length > 0
                                                                            ? true
                                                                            : false
                                                                        : false
                                                            }
                                                            required
                                                        >

                                                        </TextField>


                                                    </fieldset>
                                                </Grid>

                                            </fieldset>
                                        </Grid>



                                        <Grid item xs={12} lg={6} xl={6} md={6} sm={6}>

                                            <fieldset id="fieldsetWithoutBorder">
                                                <legend id="legendCoverSmall">
                                                    Elevation Offset
                                                </legend>

                                                <Grid item xs={12} lg={10} xl={10} md={10} sm={10}>
                                                    <fieldset id="fieldsetWithoutBorder">
                                                        <legend id="legendCoverSmall">
                                                            O(°)
                                                        </legend>


                                                        <TextField
                                                            id="OElevation"
                                                            fullWidth
                                                            type="number"
                                                            style={{ marginBlock: '1rem' }}

                                                            inputProps={{ step: 0.01 }}
                                                            //   disabled={submitStatus}
                                                            {...register("OElevation", {
                                                                required: "Please enter O Value",
                                                            })}
                                                            helperText={
                                                                Object.keys(errors).length == 0
                                                                    ? " "
                                                                    : Object.keys(errors).includes("OElevation")
                                                                        ? errors.OElevation.message
                                                                            ? errors.OElevation.message
                                                                            : " "
                                                                        : " "
                                                            }
                                                            error={
                                                                Object.keys(errors).length == 0
                                                                    ? false
                                                                    : Object.keys(errors).includes("OElevation")
                                                                        ? errors.OElevation.message.length > 0
                                                                            ? true
                                                                            : false
                                                                        : false
                                                            }
                                                            required
                                                        >

                                                        </TextField>


                                                    </fieldset>
                                                </Grid>
                                            </fieldset>


                                            <fieldset id="fieldsetWithoutBorder" style={{ marginTop: "-1rem" }}>
                                                <legend id="legendCoverSmall">
                                                    Bench Mark Position
                                                </legend>

                                                <Grid item xs={12} lg={10} xl={10} md={10} sm={10}>
                                                    <fieldset id="fieldsetWithoutBorder">
                                                        <legend id="legendCoverSmall">
                                                            Training(°)
                                                        </legend>


                                                        <TextField
                                                            id="BTraining"
                                                            fullWidth
                                                            type="number"
                                                            style={{ marginBlock: '1rem' }}

                                                            inputProps={{ step: 0.01 }}
                                                            //   disabled={submitStatus}
                                                            {...register("BTraining", {
                                                                required: "Please enter Training Value",
                                                            })}
                                                            helperText={
                                                                Object.keys(errors).length == 0
                                                                    ? " "
                                                                    : Object.keys(errors).includes("BTraining")
                                                                        ? errors.BTraining.message
                                                                            ? errors.BTraining.message
                                                                            : " "
                                                                        : " "
                                                            }
                                                            error={
                                                                Object.keys(errors).length == 0
                                                                    ? false
                                                                    : Object.keys(errors).includes("BTraining")
                                                                        ? errors.BTraining.message.length > 0
                                                                            ? true
                                                                            : false
                                                                        : false
                                                            }
                                                            required
                                                        >

                                                        </TextField>

                                                    </fieldset>
                                                </Grid>



                                                <Grid item xs={12} lg={10} xl={10} md={10} sm={10} style={{ marginTop: "-1rem" }}>

                                                    <fieldset id="fieldsetWithoutBorder">
                                                        <legend id="legendCoverSmall">
                                                            Elevation(°)
                                                        </legend>


                                                        <TextField
                                                            id="BElevation"
                                                            fullWidth
                                                            type="number"
                                                            style={{ marginBlock: '1rem' }}

                                                            inputProps={{ step: 0.01 }}
                                                            //   disabled={submitStatus}
                                                            {...register("BElevation", {
                                                                required: "Please enter Elevation Value",
                                                            })}
                                                            helperText={
                                                                Object.keys(errors).length == 0
                                                                    ? " "
                                                                    : Object.keys(errors).includes("BElevation")
                                                                        ? errors.BElevation.message
                                                                            ? errors.BElevation.message
                                                                            : " "
                                                                        : " "
                                                            }
                                                            error={
                                                                Object.keys(errors).length == 0
                                                                    ? false
                                                                    : Object.keys(errors).includes("BElevation")
                                                                        ? errors.BElevation.message.length > 0
                                                                            ? true
                                                                            : false
                                                                        : false
                                                            }
                                                            required
                                                        >

                                                        </TextField>


                                                    </fieldset>
                                                </Grid>

                                            </fieldset>
                                        </Grid>


                                    </Grid>



                                    <Grid>
                                        <Button style={{ color: "white", width: "2rem", height: "2rem", marginBottom: "1rem" }} type="submit">

                                            {/* <img src="/Icons/save1.png" alt="hi" style={{ width: '50px', height: '50px',backgroundColor:'green' }} /> */}
                                            <TaskAltIcon style={{ width: '40px', height: '40px', backgroundColor: 'green' }} ></TaskAltIcon>
                                        </Button>
                                    </Grid>
                                </Container>

                            </form>



                            {formData != null && (
                                <>
                                    <OpenPDFComponent formData={formData}></OpenPDFComponent>
                                </>

                            )
                            }
                        </fieldset>


                    </>
                )}



            </center>




        </>
    )
}

function OpenPDFComponent(props) {


    const [Dopen, setDopen] = useState(false)
    const [PDf, setPDf] = useState([]);

    function openPdf() {

        console.log("OpenPDF", props.formData.SensorName)
        getPDF(props.formData)
        setDopen(true);


    }

    function handleCloseDialog() {
        setDopen(false);
    }

    const getPDF = async (data) => {
        // console.log("data in PDF", data);

        // Create a new PDFDocument
        const pdfDoc = await PDFDocument.create();

        const page = pdfDoc.addPage([500, 750]);

        const form = pdfDoc.getForm();


        // page.setFont(font);
        page.drawText("TILT MEASUREMENT REPORT", { x: 140, y: 700, size: 14, color: rgb(0, 0, 0), });
        page.drawText("(" + props.formData.SensorName + ")", {
            x: 230 - props.formData.SensorName.length,
            y: 680,
            size: 12,
            color: rgb(0, 0, 1),

        });

        page.drawText("----------------------------------------------------------------", { x: 140, y: 663, size: 14, color: rgb(0, 0, 1), });

        let offet = 60
        let XStart1 = 140


        let XStart2 = 270

        page.drawText("Serial No:", { x: XStart1, y: 640, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.SerialNumber, { x: offet + XStart1, y: 640, size: 10, color: rgb(0, 0, 0) });


        page.drawText("Date:", { x: XStart2, y: 640, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.ReportDate, { x: offet + XStart2, y: 640, size: 10, color: rgb(0, 0, 0) });

        page.drawText("Location:", { x: XStart1, y: 610, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.ItemLocation, { x: offet + XStart1, y: 610, size: 10, color: rgb(0, 0, 0) });


        page.drawText("Ship:", { x: XStart2, y: 610, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.ShipName, { x: offet + XStart2, y: 610, size: 10, color: rgb(0, 0, 0) });



        page.drawText("--------------------TM Tilt/CLA------------------------------------------------------", { x: 140, y: 590, size: 10, color: rgb(0, 0, 0), });

        page.drawText("X(°):", { x: XStart1, y: 570, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.XCLA, { x: offet + XStart1, y: 570, size: 10, color: rgb(0, 0, 0) });

        page.drawText("Y(°):", { x: XStart1, y: 550, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.YCLA, { x: offet + XStart1, y: 550, size: 10, color: rgb(0, 0, 0) });

        page.drawText("Z(°):", { x: XStart1, y: 530, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.ZCLA, { x: offet + XStart1, y: 530, size: 10, color: rgb(0, 0, 0) });

        page.drawText("--------------------Elevation Offset-------------------------------------------------", { x: 140, y: 510, size: 10, color: rgb(0, 0, 0), });

        page.drawText("O(°):", { x: XStart1, y: 490, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.OElevation, { x: offet + XStart1, y: 490, size: 10, color: rgb(0, 0, 0) });

        page.drawText("--------------------Bench Mark Position-------------------------------------------", { x: 140, y: 470, size: 10, color: rgb(0, 0, 0), });

        page.drawText("Training(°):", { x: XStart1, y: 450, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.BTraining, { x: offet + XStart1, y: 450, size: 10, color: rgb(0, 0, 0) });

        page.drawText("Elevation(°):", { x: XStart1, y: 430, size: 10, color: rgb(0, 0, 1) });
        page.drawText(props.formData.BElevation, { x: offet + XStart1, y: 430, size: 10, color: rgb(0, 0, 0) });





        page.drawText("Report is generated by " + props.formData.OperatorName + "(" + props.formData.OperatorId + ")", { x: 10, y: 400, size: 10, color: rgb(1, 0, 1) });









        // Serialize the PDFDocument to bytes (a Uint8Array)
        const pdfBytes = await pdfDoc.save();

        // setPDf(pdfBytes)

        const bytes = new Uint8Array(pdfBytes);
        const blob = new Blob([bytes], { type: "application/pdf" });
        const docUrl = URL.createObjectURL(blob);
        setPDf(docUrl);
    };



    return (
        <>

            <Button onClick={openPdf}><img src="/Icons/pdf.png" alt="hi" style={{ width: '50px', height: '50px' }} /></Button>

            <Dialog
                open={Dopen}
                fullScreen

                onClose={handleCloseDialog}
            >
                <DialogContent style={{ paddingBottom: "5rem" }}>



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

                        <h6 style={{ fontSize: "18px", color: "blanchedalmond" }}>
                            Tilt Measurement Report For:{" "}{props.formData.SensorName}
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


                </DialogContent>
                <div style={{ height: "90vh" }} id={props.id}>
                    <object width="100%" height="100%" data={PDf}>
                        <param name="Muted" value="false"></param>
                    </object>

                </div>
            </Dialog>

        </>

    );
}
