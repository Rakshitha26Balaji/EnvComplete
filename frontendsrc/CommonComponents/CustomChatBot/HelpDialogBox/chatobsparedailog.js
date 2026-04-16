
import OBSpares from "../../../Components/MaintenanceComponents/Spares/OBSpares"
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import React, { useState } from "react";
import {  Button, Grid } from '@mui/material';


export default function ChatObSpareDailog(props){
    const[open,setopen]=useState(true);
    const handleClose=()=>{
      setopen(false);
    }
    return(
        <>
        <Dialog
        open={open}
        // TransitionComponent={Transition}
        onClose={handleClose}
        keepMounted
        width="50px"
        >
  
        <DialogContent>
        < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", paddingBottom: "1rem" }}>
            <div>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>OB Spare Page</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={handleClose} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
            </div>

          </div>

          <div style={{ paddingTop: "1rem" }}>

          </div>
        </DialogContent>
        <DialogContent>
                    <OBSpares/>
        </DialogContent>
        </Dialog>
        </>
    );
}