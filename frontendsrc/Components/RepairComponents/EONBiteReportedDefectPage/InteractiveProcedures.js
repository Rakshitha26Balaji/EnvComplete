import { Button, Divider, Grid, MenuItem, TextField } from "@mui/material";
import { Box, Container } from "@mui/system";
import React, { Component, useEffect, useState } from "react";
// import CustomHeader from "../Header/CustomHeader";
import './Diagram.css';
import Table from '@mui/material/Table';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';

// import "../FireForm/fireform.css";

function DynamicblockCalled(props){


  useEffect(()=>
  {
    if(props.data!=undefined)
    {

      setprimedata(props.data)
      setFinalData([props.data])
      setEndData([])
      //console.log("DynamicblockCalled use",props.data)
    }
  
  },[props.data]);
 
  const [primedata, setprimedata] = useState(props.data);
  const [FinalData, setFinalData] = useState([props.data]);
  const [endData, setEndData] = useState([]);

  const handlefirst = () => {

     let localendData = [...endData];
     let localdata = [...primedata];
     let finalData = [...FinalData];

     localdata.map((item) => {
       let Notfound = 1;

       localendData.map((item2) => {
         //console.log("handlefirst");
         //console.log(item.endContent[0].text);
         //console.log(item2[0]?.text);
         if (item.endContent[0].text == item2[0]?.text) {
           Notfound = 0;
           //console.log("found");
         }
       });
       if (Notfound) {
         localendData.push(item.endContent);
       }
     });

     setEndData(localendData);
   };

   const handlesecond = () => {
     setDynamicData();
   };

   const setDynamicData = () => {

     let localdata = [...primedata];
     let finalData = [...FinalData];

     //console.log("localdata",localdata)
     //console.log("finalData",finalData)

     localdata.map((item) => {
       if (item.children.length > 0) {
        // alert("children are present");
         setprimedata(item.children);
         finalData.push(item.children);
         setFinalData(finalData);
         //console.log(finalData);
       } else {
         alert("Thanks for Using Trouble Shooting information");
       }
     });

     let localendData = [...endData];
     let len1 = finalData.length;
     let len2 = localendData.length;

     if (len1 > len2 + 1) {
       localendData.push("");
       setEndData(localendData);
      
     }
     
   };
  return(

    <>
    <Grid>
    <Container>
    <TableContainer component={Paper} style={{ height: 850 }}>
    <Table sx={{ minWidth: 700, height: 'max-content' }} aria-label="simple table" >
    <Box container spacing={2} >
      <Divider></Divider>
      <div style={{ display: "flex", paddingBottom: "50rem"}}>
        <div id="start" style={{ width: "50%" }}>
          {FinalData!=null && FinalData.map((item, index) => {
            ////console.log("Data incoming", item);
            return (
              <div>
                <div style={{ display: "flex" }}>
                  <div style={{ width: "150%" }}>
                    <Commonblock data={item} />
                  </div>

                  <div 
                    style={{ paddingTop: "3.0rem", Left:"0.1rem",}}
                  
                  >
                    <p className="arrow" >     
                    <Button
                      variant="contained"
                      size="small"
                      style={{
                        border: "1px solid black",
                        backgroundColor: "tomato",
                        borderRadius: "0.2px",
                        color: "black",
                        width:"15px",
                        marginTop:'0.8rem',
                        marginLeft:'1.0rem',
                        height:'20px'
                        
                       
                     
                     
                  
                      }}
                      disabled={endData[index] != undefined}
                      onClick={handlefirst}
                    >

                      {item[0].endText}
                    </Button>
                    </p>
              
                 </div>
                 <br></br>
                </div>

                <div
                  style={{ paddingTop: "0.9rem",width:"30%"}}
                >
              
                   <p className="arrow-down" >
                   <Button
                    style={{
                      border: "1px solid black",
                      backgroundColor: "tomato",
                      borderRadius: "0px",
                      color: "white",
                      width: "15px",
                      marginLeft:'5rem',
                      marginTop:'1rem',
                      visibility:"visible",
                      height:'20px'
                    }}
                    disabled={index < FinalData.length - 1}
                    onClick={handlesecond}
                  >
                    {item[0].continueText}
                  </Button>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

       <div id="end">
       {endData!=null && endData.length >0 && endData.map((item) => (
         <Commonblock2 data={item} />
        ))}
      </div>
   </div>
   </Box>
   </Table>
   </TableContainer>
  </Container>
  </Grid>
</>
  )
}

export function Commonblock(props) {
  const handlefirst = () => {};
  return (
    <>
      <div style={{ paddingTop: "1.2rem" }}>
        <fieldset
          style={{
            borderRadius: "5px",
            borderColor: "#4d98ec",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: "2rem",
              height: "80px",
            
            }}
          >
            <label style={{alignItems:"center"}}> {props.data[0].text}</label>
          </div>
        </fieldset>
      </div>
    </>
  );
}

export function Commonblock2(props) {
  const handlefirst = () => {};
  return (
    <>
      <div style={{ paddingTop: "1.2rem", paddingLeft: "0.5rem" }}>
        <fieldset
          style={{
            borderRadius: "5px",
            borderColor: "#4d98ec",
            borderWidth: props.data[0]?.text ? "2px" : "0px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: "2rem",
              height: "140px",
              width:"20rem"
             
            }}
          >
            <label > {props.data[0]?.text}</label>
          </div>
        </fieldset>
      </div>
    </>
  );
}
export default DynamicblockCalled;