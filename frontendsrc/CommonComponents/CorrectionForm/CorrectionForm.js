import React from "react";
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
  Card,
  Typography,
  CardHeader,
} from "@mui/material";
import { color, Container, style } from "@mui/system";
import CustomHeader from "../Header/CustomHeaderbk";
import { Component, useEffect, useState } from "react";
// import "../../SchoolMainpage/mainPage.css";
// import { SchoolNameForDrawer } from "../SchoolInfoZoneNext/SchoolsNameForDrawer";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import DatePicker from "react-datepicker";
import { blue } from "@mui/material/colors";
import dayjs from "dayjs";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

import { useDispatch, useSelector } from "react-redux";

// const dataUrl = "http://192.168.0.20:8000/getpdfname";  //python server
// const FetchandPostUrl = "http://192.168.0.20:8081/getannotation"; //node server

function createData(
  OperatorId,
  OperatorName,
  OperatorRole,
  PdfName,
  PdfPath,
  PdfPageNumber,
  PdfSectionNumber,
  OperatorRemarks,
  AnnotationCreatedDate
) {
  return {
    OperatorId,
    OperatorName,
    OperatorRole,
    PdfName,
    PdfPath,
    PdfPageNumber,
    PdfSectionNumber,
    OperatorRemarks,
    AnnotationCreatedDate,
  };
}

const BUTTONCOLOR = [
  {
    id: 1,
    color: "black",
    bgcolor: "white",
    name: "Create Annotation",
  },
  {
    id: 2,
    color: "black",
    bgcolor: "white",
    name: "Get All Annotation",
  },
];

//console.log("currentUsercurrentUsercurrentUser", user)

function CorrectionMainform(props) {
  const [Bid, SetBid] = React.useState("-1");
  const [Bid1, SetBid1] = React.useState("-1");
  const [BidName, SetBidName] = React.useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );

  var API = "/getpdfname";
  var dataUrl = "http://192.168.0.20:8000" + API;

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].PythonServerIP != undefined) {
        dataUrl = configDetails.project[0].ServerIP[0].PythonServerIP + API;
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
    }
  }
  // const FetchandPostUrl = "http://192.168.0.20:8081/getannotation"; //node server
  var API2 = "/getannotation";
  //var FetchandPostUrl = "http://192.168.0.20:8081" + API2
  var FetchandPostUrl = "http://127.0.0.1:8081" + API2;

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        FetchandPostUrl =
          configDetails.project[0].ServerIP[0].NodeServerIP + API2;
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
    }
  }

  function dataSelection(event) {
    SetBid(event.target.id);
    SetBid1(event.target.id);
  }

  return (
    <>
      <CustomHeader
        header={"MROT :Knowledge/Learning/Feedback Portal"}
        path={props.path}
      />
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
                    color: Bid1 == item.id ? "black" : item.color,
                    backgroundColor: Bid == item.id ? "#beff7e" : item.bgcolor,
                    alignSelf: "center",
                    height: "3rem",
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
      {Bid === "1" && (
        <>
          {/* <h2 style={{ textAlign: "center", backgroundColor: "#8383e4", color: 'white'}}>{ FinalFucntData[0].label}</h2> */}
          {/* <h2 style={{ textAlign: "center", backgroundColor: "#8383e4", color: 'white' }}>Annotaion Form</h2> */}
          <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>
            Annotation Form
          </h2>
          {user != null && (
            <>
              <CorrectionForm user={user}></CorrectionForm>
            </>
          )}
        </>
      )}
      {/* If button id is equal to 7 displays forcast table data */}
      {Bid === "2" && (
        <>
          {/* <h2 style={{ textAlign: "center", backgroundColor: "#8383e4", color: 'white' }}>List of Annotation</h2> */}
          <h2 style={{ textAlign: "center", backgroundColor: "lavender" }}>
            List of Annotation
          </h2>
          {/* <h1 style={{ textAlign: "center", backgroundColor: "midnightblue", color: 'white' }}>List of Annotation</h1> */}
          <ListofCorrections></ListofCorrections>
        </>
      )}
    </>
  );
}

