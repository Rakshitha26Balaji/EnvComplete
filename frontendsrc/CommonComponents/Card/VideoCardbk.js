import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { CardActionArea, Divider } from "@mui/material";

export default function VideoCard(props) {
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
        <div id={props.id}>
          <video controls height="200px">
            <source src={props.picture} type="video/mp4"></source>
          </video>
        </div>
        <Divider style={{ height: "0.5px", backgroundColor: "#f9bf823b" }} />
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
