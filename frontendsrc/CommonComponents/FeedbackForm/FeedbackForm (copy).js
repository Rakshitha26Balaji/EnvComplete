import { Class, Input } from "@mui/icons-material";
import {
  Button,
  FormControl,
  Grid,
  Box,
  InputLabel,
  MenuItem,
  TextField,
  useScrollTrigger,
} from "@mui/material";
import { color, Container, style } from "@mui/system";
import React, { Component, useEffect, useState } from "react";
// import "../../SchoolMainpage/mainPage.css";
// import { SchoolNameForDrawer } from "../SchoolInfoZoneNext/SchoolsNameForDrawer";
import { useForm } from "react-hook-form";

import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CustomHeader from "../Header/CustomHeader";

function createData(id, name, cabinet, documentName, description, dateCreated) {
  return { id, name, cabinet, documentName, description, dateCreated };
}

const TableRowsData = [
  createData(
    564897,
    "Shyam Kishore",
    "TCC",
    "bd.pdf",
    "Page Number 5 changed decription to load",
    "21-11-2022"
  ),
];

export default function FeedbackForm(props) {
  // const [school, setSchool] = useState(SchoolNameForDrawer[0].schoolName);
  const [message, setmessage] = useState("");
  const [formData, SetformData] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    // console.log("Feeback Form Data", data);
    // console.log("Errors .../.", errors.Name.message,errors.length);
    reset();
    SetformData([
      createData(
        564897,
        "Shyam Kishore",
        data?.CabinetName,
        data?.DocumentName,
        data?.Feedback,
        "21-11-2022"
      ),
    ]);

    setmessage("Submitted Succesfully");
  };
  const handleChange = (event) => {
    // setSchool(event.target.value);
  };

  useEffect(() => {
    window.setTimeout(() => {
      setmessage("");
    }, 4000);
  }, [message]);

  return (
    <>
      <CustomHeader
        header={"MROT  :Knowledge/Learning/Feedback Portal"}
        path={props.path}
      />

      <Container>
        {/* {console.log("Errors", errors)} */}
        <br></br>
        <fieldset>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box
              style={{
                marginTop: "10px",
                marginBottom: "10px",
                marginRight: "10px",
                marginLeft: "10px",
              }}
            >
              <Grid
                container
                spacing={2}
                style={{ paddingTop: "20px", paddingBottom: "50px" }}
              >
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        label="Cabinet Name"
                        placeholder="Cabinet Name"
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("CabinetName")
                            ? errors.CabinetName.message
                              ? errors.CabinetName.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes("CabinetName")
                            ? errors.CabinetName.message
                              ? true
                              : false
                            : false
                        }
                        {...register("CabinetName", {
                          required: "Cabinet Name is Required",

                          pattern: {
                            value: /^[A-Z a-z ]+$/i,
                            message: "Enter Valid name",
                          },
                        })}
                        type="text"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("CabinetName");
                        }}
                        InputLabelProps={{
                          style: { color: "black" },
                        }}
                        InputProps={{
                          style: { color: "green" },
                        }}
                      ></TextField>
                    </Grid>
                    <Grid item xs={12} sm={10} md={10} lg={10} xl={10}>
                      <TextField
                        fullWidth
                        label="Document Name"
                        placeholder="Document Name"
                        helperText={
                          Object.keys(errors).length == 0
                            ? ""
                            : Object.keys(errors).includes("DocumentName")
                            ? errors.DocumentName.message
                              ? errors.DocumentName.message
                              : ""
                            : ""
                        }
                        error={
                          Object.keys(errors).length == 0
                            ? false
                            : Object.keys(errors).includes("DocumentName")
                            ? errors.DocumentName.message
                              ? true
                              : false
                            : false
                        }
                        {...register("DocumentName", {
                          required: "Document Name is Required",

                          pattern: {
                            value: /^[A-Z0-9._%+-]+\.[A-Z]{2,}$/i,
                            message: "Enter Valid name",
                          },
                        })}
                        type="text"
                        required
                        //   helperText={ errors.length > 0
                        //     ? errors.Name.message == ""
                        //       ? ''
                        //       : errors.Name.message
                        //     : false}
                        size="medium"
                        onKeyUp={() => {
                          trigger("DocumentName");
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
                </Grid>
                <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    maxRows={40}
                    label="Feedback"
                    InputLabelProps={{
                      style: { color: "black" },
                    }}
                    InputProps={{
                      style: { color: "red" },
                    }}
                    placeholder="Write Something"
                    {...register("Feedback", {
                      required: true,
                      maxLength: 50,
                      pattern: {
                        value: /^[A-Z a-z 0-9]+$/i,
                        message: "Enter Valid name",
                      },
                    })}
                  >
                    Write Something
                  </TextField>
                </Grid>

                <Grid item xs={2} style={{ color: "black" }}>
                  <Button
                    className="FEED_BTN"
                    size="large"
                    type="submit"
                    variant="contained"
                    color="success"
                  >
                    Submit
                  </Button>

                  {message && message}
                </Grid>
              </Grid>
            </Box>
          </form>
        </fieldset>

        <CustomizedTables data={formData} />
      </Container>
    </>
  );
}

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

function CustomizedTables(props) {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    // console.log("props.data", props.data[0]?.cabinet);
    if (props.data[0]?.cabinet != undefined) {
      setRows([
        ...rows,

        {
          id: 564897,
          name: "Shyam Kishore",

          cabinet: props.data[0]?.cabinet,
          documentName: props.data[0]?.documentName,
          description: props.data[0]?.description,
          dateCreated: props.data[0]?.dateCreated,
        },
      ]);
      // console.log("CustomizedTables", rows);
    }
  }, [props.data]);

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>User Id</StyledTableCell>
            <StyledTableCell align="right">User Name </StyledTableCell>
            <StyledTableCell align="right">Cabinet Name</StyledTableCell>
            <StyledTableCell align="right">Document Name</StyledTableCell>
            <StyledTableCell align="right">Description</StyledTableCell>
            <StyledTableCell align="right">Created date</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows?.map((row) => (
            <StyledTableRow key={row.id}>
              <StyledTableCell component="th" scope="row">
                {row.id}
              </StyledTableCell>
              <StyledTableCell align="right">{row.name}</StyledTableCell>
              <StyledTableCell align="right">{row.cabinet}</StyledTableCell>
              <StyledTableCell align="right">
                {row.documentName}
              </StyledTableCell>
              <StyledTableCell align="right">{row.description}</StyledTableCell>
              <StyledTableCell align="right">{row.dateCreated}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
