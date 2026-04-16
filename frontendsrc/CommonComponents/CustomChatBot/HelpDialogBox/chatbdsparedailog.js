
import BandDSpares from "../../../Components/MaintenanceComponents/Spares/B&DSpares"
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import React, { useState } from "react";
import {  Button, Grid } from '@mui/material';


export default function ChatBdSpareDailog(props){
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
        fullScreen
        // maxWidth={"md"}
        >
  
        <DialogContent>
        < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex", paddingBottom: "1rem" }}>
            <div>
            </div>
            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>BD Spare Page</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={handleClose} style={{ backgroundColor: "gray", color: "black" }} >X</Button>
            </div>

          </div>

          <div style={{ paddingTop: "1rem" }}>

          </div>
        </DialogContent>
        <DialogContent>
                    <BandDSpares/>
        </DialogContent>
        </Dialog>
        </>
    );
}