import { AlignHorizontalRight } from "@mui/icons-material";
import Button from "@restart/ui/esm/Button";
import {
    Box,
    Card,
    CardActions,
    CardContent,
    CardHeader,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControl,
    FormControlLabel,
    Grid,
    MenuItem,
    Paper,
    Radio,
    RadioGroup,
    TableBody,
    TableCell,
    tableCellClasses,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import { margin } from "@mui/system";

import React, { Component, useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";


import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
// import DatePicker from "react-datepicker";

const layoutData = [
    {
        id: "tracker_mount",
        type: "TextBox",
        label: "Serial Number",

    },

    {
        id: "date",
        type: "TextBox",
        label: "Date",

    },

    {
        id: "location",
        type: "TextBox",
        label: "Location",

    },
    {
        id: "ship",
        type: "TextBox",
        label: "Ship",

    }



];

export default function AlignmentPositionParallax(props) {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ mode: "onBlur" });

    const [formData, SetformData] = useState(null)

    // const [fromDate, setFromDate] = useState(new Date());



    const handleError = (errors) => { };




    const handleRegistration = (data) => {

        // console.log(data)
        let array = Object.entries(data);
        // console.log("Array ", array)
        // let data1 = array.pop()
        // let data2 = array.pop()

        // let finalArray = []

        // array.splice(6, 0, data1, data2);
        //  for(let i=0;i<array.length;i++){
        //    if(i==6){
        //      finalArray.push(data1)
        //    }
        //    else if(i==7){
        //     finalArray.push(data2)
        //   }
        //   else{
        //     finalArray.push(array[i])
        //   }



        //  }


        let finalData = Object.fromEntries(array)
        SetformData(finalData)
        //  console.log("finalArray", finalData)




    };

    // const handlefromDateChange = (date) => {

    //     setFromDate(date);
    //     //  console.log("555555555555555", date);

    //   };


    return (
        <>
            <form onSubmit={handleSubmit(handleRegistration, handleError)}>
                <Container style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
                    <Grid container spacing={2} >

                        <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>


                        </Grid>

                        <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                            <div style={{ display: "flex", backgroundColor: "skyblue" }}>

                                <div style={{ color: "white", fontSize: "20px", marginTop: '1rem', marginBottom: '1rem', paddingLeft: "3rem", paddingRight: "1rem" }}>
                                    <label>Tracker Mount TM</label>
                                </div>
                                <div style={{ color: "white", fontSize: "20px", marginTop: '1rem', marginBottom: '1rem', paddingLeft: "3rem", paddingRight: "1rem" }}>
                                    <label>Position/Parallax</label>
                                </div>
                            </div>

                        </Grid>


                        <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>


                        </Grid>

                    </Grid>


                    <hr></hr>

                    <Grid container spacing={2} >

                        <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                        </Grid>

                        <Grid item xs={12} lg={2} xl={2} md={2} sm={12} style={{ paddingTop: "2rem" }}>
                            <TextField

                                focused
                                id="SerialNumber"
                                fullWidth
                                multiline
                                label="SerialNumber"
                                //   disabled={submitStatus}

                                {...register("SerialNumber", {
                                    required: "Please enter SerialNumber",
                                })}
                                helperText={
                                    Object.keys(errors).length == 0
                                        ? " "
                                        : Object.keys(errors).includes(
                                            "SerialNumber"
                                        )
                                            ? errors["SerialNumber"].message
                                                ? errors["SerialNumber"].message
                                                : " "
                                            : " "
                                }
                                error={
                                    Object.keys(errors).length == 0
                                        ? false
                                        : Object.keys(errors).includes(
                                            "SerialNumber"
                                        )
                                            ? errors["SerialNumber"].message
                                                .length > 0
                                                ? true
                                                : false
                                            : false
                                }
                                required
                            ></TextField>
                        </Grid>


                        <Grid item xs={12} lg={2} xl={2} md={2} sm={12} style={{ paddingTop: "2rem" }}>

                            <LocalizationProvider dateAdapter={AdapterDayjs} style={{ marginTop: "2rem" }}>
                                <DatePicker
                                    id={"Date"}
                                    label={"Date"}

                                    // disableFuture={true}
                                    // disablePast={true}
                                    // onChange={handleChange1}
                                    // disabled={submitStatus}
                                    // {...register("date_picker")}
                                    renderInput={(params) => (
                                        <TextField
                                            //    selected={fromDate}
                                            //    value={fromDate} 
                                            fullWidth
                                            {...params}

                                            // disabled={true}
                                            {...register("Date")}

                                        />
                                    )}
                                />
                            </LocalizationProvider>

                        </Grid>

                        {/* <div className="centered-datepicker" style={{ padding: "5px 5px 5px 5px" }}> */}
                        {/* <label style={{ alignItems: 'center', fontWeight: "bolder", fontSize:'18px' }}>Start Date</label> */}
                        {                /* <Grid item xs={12} lg={2} xl={2} md={2} sm={12} style={{ paddingTop: "2rem" }}>
                                        <LocalizationProvider dateAdapter={AdapterDayjs} style={{ marginTop: "2rem" }}>
                                       <DatePicker 
                                    id={"Date"}
                                             label={"Date"} 
            //   selected={fromDate}
             
              // dateFormat='dd-MM-yyyy hh:mm:ss a '
              // showTimeSelect
              // timeFormat="HH:mm:ss"
              renderInput={(params) => (
                <TextField
                    fullWidth
                    {...params}
                    // disabled={true}
                    {...register("Date")}
                    selected={fromDate} value={fromDate} onChange={handlefromDateChange}/>
                )}
              
           
            />
             
               </LocalizationProvider>
               </Grid> */}
                        {/* </div> */}

                        <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                        </Grid>
                    </Grid>

                    <Grid container spacing={2} >
                        <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>

                        </Grid>
                        <Grid item xs={12} lg={2} xl={2} md={2} sm={12} style={{ paddingTop: "2rem" }}>
                            <TextField

                                focused
                                id="Location"
                                fullWidth
                                label="Location"
                                //   disabled={submitStatus}

                                {...register("Location", {
                                    required: "Please enter Location",
                                })}
                                helperText={
                                    Object.keys(errors).length == 0
                                        ? " "
                                        : Object.keys(errors).includes(
                                            "Location"
                                        )
                                            ? errors["Location"].message
                                                ? errors["Location"].message
                                                : " "
                                            : " "
                                }
                                error={
                                    Object.keys(errors).length == 0
                                        ? false
                                        : Object.keys(errors).includes(
                                            "Location"
                                        )
                                            ? errors["Location"].message
                                                .length > 0
                                                ? true
                                                : false
                                            : false
                                }
                                required
                            ></TextField>
                        </Grid>

                        <Grid item xs={12} lg={2} xl={2} md={2} sm={6} style={{ paddingTop: "2rem" }}>
                            <TextField
                                focused
                                id="Ship"
                                fullWidth
                                label="Ship"
                                //   disabled={submitStatus}

                                {...register("Ship", {
                                    required: "Please enter Ship name",
                                })}
                                helperText={
                                    Object.keys(errors).length == 0
                                        ? " "
                                        : Object.keys(errors).includes(
                                            "Ship"
                                        )
                                            ? errors["Ship"].message
                                                ? errors["Ship"].message
                                                : " "
                                            : " "
                                }
                                error={
                                    Object.keys(errors).length == 0
                                        ? false
                                        : Object.keys(errors).includes(
                                            "Ship"
                                        )
                                            ? errors["Ship"].message
                                                .length > 0
                                                ? true
                                                : false
                                            : false
                                }
                                required
                            ></TextField>
                        </Grid>
                        <button
                            ref={props.submitRef}
                            type="submit"
                            style={{ display: "none" }}
                        />{" "}
                        <Grid item xs={12} lg={4} xl={4} md={4} sm={6}>
                        </Grid>

                    </Grid>



                    <fieldset id="fieldset">
                        <legend id="legendCoverSmall">
                            Bridge Master Installation Position
                        </legend>

                        <Grid container spacing={2}>
                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        X(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="BMIP_X"
                                                    fullWidth
                                                    type="number"
                                                    label="Bridge Master Installation Position X"
                                                    //   disabled={submitStatus}
                                                    {...register("BMIP_X", {
                                                        required: "Please enter BMIP Number X",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("BMIP_X")
                                                                ? errors.BMIP_X.message
                                                                    ? errors.BMIP_X.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("BMIP_X")
                                                                ? errors.BMIP_X.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>





                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Y(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="BMIP_Y"
                                                    fullWidth
                                                    type="number"
                                                    label="Bridge Master Installation Position Y"
                                                    //   disabled={submitStatus}
                                                    {...register("BMIP_Y", {
                                                        required: "Please enter BMIP Number Y",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("BMIP_Y")
                                                                ? errors.BMIP_Y.message
                                                                    ? errors.BMIP_Y.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("BMIP_Y")
                                                                ? errors.BMIP_Y.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>

                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Z(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="BMIP_Z"
                                                    fullWidth
                                                    type="number"
                                                    label="Bridge Master Installation Position Z"
                                                    //   disabled={submitStatus}
                                                    {...register("BMIP_Z", {
                                                        required: "Please enter BMIP Number Z",
                                                    })}

                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("BMIP_Z")
                                                                ? errors.BMIP_Z.message
                                                                    ? errors.BMIP_Z.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("BMIP_Z")
                                                                ? errors.BMIP_Z.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>

                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                        </Grid>
                        {/* </center> */}
                    </fieldset>
                    <fieldset id="fieldset">
                        <legend id="legendCoverSmall">
                            AMDR Installation Position
                        </legend>
                        {/* <center> */}
                        <Grid container spacing={2}>
                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        X(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="AMDR_X"
                                                    fullWidth
                                                    type="number"
                                                    label="AMDR Installation Position X"
                                                    //   disabled={submitStatus}
                                                    {...register("AMDR_X", {
                                                        required: "Please enter AMDR Number X",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("AMDR_X")
                                                                ? errors.AMDR_X.message
                                                                    ? errors.AMDR_X.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("AMDR_X")
                                                                ? errors.AMDR_X.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>




                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Y(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="AMDR_Y"
                                                    fullWidth
                                                    type="number"
                                                    label="AMDR Installation Position Y"
                                                    //   disabled={submitStatus}
                                                    {...register("AMDR_Y", {
                                                        required: "Please enter AMDR Number Y",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("AMDR_Y")
                                                                ? errors.AMDR_Y.message
                                                                    ? errors.AMDR_Y.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("AMDR_Y")
                                                                ? errors.AMDR_Y.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>

                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Z(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="AMDR_Z"
                                                    fullWidth
                                                    type="number"
                                                    label="AMDR Installation Position Z"
                                                    //   disabled={submitStatus}
                                                    {...register("AMDR_Z", {
                                                        required: "Please enter AMDR Number Z",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("AMDR_Z")
                                                                ? errors.AMDR_Z.message
                                                                    ? errors.AMDR_Z.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("AMDR_Z")
                                                                ? errors.AMDR_Z.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>

                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                        </Grid>
                        {/* </center> */}
                    </fieldset>

                    <fieldset id="fieldset">
                        <legend id="legendCoverSmall">
                            RAWL01 Installation Position
                        </legend>
                        <Grid container spacing={2}>
                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        X(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="RAWL01_X"
                                                    fullWidth
                                                    type="number"
                                                    label=" RAWL01 Installation Position X"
                                                    //   disabled={submitStatus}
                                                    {...register("RAWL01_X", {
                                                        required: "Please enter RAWL01 Number X",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("RAWL01_X")
                                                                ? errors.RAWL01_X.message
                                                                    ? errors.RAWL01_X.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("RAWL01_X")
                                                                ? errors.RAWL01_X.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>




                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Y(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="RAWL01_Y"
                                                    fullWidth
                                                    type="number"
                                                    label="RAWL01 Installation Position Y"
                                                    //   disabled={submitStatus}
                                                    {...register("RAWL01_Y", {
                                                        required: "Please enter RAWL01 Number Y",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("RAWL01_Y")
                                                                ? errors.RAWL01_Y.message
                                                                    ? errors.RAWL01_Y.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("RAWL01_Y")
                                                                ? errors.RAWL01_Y.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>
                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Z(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="RAWL01_Z"
                                                    fullWidth
                                                    type="number"
                                                    label="RAWL01 Installation Position Z"
                                                    //   disabled={submitStatus}
                                                    {...register("RAWL01_Z", {
                                                        required: "Please enter RAWL01 Number Z",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("RAWL01_Z")
                                                                ? errors.RAWL01_Z.message
                                                                    ? errors.RAWL01_Z.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("RAWL01_Z")
                                                                ? errors.RAWL01_Z.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>

                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                        </Grid>
                    </fieldset>
                    <fieldset id="fieldset">
                        <legend id="legendCoverSmall">
                            RAWL02 Installation Position
                        </legend>
                        <Grid container spacing={2}>
                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        X(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="RAWL02_X"
                                                    fullWidth
                                                    type="number"
                                                    label=" RAWL02 Installation Position X"
                                                    //   disabled={submitStatus}
                                                    {...register("RAWL02_X", {
                                                        required: "Please enter RAWL02 Number X",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("RAWL02_X")
                                                                ? errors.RAWL02_X.message
                                                                    ? errors.RAWL02_X.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("RAWL02_X")
                                                                ? errors.RAWL02_X.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>




                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Y(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="RAWL02_Y"
                                                    fullWidth
                                                    type="number"
                                                    label="RAWL02 Installation Position Y"
                                                    //   disabled={submitStatus}
                                                    {...register("RAWL02_Y", {
                                                        required: "Please enter RAWL02 Number Y",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("RAWL02_Y")
                                                                ? errors.RAWL02_Y.message
                                                                    ? errors.RAWL02_Y.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("RAWL02_Y")
                                                                ? errors.RAWL02_Y.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>
                            <Grid item xs={12} lg={3} xl={3} md={3} sm={3}>
                                <fieldset id="fieldsetWithoutBorder">
                                    <legend id="legendCoverSmall">
                                        Z(m)
                                    </legend>
                                    <Box
                                        style={{
                                            marginTop: "10px",
                                            marginBottom: "10px",
                                            marginRight: "10px",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        <Grid container spacing={2}>
                                            <Grid item xs={12}>
                                                <TextField
                                                    id="RAWL02_Z"
                                                    fullWidth
                                                    type="number"
                                                    label="RAWL02 Installation Position Z"
                                                    //   disabled={submitStatus}
                                                    {...register("RAWL02_Z", {
                                                        required: "Please enter RAWL02 Number Z",
                                                    })}
                                                    helperText={
                                                        Object.keys(errors).length == 0
                                                            ? " "
                                                            : Object.keys(errors).includes("RAWL02_Z")
                                                                ? errors.RAWL02_Z.message
                                                                    ? errors.RAWL02_Z.message
                                                                    : " "
                                                                : " "
                                                    }
                                                    error={
                                                        Object.keys(errors).length == 0
                                                            ? false
                                                            : Object.keys(errors).includes("RAWL02_Z")
                                                                ? errors.RAWL02_Z.message.length > 0
                                                                    ? true
                                                                    : false
                                                                : false
                                                    }
                                                    required
                                                >

                                                </TextField>

                                            </Grid>



                                            {/* <br></br> */}
                                        </Grid>
                                    </Box>
                                </fieldset>
                            </Grid>

                            <Grid item xs={12} lg={1} xl={1} md={1} sm={1}>
                            </Grid>

                        </Grid>

                    </fieldset>



                    <Grid item xs={3} style={{ color: "black", textAlign: "center" }}>

                        <Button
                            // className="FEED_BTN"
                            size="large"
                            type="submit"
                            variant="contained"
                            color="success"
                            style={{ backgroundColor: "green" }}
                        >
                            <TaskAltIcon></TaskAltIcon>
                        </Button>
                        {/* {subMessage} */}
                    </Grid>

                </Container>




            </form>

            {formData != null && (
                <>
                    <OpenPDFComponent formData={formData}></OpenPDFComponent>
                </>

            )

            }


        </>
    )
}

function OpenPDFComponent(props) {

    const [Dopen, setDopen] = useState(false)
    const [PDf, setPDf] = useState([]);

    function openPdf() {

        // console.log("OpenPDF", props.formData)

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

        const page = pdfDoc.addPage([550, 750]);

        const form = pdfDoc.getForm();


        // page.setFont(font);
        page.drawText("ALIGNMENT REPORT", { x: 200, y: 700, size: 16, color: rgb(0, 0, 1), });
        page.drawText("(TRACKER MOUNT : POSITION PARALLAX)", {
            x: 180,
            y: 680,
            size: 12,
            color: rgb(0, 0, 1),

        });

        page.drawText("1.SERIAL_NO:", { x: 50, y: 650, size: 10, color: rgb(0, 0, 1) });

        const SERIAL_NO = form.createTextField("Serial_No");
        SERIAL_NO.setText(data.SerialNumber);
        SERIAL_NO.addToPage(page, { x: 120, y: 645, height: 16, width: 130 });

        page.drawText("2.DATE:", { x: 260, y: 650, size: 10, color: rgb(0, 0, 1) });

        const DATE = form.createTextField("Date");
        DATE.setText(data.Date);
        DATE.addToPage(page, { x: 300, y: 645, height: 16, width: 130 });

        page.drawText("3.LOCATION:", { x: 50, y: 610, size: 10, color: rgb(0, 0, 1) });

        const LOCATION = form.createTextField("Location");
        LOCATION.setText(data.Location);
        LOCATION.addToPage(page, { x: 120, y: 605, height: 16, width: 130 });

        page.drawText("4.SHIP:", { x: 260, y: 610, size: 10, color: rgb(0, 0, 1) });

        const SHIP = form.createTextField("Ship");
        SHIP.setText(data.Ship);
        SHIP.addToPage(page, { x: 300, y: 605, height: 16, width: 130 });

        page.drawText("5.BRIDGE MASTER INSTALLATION PROCEDURE:", { x: 150, y: 560, size: 10, color: rgb(0, 0, 1) });
        page.drawText("X(m)", { x: 50, y: 530, size: 10, color: rgb(0, 0, 1) });
        const BMIP_X = form.createTextField("Bmip_x");
        BMIP_X.setText(data.BMIP_X);
        BMIP_X.addToPage(page, { x: 40, y: 500, height: 16, width: 40 });

        page.drawText("Y(m)", { x: 250, y: 530, size: 10, color: rgb(0, 0, 1) });
        const BMIP_Y = form.createTextField("Bmip_y");
        BMIP_Y.setText(data.BMIP_Y);
        BMIP_Y.addToPage(page, { x: 240, y: 500, height: 16, width: 40 });

        page.drawText("Z(m)", { x: 450, y: 530, size: 10, color: rgb(0, 0, 1) });
        const BMIP_Z = form.createTextField("Bmip_z");
        BMIP_Z.setText(data.BMIP_Z);
        BMIP_Z.addToPage(page, { x: 440, y: 500, height: 16, width: 40 });

        page.drawText("6.AMDR INSTALLATION PROCEDURE:", { x: 150, y: 470, size: 10, color: rgb(0, 0, 1) });
        page.drawText("X(m)", { x: 50, y: 450, size: 10, color: rgb(0, 0, 1) });
        const AMDR_X = form.createTextField("Amdr_x");
        AMDR_X.setText(data.AMDR_X);
        AMDR_X.addToPage(page, { x: 40, y: 420, height: 16, width: 40 });
        page.drawText("Y(m)", { x: 250, y: 450, size: 10, color: rgb(0, 0, 1) });
        const AMDR_Y = form.createTextField("Amdr_y");
        AMDR_Y.setText(data.AMDR_Y);
        AMDR_Y.addToPage(page, { x: 240, y: 420, height: 16, width: 40 });

        page.drawText("Z(m)", { x: 450, y: 450, size: 10, color: rgb(0, 0, 1) });
        const AMDR_Z = form.createTextField("Amdr_z");
        AMDR_Z.setText(data.AMDR_Z);
        AMDR_Z.addToPage(page, { x: 440, y: 420, height: 16, width: 40 });


        page.drawText("7.RAWL01 INSTALLATION PROCEDURE:", { x: 150, y: 400, size: 10, color: rgb(0, 0, 1) });
        page.drawText("X(m)", { x: 50, y: 380, size: 10, color: rgb(0, 0, 1) });
        const RAWL01_X = form.createTextField("Rawl01_x");
        RAWL01_X.setText(data.RAWL01_X);
        RAWL01_X.addToPage(page, { x: 40, y: 350, height: 16, width: 40 });

        page.drawText("Y(m)", { x: 250, y: 380, size: 10, color: rgb(0, 0, 1) });
        const RAWL01_Y = form.createTextField("Rawl01_y");
        RAWL01_Y.setText(data.RAWL01_Y);
        RAWL01_Y.addToPage(page, { x: 240, y: 350, height: 16, width: 40 });

        page.drawText("Z(m)", { x: 450, y: 380, size: 10, color: rgb(0, 0, 1) });
        const RAWL01_Z = form.createTextField("Rawl01_z");
        RAWL01_Z.setText(data.RAWL01_Z);
        RAWL01_Z.addToPage(page, { x: 440, y: 350, height: 16, width: 40 });

        page.drawText("8.RAWL02 INSTALLATION PROCEDURE:", { x: 150, y: 320, size: 10, color: rgb(0, 0, 1) });

        page.drawText("X(m)", { x: 50, y: 300, size: 10, color: rgb(0, 0, 1) });
        const RAWL02_X = form.createTextField("Rawl02_x");
        RAWL02_X.setText(data.RAWL02_X);
        RAWL02_X.addToPage(page, { x: 40, y: 270, height: 16, width: 40 });

        page.drawText("Y(m)", { x: 250, y: 300, size: 10, color: rgb(0, 0, 1) });
        const RAWL02_Y = form.createTextField("Rawl02_y");
        RAWL02_Y.setText(data.RAWL02_Y);
        RAWL02_Y.addToPage(page, { x: 240, y: 270, height: 16, width: 40 });

        page.drawText("Z(m)", { x: 450, y: 300, size: 10, color: rgb(0, 0, 1) });
        const RAWL02_Z = form.createTextField("Rawl02_z");
        RAWL02_Z.setText(data.RAWL02_Z);
        RAWL02_Z.addToPage(page, { x: 440, y: 270, height: 16, width: 40 });




        // page.drawText("6.BMIP_Y:", { x: 50, y: 540, size: 10, color: rgb(0, 0, 1) });

        // const BMIP_Y = form.createTextField("Bmip_y");
        // BMIP_Y.setText(data.BMIP_Y);
        // BMIP_Y.addToPage(page, { x: 150, y: 540, height: 16, });

        // page.drawText("7.BMIP_Z:", { x: 50, y: 520, size: 10, color: rgb(0, 0, 1) });

        // const BMIP_Z = form.createTextField("Bmip_z");
        // BMIP_Z.setText(data.BMIP_Z);
        // BMIP_Z.addToPage(page, { x: 150, y: 520, height: 16, });

        // page.drawText("8.AMDR_X:", { x: 50, y: 500, size: 10, color: rgb(0, 0, 1) });

        // const AMDR_X = form.createTextField("Amdr_x");
        // AMDR_X.setText(data.AMDR_X);
        // AMDR_X.addToPage(page, { x: 150, y: 500, height: 16, });

        // page.drawText("9.AMDR_Y:", { x: 50, y: 480, size: 10, color: rgb(0, 0, 1) });

        // const AMDR_Y = form.createTextField("Amdr_y");
        // AMDR_Y.setText(data.AMDR_Y);
        // AMDR_Y.addToPage(page, { x: 150, y: 480, height: 16, });

        // page.drawText("10.AMDR_Z:", { x: 50, y: 460, size: 10, color: rgb(0, 0, 1) });

        // const AMDR_Z = form.createTextField("Amdr_z");
        // AMDR_Z.setText(data.AMDR_Z);
        // AMDR_Z.addToPage(page, { x: 150, y: 460, height: 16, });



        // page.drawText("11.RAWL01_X:", { x: 50, y: 440, size: 10, color: rgb(0, 0, 1) });

        // const RAWL01_X = form.createTextField("Rawl01_x");
        // RAWL01_X.setText(data.RAWL01_X);
        // RAWL01_X.addToPage(page, { x: 150, y: 440, height: 16, });

        // page.drawText("12.RAWL01_Y:", { x: 50, y: 420, size: 10, color: rgb(0, 0, 1) });

        // const RAWL01_Y = form.createTextField("Rawl01_y");
        // RAWL01_Y.setText(data.RAWL01_Y);
        // RAWL01_Y.addToPage(page, { x: 150, y: 420, height: 16, });

        // page.drawText("13.RAWL01_Z:", { x: 50, y: 400, size: 10, color: rgb(0, 0, 1) });

        // const RAWL01_Z = form.createTextField("Rawl01_z");
        // RAWL01_Z.setText(data.RAWL01_Z);
        // RAWL01_Z.addToPage(page, { x: 150, y: 400, height: 16, });



        // page.drawText("14.RAWL02_X:", { x: 50, y: 380, size: 10, color: rgb(0, 0, 1) });

        // const RAWL02_X = form.createTextField("Rawl02_x");
        // RAWL02_X.setText(data.RAWL02_X);
        // RAWL02_X.addToPage(page, { x: 150, y: 380, height: 16, });

        // page.drawText("15.RAWL02_Y:", { x: 50, y: 360, size: 10, color: rgb(0, 0, 1) });

        // const RAWL02_Y = form.createTextField("Rawl02_y");
        // RAWL02_Y.setText(data.RAWL02_Y);
        // RAWL02_Y.addToPage(page, { x: 150, y: 360, height: 16, });

        // page.drawText("16.RAWL02_Z:", { x: 50, y: 340, size: 10, color: rgb(0, 0, 1) });

        // const RAWL02_Z = form.createTextField("Rawl02_z");
        // RAWL02_Z.setText(data.RAWL02_Z);
        // RAWL02_Z.addToPage(page, { x: 150, y: 340, height: 16, });



        // Serialize the PDFDocument to bytes (a Uint8Array)
        const pdfBytes = await pdfDoc.save();

        // setPDf(pdfBytes)

        const bytes = new Uint8Array(pdfBytes);
        const blob = new Blob([bytes], { type: "application/pdf" });
        const docUrl = URL.createObjectURL(blob);
        setPDf(docUrl);
    };

















    return (<>
        <Button onClick={openPdf}>OpenPDF</Button>
        <Dialog
            open={Dopen}
            fullScreen

            onClose={handleCloseDialog}
        >
            <DialogContent style={{ paddingBottom: "5rem" }}>

                <div style={{ textAlign: "right", color: 'white' }}>
                    <Button onClick={handleCloseDialog} style={{ backgroundColor: "orange", color: "black" }} >X</Button>
                </div>



                <>
                    <h1>Welcome to PDF</h1>
                    <div style={{ height: "90vh" }} id={props.id}>
                        <object width="100%" height="100%" data={PDf} >
                            <param name="Muted" value="false"></param>
                        </object>

                    </div>
                </>


            </DialogContent>
        </Dialog>
    </>);
}


