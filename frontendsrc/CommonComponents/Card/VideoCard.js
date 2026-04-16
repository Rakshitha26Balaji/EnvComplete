import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea, Divider } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { Grid, IconButton, withStyles } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";

import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Button } from "@mui/material";

import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import zIndex from "@mui/material/styles/zIndex";
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';

export default function VideoCard(props) {
  const [Open, SetOpen] = React.useState(false);

  function ClickedCard() {
  
    SetOpen(true);
  }

  function handleClose() {
    SetOpen(false);
  }

  return (
    <div>
          <Card
        sx={{
          minWidth: 400,
          maxWidth: 400,
          color: "orangered",
          borderBottom: "2px solid red",
          // overflow:'auto'
        }}
      >
        <CardActionArea id={props.id} onClick={ClickedCard}>

          <div style={{ height: 100 }} id={props.id}>
            {/* <object width="100%" height="100%" data={props.picture} id={props.id}>
            <param name="Muted" value="false"></param>
          </object> */}

            <center>
              <OndemandVideoIcon style={{ minHeight: "5rem", maxHeight: "15rem", maxWidth: "18rem", minWidth: "18rem" }} ></OndemandVideoIcon>
            </center>

          </div>
          <Divider style={{ height: "0.5px", backgroundColor: "orangered" }} />
          <CardContent
            style={{
              backgroundColor: "rgba(217, 181, 144, 0.23)",
              color: "black",
              paddingLeft:"0.5rem",
              paddingRight:"0.5rem",
            }}
          >
            {props.title}
          </CardContent>
        </CardActionArea>
      </Card>

      {Open && (
        <>
          <Grid xs={2} lg={8} xl={8} sm={4} md={4}>
            <Dialog
              // minWidth={200}
              fullScreen
              // maxWidth={window.innerWidth}
              fullWidth={true}
              maxWidth={"xl"}
              open={true}
              keepMounted
              onClose={handleClose}
              aria-describedby="alert-dialog-slide-description"
            >
              <DialogTitle style={{ zIndex: 23 }}>
                <div
                  style={{
                    alignItems: "center",
                    backgroundColor: "#536e99",
                    justifyContent: "space-between",
                    display: "flex",
                  }}
                >
                  <div style={{ textAlign: "right", color: "white" }}>
                    <Button
                      style={{ backgroundColor: "orange", color: "black" }}
                      onClick={handleClose}
                    >
                      X
                    </Button>
                  </div>

                  <div>
                    <h4 style={{ color: "white", textAlign: "center" }}>
                      {props.title}
                    </h4>
                  </div>
                  <div style={{ textAlign: "right", color: "white" }}>
                    <Button
                      style={{ backgroundColor: "orange", color: "black" }}
                      onClick={handleClose}
                    >
                      X
                    </Button>
                  </div>
                </div>
              </DialogTitle>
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
               
                    <video controls height="95%" >
                      <source src={props.picture} type="video/mp4"></source>
                    </video>
                 
                </div>
              </DialogContent>

              <DialogActions></DialogActions>
            </Dialog>
          </Grid>
        </>
      )}
    </div>
  );
}
