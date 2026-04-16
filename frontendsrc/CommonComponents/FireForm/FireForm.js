import { Label, PictureAsPdf } from "@mui/icons-material";
import {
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
import ClearIcon from "@mui/icons-material/Clear";
import Slide from "@mui/material/Slide";
import { Box, Container } from "@mui/system";
import React, { Component, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import CustomHeader from "../Header/CustomHeader";
import "./fireform.css";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import Button from "@restart/ui/esm/Button";
import StepperFireForm from "./StepperFireForm";
import { Dropdown, FormLabel, Stack, Table } from "react-bootstrap";
import { RFC_2822 } from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  GetFireFormData,
  getFireFormSubmitStatus,
  sendFireFormData,
} from "../../Redux/Actions/FireFormAction";

import { styled } from "@mui/material/styles";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import Select from '@mui/material/Select';

// import fontkit from "@pdf-lib/fontkit"
// import DatePicker from "react-datepicker";

// import { create, registerFormat, setDefaultLanguage } from 'fontkit';
// import { style } from "d3";
// import { brown } from "@mui/material/colors";
// import FireFormReducer from "../../Redux/Reducers/FireFormReducer";
import { CSVLink } from 'react-csv';

import { SPARESPAGEDEFAULTDATA } from "../../Components/MaintenanceComponents/Spares/SparesPageDefaultData";
import axios from "axios";
import Autocomplete from '@mui/material/Autocomplete';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { IconButton } from '@mui/material';




const layoutData = [
  {
    id: "equipment_name",
    type: "TextBox",
    label: "Equipment Name",
    registerId: "equipment_name",
    requiredText: "Please Type equipment Name",
  },

  {
    id: "equipment_code",
    type: "TextBox",
    label: "Equipment Code",
    registerId: "equipment_code",
    requiredText: "Please Type equipment code",
  },
  //   {
  //     id: "equipment_code1",
  //     type: "TextBox1",
  //     label: "Equipment Code1",
  //     registerId: "equipment_code1",
  //     requiredText: "Please Type equipment code1",
  //   },
];




export default function FireForm(props) {
  const [value, setValue] = React.useState("Single Page Form");
  const [Bid, SetBid] = React.useState("rgb(190, 255, 126)");
  const [Bid2, SetBid2] = React.useState("white");
  const [Bid3, SetBid3] = React.useState("black");
  const [Bid4, SetBid4] = React.useState("black");


  // console.log("Fire Form", props);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const handleError = (errors) => {
    // console.log("errorse", errors);
  };

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    // console.log("data", data);
  };
  const dispatch = useDispatch();
  const registerOptions = {
    name: { required: "Name is required" },
    operator_name: { required: "operator name is required" },
    password: {
      required: "Password is required",
      minLength: {
        value: 8,
        message: "Password must have at least 8 characters",
      },
    },
  };
  const handleChange = (event) => {
    setValue(event.target.value);
    SetBid("rgb(190, 255, 126)")
    SetBid2("white")
    SetBid3("black")
    SetBid4("black")
  };

  const onClicktrack = (event) => {
    setValue("GET")
    SetBid("white")
    SetBid2("rgb(190, 255, 126)")
    SetBid4("black")
    SetBid3("black")
  }






  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)

  //var ServerIP = "http://192.168.0.20:8081";
  var ServerIP = "http://127.0.0.1:8081";

  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        ServerIP = configDetails.project[0].ServerIP[0].NodeServerIP
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        //console.log("configDetails from Fireform Get",configDetails.project[0].ServerIP[0])
      }


    }

  }



  useEffect(() => {
    dispatch(GetFireFormData(true, ServerIP));
  }, [value]);

  return (
    <>
      {/* <CustomHeader
        header={"Failure Investigation & Reliability Evaluation (FIRE)"}
        path={props.path}
      /> */}
      {/* <form onSubmit={handleSubmit(handleRegistration, handleError)}> */}
      <fieldset id="fieldsetFull" >

        <legend id="legendCoverFull">FIRE FORMS</legend>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: "2rem",

          }}
        >

          {/* <FormControl>
            <label style={{ textAlign: "center", color: "red" }}>
              {" "}
              Select Type of Fire-Form Entry
            </label>

            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={value}
              onChange={handleChange}
              row
            >
              <FormControlLabel
                value="Single Page Form"
                control={<Radio />}
                label="Single Page Form"
              />
              <FormControlLabel
                value="Multi Page Form"
                control={<Radio />}
                label="Multi Page Form"
              />
            </RadioGroup>
          </FormControl> */}
          <div style={{ paddingRight: "2rem", paddingTop: "2rem" }}>
            <Button
              color="black"
              label="Single Page Form"
              value="Single Page Form"
              style={{ backgroundColor: Bid, color: Bid3, width: "90px", }}
              onClick={handleChange}

            >
              {/* Create Fire Forms */}
              Create
            </Button>
          </div>
          <div style={{ paddingLeft: "2rem", paddingTop: "2rem" }}>
            <Button
              color="black"
              style={{ backgroundColor: Bid2, color: Bid4, width: "90px" }}
              onClick={onClicktrack}
            >
              {/* Get All Fire Forms Data */}
              Report
            </Button>
          </div>

        </div>

        <Container>
          {value == "Single Page Form" && (
            <AllFormDataIntoSinglePage></AllFormDataIntoSinglePage>
          )}
          {value == "Multi Page Form" && <StepperFireForm />}
          {value == "GET" && <FireFormTable />}

          {/* <StepperFireForm /> */}
          <br style={{ paddingBottom: "10rem" }}></br>
        </Container>
      </fieldset>
      {/* </form> */}

      {/* <AllFormDataIntoSinglePage></AllFormDataIntoSinglePage> */}
    </>
  );
}

