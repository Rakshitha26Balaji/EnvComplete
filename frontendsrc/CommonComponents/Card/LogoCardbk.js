import React, { Component, useEffect, useState } from 'react'
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { CardActions, Typography } from '@mui/material';
import './MainPageCard.css'
import { NavLink } from 'react-router-dom';

export default function LogoCard(props) {

const[ProjectName,SetProjectName]=useState(props.ProjectName)

const[SystemName,SetSystemName]=useState("")
const[ShipName,SetShipName]=useState("")
  
useEffect(()=>{

  SetProjectName(props.ProjectName)

  let Names=props.ProjectName.split("/")
  //console.log("SetProjectNameSetProjectNameSetProjectName",Names)
  SetSystemName(Names[0])
  SetShipName(Names[1].replace("_","-"))

},[props.ProjectName])

    return (
      <div>
          {/* <NavLink to={props.route}> */}
         <Card sx={{maxWidth:800,minHeight:460}} elevation={12}>
             <CardContent>
                 <Typography gutterBottom variant="h5" component="div">
                 <div style={{ paddingTop: "5px",minHeight:'45px'}}>
                  <img  width='80%'  src='./Icons/Bel_logo.jpg'></img>
                </div>
                </Typography>
                {/* <Typography gutterBottom variant="h5" component="div"> */}
                <div style={{ paddingTop: "5px",height:'220px',width:'100%',position:'relative'}}>
                  <img src='./Icons/Lynx-FCS.webp' width='100%' height='100%'></img>
                  <h4>{SystemName}:{ShipName}</h4>



                </div>
                {/* </Typography> */}
             </CardContent>
             {/* <CardActions>
                 <Button id={props.id} onClick={props.handleView}>View</Button>
                 <Button id={props.id} onClick={props.MoreInfo}>More Info</Button>
             </CardActions> */}
         </Card>
{/* </NavLink> */}
      </div>
    )
  
}
