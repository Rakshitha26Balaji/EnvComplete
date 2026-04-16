import React, { Component, useState } from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { CardActions, Divider, Popover, Tooltip, Typography, Zoom } from "@mui/material";
import "./MainPageCard.css";
import { NavLink } from "react-router-dom";


export default function TreeCards(props) {
  const [anchorEl, setAnchorEl] = useState(null);
  // console.log(props.jsonData['children'],props.jsonData['name'])
  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  //   backgroundColor:'#fbf6d9'
  const open = Boolean(anchorEl);
  return (
    <div>
      <Card
        sx={{
          maxWidth: 160,
          minHeight: 80,
          borderRadius: "5px",
          backgroundColor: "#fbf6d9",
        }}
        elevation={12}
        className="card-container"
      >
        <Typography
          aria-haspopup="true"
          onMouseEnter={handlePopoverOpen}
          onMouseLeave={handlePopoverClose}
          aria-owns={open ? "mouse-hover-popover" : undefined}
          gutterBottom
          variant="h6"
          component="div"
          style={{
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
            fontWeight: "bold",
            color: "#fff",
            fontSize: "1rem",
            textSizeAdjust: "auto",
            textAlign: "center",
            backgroundColor: "#15508f",
          }}
        >
          {props.name}
        </Typography>
        <Divider style={{ backgroundColor: "red" }} />

        <CardActions>
          {props.jsonData["children"] != undefined && (
            <Button
              id={props.id}
              className="card"
              variant="text"
              onClick={props.handleView}
              style={{
                textDecoration: "none",
                textTransform: "none",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              View
            </Button>
          )}
          {props.jsonData["children"] == undefined && (
            <Button
              id={props.id}
              className="card"
              onClick={props.MoreInfo}
              style={{
                textDecoration: "none",
                textTransform: "none",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              Details
            </Button>
          )}
        </CardActions>
      </Card>

      <Popover
        sx={{ pointerEvents: "none" }}
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          verical: "bottom",
          horizontal: "center",
        }}
        onClose={handlePopoverClose}
        disableRestoreFocus
      >
        <Typography sx={{ p: 1 }}>{props.name}</Typography>
      </Popover>
    </div>
  );
}

export function TreeCardView2(props) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  return (
  //   <Tooltip
  //   open={true}
  //   placement="top"
  //   title={<h3 style={{ fontSize: "15px" }}>{props.name}</h3>}
  //   arrow
  //   TransitionComponent={Zoom}
  //   TransitionProps={{ timeout: 400}}
    
  // >
    <div
      id={props.id}
      // onClick={
      //   props.jsonData["children"].length == 0
      //     ? props.MoreInfo
      //     : props.handleView
      // }
      onClick={ props.jsonData["children"].length == 0? props.MoreInfo:props.handleView}
    >
      <Card
        sx={{
          maxWidth: 160,
          minHeight: 25,
          borderRadius: "5px",
          border: "2px solid orangered",
          backgroundColor: `${
            props.jsonData["children"].length == 0 ? "#adecb1;" : "#fbf6d9"
          }`,
        }}
        elevation={2}
        className="card-container"
      >
        <Typography
          aria-haspopup="true"
          onMouseEnter={handlePopoverOpen}
          onMouseLeave={handlePopoverClose}
          aria-owns={open ? "mouse-hover-popover" : undefined}
          variant="h6"
          component="div"
          style={{
            paddingTop: "5px",
            textOverflow: "ellipsis",
            overflow: "hidden",
            whiteSpace: "nowrap",
            fontWeight: "bold",
            color: "black",
            fontSize: "1rem",
            textSizeAdjust: "auto",
            textAlign: "center",
          }}
        >
          {props.name}
        </Typography>
      </Card>

      <Popover
        sx={{ pointerEvents: "none" }}
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          verical: "bottom",
          horizontal: "center",
        }}
        onClose={handlePopoverClose}
        disableRestoreFocus
      >
      
        <Typography sx={{ p: 1 }}>{props.name}</Typography>
      </Popover>
     
    </div>

  );
}
