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
import dayjs from 'dayjs';
import { SPARESPAGEDEFAULTDATA } from './SparesPageDefaultData';
import  ArrowBackIcon  from '@mui/icons-material/ArrowBack';
// const baseURL = "http://192.168.0.20:8081/GetSpares";


function SparesManagement() {
    const [SparesData, SetSparesData] = React.useState([])
    const [SparesDefaultData, SetSparesDefaultData] = React.useState([])
    const [dialogdata, setdialogData] = React.useState([])
    const [BidName, SetBidName] = React.useState("TCC");
    const [Dopen, setDOpen] = React.useState(false);
    const [open, setOpen] = React.useState(false);
    const [Copen,setCOpen] = React.useState(false);
    const [Ropen,setROpen] = React.useState(false);
    const [ Topen,setTOpen] = React.useState(false);
    const [Popen,setPOpen] = React.useState(false);
    const [Eopen,setEOpen]  = React.useState(false);
    var API2='/GetSparesOBS';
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
    React.useEffect(() => {
        axios.get(baseURL).then((response) => {
            SetSparesData(response.data.data);
            // console.log("HISTORYPAGEDATA", response.data.data)


        }).catch((err) => {
            SetSparesData(SPARESPAGEDEFAULTDATA)
            // console.log("Default data Set")
        })



    }, [])


    function backtoHome() {
        window.location.href = "/"
    }

// to Add Consumables
    const handleClick2 = () => {

        setCOpen(true);
    };
// to Add Routine
    const handleClick3 = () => {

        setROpen(true);
    };
 // to Add Tools
        const handleClick4 = () => {

            setTOpen(true);
        };
    
// to Add Parameter
         const handleClick5 = () => {

            setPOpen(true);
        };

 // to Add ESI
        const handleClick6 = () => {

            setEOpen(true);
        };

// to close Consumables
    const handleCloseDialog2 = () => {
        setCOpen(false);
    };

// to close Routine
    const handleCloseDialog3 = () => {
        setROpen(false);
    };
// to close Tools
    const handleCloseDialog4 = () => {
        setTOpen(false);
    };
// to close Parameter
const handleCloseDialog5 = () => {
    setPOpen(false);
};

// to close ESI
const handleCloseDialog6 = () => {
    setEOpen(false);
};
// when we click on cabinet to close
    const handleCloseDialog1 = () => {
        setOpen(false);
    };

// when we click on cabinet to open
    const handleClick1 = (event) => {

        setOpen(true);
    };
// when we click on table
    const ontableclick = (event) => {
        const filtered = SparesData.filter(item => {
            // console.log("WeeklyPageDataDisplay dialog",item)
            return (item.ID === event.target.parentNode.id);

        });

        setdialogData(filtered)
    }



    return (
        <>
            <hr></hr>

            <h1 style={{ textAlign: "center", backgroundColor: "midnightblue" ,color:'white' }}> OB Spares </h1>

            <TableContainer component={Paper} style={{ paddingTop: 20 }}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table" >

                    <TableHead >

                        <TableCell style={{ fontWeight: "bolder" }}>ID</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Cabinet</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Serial Number</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">BEL Part Number</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Description</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Quantity Own Ship</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Quantity Landed For Repair</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Storage Location</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">Running Hours</TableCell>
                        <TableCell style={{ fontWeight: "bolder" }} align="left">MTBF</TableCell>

                    </TableHead>
                    <TableBody>


                        {SparesData != undefined && (
                            <>


                                {SparesData.map((item, index) => (

                                    <>
                                        <TableRow onClick={ontableclick}
                                            key={item.ID}

                                            id={item.ID}
                                            sx={{ '&:last-child td, &:last-child th': { border: '' } }}


                                        >
                                            <TableCell key={item} style={{}}>{index + 1}</TableCell>
                                            <TableCell key={item.Cabinet} onClick={handleClick1} style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}>{item.Cabinet}</TableCell>
                                            <TableCell key={item} style={{}}>{item.SerialNumber}</TableCell>
                                            <TableCell key={item} style={{}}>{item.PartNumber}</TableCell>
                                            <TableCell key={item} style={{}}>{item.Description}</TableCell>
                                            <TableCell key={item} style={{}}>{item.QtyOwnShip}</TableCell>
                                            <TableCell key={item} style={{}}>{item.QtyLandedForRepair}</TableCell>
                                            <TableCell key={item} style={{}}>{item.StorageLocation}</TableCell>
                                            <TableCell key={item} style={{}}>{item.RunningHrs}</TableCell>
                                            <TableCell key={item} style={{}}>{item.MTBF}</TableCell>

                                        </TableRow>


                                    </>


                                ))}

                            </>
                        )}

                    </TableBody>


                </Table>
            </TableContainer>
            <div style={{ textAlign: "end", paddingRight: "1rem" }}>
          
                <Button style={{ textTransform: "none" }} onClick={handleClick2}>Add Consumables</Button>
                <Button style={{ textTransform: "none" }} onClick={handleClick3}>Add Routine</Button>
                <Button style={{ textTransform: "none" }} onClick={handleClick4}>Add Tools</Button>
                <Button style={{ textTransform: "none" }} onClick={handleClick5}>Add Parameter Checks</Button>
                <Button style={{ textTransform: "none" }} onClick={handleClick6}>Add ESI </Button>
            </div>
            <div style={{ textAlign: "center", paddingTop: "2rem" }}>
                {/* <Button style={{ color: "black", backgroundColor: "tomato", alignItems: "center" }} onClick={backtoHome}>BACK TO HOME</Button> */}
                <Button
                                  style={{
                                    backgroundColor: "tomato",
                                    color: "white",
                                    textTransform:'none'
                                  }}
                                  onClick={backtoHome}
                                >
                                  <ArrowBackIcon></ArrowBackIcon>
                                  
                                </Button>
                
            </div>
            

            {/* Dialog will open when i click on Add Consumable */}
            <Dialog
                open={Copen}
                onClose={handleCloseDialog2}
                maxWidth
            >
                <DialogContentText>
                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}> Consumables Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog2} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>



                </DialogContentText>


               <Consumables></Consumables>

            </Dialog>

            {/* Dialog will open when i click on Add Routine */}
            <Dialog
                open={Ropen}
                onClose={handleCloseDialog3}
                maxWidth
            >
                <DialogContentText>
                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}>Routine Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog3} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>



                </DialogContentText>

                <Routine></Routine>



            </Dialog>
              {/* Dialog will open when i click on Add Tools */}
              <Dialog
                open={Topen}
                onClose={handleCloseDialog4}
                maxWidth
            >
                <DialogContentText>
                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}> Tools Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog4} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>



                </DialogContentText>
                <Tools></Tools>



            </Dialog>

              {/* Dialog will open when i click on Add Parameter Checks */}
              <Dialog
                open={Popen}
                onClose={handleCloseDialog5}
                maxWidth
            >
                <DialogContentText>
                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}> Parameters Checks Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog5} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>



                </DialogContentText>
                <ParameterCheck></ParameterCheck>



            </Dialog>

              {/* Dialog will open when i click on Add ESI */}
              <Dialog
                open={Eopen}
                onClose={handleCloseDialog6}
                maxWidth
            >
                <DialogContentText>
                    < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
                        <div>
                        </div>
                        <div>
                            <h4 style={{ color: 'white', textAlign: "center" }}>ESI Page</h4>
                        </div>
                        <div style={{ textAlign: "right", color: 'white' }}>
                            <Button onClick={handleCloseDialog6} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
                        </div>

                    </div>

                    <div style={{ paddingTop: "1rem" }}>

                    </div>



                </DialogContentText>
                <ESI></ESI>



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
                                <TableCell style={{ fontWeight: "bolder" }} align="left">MTBF</TableCell>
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

        </>
    )

}
export default SparesManagement;