export function FireFormTable(props) {
  const [rows, setRows] = useState([]);

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  // console.log("props.data.ProfileData before Update", props.data.users);

  const fireformData = useSelector(
    (state) => state.FireFormReducer.FireformData
  );



  const CustomDialogTitle = (props) => {

    console.log("1111111111", props)
    return (
      <DialogTitle style={{ zIndex: 23 }}>
        {/* <Grid container spacing={2}>
          <Grid item xs={11} style={{ fontSize: "1rem", textAlign: "center" }}>
            {props.title}
          </Grid>
          <Grid item xs={1}>
            <ClearIcon onClick={props.onClick} style={{ cursor: "pointer" }} />
          </Grid>
        </Grid> */}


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
              style={{ backgroundColor: "orange", color: "black", cursor: "pointer", width: '2rem' }}
              onClick={props.onClick}
            >
              X
            </Button>

          </div>

          <h6 style={{ fontSize: "18px", color: "blanchedalmond" }}>
            {props.title}
          </h6>
          <div
            style={{
              textAlign: "right",
              color: "white",
              paddingRight: "0rem",
            }}
          >
            <Button
              style={{ backgroundColor: "orange", color: "black", cursor: "pointer", width: '2rem' }}
              onClick={props.onClick}
            >
              X
            </Button>

          </div>

        </div>
      </DialogTitle>
    );
  };

  useEffect(() => {
    //console.log("Got in Table the Data", fireformData);
    if (fireformData.users != undefined) {
      // let ProfileHeaders = fireformData.users[0];
      // let localprofiledata = [...fireformData.users];
      // localprofiledata.shift();
      // let profileData = localprofiledata;

      // let finalProfileData = [];

      // profileData.map((item) => {
      //   let object = {};
      //   ProfileHeaders.map((element, index) => {
      //     //console.log("element",element)
      //     object[element] = item[index];
      //     //   return { element: item[index]}
      //   });
      //   finalProfileData.push(object);
      //   //console.log("object",object)
      // });

      let finalProfileData = fireformData.users
      //console.log("finalProfileData from get fire form",finalProfileData)
      setRows(finalProfileData);
    }

    // console.log("props.data.ProfileData After Update", props.data.ProfileData);
  }, [fireformData.users]);

  const [openDialog, setopenDialog] = useState(false);

  const [PDf, setPDf] = useState([]);

  const getPDF = async (data) => {
    // console.log("data in PDF", rows[data]);

    // Create a new PDFDocument
    const pdfDoc = await PDFDocument.create();

    // Add a blank page to the document
    const page = pdfDoc.addPage([550, 750]);
    // const page = pdfDoc.addPage([550, 1050])

    // Get the form so we can add fields to it
    const form = pdfDoc.getForm();

    // Add the superhero text field and description

    // Equipment Details
    //pdfDoc.registerFontkit(fontkit)
    // const fontURl = process.env.PUBLIC_URL + "/font/DejaVuSans.ttf"

    // const fontBytes = await fetch(fontURl).then((res) =>

    //   res.arrayBuffer()
    // );

    // const font=await pdfDoc.embedFont(fontBytes)

    // page.setFont(font);
    page.drawText("FIRE", { x: 260, y: 700, size: 29, color: rgb(0, 0, 1), });
    page.drawText("(FAILURE INVESTIGATION & RELIABILITY EVALUATION)", {
      x: 80,
      y: 680,
      size: 14,
      color: rgb(0, 0, 1),

    });

    page.drawText("1. EQPT.NAME:", { x: 50, y: 650, size: 12, color: rgb(0, 0, 1) });

    // const Equipment_NameField = form.createTextField("Equipment_Name");
    // Equipment_NameField.setText(`${rows[data].equipment_name}`);
    // Equipment_NameField.addToPage(page, { x: 150, y: 645, height: 16, });


    page.drawText(`${rows[data].equipment_name}`, { x: 150, y: 650, size: 12, color: rgb(0, 0, 0) });



    page.drawText("2. EQPT.CODE:", { x: 50, y: 625, size: 12, color: rgb(0, 0, 1) });

    // const Equipment_CodeField = form.createTextField("Equipment_code");
    // Equipment_CodeField.setText(`${rows[data].equipment_code}`, {
    // color: "red",
    // });
    // Equipment_CodeField.addToPage(page, { x: 150, y: 620, height: 16 });

    page.drawText(`${rows[data].equipment_code}`, { x: 150, y: 625, size: 12, color: rgb(0, 0, 0) });


    page.drawText("3. USAGE DATA:", { x: 50, y: 590, size: 11, color: rgb(0, 0, 1) });

    // page.drawText("A", { x: 100, y: 565, size: 12 });

    page.drawText("(A) Date Occurred", { x: 50, y: 560, size: 10, color: rgb(0.5, 0, 0.5) });

    // const UsageData_A = form.createTextField("UsageData_A");
    // UsageData_A.setText(`${rows[data].date_occurredA}`, { color: rgb(0, 0, 1) });
    // UsageData_A.addToPage(page, { x: 65, y: 530, height: 16, width: 120 });

    page.drawText(`${rows[data].date_occurredA}`, { x: 50, y: 540, size: 10, });

    page.drawText("(i)Hour Mtr Reading", { x: 65, y: 515, size: 10, color: rgb(1, 0.5, 0.5) });

    // const UsageData_AHr = form.createTextField("UsageData_AHr");
    // UsageData_AHr.setText(`${rows[data].hour_meter_readingA}`, {
    // color: "red",
    // });
    // UsageData_AHr.addToPage(page, { x: 65, y: 495, height: 16, width: 120 });

    // page.drawText("B", { x: 250, y: 565, size: 12 });

    page.drawText(`${rows[data].hour_meter_readingA}`, { x: 85, y: 500, size: 9 });

    page.drawText("(B) Date Rectified", { x: 195, y: 560, size: 10, color: rgb(0.5, 0, 0.5) });

    // const UsageData_B = form.createTextField("UsageData_B");
    // UsageData_B.setText(`${rows[data].date_occurredB}`, { color: rgb(0, 0, 1) });
    // UsageData_B.addToPage(page, { x: 200, y: 530, height: 16, width: 110 });

    page.drawText(`${rows[data].date_occurredB}`, { x: 205, y: 540, size: 10, });

    page.drawText("(i)Hour Mtr Reading", { x: 200, y: 515, size: 10, color: rgb(1, 0.5, 0.5) });

    // const UsageData_BHr = form.createTextField("UsageData_BHr");
    // UsageData_BHr.setText(`${rows[data].hour_meter_readingB}`, {
    //   color: "red",
    // });
    // UsageData_BHr.addToPage(page, { x: 200, y: 495, height: 16, width: 110 });

    // page.drawText("C", { x: 450, y: 565, size: 12 });
    page.drawText(`${rows[data].hour_meter_readingB}`, { x: 225, y: 500, size: 9 });

    page.drawText("(C) Usage in Hrs since last fault", {
      x: 310,
      y: 560,
      size: 10,
      color: rgb(0.5, 0, 0.5)

    });

    page.drawText("(i)Ops Deployment", { x: 315, y: 535, size: 10, color: rgb(1, 0.5, 0.5) });

    // const Ops_Deployment = form.createTextField("Ops_Deployment");
    // Ops_Deployment.setText(`${rows[data].Ops_deployment}`, { color: "red" });
    // Ops_Deployment.addToPage(page, { x: 400, y: 530, height: 16, width: 120 });

    page.drawText(`${rows[data].Ops_deployment}`, { x: 405, y: 535, size: 9 });

    page.drawText("(ii)Maint,Others", { x: 315, y: 500, size: 10, color: rgb(1, 0.5, 0.5) });

    // const Maint_Others = form.createTextField("Maint_Others");
    // Maint_Others.setText(`${rows[data].Maint_others}`, { color: "red" });
    // Maint_Others.addToPage(page, { x: 400, y: 495, height: 16, width: 120 });

    page.drawText(`${rows[data].Maint_others}`, { x: 405, y: 500, size: 9 });

    // page.drawText('Hour Mtr Reading', { x: 215, y: 515, size: 12 })

    // const UsageData_BHr = form.createTextField('UsageData_BHr')
    // UsageData_BHr.setText(`${rows[data].equipment_code}`,{color:"red"})
    // UsageData_BHr.addToPage(page, { x: 210, y: 495 ,height:16,width:100})

    page.drawText("4. FAULT/REPAIR DATA:", { x: 50, y: 465, size: 11, color: rgb(0, 0, 1) });

    // page.drawText("(A)", { x: 100, y: 405, size: 12 });

    page.drawText("(A) Fault Occ. During", { x: 50, y: 445, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Fault_Occ = form.createTextField("Fault_occ");
    // Fault_Occ.setText(`${rows[data].fault_occurred}`, { color: "red" });
    // Fault_Occ.addToPage(page, { x: 150, y: 440, height: 16, width: 100 });

    page.drawText(`${rows[data].fault_occurred}`, { x: 150, y: 445, size: 10, });

    // page.drawText("(B)", { x: 200, y: 405, size: 12 });

    page.drawText("(B) Fault Detection ", { x: 270, y: 445, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Fault_Detection = form.createTextField("Fault_Detection");
    // Fault_Detection.setText(`${rows[data].fault_detection}`, { color: "red" });
    // Fault_Detection.addToPage(page, { x: 390, y: 440, height: 16, width: 120 });

    page.drawText(`${rows[data].fault_detection}`, { x: 400, y: 445, size: 10, });

    // page.drawText("(C)", { x: 300, y: 405, size: 12 });

    page.drawText("(C) Fault Category ", { x: 50, y: 415, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Fault_Category = form.createTextField("Fault_Category");
    // Fault_Category.setText(`${rows[data].fault_category}`, { color: "red" });
    // Fault_Category.addToPage(page, { x: 150, y: 410, height: 16, width: 100 });

    page.drawText(`${rows[data].fault_category}`, { x: 150, y: 415, size: 10, });


    // page.drawText("(D)", { x: 390, y: 405, size: 12 });

    page.drawText("(D) Self Diagnostics ", { x: 270, y: 415, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Self_Diagnostics = form.createTextField("Self_Diagnostics");
    // Self_Diagnostics.setText(`${rows[data].self_diagnostics}`, {
    //   color: "red",
    // });
    // Self_Diagnostics.addToPage(page, { x: 390, y: 410, height: 16, width: 120 });
    page.drawText(`${rows[data].self_diagnostics}`, { x: 400, y: 415, size: 10, });
    // page.drawText("(E)", { x: 490, y: 405, size: 12 });

    page.drawText("(E) Cause Of Failure ", { x: 50, y: 385, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Cause_of_Failure = form.createTextField("Cause_of_Failure");
    // Cause_of_Failure.setText(`${rows[data].cause_of_failure}`, {
    //   color: "red",
    // });
    // Cause_of_Failure.addToPage(page, { x: 150, y: 380, height: 16, width: 100 });

    page.drawText(`${rows[data].cause_of_failure}`, { x: 150, y: 385, size: 10, });


    // page.drawText("(F)", { x: 140, y: 350, size: 12 });

    page.drawText("(F) Environment Condition Around Failed Unit", {
      x: 50,
      y: 355,
      size: 10,
      color: rgb(0.5, 0, 0.5)
    });

    page.drawText("(i)Temp", { x: 65, y: 330, size: 11, color: rgb(1, 0.5, 0.5) });
    // const Env_cond_Temp = form.createTextField("Env_cond_Temp");
    // Env_cond_Temp.setText(`${rows[data].Env_condition_temp}`, { color: "red" });
    // Env_cond_Temp.addToPage(page, { x: 130, y: 325, height: 16, width: 80 });
    page.drawText(`${rows[data].Env_condition_temp}`, { x: 165, y: 330, size: 11 });


    page.drawText("(ii)Humidity", { x: 65, y: 300, size: 11, color: rgb(1, 0.5, 0.5) });
    // const Env_cond_Humidity = form.createTextField("Env_cond_Humidity");
    // Env_cond_Humidity.setText(`${rows[data].Env_condition_humidity}`, {
    // color: "red",
    // });
    // Env_cond_Humidity.addToPage(page, {
    // x: 130,
    // y: 295,
    // height: 16,
    // width: 80,
    // });
    page.drawText(`${rows[data].Env_condition_humidity}`, { x: 165, y: 300, size: 11 });
    // page.drawText("(G)", { x: 300, y: 350, size: 12 });

    page.drawText("(G) Symptoms Observed", { x: 270, y: 385, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Symptoms_Obs = form.createTextField("Symptoms_Obs");
    // Symptoms_Obs.setText(`${rows[data].symptoms_observed}`, { size: 8 });
    // Symptoms_Obs.addToPage(page, { x: 390, y: 380, height: 16, width: 120 });
    page.drawText(`${rows[data].symptoms_observed}`, { x: 400, y: 385, size: 10, });


    // page.drawText("(H)", { x: 450, y: 350, size: 12 });

    page.drawText("(H) Effect On OPs Status", { x: 270, y: 335, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Effect_on_OPs = form.createTextField("Effect_on_OPs");
    // Effect_on_OPs.setText(`${rows[data].Effect_Op_Status}`, { size: 8 });
    // Effect_on_OPs.addToPage(page, { x: 390, y: 330, height: 16, width: 120 });

    page.drawText(`${rows[data].Effect_Op_Status}`, { x: 400, y: 335, size: 10, });

    // page.drawText("(J)", { x: 130, y: 250, size: 12 });

    page.drawText("(J) Fault Localisation Details", { x: 50, y: 270, size: 10, color: rgb(0.5, 0, 0.5) });

    page.drawText("(i) Faulty Unit", { x: 64, y: 245, size: 10, color: rgb(1, 0.5, 0.5) });
    // const Faulty_unit = form.createTextField("Faulty_unit");
    // Faulty_unit.setText(`${rows[data].faulty_unit}`, { color: "red" });
    // Faulty_unit.addToPage(page, { x: 128, y: 240, height: 16, width: 80 });

    page.drawText(`${rows[data].faulty_unit}`, { x: 154, y: 245, size: 10 });



    page.drawText("(ii) Serial No", { x: 64, y: 215, size: 10, color: rgb(1, 0.5, 0.5) });
    // const Serial_No = form.createTextField("Serial_No");
    // Serial_No.setText(`${rows[data].serial_no}`, { color: "red" });
    // Serial_No.addToPage(page, { x: 128, y: 210, height: 16, width: 80 });
    page.drawText(`${rows[data].serial_no}`, { x: 154, y: 215, size: 10 });



    // page.drawText("(K)", { x: 380, y: 250, size: 12 });

    page.drawText("(K) Component Of Down Time", { x: 270, y: 270, size: 10, color: rgb(0.5, 0, 0.5) });
    page.drawText("(HRS)", { x: 390, y: 245, size: 10, color: rgb(0.5, 0, 0.5) });
    page.drawText("(MIN)", { x: 470, y: 245, size: 10, color: rgb(0.5, 0, 0.5) });

    page.drawText("(i)Fault Localisation", { x: 275, y: 225, size: 10, color: rgb(1, 0.5, 0.5) });
    // const Fault_Localisation_hrs = form.createTextField(
    //   "Fault_Localisation_hrs"
    // );
    // Fault_Localisation_hrs.setText(`${rows[data].Fault_Localisation_hrs}`, {
    //   color: "red",
    // });
    // Fault_Localisation_hrs.addToPage(page, {
    //   x: 390,
    //   y: 218,
    //   height: 16,
    //   width: 50,
    // });

    page.drawText(`${rows[data].Fault_Localisation_hrs}`, { x: 405, y: 225, size: 10 });

    // const Fault_Localisation_min = form.createTextField(
    //   "Fault_Localisation_min"
    // );
    // Fault_Localisation_min.setText(`${rows[data].Fault_Localisation_min}`, {
    //   color: "red",
    // });
    // Fault_Localisation_min.addToPage(page, {
    //   x: 470,
    //   y: 218,
    //   height: 16,
    //   width: 50,
    // });
    page.drawText(`${rows[data].Fault_Localisation_min}`, { x: 475, y: 225, size: 10 });

    page.drawText("(ii)Repair Validation", { x: 275, y: 200, size: 10, color: rgb(1, 0.5, 0.5) });
    // const Repair_Validation_hrs = form.createTextField("Repair_Validation_hrs");
    // Repair_Validation_hrs.setText(`${rows[data].Repair_Validation_hrs}`, {
    // color: "red",
    // });
    // Repair_Validation_hrs.addToPage(page, {
    //   x: 390,
    //   y: 195,
    //   height: 16,
    //   width: 50,
    // });

    page.drawText(`${rows[data].Repair_Validation_hrs}`, { x: 405, y: 200, size: 10 });

    // const Repair_Validation_mins = form.createTextField(
    //   "Repair_Validation_mins"
    // );
    // Repair_Validation_mins.setText(`${rows[data].Repair_Validation_mins}`, {
    //   color: "red",
    // });
    // Repair_Validation_mins.addToPage(page, {
    //   x: 470,
    //   y: 195,
    //   height: 16,
    //   width: 50,
    // });

    page.drawText(`${rows[data].Repair_Validation_mins}`, { x: 475, y: 200, size: 10 });

    page.drawText("(iii)Logistic Access Time", { x: 275, y: 180, size: 10, color: rgb(1, 0.5, 0.5) });
    // const logistic_access_hrs = form.createTextField("logistic_access_hrs");
    // logistic_access_hrs.setText(`${rows[data].logistic_access_hrs}`, {
    //   color: "red",
    // });
    // logistic_access_hrs.addToPage(page, {
    //   x: 390,
    //   y: 175,
    //   height: 16,
    //   width: 50,
    // });
    page.drawText(`${rows[data].logistic_access_hrs}`, { x: 405, y: 180, size: 10 });


    // const logistic_access_min = form.createTextField("logistic_access_min");
    // logistic_access_min.setText(`${rows[data].logistic_access_min}`, {
    //   color: "red",
    // });
    // logistic_access_min.addToPage(page, {
    //   x: 470,
    //   y: 175,
    //   height: 16,
    //   width: 50,
    // });

    page.drawText(`${rows[data].logistic_access_min}`, { x: 475, y: 180, size: 10 });

    page.drawText("(iv)Total Down Time", { x: 275, y: 160, size: 10, color: rgb(1, 0.5, 0.5) });
    // const total_down_time_hrs = form.createTextField("total_down_time_hrs");
    // total_down_time_hrs.setText(`${rows[data].total_down_time_hrs}`, {
    //   color: "red",
    // });
    // total_down_time_hrs.addToPage(page, {
    //   x: 390,
    //   y: 155,
    //   height: 16,
    //   width: 50,
    // });
    page.drawText(`${rows[data].total_down_time_hrs}`, { x: 405, y: 160, size: 10 });


    // const total_down_time_mins = form.createTextField("total_down_time_mins");
    // total_down_time_mins.setText(`${rows[data].total_down_time_mins}`, {
    //   color: "red",
    // });
    // total_down_time_mins.addToPage(page, {
    //   x: 470,
    //   y: 155,
    //   height: 16,
    //   width: 50,
    // });
    page.drawText(`${rows[data].total_down_time_mins}`, { x: 475, y: 160, size: 10 });
    // page.drawText("(L)", { x: 130, y: 90, size: 12 });

    page.drawText("(L) Repair Agency", { x: 50, y: 120, size: 10, color: rgb(0.5, 0, 0.5) });

    // const repair_agency = form.createTextField("repair_agency");
    // repair_agency.setText(`${rows[data].repair_agency}`, { color: "red" });
    // repair_agency.addToPage(page, { x: 135, y: 115, height: 16, width: 80 });
    page.drawText(`${rows[data].repair_agency}`, { x: 150, y: 120, size: 10, });

    // page.drawText("(M)", { x: 420, y: 90, size: 12 });

    page.drawText("(M)Other Repair Action", { x: 270, y: 120, size: 10, color: rgb(0.5, 0, 0.5) });

    // const other_repair_action = form.createTextField("other_repair_action");
    // other_repair_action.setText(`${rows[data].other_repair_action}`, {
    //   color: "red",
    // });
    // other_repair_action.addToPage(page, {
    //   x: 390,
    //   y: 115,
    //   height: 16,
    //   width: 100,
    // });

    page.drawText(`${rows[data].other_repair_action}`, { x: 405, y: 120, size: 10, });

    const page2 = pdfDoc.addPage([550, 750]);
    // page2.drawText('4.RESOURCE DATA',{ x: 130, y: 90, size: 12 })

    page2.drawText("5.RESOURCE DATA:", { x: 50, y: 700, size: 12, color: rgb(0, 0, 1) });

    // page2.drawText("(A)", { x: 100, y: 680, size: 12 });

    page2.drawText("(A) Spare Replaced From", { x: 50, y: 670, size: 10, color: rgb(0.5, 0, 0.5) });

    // const Spare_Replaced_From = form.createTextField("Spare_Replaced_From");
    // Spare_Replaced_From.setText(`${rows[data].Spare_Replaced_From}`, {
    //   color: "red",
    // });
    // Spare_Replaced_From.addToPage(page2, {
    //   x: 68,
    //   y: 640,
    //   height: 16,
    //   width: 100,
    // });
    page2.drawText(`${rows[data].Spare_Replaced_From}`, { x: 95, y: 650, size: 10, });

    // page2.drawText("(B)", { x: 235, y: 680, size: 12 });

    page2.drawText("(B) Spare Serial No", { x: 185, y: 670, size: 10, color: rgb(0.5, 0, 0.5) });

    // const spare_serial_number = form.createTextField("spare_serial_number");
    // spare_serial_number.setText(`${rows[data].spare_serial_number}`, {
    //   color: "red",
    // });
    // spare_serial_number.addToPage(page2, {
    //   x: 200,
    //   y: 640,
    //   height: 16,
    //   width: 100,
    // });

    page2.drawText(`${rows[data].spare_serial_number}`, { x: 225, y: 650, size: 10, });

    // page2.drawText("(C)", { x: 365, y: 680, size: 12 });

    page2.drawText("(C) Test Equipment", { x: 320, y: 670, size: 10, color: rgb(0.5, 0, 0.5) });

    // const test_equipmnt = form.createTextField("test_equipmnt");
    // test_equipmnt.setText(`${rows[data].test_equipmnt}`, { color: "red" });
    // test_equipmnt.addToPage(page2, { x: 340, y: 640, height: 16, width: 100 });

    page2.drawText(`${rows[data].test_equipmnt}`, { x: 360, y: 650, size: 10, });

    // page2.drawText("(D)", { x: 465, y: 680, size: 12 });

    page2.drawText("(D) Documentation", { x: 45, y: 610, size: 10, color: rgb(0.5, 0, 0.5) });

    // const documentaion = form.createTextField("documentaion");
    // documentaion.setText(`${rows[data].documentaion}`, { color: "red" });
    // documentaion.addToPage(page2, { x: 68, y: 582, height: 16, width: 140 });
    page2.drawText(`${rows[data].documentaion}`, { x: 60, y: 590, size: 10, });


    // page2.drawText("(E)", { x: 380, y: 580, size: 12 });

    page2.drawText(
      "(E) PCB/Module/Component replaced for rectification & its PATT No.",
      { x: 230, y: 610, size: 10, color: rgb(0.5, 0, 0.5) }
    );

    // const PCB_Module = form.createTextField("PCB_Module");
    // PCB_Module.setText(`${rows[data].PCB_Module}`, { color: "red" });
    // PCB_Module.addToPage(page2, { x: 250, y: 582, height: 16, width: 200 });

    page2.drawText(
      `${rows[data].PCB_Module}`,
      { x: 360, y: 590, size: 10, }
    );

    page2.drawText("6.CAUSE OF DELAY IN FAULT RECTIFICATION:", {
      x: 50,
      y: 540,
      size: 12,
      color: rgb(0, 0, 1),
    });

    // const cause_of_delay = form.createTextField("cause_of_delay");
    // cause_of_delay.setText(`${rows[data].cause_of_delay}`, { color: "red" });
    // cause_of_delay.addToPage(page2, { x: 330, y: 537, height: 16, width: 200 });
    page2.drawText(`${rows[data].cause_of_delay}`, {
      x: 350,
      y: 540,
      size: 12,
      color: rgb(0, 0, 0),
    });


    page2.drawText("7.VOICE OF THE CUSTOMER(Ship):", {
      x: 50,
      y: 500,
      size: 12,
      color: rgb(0, 0, 1),
    });
    page2.drawText("(Attach seperate sheet if required)", {
      x: 60,
      y: 490,
      size: 10,
      color: rgb(0, 0, 1),
    });

    // const voice_of_cust = form.createTextField("voice_of_cust");
    // voice_of_cust.setText(`${rows[data].voice_of_cust}`, { color: "red" });
    // voice_of_cust.addToPage(page2, { x: 330, y: 490, height: 16, width: 200 });
    page2.drawText(`${rows[data].voice_of_cust}`, {
      x: 350,
      y: 500,
      size: 12,
      color: rgb(0, 0, 0),
    });


    page2.drawText(
      "8.DEFECT/REPAIR REPORTED BY :",
      { x: 50, y: 450, size: 12, color: rgb(0, 0, 1), }
    );
    page2.drawText("(Name of the associated Maintainer)", {
      x: 60,
      y: 440,
      size: 10,
      color: rgb(0, 0, 1),
    });
    // page2.drawText('(Attach seperate sheet if required)', { x: 60, y: 390, size: 10 })

    // const name_maintainer = form.createTextField("name_maintainer");
    // name_maintainer.setText(`${rows[data].name_maintainer}`, { color: "red" });
    // name_maintainer.addToPage(page2, {
    //   x: 330,
    //   y: 440,
    //   height: 16,
    //   width: 200,
    // });

    page2.drawText(
      `${rows[data].name_maintainer}`,
      { x: 350, y: 450, size: 12, color: rgb(0, 0, 0), }
    );

    // Serialize the PDFDocument to bytes (a Uint8Array)
    const pdfBytes = await pdfDoc.save();

    // setPDf(pdfBytes)

    const bytes = new Uint8Array(pdfBytes);
    const blob = new Blob([bytes], { type: "application/pdf" });
    const docUrl = URL.createObjectURL(blob);
    setPDf(docUrl);
  };

  const handleClose = () => {
    setopenDialog(false);
  };

  const headersToBeSent = ['id', 'equipment_name', 'equipment_code', 'date_occurredA', 'date_occurredB', 'Ops_deployment', 'hour_meter_readingA', 'hour_meter_readingB', 'Maint_others', 'faul_occured', 'fault_detection', 'fault_category', 'self_diagnostics', 'cause_of_failure', 'Env_condition_temp', 'Env_condition_humidity', 'symptoms_observed', 'Effect_Op_Status', 'faulty_unit', 'serial_no', 'Fault_Localisation_hrs', 'Fault_Localisation_min', 'Repair_Validatio_hrs', 'Repair_Validation_mins', 'logistic_access_hrs', 'logistic_access_min', 'total_down_time_hrs', 'total_down_time_mins', 'repair_agency', 'other_repair_action', 'Spare_Replaced_From', 'spare_serial_number', 'test_equipmnt', 'documentaion', 'PCB_Module', 'cause_of_delay', 'voice_of_cust', 'name_maintainer', 'OperatorId', 'OperatorName', 'OperatorRole', 'createdAt', 'updatedAt']

  const viewer = useRef(null);

  const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
  });

  return (
    <>
      {/* {console.log("rows", rows)} */}
      <Typography
        style={{
          textOverflow: "ellipsis",
          overflow: "hidden",
          whiteSpace: "nowrap",
          fontWeight: "bold",
          color: "#000",
          fontSize: "1.4rem",
          textSizeAdjust: "auto",
          textAlign: "center",
          backgroundColor: "rgb(255, 231, 221)",
        }}
      >
        Fire Form Report
      </Typography>
      <TableContainer component={Paper}>
        <Table aria-label="simple table" >
          <TableHead>
            <TableRow>
              <TableCell style={{ fontWeight: "bolder" }}  >Show PDF</TableCell>
              <TableCell style={{ fontWeight: "bolder" }} align="left">Equipment Name </TableCell>
              <TableCell style={{ fontWeight: "bolder" }} align="left">Equipment Code</TableCell>
              <TableCell style={{ fontWeight: "bolder" }} align="left">Date Occurred(A)</TableCell>
              <TableCell style={{ fontWeight: "bolder" }} align="left">Date Occurred(B)</TableCell>

              <TableCell align="left" style={{ fontWeight: "bolder" }}>
                Hour Meter Reading(A)
              </TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>
                Hour Meter Reading(B)
              </TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Ops Deployment</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Maintaince Others</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Fault Occurred</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Fault Detection</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Fault Category</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Self Diagnostics</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Cause Of Failure</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Environment Condition Temp</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Environment Condition Humidity{" "}</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Symptoms Observed</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Effect On Operation Status</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Faulty Unit</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Serial No</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Fault Localisation Hrs</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Fault Localisation Min</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Repair Validation Hrs</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Repair Validation Mins</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Logistic Access Hrs</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Logistic Access Min</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Total Down Time Hrs</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Total Down Time Mins</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Repair Agency</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Other Repair Action</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Spare Replaced From</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Spare Serial Number</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Test Equipmnt</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}> Documentaion</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>PCB Module</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Cause Of Delay</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Voice Of Customer</TableCell>
              <TableCell align="left" style={{ fontWeight: "bolder" }}>Name Maintainer</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows?.map((row, index) => (
              <TableRow key={row.equipment_name}>
                {/* <StyledTableCell component="th" scope="row">
                  {row.id}
                </StyledTableCell> */}
                <TableCell align="left">
                  {/* <Button
                    onClick={(e) => {
                      getPDF(e.target.id);
                      setopenDialog(true);
                    }}
                    id={index}
                    size="large"
                    style={{ backgroundColor: "green", width:"50px" }}
                  >
                       <PictureAsPdf style={{ backgroundColor: "green", width:"2rem" ,height:'2rem'}}  ></PictureAsPdf>
                  </Button> */}
                  <Button
                    onClick={(e) => {
                      getPDF(e.target.id);
                      setopenDialog(true);
                    }}
                    id={index}
                    size="large"
                    style={{ backgroundColor: "green", width: "50px" }}
                  >
                    <IconButton
                      id={index}  // Ensure `id` is correctly passed here
                      onClick={(e) => {
                        getPDF(e.currentTarget.id);
                        setopenDialog(true);
                      }}
                      style={{ fontSize: 30 }}
                    >
                      <PictureAsPdf style={{ backgroundColor: "green", width: "2rem", height: '2rem', color: "white" }}  ></PictureAsPdf>
                    </IconButton>
                  </Button>
                  {/* <h6 onClick={generatePDF} style={{ color: "white" }} >
        <Tooltip title="View Pdf">
          <img src="/Icons/pdf.png" alt="hi" style={{ width: '50px', height: '50px' }} />
        </Tooltip>
      </h6> */}
                </TableCell>

                <TableCell align="center">
                  {row.equipment_name}
                </TableCell>
                <TableCell align="center">
                  {row.equipment_code}
                </TableCell>

                <TableCell align="center">
                  {row.date_occurredA}
                </TableCell>
                <TableCell align="center">
                  {row.date_occurredB}
                </TableCell>

                <TableCell align="center">
                  {row.hour_meter_readingA}
                </TableCell>
                <TableCell align="center">
                  {row.hour_meter_readingB}
                </TableCell>
                <TableCell align="center">
                  {row.Ops_deployment}
                </TableCell>

                <TableCell align="center">
                  {row.Maint_others}
                </TableCell>
                <TableCell align="center">
                  {row.fault_occurred}
                </TableCell>
                <TableCell align="center">
                  {row.fault_detection}
                </TableCell>
                <TableCell align="center">
                  {row.fault_category}
                </TableCell>
                <TableCell align="center">
                  {row.self_diagnostics}
                </TableCell>
                <TableCell align="center">
                  {row.cause_of_failure}
                </TableCell>
                <TableCell align="center">
                  {row.Env_condition_temp}
                </TableCell>
                <TableCell align="center">
                  {row.Env_condition_humidity}{" "}
                </TableCell>

                <TableCell align="center">
                  {row.symptoms_observed}
                </TableCell>
                <TableCell align="center">
                  {row.Effect_Op_Status}
                </TableCell>
                <TableCell align="center">
                  {row.faulty_unit}
                </TableCell>
                <TableCell align="center">{row.serial_no}</TableCell>
                <TableCell align="center">
                  {row.Fault_Localisation_hrs}
                </TableCell>
                <TableCell align="center">
                  {row.Fault_Localisation_min}
                </TableCell>

                <TableCell align="center">
                  {row.Repair_Validation_hrs}
                </TableCell>
                <TableCell align="center">
                  {row.Repair_Validation_mins}
                </TableCell>
                <TableCell align="center">
                  {row.logistic_access_hrs}
                </TableCell>
                <TableCell align="center">
                  {row.logistic_access_min}
                </TableCell>

                <TableCell align="center">
                  {row.total_down_time_hrs}
                </TableCell>
                <TableCell align="center">
                  {row.total_down_time_mins}
                </TableCell>
                <TableCell align="center">
                  {row.repair_agency}
                </TableCell>
                <TableCell align="center">
                  {row.other_repair_action}
                </TableCell>
                <TableCell align="center">
                  {row.Spare_Replaced_From}
                </TableCell>
                <TableCell align="center">
                  {row.spare_serial_number}
                </TableCell>
                <TableCell align="center">
                  {row.test_equipmnt}
                </TableCell>
                <TableCell align="center">
                  {" "}
                  {row.documentaion}
                </TableCell>
                <TableCell align="center">
                  {row.PCB_Module}
                </TableCell>
                <TableCell align="center">
                  {row.cause_of_delay}
                </TableCell>
                <TableCell align="center">
                  {row.voice_of_cust}
                </TableCell>
                <TableCell align="center">
                  {row.name_maintainer}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>


      <div style={{ maxWidth: "4rem", paddingTop: "3rem" }}>
        {rows && <CSVLink data={rows} headers={headersToBeSent} filename="FireFormTable.csv" style={{ fontWeight: "bolder" }}>

          <Button>

            <img src="/Icons/downloadcsv.png" alt="hi" style={{ width: '50px', height: '50px' }} />


          </Button>

        </CSVLink>}
      </div>




      {
        PDf && (
          //  <div width="100%"" height="50vh">
          <div style={{ height: "90vh" }} id={props.id}>
            <object width="100%" height="100%" data={PDf} >
              <param name="Muted" value="false"></param>
            </object>

          </div>

        )
      }
      {PDf && (
        <Dialog

          fullScreen


          maxWidth={"xl"}
          fullWidth={true}

          open={openDialog}
        // TransitionComponent={Transition}
        // keepMounted
        // onClose={handleClose}
        // aria-describedby="alert-dialog-slide-description"
        >
          <CustomDialogTitle onClick={handleClose} />

          <DialogContent>
            <div style={{ height: "90vh" }} id={props.id}>
              <object width="100%" height="100%" data={PDf} >
                <param name="Muted" value="false"></param>
              </object>

            </div>


          </DialogContent>

        </Dialog>


      )}


    </>
  );
}

// $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$ Stepper Form $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

export function EquipmentDetails(props) {
  const [formData, setFormData] = useState([{}]);
  const [editable, seteditable] = useState(false);

  const [formDataError, setFormDataError] = useState({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const handleError = (errors) => {
    let data = formData;
    for (let key in data) {
      if (data[key] == "") {
        data[key] = formDataError[key];
      }
    }

    props.data(data);

    props.geterrors(errors);
  };
  // console.log("activestep userdata", props.activestep, props.sendUserDataForm);

  useEffect(() => {
    setFormData(props.sendUserDataForm);
    setFormDataError(props.sendUserDataForm);
  }, [props.activestep]);

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    let keys = Object.keys(data);
    for (let key in data) {
      if (data[key] == "") {
        data[key] = props.sendUserDataForm[key];
      }
    }
    props.data(data);
    props.geterrors({});
  };

  //   const handleChangeEdit=(e,id)=>{
  //     seteditable(true)
  //     //   console.log("event",e.target.value)
  //     //   let localdata=formData
  //     //   localdata[id]=e.target.value
  //     //   setFormData(localdata)
  //   }

  //   handleSubmit(handleRegistration, handleError)
  return (
    <>
      <form onSubmit={handleSubmit(handleRegistration, handleError)}>
        <fieldset id="fieldset">
          <legend id="legendCover">Equipment Details</legend>
          <Box
            style={{
              marginTop: "10px",
              marginBottom: "10px",
              marginRight: "10px",
              marginLeft: "10px",
            }}
          >
            <Grid container spacing={5}>
              {layoutData.map((element) => (
                <>
                  <Grid item xs={6}>
                    <TextField
                      InputLabelProps={{
                        style: { fontSize: 18, paddingLeft: "2px" },
                      }}
                      focused
                      onInputCapture={(e) => {
                        setFormData({});
                        let localdata = formDataError;
                        localdata[element.id] = e.target.value;
                        setFormDataError(localdata);
                      }}
                      fullWidth
                      id={element.id}
                      label={element.label}
                      value={formData[element.id] ? formData[element.id] : null}
                      {...register(element.registerId, {
                        required: element.requiredText,
                      })}
                      helperText={
                        Object.keys(errors).length == 0
                          ? " "
                          : Object.keys(errors).includes(element.registerId)
                            ? errors[element.registerId].message
                              ? errors[element.registerId].message
                              : " "
                            : " "
                      }
                      error={
                        Object.keys(errors).length == 0
                          ? false
                          : Object.keys(errors).includes(element.registerId)
                            ? errors[element.registerId].message.length > 0
                              ? true
                              : false
                            : false
                      }
                      required
                    />
                  </Grid>
                </>
              ))}
              <button
                ref={props.submitRef}
                type="submit"
                style={{ display: "none" }}
              />{" "}
            </Grid>
          </Box>
        </fieldset>

        {/* </Container> */}
      </form>
    </>
  );
}

const usageData = [
  {
    type: "A",
    iddate: "date_occurred",
    idhr: "date_occurred",
    legend: "A",
    labelDate: "Date occured",
    labelhr: "Hour Meter Reading",

    registerIdhr: "hour_meter_readingA",
    registerIddate: "date_occurredA",

    requiredTextHr: "Please mention Hour Meter Reading ",
    requiredTextdate: "Please mention Date Occurred",
  },

  {
    type: "B",
    iddate: "date_occurred",
    idhr: "date_occurred",
    legend: "B",
    labelDate: "Date occured",
    labelhr: "Hour Meter Reading",

    registerIdhr: "hour_meter_readingB",
    registerIddate: "date_occurredB",

    requiredTextHr: "Please mention Hour Meter Reading ",
    requiredTextdate: "Please mention Date Occurred",
  },

  {
    type: "C",
    header: " (C)Usage in Hrs since last fault",

    children: [
      {
        id: "Ops_deployment",

        label: "Operation Deployment",

        registerID: "Ops_deployment",

        requiredTextH: "Please fill the above field ",
      },
      {
        id: "Maint_others",

        label: "Maintenance,Others",

        registerID: "Maint_others",

        requiredTextH: "Please fill the above field",
      },
    ],
  },
];



export function UsageData(props) {
  //   const {
  //     register,
  //     handleSubmit,
  //     formState: { errors },
  //   } = useForm({ mode: "onBlur" });

  //   const handleError = (errors) => {};

  //   //   this is called after clicking Submit Button
  //   const handleRegistration = (data) => {
  //     console.log("data2", data);
  //     props.data(data);
  //   };

  const timeElapsed = Date.now();
  const today = new Date(timeElapsed);
  const [value, setValue] = React.useState(today);

  const [formData, setFormData] = useState([{}]);
  const [editable, seteditable] = useState(false);

  const [formDataError, setFormDataError] = useState({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const handleError = (errors) => {
    let data = formData;
    for (let key in data) {
      if (data[key] == "") {
        data[key] = formDataError[key];
      }
    }

    //  console.log("data in errors in 2nd field", formData);

    props.data(data);

    props.geterrors(errors);
  };

  useEffect(() => {
    // console.log("Useeffect id called", props.sendUserDataForm);
    setFormData(props.sendUserDataForm);
    setFormDataError(props.sendUserDataForm);
  }, [props.activestep]);

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    //  console.log("Data in Usage", data);

    for (let key in data) {
      if (data[key] == "") {
        data[key] = props.sendUserDataForm[key];
      }
    }

    // console.log("data in 2nd form", data);
    props.data(data);
    props.geterrors({});
  };

  return (
    <>
      {/* {console.log("formData in 2nd form", formData)} */}
      <form
        id="my-form"
        onSubmit={handleSubmit(handleRegistration, handleError)}>
        <fieldset id="fieldset">
          <legend id="legendCover">Usage Data</legend>
          <Box
            style={{
              marginTop: "10px",
              marginBottom: "10px",
              marginRight: "10px",
              marginLeft: "10px",
            }}
          >
            {props.geterrors(errors)}
            <Grid container spacing={2}>
              {usageData.map((element) => (
                <>
                  {element.type != "C" && (
                    <Grid item xs={4}>
                      <fieldset id="fieldset">
                        <legend id="legendCoverMedium">
                          ({element.legend})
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
                              <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateTimePicker
                                  id={element.registerIddate}
                                  label={element.labelDate}
                                  value={value}
                                  // disableFuture={true}
                                  disablePast={true}
                                  // onChange={handleChange1}
                                  // disabled={submitStatus}
                                  // {...register("date_picker")}
                                  renderInput={(params) => (
                                    <TextField
                                      fullWidth
                                      {...params}
                                      // disabled={true}
                                      {...register(element.registerIddate)}
                                    />
                                  )}
                                />
                              </LocalizationProvider>
                            </Grid>
                            <br></br>

                            <Grid item xs={12}>
                              <TextField
                                focused
                                id={element.idhr}
                                fullWidth
                                label={element.labelhr}
                                value={
                                  formData[element.registerIdhr]
                                    ? formData[element.registerIdhr]
                                    : null
                                }
                                //   disabled={submitStatus}
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;
                                  localdata[element.registerIdhr] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                {...register(element.registerIdhr, {
                                  required: "Please Type Hour Meter Reading",

                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      element.registerIdhr
                                    )
                                      ? errors[element.registerIdhr].message
                                        ? errors[element.registerIdhr].message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      element.registerIdhr
                                    )
                                      ? errors[element.registerIdhr].message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </Box>
                      </fieldset>
                    </Grid>
                  )}

                  {element.type == "C" && (
                    <Grid item xs={4} lg={4} xl={4} md={4} sm={4}>
                      <fieldset id="fieldset">
                        <legend id="legendCoverSmall">
                          {/* (C)Environment Condition Around Failed Unit{" "} */}
                          {element.header}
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
                            {element.children.map((item) => (
                              <Grid item xs={12}>
                                <TextField
                                  focused
                                  onInputCapture={(e) => {
                                    setFormData({});
                                    let localdata = formDataError;
                                    // console.log(
                                    //   "set Form data  localdata[element.registerID]",
                                    //   localdata[item.registerID],
                                    //   item.registerID
                                    // );
                                    localdata[item.registerID] = e.target.value;
                                    setFormDataError(localdata);
                                  }}
                                  value={
                                    formData[item.registerID]
                                      ? formData[item.registerID]
                                      : null
                                  }
                                  id={item.id}
                                  fullWidth
                                  label={item.label}
                                  //   disabled={submitStatus}

                                  //   disabled={submitStatus}

                                  {...register(item.registerID, {
                                    required: "Please Fill the above field",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        item.registerID
                                      )
                                        ? errors[item.registerID].message
                                          ? errors[item.registerID].message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        item.registerID
                                      )
                                        ? errors[item.registerID].message.length >
                                          0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      </fieldset>
                    </Grid>
                  )}
                </>
              ))}

              {/* ....... */}
              {/* 
            <Grid item xs={6}>
              <fieldset id="fieldset">
                <legend id="legendCoverMedium">(B)</legend>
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
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                          id="date_rectified"
                          label="Date Rectified"
                          value={value}
                          disableFuture={true}
                          disablePast={true}
                          // onChange={handleChange1}
                          // disabled={submitStatus}
                          // {...register("date_picker")}
                          renderInput={(params) => (
                            <TextField
                              fullWidth
                              {...params}
                              // disabled={true}
                              {...register("date_rectified")}
                            />
                          )}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        id="hour_mtr_reading"
                        fullWidth
                        label="Hour Meter Reading"
                        //   disabled={submitStatus}

                        {...register("hour_mtr_reading", {
                          required: "Please Type Hour Meter Reading",
                        })}
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("hour_mtr_reading")
                            ? errors.hour_mtr_reading.message
                              ? errors.hour_mtr_reading.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0AdditionalData
                            ? false
                            : Object.keys(errors).includes("hour_mtr_reading")
                            ? errors.hour_mtr_reading.message.length > 0
                              ? true
                              : false
                            : false
                        }
                        required
                      ></TextField>
                    </Grid>
                  </Grid>
                </Box>
              </fieldset>
            </Grid> */}

              {/* <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
              <fieldset id="fieldsetWithoutBorder">
                <legend id="legendCoverSmall">
                  (C)Environment Condition Around Failed Unit{" "}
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
                    <Grid item xs={6}>
                      <TextField
                        id="Env_condition_temp"
                        fullWidth
                        label="Temperature"
                        //   disabled={submitStatus}

                        {...register("Env_condition_temp", {
                          required: "Please Select Temperature",
                        })}
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("Env_condition_temp")
                            ? errors.Env_condition_temp.message
                              ? errors.Env_condition_temp.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes("Env_condition_temp")
                            ? errors.Env_condition_temp.message.length > 0
                              ? true
                              : false
                            : false
                        }
                        required
                      ></TextField>
                    </Grid>
                    
                    
                  </Grid>
                </Box>
              </fieldset>
            </Grid>
 */}

              <button
                ref={props.submitRef}
                type="submit"
                style={{ display: "none" }}
              />
            </Grid>
          </Box>
        </fieldset>
        {/* </Container> */}
      </form>
    </>
  );
}

const faultOccurred = [
  {
    value: "1",
    label: "Ops Deployment",
  },
  {
    value: "2",
    label: "Trials",
  },
  {
    value: "3",
    label: "Scheduled Maintenance",
  },
];
const faultDetection = [
  {
    value: "1",
    label: "Self Diagnostics",
  },
  {
    value: "2",
    label: "Manual",
  },
  {
    value: "3",
    label: "Combination of Both",
  },
];
const CauseOfFailure = [
  {
    value: "1",
    label: "Random",
  },
  {
    value: "2",
    label: "Over Stress",
  },
  {
    value: "3",
    label: "During Repair",
  },
  {
    value: "4",
    label: "Design",
  },
  {
    value: "5",
    label: "Other",
  },
];
const faultCategory = [
  {
    value: "1",
    label: "Hardware",
  },
  {
    value: "2",
    label: "Software",
  },
  {
    value: "3",
    label: "Both",
  },
];
const selfDiagnostcs = [
  {
    value: "1",
    label: "Correct",
  },
  {
    value: "2",
    label: "Partly Correct",
  },
  {
    value: "3",
    label: "Wrong",
  },
  {
    value: "4",
    label: "NA",
  },
];
const RepairAgency = [
  {
    value: "1",
    label: "SS",
  },
  {
    value: "2",
    label: "DYD",
  },
  {
    value: "3",
    label: "OEM",
  },
  {
    value: "4",
    label: "System Itself",
  },
];
const Effect_on_OPs_Status = [
  {
    value: "1",
    label: "Fully Operational",
  },
  {
    value: "2",
    label: "Partially Operational",
  },
  {
    value: "3",
    label: "Non-Operational",
  },
];

const OtherRepairAction = [
  {
    value: "1",
    label: "Major Fabrication",
  },
  {
    value: "2",
    label: "Minor Fabrication",
  },
  {
    value: "3",
    label: "Major Manufacture",
  },
  {
    value: "4",
    label: "Minor Manufacture",
  },
];

export function FaultorRepairData(props) {
  // *************************************************************************** Date:29/11/2022

  const timeElapsed = Date.now();
  const today = new Date(timeElapsed);
  const [value, setValue] = React.useState(today);

  const [formData, setFormData] = useState({ fault_occurred: "", fault_category: "", fault_detection: "", self_diagnostics: "", cause_of_failure: "", Effect_Op_Status: "", repair_agency: "", other_repair_action: "", });
  const [editable, seteditable] = useState(false);

  const [formDataError, setFormDataError] = useState({ fault_occurred: "", fault_category: "", fault_detection: "", self_diagnostics: "", cause_of_failure: "", Effect_Op_Status: "", repair_agency: "", other_repair_action: "", });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const handleError = (errors) => {
    let data = formData;
    for (let key in data) {
      if (data[key] == "") {
        data[key] = formDataError[key];
      }
    }

    // console.log("data in errors in 2nd field", formData);

    props.data(data);

    props.geterrors(errors);
  };

  useEffect(() => {
    // console.log("Useeffect id called", props.sendUserDataForm);
    setFormData(props.sendUserDataForm);
    setFormDataError(props.sendUserDataForm);
  }, [props.activestep]);

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    // console.log("Data in Usage", data);

    for (let key in data) {
      if (data[key] == "") {
        data[key] = props.sendUserDataForm[key];
      }
    }

    // console.log("data in 2nd form", data);
    props.data(data);
    props.geterrors({});
  };

  // ****************************************************************
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm({ mode: "onBlur" });

  // const handleError = (errors) => {};

  // //   this is called after clicking Submit Button
  // const handleRegistration = (data) => {
  //   console.log("data", data);
  //   props.data(data);
  // };

  // const timeElapsed = Date.now();
  // const today = new Date(timeElapsed);
  // const [value, setValue] = React.useState(today);

  return (
    <>
      <form onSubmit={handleSubmit(handleRegistration, handleError)}>
        {/* {console.log("formData in 3rd Form", formDataError,formData)} */}
        <fieldset id="fieldset">
          {props.geterrors(errors)}
          <legend id="legendCover">Fault/Repair Data</legend>
          <Box
            style={{
              marginTop: "10px",
              marginBottom: "10px",
              marginRight: "10px",
              marginLeft: "10px",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">
                    (A)Fault Occurred During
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
                        {console.log(
                          "In textfield",
                          formData["fault_occurred"]
                        )}

                        <TextField
                          id="fault_occurred"
                          fullWidth
                          label="Fault Occurred During"
                          //   disabled={submitStatus}
                          select
                          {...register("fault_occurred", {
                            required: "Please Select Fault Occurred During",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("fault_occurred")
                                ? errors.fault_occurred.message
                                  ? errors.fault_occurred.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("fault_occurred")
                                ? errors.fault_occurred.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          required
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;
                            // console.log("Fault Dropdown", e.target);
                            localdata["fault_occurred"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["fault_occurred"] != undefined
                              ? formData["fault_occurred"]
                              : formDataError["fault_occurred"]
                          }
                        >
                          {faultOccurred.map((option) => (
                            <MenuItem
                              key={option.value}
                              id={option.label}
                              value={option.label}
                            >
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      {/* <br></br> */}
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>

              <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">(B)Fault Detection </legend>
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
                        {/* {console.log("formData",formData["fault_detection"],)} */}
                        <TextField
                          id="fault_detection"
                          fullWidth
                          label="Fault Detection"
                          //   disabled={submitStatus}
                          select
                          {...register("fault_detection", {
                            required: "Please Select Fault Detection",
                          })}

                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("fault_detection")
                                ? errors.fault_detection.message
                                  ? errors.fault_detection.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("fault_detection")
                                ? errors.fault_detection.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;
                            // console.log("Fault Dropdown", e.target);

                            localdata["fault_detection"] = e.target.value;
                            // console.log("localdata", localdata);
                            setFormDataError(localdata);
                          }}

                          value={
                            formData["fault_detection"] != undefined
                              ? formData["fault_detection"]
                              : formDataError["fault_detection"]
                          }

                          required
                        >
                          {faultDetection.map((option) => (
                            <MenuItem
                              key={option.value}
                              id={option.label}
                              value={option.label}
                            >
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>

              <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">(C) Fault Category </legend>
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
                        {/* {console.log("formData",formData["fault_category"])} */}
                        <TextField
                          id="fault_category"
                          fullWidth
                          label="Fault Category"
                          //   disabled={submitStatus}
                          select
                          {...register("fault_category", {
                            required: "Please Select Fault Category",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("fault_category")
                                ? errors.fault_category.message
                                  ? errors.fault_category.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("fault_category")
                                ? errors.fault_category.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["fault_category"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["fault_category"] != undefined
                              ? formData["fault_category"]
                              : formDataError["fault_category"]
                          }
                          required
                        >
                          {faultCategory.map((option) => (
                            <MenuItem key={option.value} value={option.label}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>
            </Grid>

            {/* <br></br> */}

            <Grid container spacing={2}>
              <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">(D)Self Diagnostics</legend>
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
                          id="self_diagnostics"
                          fullWidth
                          label="Self Diagnostics"
                          //   disabled={submitStatus}
                          select
                          {...register("self_diagnostics", {
                            required: "Please Select Self Diagnostics",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("self_diagnostics")
                                ? errors.self_diagnostics.message
                                  ? errors.self_diagnostics.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("self_diagnostics")
                                ? errors.self_diagnostics.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["self_diagnostics"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["self_diagnostics"] != undefined
                              ? formData["self_diagnostics"]
                              : formDataError["self_diagnostics"]
                          }
                          required
                        >
                          {selfDiagnostcs.map((option) => (
                            <MenuItem key={option.value}
                              value={option.label}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      {/* <br></br> */}
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>

              <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">(E)Cause Of Failure </legend>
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
                          id="cause_of_failure"
                          fullWidth
                          label="Cause Of Failure"
                          //   disabled={submitStatus}
                          select
                          {...register("cause_of_failure", {
                            required: "Please Select Fault Detection",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("cause_of_failure")
                                ? errors.cause_of_failure.message
                                  ? errors.cause_of_failure.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("cause_of_failure")
                                ? errors.cause_of_failure.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["cause_of_failure"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["cause_of_failure"] != undefined
                              ? formData["cause_of_failure"]
                              : formDataError["cause_of_failure"]
                          }
                          required
                        >
                          {CauseOfFailure.map((option) => (
                            <MenuItem key={option.value} value={option.label}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>
              <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">
                    (F)Environment Condition Around Failed Unit{" "}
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
                      <Grid item xs={6}>
                        <TextField
                          id="Env_condition_temp"
                          fullWidth
                          label="Temperature"
                          //   disabled={submitStatus}

                          {...register("Env_condition_temp", {
                            required: "Please Select Temperature",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes(
                                "Env_condition_temp"
                              )
                                ? errors.Env_condition_temp.message
                                  ? errors.Env_condition_temp.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes(
                                "Env_condition_temp"
                              )
                                ? errors.Env_condition_temp.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["Env_condition_temp"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["Env_condition_temp"] != undefined
                              ? formData["Env_condition_temp"]
                              : formDataError["Env_condition_temp"]
                          }
                          required
                        ></TextField>
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          id="Env_condition_humidity"
                          fullWidth
                          label="Humidity"
                          //   disabled={submitStatus}

                          {...register("Env_condition_humidity", {
                            required: "Please Select Humidity",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes(
                                "Env_condition_humidity"
                              )
                                ? errors.Env_condition_humidity.message
                                  ? errors.Env_condition_humidity.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes(
                                "Env_condition_humidity"
                              )
                                ? errors.Env_condition_humidity.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          value={
                            formData["Env_condition_humidity"] != undefined
                              ? formData["Env_condition_humidity"]
                              : formDataError["Env_condition_humidity"]
                          }
                          required
                        ></TextField>
                      </Grid>
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>

              {/* ........... */}

              <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <fieldset id="fieldsetWithoutBorder">
                      <legend id="legendCoverSmall">
                        (G)Symptoms Observed
                      </legend>
                      <Box
                        style={{
                          marginTop: "10px",
                          marginBottom: "10px",
                          marginRight: "10px",
                          marginLeft: "10px",
                        }}
                      >
                        <TextField
                          id="symptoms_observed"
                          fullWidth
                          multiline
                          // onInputCapture={(e) => {
                          //   setFormData({});
                          //   let localdata = formDataError;
                          //   console.log(
                          //     "set Form data  localdata[element.registerID]",
                          //     localdata[item.registerID],
                          //     item.registerID
                          //   );
                          //   localdata[item.registerID] = e.target.value;
                          //   setFormDataError(localdata);
                          // }}
                          // value={
                          //   formData[item.registerID]
                          //     ? formData[item.registerID]
                          //     : null
                          // }

                          onInputCapture={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["symptoms_observed"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["symptoms_observed"]
                              ? formData["symptoms_observed"]
                              : formDataError["symptoms_observed"]
                          }
                          label="Symptoms Observed"
                          //   disabled={submitStatus}

                          {...register("symptoms_observed", {
                            required: "Please type Symptoms Observed",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes(
                                "symptoms_observed"
                              )
                                ? errors.symptoms_observed.message
                                  ? errors.symptoms_observed.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes(
                                "symptoms_observed"
                              )
                                ? errors.symptoms_observed.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          required
                        ></TextField>
                      </Box>
                    </fieldset>
                  </Grid>

                  <Grid item xs={6}>
                    <fieldset id="fieldsetWithoutBorder">
                      <legend id="legendCoverSmall">
                        (H)Effect on Operation Status
                      </legend>
                      <Box
                        style={{
                          marginTop: "10px",
                          marginBottom: "10px",
                          marginRight: "10px",
                          marginLeft: "10px",
                        }}
                      >
                        <TextField
                          id="Effect_Op_Status"
                          fullWidth
                          multiline
                          select
                          label="Effect on Operation Status"
                          //   disabled={submitStatus}

                          {...register("Effect_Op_Status", {
                            required: "Please type Effect_Op_Status",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("Effect_Op_Status")
                                ? errors.Effect_Op_Status.message
                                  ? errors.Effect_Op_Status.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("Effect_Op_Status")
                                ? errors.Effect_Op_Status.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["Effect_Op_Status"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["Effect_Op_Status"] != undefined
                              ? formData["Effect_Op_Status"]
                              : formDataError["Effect_Op_Status"]
                          }
                          required
                        >
                          {Effect_on_OPs_Status.map((option) => (
                            <MenuItem key={option.value} value={option.label}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Box>
                    </fieldset>
                  </Grid>
                </Grid>
                {/* </Box> */}

                {/* </fieldset> */}
              </Grid>

              {/* ....... */}

              <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                <fieldset id="fieldsetWithoutBorder">
                  <legend id="legendCoverSmall">
                    (J)Fault Localization Details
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
                      <Grid item xs={6}>
                        <TextField
                          id="faulty_unit"
                          fullWidth
                          multiline
                          label="Faulty unit"
                          //   disabled={submitStatus}

                          {...register("faulty_unit", {
                            required: "Please type Faulty unit",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("faulty_unit")
                                ? errors.faulty_unit.message
                                  ? errors.faulty_unit.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("faulty_unit")
                                ? errors.faulty_unit.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onInputCapture={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["faulty_unit"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["faulty_unit"]
                              ? formData["faulty_unit"]
                              : formDataError["faulty_unit"]
                          }
                          required
                        ></TextField>
                      </Grid>
                      <Grid item xs={6}>
                        <TextField
                          id="serial_no"
                          fullWidth
                          multiline
                          label="Serial No."
                          //   disabled={submitStatus}

                          {...register("serial_no", {
                            required: "Please type Serial No",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("serial_no")
                                ? errors.serial_no.message
                                  ? errors.serial_no.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("serial_no")
                                ? errors.serial_no.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onInputCapture={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["serial_no"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["serial_no"]
                              ? formData["serial_no"]
                              : formDataError["serial_no"]
                          }
                          required
                        ></TextField>
                      </Grid>
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>

              {/* .......... */}

              {/* ..... */}

              <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                <fieldset id="fieldsetBorder">
                  <legend id="legendCoverSmall">
                    (K)Component of Down Time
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
                      <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">
                            Fault Localisation
                          </legend>
                          <Grid container spacing={0}>
                            <Grid item xs={6}>
                              <TextField
                                id="Fault_Localisation_hrs"
                                fullWidth
                                type="number"
                                label="HRS"
                                //   disabled={submitStatus}

                                {...register("Fault_Localisation_hrs", {
                                  required:
                                    "Please provide Fault Localisation in Hrs",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "Fault_Localisation_hrs"
                                    )
                                      ? errors.Fault_Localisation_hrs.message
                                        ? errors.Fault_Localisation_hrs.message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "Fault_Localisation_hrs"
                                    )
                                      ? errors.Fault_Localisation_hrs.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["Fault_Localisation_hrs"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                value={
                                  formData["Fault_Localisation_hrs"]
                                    ? formData["Fault_Localisation_hrs"]
                                    : formDataError["Fault_Localisation_hrs"]
                                }
                                required
                              ></TextField>
                            </Grid>
                            <Grid item xs={6}>
                              <TextField
                                id="Fault_Localisation_min"
                                fullWidth
                                type="number"
                                label="Min"
                                //   disabled={submitStatus}

                                {...register("Fault_Localisation_min", {
                                  required:
                                    "Please  provide Fault Localisation in Min",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "Fault_Localisation_min"
                                    )
                                      ? errors.Fault_Localisation_min.message
                                        ? errors.Fault_Localisation_min.message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "Fault_Localisation_min"
                                    )
                                      ? errors.Fault_Localisation_min.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                value={
                                  formData["Fault_Localisation_min"]
                                    ? formData["Fault_Localisation_min"]
                                    : formData["Fault_Localisation_min"]
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["Fault_Localisation_min"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </fieldset>
                      </Grid>

                      <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">
                            Repair Validation
                          </legend>
                          <Grid container spacing={0}>
                            <Grid item xs={6}>
                              <TextField
                                id="Repair_Validation_hrs"
                                fullWidth
                                type="number"
                                label="HRS"
                                //   disabled={submitStatus}

                                {...register("Repair_Validation_hrs", {
                                  required:
                                    "Please provide Repair Validation in Hrs",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "Repair_Validation_hrs"
                                    )
                                      ? errors.Repair_Validation_hrs.message
                                        ? errors.Repair_Validation_hrs.message
                                        : " "
                                      : " "
                                }
                                value={
                                  formData["Repair_Validation_hrs"]
                                    ? formData["Repair_Validation_hrs"]
                                    : formDataError["Repair_Validation_hrs"]
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "Repair_Validation_hrs"
                                    )
                                      ? errors.Repair_Validation_hrs.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["Repair_Validation_hrs"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                required
                              ></TextField>
                            </Grid>
                            <Grid item xs={6}>
                              <TextField
                                id="Repair_Validation_mins"
                                fullWidth
                                type="number"
                                label="Min"
                                //   disabled={submitStatus}

                                {...register("Repair_Validation_mins", {
                                  required:
                                    "Please provide Repair Validation in Min",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "Repair_Validation_mins"
                                    )
                                      ? errors.Repair_Validation_mins.message
                                        ? errors.Repair_Validation_mins.message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "Repair_Validation_mins"
                                    )
                                      ? errors.Repair_Validation_mins.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                value={
                                  formData["Repair_Validation_mins"]
                                    ? formData["Repair_Validation_mins"]
                                    : formDataError["Repair_Validation_mins"]
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["Repair_Validation_mins"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </fieldset>
                      </Grid>
                      <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">
                            Logistic Access Time
                          </legend>
                          <Grid container spacing={0}>
                            <Grid item xs={6}>
                              <TextField
                                id="logistic_access_hrs"
                                fullWidth
                                type="number"
                                label="HRS"
                                //   disabled={submitStatus}

                                {...register("logistic_access_hrs", {
                                  required:
                                    "Please provide Logistic Access Time in Hrs",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "logistic_access_hrs"
                                    )
                                      ? errors.logistic_access_hrs.message
                                        ? errors.logistic_access_hrs.message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "logistic_access_hrs"
                                    )
                                      ? errors.logistic_access_hrs.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["logistic_access_hrs"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                value={
                                  formData["logistic_access_hrs"]
                                    ? formData["logistic_access_hrs"]
                                    : formDataError["logistic_access_hrs"]
                                }
                                required
                              ></TextField>
                            </Grid>
                            <Grid item xs={6}>
                              <TextField
                                id="logistic_access_min"
                                fullWidth
                                type="number"
                                label="Min"
                                //   disabled={submitStatus}

                                {...register("logistic_access_min", {
                                  required:
                                    "provide Logistic Access Time in Min",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "logistic_access_min"
                                    )
                                      ? errors.logistic_access_min.message
                                        ? errors.logistic_access_min.message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "logistic_access_min"
                                    )
                                      ? errors.logistic_access_min.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                value={
                                  formData["logistic_access_min"]
                                    ? formData["logistic_access_min"]
                                    : formDataError["logistic_access_min"]
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["logistic_access_min"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </fieldset>
                      </Grid>

                      <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">Total Down Time</legend>
                          <Grid container spacing={0}>
                            <Grid item xs={6}>
                              <TextField
                                id="total_down_time_hrs"
                                fullWidth
                                type="number"
                                label="HRS"
                                //   disabled={submitStatus}

                                {...register("total_down_time_hrs", {
                                  required:
                                    "Please provide Total Down Time in Hrs",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "total_down_time_hrs"
                                    )
                                      ? errors.total_down_time_hrs.message
                                        ? errors.total_down_time_hrs.message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "total_down_time_hrs"
                                    )
                                      ? errors.total_down_time_hrs.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                value={
                                  formData["total_down_time_hrs"]
                                    ? formData["total_down_time_hrs"]
                                    : formDataError["total_down_time_hrs"]
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["total_down_time_hrs"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                required
                              ></TextField>
                            </Grid>
                            <Grid item xs={6}>
                              <TextField
                                id="total_down_time_mins"
                                fullWidth
                                type="number"
                                label="Min"
                                //   disabled={submitStatus}

                                {...register("total_down_time_mins", {
                                  required:
                                    "Please  provide Total Down Time in Min",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      "total_down_time_mins"
                                    )
                                      ? errors.total_down_time_mins.message
                                        ? errors.total_down_time_mins.message
                                        : " "
                                      : " "
                                }
                                onInputCapture={(e) => {
                                  setFormData({});
                                  let localdata = formDataError;

                                  localdata["total_down_time_mins"] =
                                    e.target.value;
                                  setFormDataError(localdata);
                                }}
                                value={
                                  formData["total_down_time_mins"]
                                    ? formData["total_down_time_mins"]
                                    : formDataError["total_down_time_mins"]
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      "total_down_time_mins"
                                    )
                                      ? errors.total_down_time_mins.message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </fieldset>
                      </Grid>
                    </Grid>
                  </Box>
                </fieldset>
              </Grid>
              {/* .... */}
              <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                {/* <fieldset id="fieldsetBorder">
                  <legend id="legendCoverSmall">
                    (L)Repair Agency
                  </legend> */}
                <Box
                  style={{
                    marginTop: "10px",
                    marginBottom: "10px",
                    marginRight: "10px",
                    marginLeft: "10px",
                  }}
                >
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <fieldset id="fieldsetWithoutBorder">
                        <legend id="legendCoverSmall">(L)Repair Agency</legend>
                        <TextField
                          id="repair_agency"
                          fullWidth
                          label="Repair Agency"
                          //   disabled={submitStatus}
                          select
                          {...register("repair_agency", {
                            required: "Please Select Repair Agency",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? " "
                              : Object.keys(errors).includes("repair_agency")
                                ? errors.repair_agency.message
                                  ? errors.repair_agency.message
                                  : " "
                                : " "
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes("repair_agency")
                                ? errors.repair_agency.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["repair_agency"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["repair_agency"]
                              ? formData["repair_agency"]
                              : formDataError["repair_agency"]
                          }
                          required
                        >
                          {RepairAgency.map((option) => (
                            <MenuItem key={option.value} value={option.label}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </fieldset>
                    </Grid>
                    <Grid item xs={6}>
                      <fieldset id="fieldsetWithoutBorder">
                        <legend id="legendCoverSmall">
                          (M)Other Repair Action
                        </legend>
                        <TextField
                          id="other_repair_action"
                          fullWidth
                          label="Other Repair Action"
                          //   disabled={submitStatus}
                          select
                          {...register("other_repair_action", {
                            required: "Please Select Other Repair Action",
                          })}
                          helperText={
                            Object.keys(errors).length == 0
                              ? ""
                              : Object.keys(errors).includes(
                                "other_repair_action"
                              )
                                ? errors.other_repair_action.message
                                  ? errors.other_repair_action.message
                                  : ""
                                : ""
                          }
                          error={
                            Object.keys(errors).length == 0
                              ? false
                              : Object.keys(errors).includes(
                                "other_repair_action"
                              )
                                ? errors.other_repair_action.message.length > 0
                                  ? true
                                  : false
                                : false
                          }
                          onChange={(e) => {
                            setFormData({});
                            let localdata = formDataError;

                            localdata["other_repair_action"] = e.target.value;
                            setFormDataError(localdata);
                          }}
                          value={
                            formData["other_repair_action"]
                              ? formData["other_repair_action"]
                              : formDataError["other_repair_action"]
                          }
                          required
                        >
                          {OtherRepairAction.map((option) => (
                            <MenuItem key={option.value} value={option.label}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </TextField>
                      </fieldset>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
            <button
              ref={props.submitRef}
              type="submit"
              style={{ display: "none" }}
            />
          </Box>
        </fieldset>
      </form>
      {/* </Container> */}
    </>
  );
}

const spareReplaced = [
  {
    value: "1",
    label: "OBS",

  },
  {
    value: "2",
    label: "B&D Spares",
  },
  {
    value: "3",
    label: "T&T Spares",
  },
  {
    value: "4",
    label: "Nil Spare Used",
  },
  {
    value: "5",
    label: "Others",
  },
];
const TestEquip = [
  {
    value: "1",
    label: "BITE",
  },
  {
    value: "2",
    label: "On Board TE",
  },
  {
    value: "3",
    label: "Other Specify",
  },
];
const Documentation = [
  {
    value: "1",
    label: "On Board Manuals",
  },
  {
    value: "2",
    label: "DYD Manuals",
  },
  {
    value: "3",
    label: "IETM",
  },
  {
    value: "4",
    label: "Other",
  },
];

export function ResourceData(props) {


  const [formData, setFormData] = useState({});
  const [editable, seteditable] = useState(false);

  const [formDataError, setFormDataError] = useState({ Spare_Replaced_From: "", test_equipmnt: "", documentaion: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const handleError = (errors) => {
    let data = formData;
    for (let key in data) {
      if (data[key] == "") {
        data[key] = formDataError[key];
      }
    }

    // console.log("data in errors in 2nd field", formData);

    props.data(data);

    props.geterrors(errors);
  };

  useEffect(() => {
    // console.log("Useeffect id called", props.sendUserDataForm);
    setFormData(props.sendUserDataForm);
    setFormDataError(props.sendUserDataForm);
  }, [props.activestep]);

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    // console.log("Data in Usage", data);

    for (let key in data) {
      if (data[key] == "") {
        data[key] = props.sendUserDataForm[key];
      }
    }

    // console.log("data in 2nd form", data);
    props.data(data);
    props.geterrors({});
  };





  return (
    <>
      <form onSubmit={handleSubmit(handleRegistration, handleError)}>
        <fieldset id="fieldset">
          {props.geterrors(errors)}
          <legend id="legendCover"> Resource Data</legend>
          <Box
            style={{
              marginTop: "10px",
              marginBottom: "10px",
              marginRight: "10px",
              marginLeft: "10px",
            }}
          ></Box>
        </fieldset>

        <Grid container spacing={2}>
          <Grid item xs={3}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">(A)Spare Replaced From</legend>
              <br />
              <TextField
                id="Spare_Replaced_From"
                fullWidth
                focused
                label="Other Repair Action"

                //   disabled={submitStatus}
                select
                {...register("Spare_Replaced_From", {
                  required: "Please Select Spare Replaced From",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("Spare_Replaced_From")
                      ? errors.Spare_Replaced_From.message
                        ? errors.Spare_Replaced_From.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("Spare_Replaced_From")
                      ? errors.Spare_Replaced_From.message.length > 0
                        ? true
                        : false
                      : false
                }
                onChange={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["Spare_Replaced_From"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["Spare_Replaced_From"]
                    ? formData["Spare_Replaced_From"]
                    : formDataError["Spare_Replaced_From"]
                }
                required
              >
                {spareReplaced.map((option) => (
                  <MenuItem key={option.value} value={option.label} >
                    {option.label}

                  </MenuItem>
                ))}
              </TextField>
            </fieldset>
          </Grid>
          <Grid item xs={3}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">(B)Spare Serial Number</legend>
              <br />
              <TextField
                id="spare_serial_number"
                fullWidth
                label="Spare Serial Number"
                focused
                //   disabled={submitStatus}
                //multiline
                {...register("spare_serial_number", {
                  required: "Please Provide Spare Serial Number",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("spare_serial_number")
                      ? errors.spare_serial_number.message
                        ? errors.spare_serial_number.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("spare_serial_number")
                      ? errors.spare_serial_number.message.length > 0
                        ? true
                        : false
                      : false
                }
                onInputCapture={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["spare_serial_number"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["spare_serial_number"]
                    ? formData["spare_serial_number"]
                    : formDataError["spare_serial_number"]
                }
                required
              ></TextField>
            </fieldset>
          </Grid>
          <Grid item xs={3}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">(C)Test Equipment</legend>
              <br />
              <TextField
                id="test_equipmnt"
                fullWidth
                focused
                label="Test Equipment"
                //   disabled={submitStatus}
                select
                {...register("test_equipmnt", {
                  required: "Please Select Test Equipment",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("test_equipmnt")
                      ? errors.test_equipmnt.message
                        ? errors.test_equipmnt.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("test_equipmnt")
                      ? errors.test_equipmnt.message.length > 0
                        ? true
                        : false
                      : false

                }
                onChange={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["test_equipmnt"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["test_equipmnt"]
                    ? formData["test_equipmnt"]
                    : formDataError["test_equipmnt"]
                }

                required
              >
                {TestEquip.map((option) => (
                  <MenuItem key={option.value} value={option.label}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </fieldset>
          </Grid>
          <Grid item xs={3}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">(D)Documentation</legend>
              <br />
              <TextField
                id="documentaion"
                fullWidth
                label="Documentation"
                //   disabled={submitStatus}
                select
                focused
                {...register("documentaion", {
                  required: "Please Select Documentation",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("documentaion")
                      ? errors.documentaion.message
                        ? errors.documentaion.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("documentaion")
                      ? errors.documentaion.message.length > 0
                        ? true
                        : false
                      : false
                }
                onChange={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["documentaion"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["documentaion"]
                    ? formData["documentaion"]
                    : formDataError["documentaion"]
                }

                required
              >
                {Documentation.map((option) => (
                  <MenuItem key={option.value} value={option.label}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </fieldset>
          </Grid>
          <Grid item xs={12}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">
                (E)PCB/Module/Component replaced for rectification & its PART No
              </legend>
              <br />
              <TextField
                id="PCB_Module"
                fullWidth
                focused
                label="PCB/Module/Component replaced for rectification & its PART No"
                //   disabled={submitStatus}
                multiline
                {...register("PCB_Module", {
                  required: "Please Provide PART Number",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("PCB_Module")
                      ? errors.PCB_Module.message
                        ? errors.PCB_Module.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("PCB_Module")
                      ? errors.PCB_Module.message.length > 0
                        ? true
                        : false
                      : false
                }
                onInputCapture={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["PCB_Module"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["PCB_Module"]
                    ? formData["PCB_Module"]
                    : formDataError["PCB_Module"]
                }
                required
              ></TextField>
            </fieldset>
          </Grid>
        </Grid>
        <button
          ref={props.submitRef}
          type="submit"
          style={{ display: "none" }}
        />
      </form>
    </>
  );
}

// ....................

export function AdditionalData(props) {
  const [formData, setFormData] = useState({});
  const [editable, seteditable] = useState(false);

  const [formDataError, setFormDataError] = useState({});

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched" });

  const handleError = (errors) => {
    let data = formData;
    for (let key in data) {
      if (data[key] == "") {
        data[key] = formDataError[key];
      }
    }

    // console.log("data in errors in 2nd field", formData);

    props.data(data);

    props.geterrors(errors);
  };

  useEffect(() => {
    // console.log("Useeffect id called", props.sendUserDataForm);
    setFormData(props.sendUserDataForm);
    setFormDataError(props.sendUserDataForm);
  }, [props.activestep]);

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    // console.log("Data in Usage", data);

    for (let key in data) {
      if (data[key] == "") {
        data[key] = props.sendUserDataForm[key];
      }
    }

    // console.log("data in 2nd form", data);
    props.data(data);
    props.geterrors({});
  };

  return (
    <>
      <form onSubmit={handleSubmit(handleRegistration, handleError)}>
        <fieldset id="fieldset">
          {props.geterrors(errors)}
          <legend id="legendCover"> Additional Data</legend>
          <Box
            style={{
              marginTop: "10px",
              marginBottom: "10px",
              marginRight: "10px",
              marginLeft: "10px",
            }}
          ></Box>
        </fieldset>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">
                Cause of delay in fault rectification
              </legend>
              <br />
              <TextField
                id="cause_of_delay"
                focused
                fullWidth
                label="Cause of delay in fault rectification"
                //   disabled={submitStatus}
                multiline
                {...register("cause_of_delay", {
                  required:
                    "Please Provide Cause of delay in fault rectification",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("cause_of_delay")
                      ? errors.cause_of_delay.message
                        ? errors.cause_of_delay.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("cause_of_delay")
                      ? errors.cause_of_delay.message.length > 0
                        ? true
                        : false
                      : false
                }
                onInputCapture={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["cause_of_delay"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["cause_of_delay"]
                    ? formData["cause_of_delay"]
                    : formDataError["cause_of_delay"]
                }
                required
              ></TextField>
            </fieldset>
          </Grid>

          <Grid item xs={12}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">Voice of the Customer(Ship)</legend>
              <br />
              <TextField
                id="voice_of_cust"
                fullWidth
                focused
                label="  Voice of the Customer(Ship)"
                //   disabled={submitStatus}
                multiline
                {...register("voice_of_cust", {
                  required: "Please Provide Voice of the Customer(Ship)",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("voice_of_cust")
                      ? errors.voice_of_cust.message
                        ? errors.voice_of_cust.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("voice_of_cust")
                      ? errors.voice_of_cust.message.length > 0
                        ? true
                        : false
                      : false
                }
                onInputCapture={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["voice_of_cust"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["voice_of_cust"]
                    ? formData["voice_of_cust"]
                    : formDataError["voice_of_cust"]
                }

                required
              ></TextField>
            </fieldset>
          </Grid>
          <Grid item xs={12}>
            <fieldset id="fieldsetWithoutBorder">
              <legend id="legendCoverSmall">
                Defect/Repair reported by (Name of the associated Maintainer)
              </legend>
              <br />
              <TextField
                id="name_maintainer"
                fullWidth
                label="Defect/Repair reported by (Name of the associated Maintainer)"
                //   disabled={submitStatus}
                focused
                multiline
                {...register("name_maintainer", {
                  required: "Please Provide Name of the associated Maintainer",
                })}
                helperText={
                  Object.keys(errors).length == 0
                    ? ""
                    : Object.keys(errors).includes("name_maintainer")
                      ? errors.name_maintainer.message
                        ? errors.name_maintainer.message
                        : ""
                      : ""
                }
                error={
                  Object.keys(errors).length == 0
                    ? false
                    : Object.keys(errors).includes("name_maintainer")
                      ? errors.name_maintainer.message.length > 0
                        ? true
                        : false
                      : false
                }
                onInputCapture={(e) => {
                  setFormData({});
                  let localdata = formDataError;

                  localdata["name_maintainer"] = e.target.value;
                  setFormDataError(localdata);
                }}
                value={
                  formData["name_maintainer"]
                    ? formData["name_maintainer"]
                    : formDataError["name_maintainer"]
                }
                required
              ></TextField>
            </fieldset>
          </Grid>
        </Grid>

        <button
          ref={props.submitRef}
          type="submit"
          style={{ display: "none" }}
        />
      </form>
    </>
  );
}






function AllFormDataIntoSinglePage() {


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: "onBlur" });
  const dispatch = useDispatch();

  const [subMessage, setsubMessage] = useState("");
  const [SparesData, SetSparesData] = React.useState([])
  const [SerialNumbers, SetSerialNumbers] = React.useState([])
  const [SpareType, SetSpareType] = React.useState("")



  const submitStatus = useSelector(
    (state) => state.FireFormReducer.fireformSubmitStatus
  );


  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)

  //var ServerIP = "http://192.168.0.20:8081";
  var ServerIP = "http://127.0.0.1:8081";
  var API2 = '/GetSparesOBS';

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {

        ServerIP = configDetails.project[0].ServerIP[0].NodeServerIP

      }

    }

  }
  var baseURL = ServerIP + API2
  const handleChangeMenu = (event) => {


    if (event.target.value === "B&D Spares") {
      SetSpareType("BD")
      baseURL = ServerIP + "/GetSparesBD"
      DataFromServer()



    }
    else if (event.target.value === "OBS") {
      baseURL = ServerIP + "/GetSparesOBS"
      DataFromServer()
      SetSpareType("OBS")
    }
    else {

      SetSerialNumbers([])
      SetSpareType("")
    }

    // Perform any additional actions based on the selected option
  };


  const DataFromServer = () => {

    axios.get(baseURL).then((response) => {

      SetSparesData(response.data.data)
      const serialNumbers = response.data.data.map(item => item.SerialNumber);
      SetSerialNumbers(serialNumbers)



    }).catch((err) => {

      SetSparesData(SPARESPAGEDEFAULTDATA)

    })

  }



  const user = JSON.parse(localStorage.getItem('user'));
  const handleError = (errors) => { };

  //   this is called after clicking Submit Button



  const handleRegistration = (data) => {



    let array = Object.entries(data);

    let data1 = array.pop()
    let data2 = array.pop()

    let finalArray = []

    array.splice(6, 0, data1, data2);

    let finalData = Object.fromEntries(array)
    finalData.OperatorId = user.id;
    finalData.OperatorName = user.username;
    finalData.OperatorRole = user.userRole;



    // console.log("5555555555",SparesData)
    let DATAID = SparesData.filter((item) => {

      return (item.SerialNumber === finalData.spare_serial_number)

    })

    // console.log("DATAID",DATAID[0].ID)

    dispatch(sendFireFormData(finalData, ServerIP, SpareType, DATAID));




  };
  useEffect(() => {
    window.setTimeout(() => {
      dispatch(getFireFormSubmitStatus(""));
      setsubMessage("");
    }, 1000);
  }, [subMessage]);

  useEffect(() => {
    if (submitStatus) {
      reset();
      setsubMessage(submitStatus);
    }
  }, [submitStatus]);

  const [selectedDateA, setSelectedDateA] = useState(new Date());
  const [selectedDateB, setSelectedDateB] = useState(new Date());

  function handleChangeData(date, id) {

    if (id == "date_occurredA") {
      const dateObject = new Date(date);
      const formattedDate = dateObject.toLocaleString("en-US", {
        month: "2-digit", // 2-digit numeric representation of the month (01 for January, 02 for February, etc.)
        day: "2-digit", // 2-digit numeric representation of the day of the month
        year: "numeric", // 4-digit numeric representation of the year
        hour: "2-digit", // 2-digit numeric representation of the hour (12-hour clock)
        minute: "2-digit", // 2-digit numeric representation of the minute
        hour12: true, // Use 12-hour clock (AM/PM)
      });

      setSelectedDateA(formattedDate); // Update state with the selected date

    }
    if (id == "date_occurredB") {
      const dateObject = new Date(date);
      const formattedDate = dateObject.toLocaleString("en-US", {
        month: "2-digit", // 2-digit numeric representation of the month (01 for January, 02 for February, etc.)
        day: "2-digit", // 2-digit numeric representation of the day of the month
        year: "numeric", // 4-digit numeric representation of the year
        hour: "2-digit", // 2-digit numeric representation of the hour (12-hour clock)
        minute: "2-digit", // 2-digit numeric representation of the minute
        hour12: true, // Use 12-hour clock (AM/PM)
      });

      setSelectedDateB(formattedDate); // Update state with the selected date

    }

  }




  return (
    <>
      {/* {console.log("submitStatus in Single Form",submitStatus)} */}
      <form onSubmit={handleSubmit(handleRegistration, handleError)}>
        <Container
          style={{
            marginBottom: "10vh",
          }}
        >
          {/* /****Equipments Data Starts */}

          <fieldset id="fieldset">
            <legend id="legendCover">Equipment Details</legend>

            <Box
              style={{
                marginTop: "10px",
                marginBottom: "10px",
                marginRight: "10px",
                marginLeft: "10px",
              }}
            >
              <Grid container spacing={5}>
                {layoutData.map((element) => (
                  <>
                    <Grid item xs={6}>
                      <TextField
                        InputLabelProps={{
                          style: { fontSize: 18, paddingLeft: "2px" },
                        }}
                        focused
                        fullWidth
                        id={element.id}
                        label={element.label}
                        // value={formData[element.id] ? formData[element.id] : null}
                        {...register(element.registerId, {
                          required: element.requiredText,
                        })}
                        helperText={
                          Object.keys(errors).length == 0
                            ? " "
                            : Object.keys(errors).includes(element.registerId)
                              ? errors[element.registerId].message
                                ? errors[element.registerId].message
                                : " "
                              : " "
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes(element.registerId)
                              ? errors[element.registerId].message.length > 0
                                ? true
                                : false
                              : false
                        }
                        required
                      />
                    </Grid>
                  </>
                ))}
              </Grid>
            </Box>
          </fieldset>

          {/* /****Usage Data Starts */}

          <fieldset id="fieldset">
            <legend id="legendCover">Usage Data</legend>

            <Grid container spacing={2}>
              {usageData.map((element) => (
                <>
                  {(element.type != "C" && element.type != "B") && (
                    <Grid item xs={4}>
                      <fieldset id="fieldset">
                        <legend id="legendCoverMedium">
                          ({element.legend})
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
                              <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateTimePicker
                                  id={element.registerIddate}
                                  label={element.labelDate}
                                  disableFuture={true}
                                  onChange={(date) => handleChangeData(date, element.registerIddate)} // Pass date and ID to handleChangeData
                                  value={selectedDateA} // Update value based on selectedDate  
                                  renderInput={(params) => (
                                    <TextField
                                      fullWidth
                                      {...params}
                                      value={selectedDateA} // Update value based on selectedDate
                                      //disabled={false} // Ensure the input is enabled
                                      {...register(element.registerIddate)}
                                    />
                                  )}
                                />

                              </LocalizationProvider>
                            </Grid>
                            <br></br>

                            <Grid item xs={12}>
                              <TextField
                                focused
                                id={element.idhr}
                                fullWidth
                                label={element.labelhr}
                                //   disabled={submitStatus}

                                {...register(element.registerIdhr, {
                                  required: "Please Type Hour Meter Reading",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      element.registerIdhr
                                    )
                                      ? errors[element.registerIdhr].message
                                        ? errors[element.registerIdhr].message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      element.registerIdhr
                                    )
                                      ? errors[element.registerIdhr].message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </Box>
                      </fieldset>
                    </Grid>
                  )}
                  {(element.type != "C" && element.type != "A") && (
                    <Grid item xs={4}>
                      <fieldset id="fieldset">
                        <legend id="legendCoverMedium">
                          ({element.legend})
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
                              <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DateTimePicker
                                  id={element.registerIddate}
                                  label={element.labelDate}
                                  disableFuture={true}
                                  onChange={(date) => handleChangeData(date, element.registerIddate)} // Pass date and ID to handleChangeData
                                  value={selectedDateB} // Update value based on selectedDate  
                                  renderInput={(params) => (
                                    <TextField
                                      fullWidth
                                      {...params}
                                      value={selectedDateB} // Update value based on selectedDate
                                      //disabled={false} // Ensure the input is enabled
                                      {...register(element.registerIddate)}
                                    />
                                  )}
                                />

                              </LocalizationProvider>
                            </Grid>
                            <br></br>

                            <Grid item xs={12}>
                              <TextField
                                focused
                                id={element.idhr}
                                fullWidth
                                label={element.labelhr}
                                //   disabled={submitStatus}

                                {...register(element.registerIdhr, {
                                  required: "Please Type Hour Meter Reading",
                                })}
                                helperText={
                                  Object.keys(errors).length == 0
                                    ? " "
                                    : Object.keys(errors).includes(
                                      element.registerIdhr
                                    )
                                      ? errors[element.registerIdhr].message
                                        ? errors[element.registerIdhr].message
                                        : " "
                                      : " "
                                }
                                error={
                                  Object.keys(errors).length == 0
                                    ? false
                                    : Object.keys(errors).includes(
                                      element.registerIdhr
                                    )
                                      ? errors[element.registerIdhr].message
                                        .length > 0
                                        ? true
                                        : false
                                      : false
                                }
                                required
                              ></TextField>
                            </Grid>
                          </Grid>
                        </Box>
                      </fieldset>
                    </Grid>
                  )}
                  {element.type == "C" && (
                    <Grid item xs={4} lg={4} xl={4} md={4} sm={4}>
                      <fieldset id="fieldset">
                        <legend id="legendCoverSmall">
                          {/* (C)Environment Condition Around Failed Unit{" "} */}
                          {element.header}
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
                            {element.children.map((item) => (
                              <Grid item xs={12}>
                                <TextField
                                  focused
                                  id={item.id}
                                  fullWidth
                                  label={item.label}

                                  //   disabled={submitStatus}

                                  {...register(item.registerID, {
                                    required: "Please Fill the above field",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        item.registerID
                                      )
                                        ? errors[item.registerID].message
                                          ? errors[item.registerID].message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        item.registerID
                                      )
                                        ? errors[item.registerID].message.length >
                                          0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      </fieldset>
                    </Grid>
                  )}
                </>
              ))}
            </Grid>
          </fieldset>
          {/* /****Usage Data Ends */}

          {/* /* Fault Data Starts*/}

          <fieldset id="fieldset">
            <legend id="legendCover">Fault/Repair Data</legend>
            <Box
              style={{
                marginTop: "10px",
                marginBottom: "10px",
                marginRight: "10px",
                marginLeft: "10px",
              }}
            >
              <Grid container spacing={2}>
                <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">
                      (A)Fault Occurred During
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
                            id="fault_occurred"
                            fullWidth
                            label="Fault Occurred During"
                            //   disabled={submitStatus}
                            select
                            {...register("fault_occurred", {
                              required: "Please Select Fault Occurred During",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes("fault_occurred")
                                  ? errors.fault_occurred.message
                                    ? errors.fault_occurred.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes("fault_occurred")
                                  ? errors.fault_occurred.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {faultOccurred.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                        {/* <br></br> */}
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>

                <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">(B)Fault Detection </legend>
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
                            id="fault_detection"
                            fullWidth
                            label="Fault Detection"
                            //   disabled={submitStatus}
                            select
                            {...register("fault_detection", {
                              required: "Please Select Fault Detection",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "fault_detection"
                                )
                                  ? errors.fault_detection.message
                                    ? errors.fault_detection.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "fault_detection"
                                )
                                  ? errors.fault_detection.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {faultDetection.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>
                <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">(C) Fault Category </legend>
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
                            id="fault_category"
                            fullWidth
                            label="Fault Category"
                            //   disabled={submitStatus}
                            select
                            {...register("fault_category", {
                              required: "Please Select Fault Category",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes("fault_category")
                                  ? errors.fault_category.message
                                    ? errors.fault_category.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes("fault_category")
                                  ? errors.fault_category.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {faultCategory.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>
              </Grid>

              {/* <br></br> */}

              <Grid container spacing={2}>
                <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">(D)Self Diagnostics</legend>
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
                            id="self_diagnostics"
                            fullWidth
                            label="Self Diagnostics"
                            //   disabled={submitStatus}
                            select
                            {...register("self_diagnostics", {
                              required: "Please Select Self Diagnostics",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "self_diagnostics"
                                )
                                  ? errors.self_diagnostics.message
                                    ? errors.self_diagnostics.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "self_diagnostics"
                                )
                                  ? errors.self_diagnostics.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {selfDiagnostcs.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                        {/* <br></br> */}
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>

                <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">(E)Cause Of Failure </legend>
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
                            id="cause_of_failure"
                            fullWidth
                            label="Cause Of Failure"
                            //   disabled={submitStatus}
                            select
                            {...register("cause_of_failure", {
                              required: "Please Select Fault Detection",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "cause_of_failure"
                                )
                                  ? errors.cause_of_failure.message
                                    ? errors.cause_of_failure.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "cause_of_failure"
                                )
                                  ? errors.cause_of_failure.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {CauseOfFailure.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Grid>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>
                <Grid item xs={12} lg={4} xl={4} md={4} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">
                      (F)Environment Condition Around Failed Unit{" "}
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
                        <Grid item xs={6}>
                          <TextField
                            id="Env_condition_temp"
                            fullWidth
                            label="Temperature"
                            //   disabled={submitStatus}

                            {...register("Env_condition_temp", {
                              required: "Please Select Temperature",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "Env_condition_temp"
                                )
                                  ? errors.Env_condition_temp.message
                                    ? errors.Env_condition_temp.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "Env_condition_temp"
                                )
                                  ? errors.Env_condition_temp.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          ></TextField>
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            id="Env_condition_humidity"
                            fullWidth
                            label="Humidity"
                            //   disabled={submitStatus}

                            {...register("Env_condition_humidity", {
                              required: "Please Select Humidity",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "Env_condition_humidity"
                                )
                                  ? errors.Env_condition_humidity.message
                                    ? errors.Env_condition_humidity.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "Env_condition_humidity"
                                )
                                  ? errors.Env_condition_humidity.message.length >
                                    0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          ></TextField>
                        </Grid>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>

                {/* ........... */}

                <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <fieldset id="fieldsetWithoutBorder">
                        <legend id="legendCoverSmall">
                          (G)Symptoms Observed
                        </legend>
                        <Box
                          style={{
                            marginTop: "10px",
                            marginBottom: "10px",
                            marginRight: "10px",
                            marginLeft: "10px",
                          }}
                        >
                          <TextField
                            id="symptoms_observed"
                            fullWidth
                            multiline
                            label="Symptoms Observed"
                            //   disabled={submitStatus}

                            {...register("symptoms_observed", {
                              required: "Please type Symptoms Observed",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "symptoms_observed"
                                )
                                  ? errors.symptoms_observed.message
                                    ? errors.symptoms_observed.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "symptoms_observed"
                                )
                                  ? errors.symptoms_observed.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          ></TextField>
                        </Box>
                      </fieldset>
                    </Grid>

                    <Grid item xs={6}>
                      <fieldset id="fieldsetWithoutBorder">
                        <legend id="legendCoverSmall">
                          (H)Effect on Operation Status
                        </legend>
                        <Box
                          style={{
                            marginTop: "10px",
                            marginBottom: "10px",
                            marginRight: "10px",
                            marginLeft: "10px",
                          }}
                        >
                          <TextField
                            id="Effect_Op_Status"
                            fullWidth
                            multiline
                            label="Effect on Operation Status"
                            //   disabled={submitStatus}

                            {...register("Effect_Op_Status", {
                              required: "Please type Effect_Op_Status",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes(
                                  "Effect_Op_Status"
                                )
                                  ? errors.Effect_Op_Status.message
                                    ? errors.Effect_Op_Status.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "Effect_Op_Status"
                                )
                                  ? errors.Effect_Op_Status.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                            select
                          >
                            {Effect_on_OPs_Status.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </Box>
                      </fieldset>
                    </Grid>
                  </Grid>
                  {/* </Box> */}

                  {/* </fieldset> */}
                </Grid>

                {/* ....... */}

                <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                  <fieldset id="fieldsetWithoutBorder">
                    <legend id="legendCoverSmall">
                      (J)Fault Localization Details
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
                        <Grid item xs={6}>
                          <TextField
                            id="faulty_unit"
                            fullWidth
                            multiline
                            label="Faulty unit"
                            //   disabled={submitStatus}

                            {...register("faulty_unit", {
                              required: "Please type Faulty unit",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes("faulty_unit")
                                  ? errors.faulty_unit.message
                                    ? errors.faulty_unit.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes("faulty_unit")
                                  ? errors.faulty_unit.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          ></TextField>
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            id="serial_no"
                            fullWidth
                            multiline
                            label="Serial No."
                            //   disabled={submitStatus}

                            {...register("serial_no", {
                              required: "Please type Serial No",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes("serial_no")
                                  ? errors.serial_no.message
                                    ? errors.serial_no.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes("serial_no")
                                  ? errors.serial_no.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          ></TextField>
                        </Grid>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>

                {/* .......... */}
                {/* .............. */}

                <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                  <fieldset id="fieldsetBorder">
                    <legend id="legendCoverSmall">
                      (K)Component of Down Time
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
                        <Grid item xs={6}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              Fault Localisation
                            </legend>
                            <Grid container spacing={0}>
                              <Grid item xs={6}>
                                <TextField
                                  id="Fault_Localisation_hrs"
                                  fullWidth
                                  type="number"
                                  label="HRS"
                                  //   disabled={submitStatus}

                                  {...register("Fault_Localisation_hrs", {
                                    required:
                                      "Please provide Fault Localisation in Hrs",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "Fault_Localisation_hrs"
                                      )
                                        ? errors.Fault_Localisation_hrs.message
                                          ? errors.Fault_Localisation_hrs.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "Fault_Localisation_hrs"
                                      )
                                        ? errors.Fault_Localisation_hrs.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                              <Grid item xs={6}>
                                <TextField
                                  id="Fault_Localisation_min"
                                  fullWidth
                                  type="number"
                                  label="Min"
                                  //   disabled={submitStatus}

                                  {...register("Fault_Localisation_min", {
                                    required:
                                      "Please  provide Fault Localisation in Min",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "Fault_Localisation_min"
                                      )
                                        ? errors.Fault_Localisation_min.message
                                          ? errors.Fault_Localisation_min.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "Fault_Localisation_min"
                                      )
                                        ? errors.Fault_Localisation_min.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                            </Grid>
                          </fieldset>
                        </Grid>

                        <Grid item xs={6}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              Repair Validation
                            </legend>
                            <Grid container spacing={0}>
                              <Grid item xs={6}>
                                <TextField
                                  id="Repair_Validation_hrs"
                                  fullWidth
                                  type="number"
                                  label="HRS"
                                  //   disabled={submitStatus}

                                  {...register("Repair_Validation_hrs", {
                                    required:
                                      "Please provide Repair Validation in Hrs",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "Repair_Validation_hrs"
                                      )
                                        ? errors.Repair_Validation_hrs.message
                                          ? errors.Repair_Validation_hrs.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "Repair_Validation_hrs"
                                      )
                                        ? errors.Repair_Validation_hrs.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                              <Grid item xs={6}>
                                <TextField
                                  id="Repair_Validation_mins"
                                  fullWidth
                                  type="number"
                                  label="Min"
                                  //   disabled={submitStatus}

                                  {...register("Repair_Validation_mins", {
                                    required:
                                      "Please provide Repair Validation in Min",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "Repair_Validation_mins"
                                      )
                                        ? errors.Repair_Validation_mins.message
                                          ? errors.Repair_Validation_mins.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "Repair_Validation_mins"
                                      )
                                        ? errors.Repair_Validation_mins.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                            </Grid>
                          </fieldset>
                        </Grid>
                        <Grid item xs={6}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              Logistic Access Time
                            </legend>
                            <Grid container spacing={0}>
                              <Grid item xs={6}>
                                <TextField
                                  id="logistic_access_hrs"
                                  fullWidth
                                  type="number"
                                  label="HRS"
                                  //   disabled={submitStatus}

                                  {...register("logistic_access_hrs", {
                                    required:
                                      "Please provide Logistic Access Time in Hrs",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "logistic_access_hrs"
                                      )
                                        ? errors.logistic_access_hrs.message
                                          ? errors.logistic_access_hrs.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "logistic_access_hrs"
                                      )
                                        ? errors.logistic_access_hrs.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                              <Grid item xs={6}>
                                <TextField
                                  id="logistic_access_min"
                                  fullWidth
                                  type="number"
                                  label="Min"
                                  //   disabled={submitStatus}

                                  {...register("logistic_access_min", {
                                    required:
                                      "provide Logistic Access Time in Min",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "logistic_access_min"
                                      )
                                        ? errors.logistic_access_min.message
                                          ? errors.logistic_access_min.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "logistic_access_min"
                                      )
                                        ? errors.logistic_access_min.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                            </Grid>
                          </fieldset>
                        </Grid>

                        <Grid item xs={6}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              Total Down Time
                            </legend>
                            <Grid container spacing={0}>
                              <Grid item xs={6}>
                                <TextField
                                  id="total_down_time_hrs"
                                  fullWidth
                                  type="number"
                                  label="HRS"
                                  //   disabled={submitStatus}

                                  {...register("total_down_time_hrs", {
                                    required:
                                      "Please provide Total Down Time in Hrs",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "total_down_time_hrs"
                                      )
                                        ? errors.total_down_time_hrs.message
                                          ? errors.total_down_time_hrs.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "total_down_time_hrs"
                                      )
                                        ? errors.total_down_time_hrs.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                              <Grid item xs={6}>
                                <TextField
                                  id="total_down_time_mins"
                                  fullWidth
                                  type="number"
                                  label="Min"
                                  //   disabled={submitStatus}

                                  {...register("total_down_time_mins", {
                                    required:
                                      "Please  provide Total Down Time in Min",
                                  })}
                                  helperText={
                                    Object.keys(errors).length == 0
                                      ? " "
                                      : Object.keys(errors).includes(
                                        "total_down_time_mins"
                                      )
                                        ? errors.total_down_time_mins.message
                                          ? errors.total_down_time_mins.message
                                          : " "
                                        : " "
                                  }
                                  error={
                                    Object.keys(errors).length == 0
                                      ? false
                                      : Object.keys(errors).includes(
                                        "total_down_time_mins"
                                      )
                                        ? errors.total_down_time_mins.message
                                          .length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                ></TextField>
                              </Grid>
                            </Grid>
                          </fieldset>
                        </Grid>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>
                {/* .... */}
                <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                  <Box
                    style={{
                      marginTop: "10px",
                      marginBottom: "10px",
                      marginRight: "10px",
                      marginLeft: "10px",
                    }}
                  >
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">
                            (L)Repair Agency
                          </legend>
                          <TextField
                            id="repair_agency"
                            fullWidth
                            label="Repair Agency"
                            //   disabled={submitStatus}
                            select
                            {...register("repair_agency", {
                              required: "Please Select Repair Agency",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? " "
                                : Object.keys(errors).includes("repair_agency")
                                  ? errors.repair_agency.message
                                    ? errors.repair_agency.message
                                    : " "
                                  : " "
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes("repair_agency")
                                  ? errors.repair_agency.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {RepairAgency.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </fieldset>
                      </Grid>

                      <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">
                            (M)Other Repair Action
                          </legend>
                          <TextField
                            id="other_repair_action"
                            fullWidth
                            label="Other Repair Action"
                            //   disabled={submitStatus}
                            select
                            {...register("other_repair_action", {
                              required: "Please Select Other Repair Action",
                            })}
                            helperText={
                              Object.keys(errors).length == 0
                                ? ""
                                : Object.keys(errors).includes(
                                  "other_repair_action"
                                )
                                  ? errors.other_repair_action.message
                                    ? errors.other_repair_action.message
                                    : ""
                                  : ""
                            }
                            error={
                              Object.keys(errors).length == 0
                                ? false
                                : Object.keys(errors).includes(
                                  "other_repair_action"
                                )
                                  ? errors.other_repair_action.message.length > 0
                                    ? true
                                    : false
                                  : false
                            }
                            required
                          >
                            {OtherRepairAction.map((option) => (
                              <MenuItem key={option.value} value={option.label}>
                                {option.label}
                              </MenuItem>
                            ))}
                          </TextField>
                        </fieldset>
                      </Grid>
                    </Grid>
                  </Box>
                  {/* </fieldset> */}
                </Grid>

                {/* .......................................... */}

                <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                  <fieldset id="fieldset">
                    <legend id="legendCover">Resource Data</legend>
                    <Box
                      style={{
                        marginTop: "10px",
                        marginBottom: "10px",
                        marginRight: "10px",
                        marginLeft: "10px",
                      }}
                    >
                      <Grid container spacing={2}>
                        {/* <Grid item xs={6}>
                        <fieldset id="fieldsetWithoutBorder">
                          <legend id="legendCoverSmall">
                            Fault Localisation
                          </legend>
                           
                      
                         </fieldset>
                         </Grid> */}

                        <Grid item xs={3}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              (A)Spare Replaced From
                            </legend>
                            <br />
                            <TextField
                              id="Spare_Replaced_From"
                              fullWidth
                              label="Other Repair Action"


                              //   disabled={submitStatus}

                              {...register("Spare_Replaced_From", {
                                required: "Please Select Spare Replaced From",
                              })}
                              helperText={
                                Object.keys(errors).length == 0
                                  ? ""
                                  : Object.keys(errors).includes(
                                    "Spare_Replaced_From"
                                  )
                                    ? errors.Spare_Replaced_From.message
                                      ? errors.Spare_Replaced_From.message
                                      : ""
                                    : ""
                              }
                              error={
                                Object.keys(errors).length == 0
                                  ? false
                                  : Object.keys(errors).includes(
                                    "Spare_Replaced_From"
                                  )
                                    ? errors.Spare_Replaced_From.message.length >
                                      0
                                      ? true
                                      : false
                                    : false
                              }
                              required

                              select // Use the select attribute on TextField to render the dropdown

                              onChange={handleChangeMenu} // Handle changes in the select

                            >

                              {spareReplaced.map((option) => (
                                <MenuItem
                                  key={option.value}
                                  value={option.label}
                                >
                                  {option.label}
                                </MenuItem>
                              ))}
                            </TextField>
                          </fieldset>
                        </Grid>
                        <Grid item xs={3}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              (B)Spare Serial Number
                            </legend>
                            <br />
                            {/* <TextField
                              id="spare_serial_number"
                              fullWidth
                              label="Spare Serial Number"
                    
                              {...register("spare_serial_number", {
                                required: "Please Provide Spare Serial Number",
                              })}
                              helperText={
                                Object.keys(errors).length == 0
                                  ? ""
                                  : Object.keys(errors).includes(
                                    "spare_serial_number"
                                  )
                                    ? errors.spare_serial_number.message
                                      ? errors.spare_serial_number.message
                                      : ""
                                    : ""
                              }
                              error={
                                Object.keys(errors).length == 0
                                  ? false
                                  : Object.keys(errors).includes(
                                    "spare_serial_number"
                                  )
                                    ? errors.spare_serial_number.message.length >
                                      0
                                      ? true
                                      : false
                                    : false
                              }
                              required
                            >
                              
                            </TextField>    */}

                            <Autocomplete
                              id="spare_serial_number"
                              options={SerialNumbers}
                              freeSolo  // Allow free input
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  fullWidth
                                  label="Spare Serial Number"
                                  {...register("spare_serial_number", {
                                    required: "Please Provide Spare Serial Number",
                                  })}
                                  helperText={
                                    Object.keys(errors).length === 0
                                      ? ""
                                      : Object.keys(errors).includes("spare_serial_number")
                                        ? errors.spare_serial_number.message
                                          ? errors.spare_serial_number.message
                                          : ""
                                        : ""
                                  }
                                  error={
                                    Object.keys(errors).length === 0
                                      ? false
                                      : Object.keys(errors).includes("spare_serial_number")
                                        ? errors.spare_serial_number.message.length > 0
                                          ? true
                                          : false
                                        : false
                                  }
                                  required
                                />
                              )}
                            />

                          </fieldset>
                        </Grid>
                        <Grid item xs={3}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              (C)Test Equipment
                            </legend>
                            <br />
                            <TextField
                              id="test_equipmnt"
                              fullWidth
                              label="Test Equipment"
                              //   disabled={submitStatus}
                              select
                              {...register("test_equipmnt", {
                                required: "Please Select Test Equipment",
                              })}
                              helperText={
                                Object.keys(errors).length == 0
                                  ? ""
                                  : Object.keys(errors).includes(
                                    "test_equipmnt"
                                  )
                                    ? errors.test_equipmnt.message
                                      ? errors.test_equipmnt.message
                                      : ""
                                    : ""
                              }
                              error={
                                Object.keys(errors).length == 0
                                  ? false
                                  : Object.keys(errors).includes(
                                    "test_equipmnt"
                                  )
                                    ? errors.test_equipmnt.message.length > 0
                                      ? true
                                      : false
                                    : false
                              }
                              required
                            >
                              {TestEquip.map((option) => (
                                <MenuItem
                                  key={option.value}
                                  value={option.label}
                                >
                                  {option.label}
                                </MenuItem>
                              ))}
                            </TextField>
                          </fieldset>
                        </Grid>
                        <Grid item xs={3}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              (D)Documentation
                            </legend>
                            <br />
                            <TextField
                              id="documentaion"
                              fullWidth
                              label="Documentation"
                              //   disabled={submitStatus}
                              select
                              {...register("documentaion", {
                                required: "Please Select Documentation",
                              })}
                              helperText={
                                Object.keys(errors).length == 0
                                  ? ""
                                  : Object.keys(errors).includes("documentaion")
                                    ? errors.documentaion.message
                                      ? errors.documentaion.message
                                      : ""
                                    : ""
                              }
                              error={
                                Object.keys(errors).length == 0
                                  ? false
                                  : Object.keys(errors).includes("documentaion")
                                    ? errors.documentaion.message.length > 0
                                      ? true
                                      : false
                                    : false
                              }
                              required
                            >
                              {Documentation.map((option) => (
                                <MenuItem
                                  key={option.value}
                                  value={option.label}
                                >
                                  {option.label}
                                </MenuItem>
                              ))}
                            </TextField>
                          </fieldset>
                        </Grid>
                        <Grid item xs={12}>
                          <fieldset id="fieldsetWithoutBorder">
                            <legend id="legendCoverSmall">
                              (E)PCB/Module/Component replaced for rectification
                              & its PART No
                            </legend>
                            <br />
                            <TextField
                              id="PCB_Module"
                              fullWidth
                              label="PCB/Module/Component replaced for rectification & its PART No"
                              //   disabled={submitStatus}
                              multiline
                              {...register("PCB_Module", {
                                required: "Please Provide PART Number",
                              })}
                              helperText={
                                Object.keys(errors).length == 0
                                  ? ""
                                  : Object.keys(errors).includes("PCB_Module")
                                    ? errors.PCB_Module.message
                                      ? errors.PCB_Module.message
                                      : ""
                                    : ""
                              }
                              error={
                                Object.keys(errors).length == 0
                                  ? false
                                  : Object.keys(errors).includes("PCB_Module")
                                    ? errors.PCB_Module.message.length > 0
                                      ? true
                                      : false
                                    : false
                              }
                              required
                            ></TextField>
                          </fieldset>
                        </Grid>
                      </Grid>

                      <br></br>

                      {/* .................................................... */}
                      <Grid item xs={12} lg={12} xl={12} md={12} sm={12}>
                        <fieldset id="fieldset">
                          <legend id="legendCover">Additional Data</legend>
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
                                <fieldset id="fieldsetWithoutBorder">
                                  <legend id="legendCoverSmall">
                                    Cause of delay in fault rectification
                                  </legend>
                                  <br />
                                  <br />
                                  <TextField
                                    id="cause_of_delay"
                                    fullWidth
                                    label="Cause of delay in fault rectification"
                                    //   disabled={submitStatus}
                                    multiline
                                    {...register("cause_of_delay", {
                                      required:
                                        "Please Provide Cause of delay in fault rectification",
                                    })}
                                    helperText={
                                      Object.keys(errors).length == 0
                                        ? ""
                                        : Object.keys(errors).includes(
                                          "cause_of_delay"
                                        )
                                          ? errors.cause_of_delay.message
                                            ? errors.cause_of_delay.message
                                            : ""
                                          : ""
                                    }
                                    error={
                                      Object.keys(errors).length == 0
                                        ? false
                                        : Object.keys(errors).includes(
                                          "cause_of_delay"
                                        )
                                          ? errors.cause_of_delay.message.length >
                                            0
                                            ? true
                                            : false
                                          : false
                                    }
                                    required
                                  ></TextField>
                                </fieldset>
                              </Grid>

                              <Grid item xs={12}>
                                <fieldset id="fieldsetWithoutBorder">
                                  <legend id="legendCoverSmall">
                                    Voice of the Customer(Ship)
                                  </legend>
                                  <br />
                                  <TextField
                                    id="voice_of_cust"
                                    fullWidth
                                    label="  Voice of the Customer(Ship)"
                                    //   disabled={submitStatus}
                                    multiline
                                    {...register("voice_of_cust", {
                                      required:
                                        "Please Provide Voice of the Customer(Ship)",
                                    })}
                                    helperText={
                                      Object.keys(errors).length == 0
                                        ? ""
                                        : Object.keys(errors).includes(
                                          "voice_of_cust"
                                        )
                                          ? errors.voice_of_cust.message
                                            ? errors.voice_of_cust.message
                                            : ""
                                          : ""
                                    }
                                    error={
                                      Object.keys(errors).length == 0
                                        ? false
                                        : Object.keys(errors).includes(
                                          "voice_of_cust"
                                        )
                                          ? errors.voice_of_cust.message.length >
                                            0
                                            ? true
                                            : false
                                          : false
                                    }
                                    required
                                  ></TextField>
                                </fieldset>
                              </Grid>
                              <Grid item xs={12}>
                                <fieldset id="fieldsetWithoutBorder">
                                  <legend id="legendCoverSmall">
                                    Defect/Repair reported by (Name of the
                                    associated Maintainer)
                                  </legend>
                                  <br />
                                  <TextField
                                    id="name_maintainer"
                                    fullWidth
                                    label="Defect/Repair reported by (Name of the associated Maintainer)"
                                    //   disabled={submitStatus}
                                    multiline
                                    {...register("name_maintainer", {
                                      required:
                                        "Please Provide Name of the associated Maintainer",
                                    })}
                                    helperText={
                                      Object.keys(errors).length == 0
                                        ? ""
                                        : Object.keys(errors).includes(
                                          "name_maintainer"
                                        )
                                          ? errors.name_maintainer.message
                                            ? errors.name_maintainer.message
                                            : ""
                                          : ""
                                    }
                                    error={
                                      Object.keys(errors).length == 0
                                        ? false
                                        : Object.keys(errors).includes(
                                          "name_maintainer"
                                        )
                                          ? errors.name_maintainer.message
                                            .length > 0
                                            ? true
                                            : false
                                          : false
                                    }
                                    required
                                  ></TextField>
                                </fieldset>
                              </Grid>
                            </Grid>
                          </Box>
                        </fieldset>
                      </Grid>
                    </Box>
                  </fieldset>
                </Grid>
              </Grid>
              <Grid container direction="row" alignItems="center" justifyContent="center" >
                <Button
                  // className="FEED_BTN"
                  size="large"
                  type="submit"
                  variant="contained"
                  color="success"
                  style={{ backgroundColor: "green", width: '7rem', marginTop: '1rem' }}
                >
                  Submit
                </Button>
                {subMessage}
              </Grid>
              {/* <Button type="submit">Submit</Button>  {subMessage} */}
            </Box>
          </fieldset>
        </Container>
      </form>
      {/* </fieldset> */}
    </>
  );
}
