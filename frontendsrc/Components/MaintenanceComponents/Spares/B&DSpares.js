import React, { useState } from "react";
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import axios from 'axios';
import { Button, Card, Container, DialogContentText, Grid, TextField, Typography } from '@mui/material';
import { MAINTDATADEFAULT } from '../PeriodicMaintenance/HistoryPageData';
import Dialog from '@mui/material/Dialog';
import { useForm, Controller } from 'react-hook-form';
import { experimentalStyled as styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { SPARESPAGEDEFAULTDATA } from './SparesPageDefaultData';
import { useDispatch, useSelector } from "react-redux";

import jsPDF from 'jspdf';
import 'jspdf-autotable';


// const baseURL = "http://192.168.0.150:8081/GetSparesBD";
//const baseURL = "http://192.168.0.20:8081/GetSparesBD";

function BandDSpares() {
    const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
    var API2='/GetSparesBD';
    //var baseURL = "http://192.168.0.20:8081"+API2

    var baseURL = "http://127.0.0.1:8081"+API2
  
    if(configDetails!=undefined)
    {
  
      if(configDetails.project[0].ServerIP!=undefined ) 
      {
    
       
        if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
        {
  
            baseURL=configDetails.project[0].ServerIP[0].NodeServerIP+API2
          // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
          // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
        }
    
  
      }
    
    }

    const [SparesData, SetSparesData] = React.useState([])
    const [SparesDefaultData, SetSparesDefaultData] = React.useState([])
    const [dialogdata, setdialogData] = React.useState([])
    const [BidName, SetBidName] = React.useState("TCC");
    const [Dopen, setDOpen] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const [Copen, setCOpen] = React.useState(false);
    const [Ropen, setROpen] = React.useState(false);
    const [Topen, setTOpen] = React.useState(false);
    const [Popen, setPOpen] = React.useState(false);
    const [Eopen, setEOpen] = React.useState(false);
    const [groupedData, setGroupedData] = useState({});

    React.useEffect(() => {
        axios.get(baseURL).then((response) => {
            SetSparesData(response.data.data);
            GroupByData(response.data.data)
            

        }).catch((err) => {
            SetSparesData(SPARESPAGEDEFAULTDATA)
            GroupByData(SPARESPAGEDEFAULTDATA)

        })
        
    }, [])



    function GroupByData(grpData) {

        const grouped = grpData.reduce((result, item) => {
            const partNumber = item.PartNumber.trim();
            if (!result[partNumber]) {
                result[partNumber] = {
                    totalQty: 0,
                    serialNumbers: [],
                    description: item.Description,
                    PartNumber: item.PartNumber,

                    QtyLandedForRepair: item.QtyLandedForRepair,
                    StorageLocation: item.StorageLocation,
                    RunningHrs: item.RunningHrs,
                    MTBF: item.MTBF,
                    Remarks: item.Remarks
                    // ... Other relevant properties you want to display once
                };
            }
            result[partNumber].totalQty += parseInt(item.QtyBD, 10);
            if (!result[partNumber].serialNumbers.includes(item.SerialNumber)) {
                result[partNumber].serialNumbers.push(item.SerialNumber);
            }
            return result;
        }, {});
        setGroupedData(grouped);
        // console.log("groupedgroupedgrouped", grouped)

        // Object.keys(groupedData).map(partNumber => (


        //     console.log("part number",groupedData[partNumber].MTBF)
        // ))

    }

    // Add Obs
    const handleClick = () => {

        setDOpen(true);
    };

    //  to close Obs
    const handleCloseDialog = () => {
        setDOpen(false);
    };

    // when we click on table
    const ontableclick = (event) => {
        const filtered = SparesData.filter(item => {
            // console.log("WeeklyPageDataDisplay dialog",item)
            return (item.ID === event.target.parentNode.id);

        });

        setdialogData(filtered)
    }
    // when we click on cabinet to close
    const handleCloseDialog1 = () => {
        setOpen(false);
    };

    // when we click on cabinet to open
    const handleClick1 = (event) => {

        setOpen(true);
    };


    return (
        <div style={{paddingLeft:"2.0rem" ,paddingRight:"1.0rem" }}>
            <hr></hr>


            {/* <h1 style={{ textAlign: "center", backgroundColor:"midnightblue" ,color:'white'}}>B&D Spares</h1> */}
            {/* <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>B&D Spares</h2> */}
            {/* <TableContainer component={Paper} style={{ paddingTop: 20 }}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table" > */}

            <TableContainer component={Paper} style={{ paddingTop: 10, height: 600 }}>
                <Table sx={{ minWidth: 650, height: 'max-content' }} aria-label="simple table" >

                    <TableHead >

                        {/* <TableCell style={{ fontWeight: "bolder" ,fontSize:'16px' }}>ID</TableCell> */}
                        {/* <TableCell style={{ fontWeight: "bolder" }} align="left">Cabinet</TableCell> */}
                        <TableCell style={{ fontWeight: "bolder" ,fontSize:'15px' }} align="left">Serial Number</TableCell>
                        <TableCell style={{ fontWeight: "bolder" ,fontSize:'15px' }} align="left">BEL Part Number</TableCell>
                        <TableCell style={{ fontWeight: "bolder" ,fontSize:'15px' }} align="left">Description</TableCell>
                        <TableCell style={{ fontWeight: "bolder" ,fontSize:'15px' }} align="left">Quantity BD</TableCell>
                        <TableCell style={{ fontWeight: "bolder" ,fontSize:'15px' }} align="left">Running Hours</TableCell>
                        {/* <TableCell style={{ fontWeight: "bolder" ,fontSize:'15px' }} align="left">MTBF(Hrs)</TableCell> */}

                    </TableHead>
                    <TableBody>

                        {Object.keys(groupedData).map((partNumber, index) => (
                            <>
                                <TableRow>
                                    {/* <TableCell align="left" style={{fontSize:'18px'}} >{index + 1}</TableCell> */}



                                    <TableCell  align="left" style={{ color: "blue" ,fontSize:'14px' }} >{groupedData[partNumber].serialNumbers.join(', ')}</TableCell>
                                    <TableCell style={{ color: "black", width: '11rem' ,fontSize:'14px' }}  align="left">{partNumber}</TableCell>
                                    <TableCell  align="left" style={{fontSize:'14px' }} >{groupedData[partNumber].description}</TableCell>
                                    <TableCell  align="center" style={{fontSize:'14px' }} >{groupedData[partNumber].totalQty}</TableCell>
                                    <TableCell  align="center" style={{fontSize:'14px' }} >{groupedData[partNumber].RunningHrs}</TableCell>
                                    {/* <TableCell  align="center" style={{fontSize:'14px' }} >{groupedData[partNumber].MTBF}</TableCell> */}
                                </TableRow>


                            </>

                        ))}

                    </TableBody>


                </Table>
            </TableContainer>

            {/* <div style={{ textAlign: "right" }}>
                <Button style={{ textTransform: "none",textAlign:"right",justifyContent:"flex-end" }} onClick={handleClick}>Add B&D</Button>
            </div> */}

            {/* Dialog will open when i click on Add OBS Button */}
            <Dialog
                open={Dopen}
                onClose={handleCloseDialog}
                maxWidth
                style={{ paddingLeft: '25rem' }}
            >
                <DialogContentText>
                    <div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}> B&D Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>
                </DialogContentText>


                <BDSparesDataForm></BDSparesDataForm>

            </Dialog>
            {/* This dialog will display when i click on cabinet */}

            <Dialog
                open={open}
                onClose={handleCloseDialog1}
                fullScreen
            >
                <DialogContentText>
                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}> OBS Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog1} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>



                </DialogContentText>
                <DialogContentText>

                    <TableContainer component={Paper} style={{ paddingTop: 20 }}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table" >

                            <TableHead >

                                {/* <TableCell style={{ fontWeight: "bolder" }}>ID</TableCell> */}
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Cabinet</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Serial Number</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left"> BEL Part Number</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Description</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Quantity Own Ship</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Quantity Landed For Repair</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Storage Location</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Running Hours</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">MTBF(Hrs)</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Deployed Date</TableCell>
                                <TableCell style={{ fontWeight: "bolder" }} align="left">Last Repair Date</TableCell>

                            </TableHead>
                            <TableBody>
                                {dialogdata[0] != undefined && (
                                    <>

                                        {/* {dialogdata.map((item, index) => (

                                    <> */}
                                        <TableRow>
                                            {/* <TableCell  style={{}}>{index + 1}</TableCell> */}
                                            <TableCell style={{}}>{dialogdata[0].Cabinet}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].SerialNumber}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].PartNumber}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].Description}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].QtyOwnShip}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].QtyLandedForRepair}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].StorageLocation}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].RunningHrs}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].MTBF}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].DeployedDate}</TableCell>
                                            <TableCell style={{}}>{dialogdata[0].LastRepairDate}</TableCell>

                                        </TableRow>


                                    </>


                                    // )}
                                    // </>
                                )}


                            </TableBody>


                        </Table>
                    </TableContainer>
                </DialogContentText>
            </Dialog>


        </div>
    )

}