const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


function OBSSparesDataForm() {
    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());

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


                                    <Typography style={{ color: "blue" }}>MTBF</Typography>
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

function Consumables(){

    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());

    const handleDateChange = (date) => {
        setStartDate(date);
        return date;
    };



    const onSubmit = async (data) => {
        // console.log("after changing    fdsgfsgfdgdgdgd", data)

        // axios.post(baseURL, data)
        //     .then((response) => {
        //         console.log(response);

        //     })
        //     .then((data) => {
        //         console.log(data);
        //         alert("Updated Sucessfully");
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         alert(" Not Updated Sucessfully,Error");
        //     })




    };

    return(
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



            </Grid>
            <Grid container spacing={2} style={{ paddingTop: "2rem" }}>
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                              <Typography style={{ color: "blue" }}>Auth Qty</Typography>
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

                <Typography style={{ color: "blue" }}>Qty Head</Typography>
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
    )
}
function Routine(){

    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());

    const handleDateChange = (date) => {
        setStartDate(date);
        return date;
    };



    const onSubmit = async (data) => {
        // console.log("after changing    fdsgfsgfdgdgdgd", data)

        // axios.post(baseURL, data)
        //     .then((response) => {
        //         console.log(response);

        //     })
        //     .then((data) => {
        //         console.log(data);
        //         alert("Updated Sucessfully");
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         alert(" Not Updated Sucessfully,Error");
        //     })




    };

    return(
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
                                        <Typography style={{ color: "blue" }}>Routine</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-zA-Z]*$/i,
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

                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