function CorrectionForm(props) {
  const [message, setmessage] = useState("");
  const [TableData, SetTableData] = useState([]);
  const [value, setValue] = React.useState("NONE");
  const [Pdfname, setPdfname] = React.useState([]);
  const [MenuOptions, SetMenuOptions] = React.useState([]);
  const [pdfInfoPath, SetpdfInfoPath] = React.useState([]);
  const [Dopen, SetDopen] = React.useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [ActionDate, SetActionDate] = useState([""]);
  const [PrsentDate, SetPrsentDate] = useState(new Date());
  // const [Select,setSelect] =React.useState([]);

  // const [totalRow, SettotalRow] = useState(0)
  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );
  var API = "/getpdfname";
  // var dataUrl = "http://192.168.0.20:8000" + API
  // var ServerIp = "http://192.168.0.20:8081"

  var dataUrl = "http://127.0.0.1:8000" + API;
  var ServerIp = "http://127.0.0.1:8081";

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].PythonServerIP != undefined) {
        dataUrl = configDetails.project[0].ServerIP[0].PythonServerIP + API;
        ServerIp = configDetails.project[0].ServerIP[0].NodeServerIP;
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
    }
  }

  var API2 = "/getannotation";
  //var FetchandPostUrl = "http://192.168.0.20:8081" + API2
  var FetchandPostUrl = "http://127.0.0.1:8081" + API2;

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        FetchandPostUrl =
          configDetails.project[0].ServerIP[0].NodeServerIP + API2;
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
    }
  }
  React.useEffect(() => {
    axios
      .get(FetchandPostUrl)
      .then((response) => {
        if (response.data.data[0].OperatorId != undefined) {
          // console.log("reeeeeee", Object.keys(response.data.data).length)
          // SettotalRow(Object.keys(response.data.data).length)
        }
      })
      .catch((err) => {
        // console.log("no name of pdf")
      });
  }, [message]);

  React.useEffect(() => {
    axios
      .get(dataUrl)
      .then((response) => {
        setPdfname(response.data.result);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  console.log("dataUrl", dataUrl);
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    // reset();
    // SetTableData([
    // createData(
    // pdfInfoPath.pdfname,
    // data?.PageNumber,
    // data?.SectionNumber,
    // data?.Description,
    // "21-11-2022",

    //console.log("annnooooo form    dataaaaa",data.PdfPageNumber,data.PdfSectionNumber,data.OperatorRemarks,data.LastRepairDate)

    reset();
    // SetTableData([
    //   createData(

    //     props.user.id,
    //     props.user.username,
    //     props.user.userRole,
    //     pdfInfoPath.PdfName,
    //     data?.PdfPageNumber,
    //     data?.PdfSectionNumber,
    //     data?.OperatorRemarks,
    //     data?.ActionDate,
    //   ),
    // ]);

    let TodayDate = dayjs();
    let NewTodayDate = TodayDate.format("DD-MM-YYYY hh:mm:ss a");
    SetPrsentDate(NewTodayDate);
    // console.log("PreserntDatePreserntDatePreserntDate",PrsentDate)

    // "21-11-2022",
    let datatosend = {
      OperatorId: props.user.id,
      OperatorName: props.user.username,
      OperatorRole: props.user.userRole,
      PdfName: pdfInfoPath.PdfName,
      PdfPath: pdfInfoPath.PdfPath,
      PdfPageNumber: data.PdfPageNumber,
      PdfSectionNumber: data.PdfSectionNumber,
      OperatorRemarks: data.OperatorRemarks,
      AnnotationCreatedDate: PrsentDate,
    };

    // console.log("datatosenddatatosenddatatosenddatatosend", datatosend)
    axios
      .post(FetchandPostUrl, datatosend)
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
      });

    setmessage("Submitted Succesfully");
  };

  useEffect(() => {
    window.setTimeout(() => {
      setmessage("");
    }, 4000);
  }, [message]);

  const handleChange = (e) => {
    let selectedOption = Pdfname.filter((option) => {
      if (parseInt(option.id) == parseInt(e.target.value)) {
        return option;
      }
    });

    // console.log("select:", selectedOption)

    if (selectedOption != undefined) {
      /* let SystemPath = selectedOption[0].path
 
 
       let file = SystemPath.split("\\").pop();
 
       let pathName = SystemPath.split("\\");
       let ind = pathName.findIndex((option) => {
         return option == "Projects";
       });
 
       let finalPath = pathName.slice(ind).join("/");
       finalPath = "/" + finalPath;
 
       // console.log("path:",finalPath)
       // setPath(finalPath)*/

      let pdfFinalData = {
        id: selectedOption[0].id,
        PdfName: selectedOption[0].name,
        PdfPath: selectedOption[0].path,
      };

      // console.log("pdfFinalDatapdfFinalDatapdfFinalData", pdfFinalData)
      SetpdfInfoPath(pdfFinalData);
    }
  };

  function pdfFileOpen() {
    SetDopen(true);
  }
  function closeHandle() {
    SetDopen(false);
  }

  return (
    <>
      <Container>
        <fieldset>
          <form
            onSubmit={handleSubmit(onSubmit)}
            style={{ paddingTop: "1rem" }}
          >
            <center>
              <Box
                style={{
                  marginTop: "10px",
                  marginBottom: "10px",
                  marginRight: "10px",
                  marginLeft: "10px",
                  width: "50%",
                }}
              >
                <Card style={{ textAlign: "center", marginBottom: "2rem" }}>
                  <Grid container spacing={1}>
                    <Grid
                      item
                      xs={12}
                      md={12}
                      style={{
                        marginRight: "1rem",
                        marginLeft: "1rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      <select
                        onChange={handleChange}
                        style={{
                          fontSize: "large",
                          color: "text.secondary",
                          backgroundColor: "white",
                          width: 550,
                        }}
                      >
                        <option
                          value="Select an option"
                          style={{ fontSize: "large" }}
                        >
                          {"Select an option"}
                        </option>
                        {/* {console.log("aaaaaaaaaaaaaaaa", MenuOptions)} */}

                        {Pdfname.map((option) => (
                          <option
                            key={option.id}
                            value={option.id}
                            style={{ fontSize: "medium" }}
                          >
                            {option.name}
                          </option>
                        ))}
                      </select>
                    </Grid>
                  </Grid>
                  <Grid
                    container
                    spacing={1}
                    alignItems="center"
                    direction="row"
                  >
                    <Grid
                      item
                      xs={12}
                      md={12}
                      style={{
                        marginRight: "1rem",
                        marginLeft: "1rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      {Pdfname != undefined && (
                        <>
                          <Button
                            style={{
                              color: "blue",
                              cursor: "pointer",
                              height: "2.7rem",
                              marginBottom: "1rem",
                            }}
                            onClick={pdfFileOpen}
                          >
                            {pdfInfoPath.PdfName}
                          </Button>
                        </>
                      )}
                    </Grid>
                  </Grid>
                </Card>

                <Card>
                  <Grid container spacing={1}>
                    <Grid
                      item
                      xs={12}
                      md={12}
                      style={{
                        marginRight: "1rem",
                        marginLeft: "1rem",
                        marginTop: "2rem",
                      }}
                    >
                      <TextField
                        fullWidth
                        label="PdfPageNumber"
                        placeholder="PdfPageNumber"
                        style={{}}
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("PdfPageNumber")
                            ? errors.PdfPageNumber.message
                              ? errors.PdfPageNumber.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes("PdfPageNumber")
                            ? errors.PdfPageNumber.message
                              ? true
                              : false
                            : false
                        }
                        {...register("PdfPageNumber", {
                          required: "PdfPageNumber is Required",

                          pattern: {
                            value: /^[0-9]+$/i,
                            message: "Enter Numbers only",
                          },
                        })}
                        type="text"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="small"
                        onKeyUp={() => {
                          trigger("PdfPageNumber");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                      ></TextField>
                    </Grid>
                  </Grid>
                  <br></br>

                  <Grid container spacing={1}>
                    <Grid
                      item
                      xs={12}
                      md={12}
                      style={{
                        marginRight: "1rem",
                        marginLeft: "1rem",
                        marginTop: "0.5rem",
                      }}
                    >
                      <TextField
                        fullWidth
                        label="PdfSectionNumber"
                        placeholder="PdfSectionNumber"
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("PdfSectionNumber")
                            ? errors.PdfSectionNumber.message
                              ? errors.PdfSectionNumber.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes("PdfSectionNumber")
                            ? errors.PdfSectionNumber.message
                              ? true
                              : false
                            : false
                        }
                        {...register("PdfSectionNumber", {
                          required: "PdfSectionNumber is Required",

                          pattern: {
                            value: /^[0-9.]+$/i,
                            message: "Enter Valid Reference Number(ex 1.2.1)",
                          },
                        })}
                        type="text"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="small"
                        onKeyUp={() => {
                          trigger("PdfSectionNumber");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                      ></TextField>
                    </Grid>
                  </Grid>

                  <br></br>
                  <br></br>
                  <Grid container spacing={1}>
                    <Grid
                      item
                      xs={12}
                      md={12}
                      style={{
                        marginRight: "1rem",
                        marginLeft: "1rem",
                        marginBottom: "2rem",
                      }}
                    >
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        maxRows={50}
                        label="OperatorRemarks"
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green", maxHeight: "12vh" },
                        }}
                        // onKeyUp={() => {
                        //   trigger("OperatorRemarks");
                        // }}
                        placeholder="Write Something"
                        {...register("OperatorRemarks", {
                          required: true,
                          maxLength: 60,
                          pattern: {
                            value: /^[A-Z a-z 0-9]+$/i,
                            message: "Enter Valid name",
                          },
                        })}
                      >
                        Write Something
                      </TextField>
                    </Grid>
                  </Grid>
                </Card>

                <Grid container spacing={1} style={{ margin: "1rem" }}>
                  <Grid
                    item
                    xs={12}
                    md={12}
                    style={{
                      marginRight: "1rem",
                      marginLeft: "1rem",
                      marginBottom: "2rem",
                    }}
                  >
                    <Button
                      className="FEED_BTN"
                      size="medium"
                      type="submit"
                      variant="contained"
                      color="success"
                      style={{
                        width: "1rem",
                        backgroundColor: "rgb(10, 247, 10)",
                      }}
                    >
                      <TaskAltIcon
                        style={{
                          backgroundColor: "rgb(217, 255, 179)",
                          color: "black",
                        }}
                      ></TaskAltIcon>
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </center>
          </form>
        </fieldset>
      </Container>

      <div>
        <Dialog open={Dopen} fullScreen>
          <DialogContent>
            <div
              style={{
                alignItems: "center",
                backgroundColor: "#536e99",
                justifyContent: "space-between",
                display: "flex",
                paddingBottom: "1rem",
              }}
            >
              <div></div>
              <div>
                <h4 style={{ color: "white", textAlign: "center" }}>
                  {pdfInfoPath.PdfName}
                </h4>
              </div>
              <div style={{ textAlign: "right", color: "white" }}>
                <Button
                  onClick={closeHandle}
                  style={{ backgroundColor: "gray", color: "black" }}
                >
                  X
                </Button>
              </div>
            </div>
            <br></br>
            <CustomPdfReaderfromServer
              HardDiskFileName={pdfInfoPath.PdfPath}
              ServerIp={ServerIp}
            ></CustomPdfReaderfromServer>
          </DialogContent>

          {/* <CustomPdfReader pdfLink={pdfInfoPath.PdfPath}></CustomPdfReader> */}
        </Dialog>
      </div>
    </>
  );
}

// const TableCell = styled(TableCell)(({ theme }) => ({
//   [`&.${tableCellClasses.head}`]: {
//     backgroundColor: theme.palette.common.black,
//     color: theme.palette.common.white,
//   },
//   [`&.${tableCellClasses.body}`]: {
//     fontSize: 14,
//   },
// }));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

// To display supportdata in pdf format
function CustomPdfReader(props) {
  return (
    <object
      data={props.pdfLink}
      type="application/pdf"
      style={{ height: "100%", width: "100%" }}
    ></object>
  );
}

function ListofCorrections() {
  const [TabelData, SetTableData] = useState([]);
  const [Dopen, SetDopen] = React.useState(false);
  const [dialogdata, setdialogData] = React.useState([]);
  const [pdfInfoPathC, SetpdfInfoPathC] = React.useState([]);

  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );
  var API2 = "/getannotation";
  // var FetchandPostUrl = "http://192.168.0.20:8081" + API2
  var FetchandPostUrl = "http://127.0.0.1:8081" + API2;

  // var ServerIp="http://192.168.0.20:8081"
  var ServerIp = "http://127.0.0.1:8081";

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        FetchandPostUrl =
          configDetails.project[0].ServerIP[0].NodeServerIP + API2;
        ServerIp = configDetails.project[0].ServerIP[0].NodeServerIP;
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
    }
  }
  React.useEffect(() => {
    axios
      .get(FetchandPostUrl)
      .then((response) => {
        if (response.data.data[0].OperatorId != undefined) {
          SetTableData(response.data.data);
        }
        // console.log("ghghgggg", response.data.data)
        setdialogData(response.data.data);
        // console.log("ListofCorrections Data From Table", response.data.data)
      })
      .catch((err) => {
        // console.log("no name of pdf")
      });
  }, []);

  function pdfFileOpen(e) {
    const selectedOption = dialogdata.filter((item) => {
      // console.log(item.Periodicity )  ///peridicocity
      return parseInt(item.id) === parseInt(e.target.id);
    });

    // console.log("selectedOptionselectedOption", selectedOption)

    SetpdfInfoPathC(selectedOption);

    SetDopen(true);
  }
  function closeHandle() {
    SetDopen(false);
  }

  return (
    <>
      <div style={{ paddingLeft: "5rem", paddingRight: "5rem" }}>
        <TableContainer component={Paper} style={{ marginTop: "2rem" }}>
          <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <TableHead>
              <TableRow>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Operator Id{" "}
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Operator Name
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Pdf Name
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Pdf Page Number
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Pdf Section Number
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Operator Remarks
                </TableCell>
                <TableCell
                  style={{ fontWeight: "bolder", fontSize: "15px" }}
                  align="left"
                >
                  Annotation Created Date
                </TableCell>
              </TableRow>
            </TableHead>

            {TabelData.map((item, index) => (
              <>
                <TableBody>
                  {/* {console.log("tabledata", TabelData)} */}

                  <TableRow key={item.id}>
                    {/* <TableCell key={item.id} align="right">{item.id}</TableCell> */}
                    <TableCell
                      key={item}
                      style={{ fontSize: "14px" }}
                      align="left"
                    >
                      {item.OperatorId}
                    </TableCell>
                    <TableCell
                      key={item}
                      style={{ fontSize: "14px" }}
                      align="left"
                    >
                      {item.OperatorName}
                    </TableCell>
                    <TableCell
                      style={{
                        color: "blue",
                        textDecoration: "underline",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                      key={item.id}
                      id={item.id}
                      align="left"
                      onClick={pdfFileOpen}
                    >
                      {item.PdfName}
                    </TableCell>
                    <TableCell
                      key={item}
                      style={{ fontSize: "14px" }}
                      align="left"
                    >
                      {item.PdfPageNumber}
                    </TableCell>
                    <TableCell
                      key={item}
                      style={{ fontSize: "14px" }}
                      align="left"
                    >
                      {item.PdfSectionNumber}
                    </TableCell>
                    <TableCell
                      key={item}
                      style={{ fontSize: "14px" }}
                      align="left"
                    >
                      {item.OperatorRemarks}
                    </TableCell>
                    <TableCell
                      key={item}
                      style={{ fontSize: "14px" }}
                      align="left"
                    >
                      {item.AnnotationCreatedDate}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </>
            ))}
          </Table>
        </TableContainer>
        <div>
          <Dialog open={Dopen} fullScreen>
            {pdfInfoPathC[0] != undefined && (
              <>
                <DialogContent>
                  <div
                    style={{
                      alignItems: "center",
                      backgroundColor: "#536e99",
                      justifyContent: "space-between",
                      display: "flex",
                      paddingBottom: "1rem",
                    }}
                  >
                    <div></div>
                    <div>
                      <h4 style={{ color: "white", textAlign: "center" }}>
                        {pdfInfoPathC[0].PdfName}
                      </h4>
                    </div>
                    <div style={{ textAlign: "right", color: "white" }}>
                      <Button
                        onClick={closeHandle}
                        style={{ backgroundColor: "gray", color: "black" }}
                      >
                        X
                      </Button>
                    </div>
                  </div>
                  <br></br>
                  <CustomPdfReaderfromServer
                    HardDiskFileName={pdfInfoPathC[0].PdfPath}
                    ServerIp={ServerIp}
                  ></CustomPdfReaderfromServer>
                </DialogContent>

                {/* <CustomPdfReader pdfLink={pdfInfoPathC[0].PdfPath}></CustomPdfReader> */}
              </>
            )}
          </Dialog>
        </div>
      </div>
    </>
  );
}

// To display supportdata in pdf format
export function CustomPdfReaderfromServer(props) {
  const [url, setUrl] = useState("");
  // console.log("props.SingleFileData", props.SingleFileData[0].id)
  //const videopathpath=useState(props.path + "/"+ props.file);
  var API = "/pdf";
  var FetchPdfURL = props.ServerIp + API;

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
    };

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
          ></object>
        )}
      </div>
    </>
  );
}

export default CorrectionMainform;
