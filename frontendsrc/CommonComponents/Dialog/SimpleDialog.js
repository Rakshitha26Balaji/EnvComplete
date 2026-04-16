import { Dialog, DialogActions, DialogTitle } from "@mui/material";
import { bgcolor } from "@mui/system";
import Button from "@restart/ui/esm/Button";
import { color } from "d3";
import React, { Component } from "react";
import { Background } from "reactflow";
import CheckIcon from "@mui/icons-material/Check"
import ClearIcon from "@mui/icons-material/Clear"

export default function SimpleDialog(props) {
  return (
    <div >
      <Dialog open={props.open} onClose={props.handleClose}>
        <DialogTitle style={{backgroundColor:"cornsilk",fontWeight:'bold'}}>Do you want to submit your response?</DialogTitle>
        <DialogActions style={{justifyContent:'space-evenly'}}>
        <Button onClick={props.handleClose} style={{backgroundColor:"green",width:'10rem'}}>
            <CheckIcon></CheckIcon>
          </Button>
          <Button onClick={props.handleopen} style={{backgroundColor:"tomato",width:'10rem'}}>
             <ClearIcon></ClearIcon>
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
