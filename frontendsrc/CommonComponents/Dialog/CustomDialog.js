import ClearIcon from "@mui/icons-material/Clear";
import { Grid, IconButton, withStyles } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import * as React from "react";

import {  Button} from '@mui/material';

import "react-medium-image-zoom/dist/styles.css";
// import zIndex from "@mui/material/styles/zIndex";
// import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
// import Zoom from "react-medium-image-zoom";

const captionStyle = {
  fontSize: "2em",
  fontWeight: "bold",
};
const slideNumberStyle = {
  fontSize: "20px",
  fontWeight: "bold",
};
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export const CustomDialogTitle = (props) => {
  const { onClose } = props;

  return (
    <DialogTitle style={{ zIndex: 23 }}>


                     
         < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", display: "flex" }}>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button style={{ backgroundColor: "orange", color: "black" }} onClick={props.onClick}>X</Button>
            </div>

            <div>
              <h4 style={{ color: 'white', textAlign: "center" }}>{props.title}</h4>
            </div>
            <div style={{ textAlign: "right", color: 'white' }}>
              <Button style={{ backgroundColor: "orange", color: "black" }} onClick={props.onClick}>X</Button>
            </div>

          </div>

                  
    </DialogTitle>
  );
};

export default function CustomDialog(props) {
  const PictureFormat = ["jpg", "jpeg", "svg", "png"];

  // console.log("CustomDialog", props);

  return (
    <>
      {props.src != undefined && (
        <Grid xs={2} lg={8} xl={8} sm={4} md={4}>
          <Dialog
            // minWidth={200}
            fullScreen
            // maxWidth={window.innerWidth}
            fullWidth={true}
            maxWidth={"xl"}
            fullWidth={true}
            // classes={{paperFullWidth:classes.dialogCustomizedWidth}}
            open={props.open}
            TransitionComponent={Transition}
            keepMounted
            onClose={props.handleClose}
            aria-describedby="alert-dialog-slide-description"
          >
            <CustomDialogTitle
              title={props.title}
              onClick={props.handleClose}
            />

            <DialogContent>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "100%",
                  overflow: "auto",
                  height: "100%",
                }}
              >
                {/* <TransformWrapper> */}
                {/* <TransformComponent> */}

                {PictureFormat.some((x) => props.src.includes(x)) && (
                  <img
                    src={props.src}
                    height="100%"
                    width="100%"
                    style={
                      {
                        // maxWidth: "1200px",
                        // maxHeight: "900px",
                        // minWidth: "1200px",
                        // minHeight: "600px",
                        // minHeight:'80vmax',
                        // maxWidth:'100vmax',
                      }
                    }
                  ></img>
                )}

                {props.src.includes(".pdf") && (
                  <>
                    {/* {console.log("Entering into Object pdf")} */}
                    <object
                      data={props.src}
                      width="100%"
                      height="100%"
                      style={{
                        // maxWidth: "1200px",
                        // maxHeight: "900px",
                        // minWidth: "1200px",
                        minHeight: "750px",
                        // minWidth:'100vmax',
                        // minHeight:'100vmax'
                        zIndex: 1234555,
                      }}
                    ></object>
                  </>
                )}
                {props.src.includes(".txt") && (
                  <>
                    {/* {console.log("Entering into Object txt")} */}
                    <object
                      data={props.src}
                      width="100%"
                      height="100%"
                      style={{
                        // maxWidth: "1200px",
                        // maxHeight: "900px",
                        // minWidth: "1200px",
                        minHeight: "750px",
                        // minWidth:'100vmax',
                        // minHeight:'100vmax'
                        zIndex: 1234555,
                      }}
                    ></object>
                  </>
                )}

                {props.src.includes(".rtf") && (
                  <>
                    {/* {console.log("Entering into Object rtf")} */}
                    <object
                      data={props.src}
                      width="100%"
                      height="100%"
                      style={{
                        // maxWidth: "1200px",
                        // maxHeight: "900px",
                        // minWidth: "1200px",
                        minHeight: "750px",
                        // minWidth:'100vmax',
                        // minHeight:'100vmax'
                        zIndex: 1234555,
                      }}
                    ></object>
                  </>
                )}

                {/* 
                  </TransformComponent>
                </TransformWrapper> */}
              </div>
            </DialogContent>

            <DialogActions></DialogActions>
          </Dialog>
        </Grid>
      )}
    </>
  );
}
