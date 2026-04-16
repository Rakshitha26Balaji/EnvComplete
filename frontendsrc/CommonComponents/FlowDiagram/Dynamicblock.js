import { Button, Divider, Grid, MenuItem, TextField } from "@mui/material";
import { Box, Container } from "@mui/system";
import React, { Component, useEffect, useState } from "react";
import CustomHeader from "../Header/CustomHeader";
import { dynamicData } from "./dynamicData.js";
import { IRCdynamicData } from "./IRDynamicData";

import "../FireForm/fireform.css";

const CommonTroubleShootingData = [
  {
    id: 0,
    name: "TVC Video Not Tracking ",
    dataname: dynamicData,
  },
  {
    id: 1,
    name: "IRC Video Not Tracking ",
    dataname: IRCdynamicData,
  },
];

function Dynamicblock(props) {
  const [selected, setSelected] = useState(CommonTroubleShootingData[0].name);
  const [selIndex, SetselIndex] = useState(0);

  const selectionChangeHandler = (event) => {
    setSelected(event.target.value);
 
  };


  const MenuChangeHandler = (event) => {

    SetselIndex(event.target.id);
  };


  return (
    <>
      {/* <CustomHeader path={props.path}></CustomHeader> */}
      <Container
        style={{
          textAlign: "center",
          paddingTop: "1.5rem",
          paddingBottom: "0.5rem",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            paddingTop: "0.5rem",
            paddingBottom: "0.5rem",
            backgroundColor: "rgb(234, 234, 234)",
          }}
        >
          {" "}
          Trouble Shooting Procedures Page{" "}
        </h3>
        <Divider></Divider>
        <Box container spacing={2}>
          <Grid style={{ paddingTop: "1.5rem", paddingBottom: "1.5rem" }}>
            <TextField
              id="operator_ID"
              select
              fullWidth
              label="Select Troble Shooting Topic"
              required
              value={selected}
              onChange={selectionChangeHandler}
            >
              {CommonTroubleShootingData.map((option) => (
                <MenuItem id={option.id} key={option.id} value={option.name} onClick={MenuChangeHandler}>
                  {option.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Divider></Divider>

          <DynamicblockCalled index={selIndex}></DynamicblockCalled>
        </Box>
      </Container>
    </>
  );
}


function DynamicblockCalled(props) {

  const [selIndex, SetselIndex] = useState(0);

  useEffect(()=>
  {
    if(props.index!=undefined)
    {

      SetselIndex(props.index)
      setprimedata(CommonTroubleShootingData[props.index].dataname)
      setFinalData([CommonTroubleShootingData[props.index].dataname])
      setEndData([])
    }
  

  },[props.index]);
 
  let dynamicData=CommonTroubleShootingData[selIndex].dataname
  const [primedata, setprimedata] = useState(dynamicData);
  const [FinalData, setFinalData] = useState([dynamicData]);
  const [endData, setEndData] = useState([]);

  const handlefirst = () => {
    // setDynamicData();
    let localendData = [...endData];
    let localdata = [...primedata];
    let finalData = [...FinalData];

    localdata.map((item) => {
      let Notfound = 1;

      localendData.map((item2) => {
        // console.log("handlefirst");
        // console.log(item.endContent[0].text);
        // console.log(item2[0]?.text);
        if (item.endContent[0].text == item2[0]?.text) {
          Notfound = 0;
          // console.log("found");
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
    localdata.map((item) => {
      if (item.children.length > 0) {
        // alert("children are present");
        setprimedata(item.children);
        finalData.push(item.children);
        setFinalData(finalData);
        // console.log(finalData);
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

    // console.log("final", finalData.length);
    // console.log("end", localendData.length);

    // console.log("final", FinalData[0]);
    // console.log("end", endData[0]);
  };

  return (
    <>
      {/* <CustomHeader path={props.path}></CustomHeader> */}
      <Container>
        <Box container spacing={2}>
          <Divider></Divider>
          <div style={{ display: "flex", paddingBottom: "10rem" }}>
            <div style={{ width: "80%" }}>
              {FinalData.map((item, index) => {
                //console.log("Data incoming", item);
                return (
                  <div>
                    <div style={{ display: "flex" }}>
                      <div style={{ width: "80%" }}>
                        <Commonblock data={item} />
                      </div>

                      <div
                        style={{ paddingTop: "2.3rem", paddingLeft: "2.3rem" }}
                      >
                        <Button
                          style={{
                            border: "1px solid black",
                            backgroundColor: "tomato",
                            borderRadius: "5px",
                            color: "black",
                          }}
                          disabled={endData[index] != undefined}
                          onClick={handlefirst}
                        >
                          {item[0].endText}
                        </Button>
                      </div>
                      <br></br>
                    </div>

                    <div
                      style={{
                        paddingTop: "0.9rem",
                        paddingLeft: "0.5rem",
                        width: "40%",
                        textAlign: "right",
                      }}
                    >
                      <Button
                        style={{
                          border: "1px solid black",
                          backgroundColor: "tomato",
                          borderRadius: "5px",
                          color: "white",
                          width: "10%",
                        }}
                        disabled={index < FinalData.length - 1}
                        onClick={handlesecond}
                      >
                        {item[0].continueText}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              {endData.map((item) => (
                <Commonblock2 data={item} />
              ))}
            </div>
          </div>
        </Box>
      </Container>
    </>
  );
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
            <label> {props.data[0]?.text}</label>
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
      <div style={{ paddingTop: "1.2rem", paddingLeft: "1.7rem" }}>
        <fieldset
          style={{
            borderRadius: "5px",
            borderColor: "#4d98ec",
            borderWidth: props.data[0]?.text ? "2px" : "0px",
          }}
        >
          {/* <legend id="legendCoverFull">FIRE FORMS</legend> */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              paddingBottom: "2rem",
              height: "130px",
            }}
          >
            <label> {props.data[0]?.text}</label>
          </div>
        </fieldset>
      </div>
    </>
  );
}

export default Dynamicblock;
