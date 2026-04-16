import React, { Component } from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
//import CardContent from "@mui/material/CardContent";
import { CardActions, Divider, Typography } from "@mui/material";
import "./MainPageCard.css";
//import { NavLink } from "react-router-dom";
export default function MainPageCards(props) {
  return (
    <div>
      {/* <NavLink to={props.route}> */}
      <Card
        sx={{
          maxWidth: 500,
   
          minHeight: 200,
          maxHeight: 200,
          borderRadius: "5px",
          backgroundColor: "#ececec",
        }}
        elevation={12}
       
      
      >
        {/* <CardContent> */}
        {/* <Typography gutterBottom variant="h5" component="div"> */}
        <div style={{ paddingTop: "50px" }}>{props.icon}</div>
        {/* <Divider/> */}
        {/* </Typography> */}
        {/* <Typography gutterBottom variant="h5" component="div" style={{fontWeight:'bold'}} >
                {props.name}
                </Typography> */}
        <Divider />
        {/* </CardContent> */}

        {/* <CardActions>
        <Button id={props.id} className='card' variant='text' onClick={props.handleView} style={{textDecoration:'none',textTransform:'none',fontWeight:'bold',fontSize:'18px'}}>View</Button>
                 <Button id={props.id} className='card' onClick={props.MoreInfo} style={{textDecoration:'none',textTransform:'none',fontWeight:'bold',fontSize:'18px'}}>More Info</Button>
        </CardActions> */}

        <Typography
          gutterBottom
          variant="h5"
          component="div"
          style={{ fontWeight: "bold", paddingTop: "30px" }}
          onClick={props.MoreInfo}
        >
         

          <Button
            id={props.id}
            className="card"
            onClick={props.MoreInfo}
            style={{
              textDecoration: "none",
              textTransform: "none",
              fontWeight: "bold",
              fontSize: "30px",
            }}
          >
            {props.name}
          </Button>
        </Typography>
      </Card>
      {/* </NavLink> */}
    </div>
  );
}