<Typography style={{ color: "blue" }}>Date of Completion</Typography>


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



            </Grid>
            <Grid container spacing={2} style={{ paddingTop: "2rem" }}>
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                                               <Typography style={{ color: "blue" }}>Performing Agency(DYD/NAD/OEM)</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-zA-Z]*$/i,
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>

             
                <Typography style={{ color: "blue" }}>SS</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-zA-Z]*$/i,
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                    <Typography style={{ color: "blue" }}>Procedure</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-zA-Z]*$/i,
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                    <Typography style={{ color: "blue" }}>Tools Used</Typography>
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
                                                value: /^[a-zA-Z]*$/i,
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
    )
}
function Tools(){

    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());

    const handleDateChange = (date) => {
        setStartDate(date);
        return date;
    };



    const onSubmit = async (data) => {
    //    console.log("after changing    fdsgfsgfdgdgdgd", data) 

        // axios.post(baseURL, data)
        //     .then((response) => {
        //         console.log(response);

        //     })
        //     .then((data) => {
        //         console.log(data);
        //         alert("Updated Sucessfully");
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         alert(" Not Updated Sucessfully,Error");
        //     })




    };

    return(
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
                        <Typography style={{ color: "blue" }}>Item Sl No</Typography>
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



            </Grid>
            <Grid container spacing={2} style={{ paddingTop: "2rem" }}>
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                          




                <Typography style={{ color: "blue" }}>Location</Typography>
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

                <Typography style={{ color: "blue" }}>Qty </Typography>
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
                    <Typography style={{ color: "blue" }}>Category</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-zA-Z]*$/i,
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                    <Typography style={{ color: "blue" }}>Using Procedure</Typography>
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
    )
}


function ParameterCheck(){

    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());

    const handleDateChange = (date) => {
        setStartDate(date);
        return date;
    };



    const onSubmit = async (data) => {
        // console.log("after changing    fdsgfsgfdgdgdgd", data)

        // axios.post(baseURL, data)
        //     .then((response) => {
        //         console.log(response);

        //     })
        //     .then((data) => {
        //         console.log(data);
        //         alert("Updated Sucessfully");
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         alert(" Not Updated Sucessfully,Error");
        //     })




    };

    return(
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

                    <Typography style={{ color: "blue" }}>System</Typography>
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                      <Typography style={{ color: "blue" }}>Sub Unit</Typography>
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
                        <Typography style={{ color: "blue" }}>Parameter Details</Typography>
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
                              <Typography style={{ color: "blue" }}>Date of Measurement</Typography>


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

                <Typography style={{ color: "blue" }}>Pre Defined Values</Typography>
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
                    <Typography style={{ color: "blue" }}>Values Achieved</Typography>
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
                    <Typography style={{ color: "blue" }}>Agency(SSD/DYD/FTTT/NAD)</Typography>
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                    <Typography style={{ color: "blue" }}>Satisfactory(Y/N)</Typography>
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
    )
}

function ESI(){

    const { register, handleSubmit, watch, setValue, control, formState: { errors } } = useForm();
    const [startDate, setStartDate] = useState(new Date());

    const handleDateChange = (date) => {
        setStartDate(date);
        return date;
    };



    const onSubmit = async (data) => {
        // console.log("after changing    fdsgfsgfdgdgdgd", data)

        // axios.post(baseURL, data)
        //     .then((response) => {
        //         console.log(response);

        //     })
        //     .then((data) => {
        //         console.log(data);
        //         alert("Updated Sucessfully");
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         alert(" Not Updated Sucessfully,Error");
        //     })




    };

    return(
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

                    <Typography style={{ color: "blue" }}>Ext Unit</Typography>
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
                      <Typography style={{ color: "blue" }}>Interface Data</Typography>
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
                    <Typography style={{ color: "blue" }}>Connector Name</Typography>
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



            </Grid>
            <Grid container spacing={2} style={{ paddingTop: "2rem" }}>
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                              <Typography style={{ color: "blue" }}>Pin No</Typography>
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

                <Typography style={{ color: "blue" }}>Signal Details</Typography>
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                    <Typography style={{ color: "blue" }}>Connection Diagram</Typography>
                                    <TextField

                                        name="Remarks"
                                        {...register('Remarks', {



                                            required: "Please Enter Remarks",
                                            pattern: {
                                                value: /^[a-zA-Z]*$/i,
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
                <Grid item xs={12} md={3} style={{
                    backgroundColor: "#faebefff",
                    "paddingRight": "0.5rem",
                    "paddingLeft": "0.5rem",
                    "paddingBottom": "0.5rem",
                    "paddingTop": "0.5rem"

                }}>
                    <Typography style={{ color: "blue" }}>Troubleshooting Procedure</Typography>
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
    )
}
