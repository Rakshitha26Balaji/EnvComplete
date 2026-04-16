import PeriodicMaintenancePage from "../../../Components/MaintenanceComponents/PeriodicMaintenance/PeriodicMaintenancePage";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import React, { useState } from "react";
import {  Button, Grid } from '@mui/material';


export default function ChatPerodicMaintenance(props){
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
        
        // maxWidth={"md"}
        >

            <div style={{ textAlign: "right", color: 'white' }}>
              <Button onClick={handleClose} style={{ backgroundColor: "gray", color: "black" ,width:"20px"}} >X</Button>
            </div>
{/*   
        <DialogContent>
        < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex"}}>
            <div>
            </div>
            

          </div>

          <div style={{ paddingTop: "1rem" }}>

          </div>
        </DialogContent> */}
                    <PeriodicMaintenancePage/>
        </Dialog>
        </>
    );
}