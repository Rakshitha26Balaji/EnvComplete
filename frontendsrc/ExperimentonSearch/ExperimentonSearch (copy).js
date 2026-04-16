import { Box } from "@mui/system";
import { alpha, styled } from "@mui/material/styles";
import React, { Component, useEffect, useState } from "react";

import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import ReactFileReader from "react-file-reader";
import { Base64 } from "js-base64";
import axios from "axios";
import { Grid, Paper, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { Table } from "react-bootstrap";
import BasicCard from "./SearchCard";





// const fs = require('fs');
// const pdf = require('pdf-parse'); 




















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
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

export default function ExperimentonSearch(props) {
  const [searchquery, setSearchQuery] = useState("");
   const [responsefound,setResponsefound]=useState([]);
   const [fileName,setFileName]=useState("")
  //   let ConvertedDataa = Base64.decode(files.base64);
  //   //console.log("ConvertedDataa", ConvertedDataa);
  //    var position = ConvertedDataa.includes(decodedStringBtoA);
  //   //console.log("position", position);
  // };

  // LYNX/INS_AJAY/

  useEffect(() => {
    if(searchquery!=""){
      axios.post("http://localhost:8081/mrot/pdfsearch", 
      {
     key:searchquery,
     type:"pdf",
     path:`/home/pdm/MROT_ALL/mrot/public/Projects/${props.path}`
      }
     )
     .then((response) => {
       //console.log("Response from pdf search",response);
       setResponsefound(response.data["responseArr"]);
       createData(response.data);
 
     });
    }
  
  },[searchquery]);

  const [finaldata,setFinalData]=useState([])

const createData=(data)=>{
  let Lfinaldata=[]
  let responseData=data;
  //console.log("data",responseData)
  let datastruct={
    id:0,
    pdfName:"",
    content:"",
    path:"",
  }

  let responsearr=responseData["responseArr"];
  //console.log("responsearr",responsearr)
 
  if(responsearr.length>0){
    for(let i=0;i<responsearr.length;i++){
      
       let localname=responsearr[i].split("/").pop();
       datastruct["id"]=i;
       datastruct["pdfName"]=localname
       datastruct["path"]=responsearr[i]
       datastruct["content"]=responseData["content"][i]
      //  //console.log("localname",localname)
      Lfinaldata.push(datastruct)

      
    }
  

  }
 
  setFinalData(Lfinaldata);

}







  const handlechange = (e) => {
    setSearchQuery(e.target.value);
  };
  //  //   const fs=require('fs');
  //   const PdfReader=require('pdfreader');

  //   var reader = require("fs");
  //   reader
  //     .getText(
  //       `${process.env.PUBLIC_URL}/Projects/LYNX/INS_AJAY/MrotData/Maintenance/MR IS MODULE/SYSTEM DETAILS/BD/exp.pdf`
  //     )
  //     .then(function (data) {
  //       //console.log("fs data");
  //     })
  //     .catch((error) => {
  //       //console.log("fs data");
  //     });

  //   const handleFiles = (files) => {
  //     //console.log(files)
  //     //console.log("files.base64",files.base64)

  //      var decodedStringBtoA = "HDFS";
  //      // var encodedStringBtoA = btoa(decodedStringBtoA);

  //      // //console.log(encodedStringBtoA[0]);
  //      // let ConvertedDataa = Base64.decode(encodedStringBtoA);
  //      // //console.log(ConvertedDataa);

  //      // let positiona = encodedStringBtoA.includes(encodedStringBtoA);
  //      // //console.log("position", positiona);

  //      var actualBase64 = files.base64;

  //       let string2=actualBase64.replace("data:application/pdf;base64,","")

  //  const binaryImg =window.atob(string2);
  //  const length = binaryImg.length;
  //  const arrayBuffer = new ArrayBuffer(length);
  //  const uintArray = new Uint8Array(arrayBuffer);

  //  for (let i = 0; i < length; i++) {
  //      uintArray[i] = binaryImg.charCodeAt(i);
  //  }
  //  let char = String.fromCharCode.apply(null,uintArray); // 'a'
  //      //console.log(char)
  //  //console.log(uintArray[0]);
  //  //console.log(uintArray[1]);
  //  //console.log(uintArray[2]);
  //  //console.log(uintArray[3]);

  //  //console.log("uintArray",uintArray)
  //  const fileBlob = new
  //   let ConvertedDataa = Base64.decode(files.base64);
  //   //console.log("ConvertedDataa", ConvertedDataa);
  //    var position = ConvertedDataa.includes(decodedStringBtoA);
  //   //console.log("position", position);
  // };
  //  // saveAs(fileBlob, 'filename.pdf');

  //      // //console.log(actualBase64);
  //      // let ConvertedData = Base64.decode(actualBase64);
  //      // //console.log(ConvertedData);

  //      // let ConvertedData2 =

  //      let position = actualBase64.includes(decodedStringBtoA);

  //      //console.log("position", position);
  //    };

  // const handleFiles = (files) => {
  //   //console.log("files.base64", files.base64);
  //   var main64Data=files.base64;
  //   var decodedStringBtoA = "cerebra";

  //   let ConvertedDataa = Base64.decode(files.base64);
  //   //console.log("ConvertedDataa", ConvertedDataa);
  //    var position = ConvertedDataa.includes(decodedStringBtoA);
  //   //console.log("position", position);
  // };

  const handleFiles = (files) => {
    //console.log("files.base64", files);
    var main64Data = files
    var decodedStringBtoA = "cerebra";
    let string2 = main64Data.replace("data:application/pdf;base64,", "");

  let ConvertedData = Base64.decode(main64Data);

    const binaryImg = window.atob(string2);
    //console.log("binaryImg", binaryImg);
    const length = binaryImg.length;
    const arrayBuffer = new ArrayBuffer(length);
    const uintArray = new Uint8Array(arrayBuffer);



    //console.log("binaryImg", binaryImg);
    for (let i = 0; i < length; i++) {
      uintArray[i] = main64Data.charCodeAt(i);
    }
    const fileBlob = new Blob([uintArray], { type: 'application/pdf' });

    //console.log("fileBlob",fileBlob)

    var def = new FileReader();

     def.readAsText(fileBlob);

     //console.log("def",def)

//   let data= new TextDecoder().decode(uintArray.subarray(0, length-1))
  
//     //console.log("ConvertedDataa",ConvertedData, uintArray,data);


//     var uint8array = new TextEncoder().encode("A");
// var string = new TextDecoder().decode(uintArray);
// //console.log("See this",uint8array,string)

  
  };
  return (
    <div>
      
      {/* {console.log("finaldata",finaldata)} */}
      <Box sx={{ flexGrow: 2, borderBlock: "2px solid orange" }}>
        <Search style={{ color: "red", borderColor: "yellow" }}>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            maxRows={6}
            placeholder="Search here…."
            inputProps={{ "aria-label": "search" }}
            onChange={handlechange}
            style={{ color: "red", borderColor: "yellow", width: "100%" }}
          />
        </Search>
        
      </Box>

      {/* <ReactFileReader
        fileTypes={[".pdf", ".txt", ".docx", ".doc", ".csv", ".zip"]}
        base64={false}
        multipleFiles={false}
        handleFiles={handleFiles}
      >
        <button className="btn">Upload</button>
      </ReactFileReader> */}

      <Grid container spacing={2}>
        {finaldata.map((item)=>(
           <Grid item xs={3}>
               <BasicCard content={item.content} filename={item.pdfName}/>
            </Grid>
        ))}
       
      </Grid>

      {/* /Projects/LYNX/INS_AJAY/MrotData/Maintenance/MR IS MODULE/SYSTEM DETAILS/BD/exp.pdf */}
         {/* <object width="100%" height="100%" data={'/Projects/LYNX/INS_AJAY/MrotData/Maintenance/E-SPTA/SparesMng/B&Dspares/EntryofDefects/exp.pdf'} id={props.id}>
            <param name="Muted" value="false"></param>
          </object> */}

        {/* <a href={""} onclick= target="_blank">exp.pdf</a> */}

{/* <TableContainer component={Paper}>
<Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
  <TableHead>
    <TableRow>
      <TableCell>Dessert (100g serving)</TableCell>
      <TableCell align="right">Calories</TableCell>
      <TableCell align="right">Fat&nbsp;(g)</TableCell>
      <TableCell align="right">Carbs&nbsp;(g)</TableCell>
      <TableCell align="right">Protein&nbsp;(g)</TableCell>
    </TableRow>
  </TableHead>
  <TableBody>
    {rows.map((row) => (
      <TableRow
        key={row.name}
        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
      >
        <TableCell component="th" scope="row">
          {row.name}
        </TableCell>
        <TableCell align="right">{row.calories}</TableCell>
        <TableCell align="right">{row.fat}</TableCell>
        <TableCell align="right">{row.carbs}</TableCell>
        <TableCell align="right">{row.protein}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
</TableContainer> */}

</div>
  );
}
