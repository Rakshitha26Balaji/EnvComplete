import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea, Divider } from "@mui/material";
import FileViewer from "react-file-viewer";

export default function ImageCard(props) {
  // const onClick=(event)=>{
  //   console.log("Clicked,",event.target.id)
  //   props.onClick(event.target.id);
  // }
  return (
    <Card
      sx={{
        minWidth: 345,
        maxWidth: 345,
        color: "orangered",
        borderBottom: "2px solid red",
      }}
    >
      <CardActionArea id={props.id} onClick={props.onClick}>
        <div style={{ height: 200 }} id={props.id}>
          <img width="100%" height="100%" src={props.picture} id={props.id} />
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
