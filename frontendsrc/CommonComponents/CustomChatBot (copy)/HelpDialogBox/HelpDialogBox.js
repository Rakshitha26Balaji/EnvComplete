import React, { useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import CommandPage from "./CommandPage";
import { Divider, Grid } from "@mui/material";
import { Box } from "@mui/system";
import CustomizedAccordions from "./CommonQuestionCard";
import { MainPageFaQsData } from "./MainPageFaQsData";
// import "./LinkList.css";
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});



function HelpDialogBox (props){
  //console.log(props);
  const[open,setopen]=useState(true);
  const handleClose=()=>{
    setopen(false);
  }
  const linkMarkup = ["1"].map((link) => (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      onClose={handleClose}
      keepMounted
      // maxWidth={"md"}
     
    >
      <DialogTitle>Help Page</DialogTitle>
      <DialogContent>
        {/* <Grid container spacing={2}> */}
        <Box >
          <fieldset style={{ borderColor: "#1675e0", borderRadius: "10px" }}>
            <legend style={{ fontWeight: "bold", textAlign: "center" }}> Option 1</legend>
        <CommandPage/>
        </fieldset>
        <Divider/>
        <fieldset style={{ borderColor: "#1675e0", borderRadius: "10px" }}>
            <legend style={{ fontWeight: "bold", textAlign: "center" }}>Option 2</legend>
        <CustomizedAccordions data={MainPageFaQsData}/>
        </fieldset>
          </Box>
       
          {/* </Grid> */}
      
     
      </DialogContent>
    </Dialog>
  
  ));

  return <ul className="link-list">{linkMarkup}</ul>;
};

export default HelpDialogBox;
