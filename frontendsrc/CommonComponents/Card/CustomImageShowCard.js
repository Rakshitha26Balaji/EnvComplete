import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

import { CardActionArea, Divider } from "@mui/material";
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

// import CardMedia from "@mui/material/CardMedia";
// import Typography from "@mui/material/Typography";

export default function CustomImageShowCard(props) {
  return (

    <>
      <Card
        sx={{
          minWidth: 400,
          maxWidth: 400,
          color: "orangered",
          borderBottom: "2px solid red",
          // overflow:'auto'
        }}
      >
        <CardActionArea id={props.id} onClick={props.onClick}>

          <div style={{ height: 100 }} id={props.id}>
            {/* <object width="100%" height="100%" data={props.picture} id={props.id}>
            <param name="Muted" value="false"></param>
          </object> */}

            <center>
              <PictureAsPdfIcon style={{ minHeight: "5rem", maxHeight: "15rem", maxWidth: "18rem", minWidth: "18rem" }} ></PictureAsPdfIcon>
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
    </>
  );
}
