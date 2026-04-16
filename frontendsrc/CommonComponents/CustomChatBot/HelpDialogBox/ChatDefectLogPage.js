import Dialog from "@mui/material/Dialog";
import React, { useState } from "react";
import { Button, Grid } from '@mui/material';
import MaintenanceLog from "../../../Components/MaintenanceComponents/DefectLog/MaintenanceLog";


export default function ChatDefectLog(props){
    const[open,setopen]=useState(true);
    const handleClose=()=>{
      setopen(false);
    }
    return(
        <>
        <Dialog
        open={open}
        onClose={handleClose}
        keepMounted
        >

            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={handleClose} style={{ backgroundColor: "gray", color: "black" ,width:"20px"}} >X</Button>
            </div>

            <MaintenanceLog/>
          </Dialog>
        </>
    );
}