import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

import { CardActionArea, Divider } from "@mui/material";

// import CardMedia from "@mui/material/CardMedia";
// import Typography from "@mui/material/Typography";

export default function CustomeDocumentViewerCard(props) {


  //
  //console.log("CustomeDocumentViewerCard props", props);
  return (
    <Card
      sx={{
        minWidth: 345,
        maxWidth: 345,
        color: "orangered",
        borderBottom: "2px solid red",
        // overflow:'auto'
      }}
    >
      <CardActionArea id={props.id} onClick={props.onClick}>
        <div style={{ height: 200 }} id={props.id}>
          <object width="100%" height="100%" data={props.picture} id={props.id}>
            <param name="Muted" value="false"></param>
          </object>

        </div>
        <Divider style={{ height: "0.5px", backgroundColor: "orangered" }} />
        <CardContent
          style={{
            backgroundColor: "rgba(217, 181, 144, 0.23)",
            color: "black",
          }}
        >
          {props.title}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
