import { Button } from "@mui/material";
import React, { Component } from "react";
import { useNavigate } from "react-router";
import  ArrowBackIcon  from '@mui/icons-material/ArrowBack';
export default function ErrorPage() {
  const navigate = useNavigate();
  return (
    <>
      <div style={{textAlign:'center',color:'red'}}>
        <h3>404 Not Found </h3>
      {/* <Button onClick={()=>{navigate("/")}}>Back To Home</Button> */}
      
      <Button
                                  style={{
                                    backgroundColor: "tomato",
                                    color: "white",
                                    textTransform:'none'
                                  }}
                                  onClick={()=>{navigate("/")}}
                                >
                                  <ArrowBackIcon></ArrowBackIcon>
                                  
                                </Button>
      
      </div>
    </>
  );
}
