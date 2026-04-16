import { MenuItem, TextField, Typography } from "@mui/material";
import React, { Component, useCallback, useEffect, useState } from "react";

import axios from "axios";
import { Container } from "@mui/system";
import CustomHeader from "../../CommonComponents/Header/CustomHeader";

import { alpha, styled } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import SearchPic from "@mui/icons-material/Search";

import Button from "@mui/material/Button";
import { ShowContents } from "../Dashboard/CustomContent";
import "../../CommonComponents/FireForm/fireform.css";
import { TreeItem, TreeView } from "@mui/lab";
import { useDispatch, useSelector } from "react-redux";

// var PythonServerIP = "http://192.168.0.20:8000/mrot/";


const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",

  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("sm")]: {
      width: "100%",
      "&:focus": {
        width: "100%",
      },
    },
  },
}));

export default function ContentFromServer(props) {


  const [PythonExtraDOCS, setPythonExtraDOCS] = useState([]);
  const [data, setData] = useState([]);
  const [searchquery, setSearchQuery] = useState("ADGUIASDHGAHDHDJASFHF");
  const [search, setsearch] = useState(false);
  const [ArrayIndex, setArrayIndex] = useState(null);
  const [result, setresult] = useState("");



  const [accessToken, setaccessToken] = useState("")
  const [userID, SetuserID] = useState("")

  const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails)
  var API = "/mrot/"
  //var PythonServerIP = "http://192.168.0.20:8000" + API
  var PythonServerIP = "http://127.0.0.1:8000" + API

  if (configDetails != undefined) {

    if (configDetails.project[0].ServerIP != undefined) {


      if (configDetails.project[0].ServerIP[0].PythonServerIP != undefined) {

        PythonServerIP = configDetails.project[0].ServerIP[0].PythonServerIP + API
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }


    }

  }
  const handlechange = (e) => {
    setresult("");
    setPythonExtraDOCS([]);
    setArrayIndex(null);
    setSearchQuery(e.target.value);
  };

  const SearchQueryMROT = () => {
    if (searchquery.length > 0) {
      // console.log("Click called from Account co tenet from server");
      setsearch(true);
    }
  };

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem('user'));
    //console.log("AJAY CHANGED SEARCH PATH LOGIC", props.path, Doctype,user);
    if (user && user.accessToken) {

      setaccessToken(user.accessToken)
      SetuserID(user.id)
    }
    else {
      setaccessToken("")
      SetuserID("")
    }
    {
      // console.log(
      //   "Click called from Account co tenet to server from useeffect",
      //   search
      // );
      setPythonExtraDOCS([]);
      setresult("");
      if (searchquery) {
        // console.log(
        //   "Click called from Account co tenet to server from useeffect"
        // );
        axios
          .post(PythonServerIP + "docsearchextra", {
            key: searchquery,
            doc: "docxAll",
            path: "NO PATH",
            userid: userID,
            token: accessToken
          })
          .then((response) => {
            // console.log("response for search", response.data);
            if (response.data) {
              // console.log("response for search Action", response.data);
              if (response.data["doc"] != undefined) {
                setsearch(false);
                createDocsExtraDataFromPython(response.data);
                setresult("Data Found");
                // console.log("response for search Action done", response.data);
              } else {
                setPythonExtraDOCS([]);
                setresult("No Data Found");
              }
              setsearch(false);

              //  createData(response.data);
            } else {
              setData(undefined);
              setsearch(false);
            }
          });
      }
    }
  }, [search]);

  const createDocsExtraDataFromPython = (data) => {
    if (data) {
      let FileNames = [];
      let searchdata = [];
      let key = [];
      // console.log(" createDocsExtraDataFromPython data", data);
      FileNames = Object.values(data["doc"]);
      searchdata = Object.values(data["result"]);
      key = Object.values(data["key"]);
      // console.log("createDocsExtraDataFromPython FileNames", FileNames);
      let datastructArr = [];
      // console.log("createDocsExtraDataFromPython ,data", data);

      FileNames.map((fileName, index) => {
        let datastruct = {};
        let file = fileName.split("\\").pop();
        // console.log("createDocsExtraDataFromPython file is ", file);
        datastruct.id = index;
        datastruct.subheading = key[index];
        datastruct.pdfName = file;
        datastruct.path = fileName;
        datastruct.content = searchdata[index];
        datastructArr.push(datastruct);
      });
      if (datastructArr) {
        // console.log("data sebt in toi array");
        setPythonExtraDOCS(datastructArr);
      }
    }
  };

  const ShowContents = (data) => {
    // console.log("Dropdown Selected", data, PythonExtraDOCS);
    if (PythonExtraDOCS.length > 0) {
      setArrayIndex(data);
    }
  };

  const handleChangeNode = (event, nodeId) => {
    // console.log("Dropdown Selected", nodeId, PythonExtraDOCS);
    if (PythonExtraDOCS.length > 0) {
      setArrayIndex(nodeId);
    }
  };


  return (
    <>
      <CustomHeader path={props.path}></CustomHeader>

      <Container>
        <div>
          <br></br>
          <h2> Response From Search</h2>
        </div>
        <br></br>
        <br></br>

        <>
          <Search style={{ color: "red", borderColor: "yellow" }}>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              maxRows={6}
              placeholder="MROT Advanced Search here…."
              inputProps={{ "aria-label": "search" }}
              // onInputCapture={()=>setstartedSearch(true)}
              onChange={handlechange}
              // onChange={(e) => optimezedFn(e.target.value)}
              style={{
                color: "green",
                borderColor: "yellow",
                width: "80%",
              }}
            />
          </Search>
          <Button
            variant="contained"
            size="medium"
            endIcon={<SearchPic />}
            onClick={SearchQueryMROT}
          >
            Search
          </Button>
          {result}
          <br></br>
          <br></br>
          {/* <TextField
            id="operator_ID"
            select
            fullWidth
            label="Select Operator ID"
          >
            {PythonExtraDOCS.map((option, index) => (
              <MenuItem
                key={option.pdfName}
                value={option.pdfName}
                id={index}
                onClick={(e) => ShowContents(e.target.id)}
              >
                {option.pdfName} {"===>"} {option.subheading}
              </MenuItem>
            ))}
          </TextField> */}
          <br></br>
          {/* <Container>
            {(ArrayIndex != null && PythonExtraDOCS[ArrayIndex]!=undefined )&& (
              <fieldset id="fieldset">
                <legend id="legendCover">
                  {" "}
                  {PythonExtraDOCS[ArrayIndex].subheading}
                </legend>
                <p>{PythonExtraDOCS[ArrayIndex].content}</p>
                <br></br>
                <br></br>
                <br></br>
              </fieldset>
            )}
          </Container> */}

          {/* <h1>{item.pdfName}</h1>
            <h2>{item.subheading}</h2>
            <Typography>{item.content}</Typography> */}
        </>
      </Container>
      <Container>
        {PythonExtraDOCS.map((option, index) => (
          <>
            <Details title={option.pdfName + "==>" + option.subheading} defaultOpen={false}>
              <fieldset id="fieldset">
                <legend id="legendCover">
                  {" "}
                  {option.subheading}
                </legend>
                <p>{option.content}</p>
              </fieldset>
            </Details>
            <br></br>
          </>
        ))}
      </Container>

      {/* <Container>
      <TreeView
      onNodeSelect={handleChangeNode}
         
        >
        {PythonExtraDOCS.map((option, index) => (
          <>
           
        
        
            <TreeItem nodeId={index}
                value={index}
         
                label={option.pdfName}
                >
          
            </TreeItem>
          
            <br></br>
          </>
        ))}
          </TreeView>
      </Container> */}




    </>
  );
}

function Details({ defaultOpen = false, title, children }) {
  function handleKey({ key }) {
    [" ", "return"].includes(key) && setOpen((o) => !o);
  }
  const [open, setOpen] = React.useState(defaultOpen);
  // console.log(open);
  return (
    <details
      open={defaultOpen}
      onKeyDown={handleKey}
      onClick={() => setOpen((o) => !o)}
    >
      <summary>{title}</summary>
      {/* {open && children} */}
      {children}
    </details>
  );
}