const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


function BDSparesDataForm() {
    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());
    const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
    var API2='/GetSparesBD';
    //var baseURL = "http://192.168.0.20:8081"+API2

    var baseURL = "http://127.0.0.1:8081"+API2
  
    if(configDetails!=undefined)
    {
  
      if(configDetails.project[0].ServerIP!=undefined ) 
      {
    
       
        if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
        {
  
            baseURL=configDetails.project[0].ServerIP[0].NodeServerIP+API2
          // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
          // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
        }
    
  
      }
    
    }
    const handleDateChange = (date) => {
        setStartDate(date);
        return date;
    };



    const onSubmit = async (data) => {


        const dateC = new Date(data['DeployedDate']);
        const formattedDate = dateC.toLocaleDateString("en-US", {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric'
        });


        data['DeployedDate'] = formattedDate




        const dateL = new Date(data['LastRepairDate']);
        const formattedDate2 = dateL.toLocaleDateString("en-US", {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric'
        });


        data['LastRepairDate'] = formattedDate2


        // console.log("after changing    fdsgfsgfdgdgdgd", data)

        axios.post(baseURL, data)
            .then((response) => {
                // console.log(response);

            })
            .then((data) => {
                // console.log(data);
                alert("Updated Sucessfully");
            })
            .catch((error) => {
                // console.log(error);
                alert(" Not Updated Sucessfully,Error");
            })
    };

    return (
        <>
            <Container>
                <form onSubmit={handleSubmit(onSubmit)} style={{ paddingTop: "1rem", }}>
                    <center>
                        <Box sx={{ flexGrow: 1, borderColor: "red" }} >

                            <Grid container spacing={2}>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Cabinet Name</Typography>
                                    <TextField

                                        name="Cabinet"
                                        {...register('Cabinet', {



                                            required: "Please Enter Cabinet Name",
                                            pattern: {
                                                value: /^[A-Z]*$/,
                                                message: "Only Capital letter are allowed"

                                            }


                                        })}
                                        size="small"
                                        InputProps={{
                                            inputProps: {

                                                style: { textTransform: 'uppercase' },
                                            },
                                        }}



                                        style={{ backgroundColor: "lightyellow", }}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("Cabinet")
                                                    ? errors.Cabinet.message
                                                        ? errors.Cabinet.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("Cabinet")
                                                    ? errors.Cabinet.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }



                                    />


                                </Grid>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Serial Number</Typography>
                                    <TextField
                                        style={{ backgroundColor: "lightyellow" }}
                                        name="SerialNumber"
                                        size="small"
                                        {...register('SerialNumber', {
                                            required: true,
                                            pattern: {
                                                value: /^[a-zA-Z0-9]*$/i,
                                                message: "Only Alphanumeric are allowed"

                                            }

                                        })}
                                        InputProps={{
                                            inputProps: {

                                                style: { textTransform: 'uppercase' },
                                            },
                                        }}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("SerialNumber")
                                                    ? errors.SerialNumber.message
                                                        ? errors.SerialNumber.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("SerialNumber")
                                                    ? errors.SerialNumber.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }

                                    />


                                </Grid>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}> BEL Part Number</Typography>
                                    <TextField
                                        style={{ backgroundColor: "lightyellow" }}
                                        name="PartNumber"
                                        size="small"

                                        InputProps={{
                                            inputProps: {

                                                style: { textTransform: 'uppercase' },
                                            },
                                        }}

                                        {...register('PartNumber', {
                                            required: true,

                                            pattern: {
                                                value: /^[A-Za-z0-9]{11}$/i,
                                                message: "Only 11  Alphanumeric are allowed"

                                            }

                                        })}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("PartNumber")
                                                    ? errors.PartNumber.message
                                                        ? errors.PartNumber.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("PartNumber")
                                                    ? errors.PartNumber.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }

                                    />


                                </Grid>

                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Description</Typography>
                                    <TextField

                                        name="Description"
                                        {...register('Description', {



                                            required: "true",


                                        })}
                                        size="small"




                                        style={{ backgroundColor: "lightyellow", }}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("Description")
                                                    ? errors.Description.message
                                                        ? errors.Description.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("Description")
                                                    ? errors.Description.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }


                                    />


                                </Grid>



                            </Grid>
                            <Grid container spacing={2} style={{ paddingTop: "2rem" }}>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Quantity Own Ship</Typography>
                                    <TextField
                                        style={{ backgroundColor: "lightyellow" }}

                                        name="QtyOwnShip"
                                        size="small"

                                        {...register('QtyOwnShip', {
                                            required: true,

                                            pattern: {
                                                value: /^[0-9]*$/,
                                                message: "Only  digits are allowed"

                                            }

                                        })}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("QtyOwnShip")
                                                    ? errors.QtyOwnShip.message
                                                        ? errors.QtyOwnShip.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("QtyOwnShip")
                                                    ? errors.QtyOwnShip.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }

                                    />


                                </Grid>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Quantity Landed Repair</Typography>
                                    <TextField

                                        style={{ backgroundColor: "lightyellow" }}

                                        name="QtyLandedForRepair"
                                        size="small"


                                        {...register('QtyLandedForRepair', {
                                            required: true,

                                            pattern: {
                                                value: /^[0-9]*$/i,
                                                message: "Only  digits are allowed"

                                            }

                                        })}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("QtyLandedForRepair")
                                                    ? errors.QtyLandedForRepair.message
                                                        ? errors.QtyLandedForRepair.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("QtyLandedForRepair")
                                                    ? errors.QtyLandedForRepair.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }


                                    />


                                </Grid>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>
                                    <Typography style={{ color: "blue" }}>Storage Location</Typography>
                                    <TextField
                                        style={{ backgroundColor: "lightyellow" }}
                                        size="small"
                                        name="StorageLocation"
                                        {...register('StorageLocation', {



                                            required: "Please Enter Storage Location Name",
                                            pattern: {
                                                value: "(?=.*[A-Z])(?=.*\d)(?=.*[A-Z])",
                                                message: "Please enter Storage Location",

                                            }


                                        })}
                                        InputProps={{
                                            inputProps: {

                                                style: { textTransform: 'uppercase' },
                                            },
                                        }}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("StorageLocation")
                                                    ? errors.StorageLocation.message
                                                        ? errors.StorageLocation.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("StorageLocation")
                                                    ? errors.StorageLocation.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }

                                    />
                                </Grid>

                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Running hours</Typography>
                                    <TextField

                                        name="RunningHrs"
                                        size="small"
                                        style={{ backgroundColor: "lightyellow" }}



                                        {...register('RunningHrs', {



                                            required: true,
                                            pattern: {
                                                value: /^[0-9]*$/,
                                                message: "Only digits are allowed"

                                            }


                                        })}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("RunningHrs")
                                                    ? errors.RunningHrs.message
                                                        ? errors.RunningHrs.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("RunningHrs")
                                                    ? errors.RunningHrs.message.length > 0
                                                        ? true
                                                        : false
                                                    : false
                                        }

                                    />


                                </Grid>
                            </Grid>
                            <Grid container spacing={2} style={{ paddingTop: "2rem" }}>
                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>MTBF(Hrs)</Typography>
                                    <TextField
                                        style={{ backgroundColor: "lightyellow" }}
                                        name="MTBF"
                                        size="small"


                                        {...register('MTBF', {
                                            required: true,

                                            pattern: {
                                                value: "(/^[0-9]{1,})?(\.)?([0-9]{1,}?$/)",
                                                message: "Only  digits are allowed"

                                            }

                                        })}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("MTBF")
                                                    ? errors.MTBF.message
                                                        ? errors.MTBF.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("MTBF")
                                                    ? errors.MTBF.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }

                                    />


                                </Grid>


                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Deployed Date</Typography>


                                    <Controller
                                        name="DeployedDate"

                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field }) => (



                                            <DatePicker
                                                placeholderText='Select date'
                                                style={{ backgroundColor: "yellow", color: "lightyellow" }}
                                                onChange={(date) => {


                                                    field.onChange(date)
                                                }}
                                                selected={field.value}
                                                maxDate={startDate}
                                                dateFormat="MM/dd/yyyy"
                                            />

                                        )}
                                    />

                                </Grid>

                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Last Repair Date</Typography>

                                    <Controller
                                        name="LastRepairDate"

                                        control={control}
                                        rules={{ required: true }}
                                        render={({ field }) => (



                                            <DatePicker
                                                placeholderText='Select date'
                                                style={{ backgroundColor: "yellow", color: "lightyellow" }}
                                                onChange={(date) => {


                                                    field.onChange(date)
                                                }}
                                                selected={field.value}
                                                maxDate={startDate}
                                                dateFormat="MM/dd/yyyy"
                                            />

                                        )}
                                    />




                                </Grid>

                                <Grid item xs={12} md={3} style={{
                                    backgroundColor: "#faebefff",
                                    "paddingRight": "0.5rem",
                                    "paddingLeft": "0.5rem",
                                    "paddingBottom": "0.5rem",
                                    "paddingTop": "0.5rem"

                                }}>


                                    <Typography style={{ color: "blue" }}>Remarks</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-z]*$/i,
                                                message: "Only Alphabet are allowed"

                                            }


                                        })}
                                        size="small"
                                        InputProps={{
                                            inputProps: {

                                                style: { textTransform: 'uppercase' },
                                            },
                                        }}



                                        style={{ backgroundColor: "lightyellow", }}
                                        helperText={
                                            Object.keys(errors).length === 0
                                                ? ""
                                                : Object.keys(errors).includes("Remarks")
                                                    ? errors.Remarks.message
                                                        ? errors.Remarks.message
                                                        : ""
                                                    : ""
                                        }
                                        error={
                                            Object.keys(errors).length === 0
                                                ? false
                                                : Object.keys(errors).includes("Remarks")
                                                    ? errors.Remarks.message.length > 0
                                                        ? true
                                                        : false
                                                    : false

                                        }

                                    />
                                </Grid>
                            </Grid>
                        </Box>
                    </center>
                    <div style={{ textAlign: "center", paddingBottom: "1rem", paddingTop: "1rem" }}>
                        <Button type="submit" style={{ color: "white", backgroundColor: "#107050" }}>Submit</Button>
                    </div>
                </form>
            </Container>


        </>
    );
}
export default BandDSpares;




