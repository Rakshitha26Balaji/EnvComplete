import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Divider } from "@mui/material";
import { maxHeight } from "@mui/system";
import CustomDialog from "../CommonComponents/Dialog/CustomDialog";
import Highlighter from "react-highlight-words";
import { Padding } from "@mui/icons-material";

export default function BasicCard(props) {
  const [open, setopen] = React.useState(false);
  const handleChange = () => {
    if (!props.filename.includes(".docx")) {
      // console.log("$$$$$$$$$$$$$$$$$$$44");
      setopen(true);
    }
  };
  const handleClose = () => {
    setopen(false);
  };

  let [Content,setContent]=React.useState()
 React.useEffect(()=>{
   let content=props.content.join("");
  //  console.log("VYYYYYYYYYYYYYYYYY",props.content)
   setContent(content)
  
 })






  return (
    <>
      <Card sx={{ minWidth: 120, maxWidth: "60vw", overflow: "auto" }}>
        <CardContent>
          <Typography
            sx={{ fontSize: 25 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "center",
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.filename}
          </Typography>
          <Typography
            sx={{ fontSize: 15 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              color: "green",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "left",
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.subheading}
          </Typography>

          <Divider />
          <Typography
            component="div"
            style={{
              maxHeight: "20rem",
              fontSize: "16px",
              overflow: "auto",
              textTransform: "lowercase",
            }}
          >
            {props.content}
            {/* {console.log("props.content in Basic Card",props.content)} */}
         
              <Highlighter
                  highlightClassName="YourHighlightClass"
                  searchWords={[props.searchquery]}
                  autoEscape={true}
                  textToHighlight={Content}
                />
          
            
          </Typography>
        </CardContent>
        <CardActions></CardActions>
      </Card>
      <CustomDialog
        open={open}
        src={props.path}
        // src="/Projects/LYNX/INS_AJAY/MrotData/Maintenance/MR_IS_MODULE/SYSTEM_DETAILS/BD/exp1.pdf"
        handleClose={handleClose}
        title={props.filename}
      />
    </>
  );
}


















export  function BasicCardDocx(props) {
  const [open, setopen] = React.useState(false);
  const handleChange = () => {
    if (!props.filename.includes(".docx")) {
      // console.log("$$$$$$$$$$$$$$$$$$$44");
      setopen(true);
    }
  };
  const handleClose = () => {
    setopen(false);
  };

  




  return (
    <>
      <Card sx={{ minWidth: 120, maxWidth: "60vw", overflow: "auto" }}>
        <CardContent>
          <Typography
            sx={{ fontSize: 25 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "center",
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.filename}
          </Typography>
          <Typography
            sx={{ fontSize: 15 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              color: "green",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "left",
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.subheading}
          </Typography>

          <Divider />
          <Typography
            component="div"
            style={{
              maxHeight: "20rem",
              fontSize: "16px",
              overflow: "auto",
              textTransform: "lowercase",
            }}
          >
            {props.content}
            {/* {console.log("props.content in Basic Card",props.content)} */}
         
              <Highlighter
                  highlightClassName="YourHighlightClass"
                  searchWords={[props.searchquery]}
                  autoEscape={true}
                  textToHighlight={props.content}
                />
          
            
          </Typography>
        </CardContent>
        <CardActions></CardActions>
      </Card>
      <CustomDialog
        open={open}
        src={props.path}
        // src="/Projects/LYNX/INS_AJAY/MrotData/Maintenance/MR_IS_MODULE/SYSTEM_DETAILS/BD/exp1.pdf"
        handleClose={handleClose}
        title={props.filename}
      />
    </>
  );
}





















export function AdvancedCard(props) {
  const [open, setopen] = React.useState(false);
  const handleChange = () => {
    if (!props.filename.includes(".docx")) {
      // console.log("$$$$$$$$$$$$$$$$$$$44");
      setopen(true);
    }
  };
  const handleClose = () => {
    setopen(false);
  };
  return (
    <>
      <Card sx={{ minWidth: "40vw", maxWidth: "40vw", overflow: "auto"}}>
        {/* <CardContent> */}
          <Typography
            sx={{ fontSize: 15 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              cursor:"pointor",
              fontWeight: "bold",
              textAlign: "left",
              color:"blue",
              paddingLeft:"2rem",
              cursor: "pointer"
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.filename}
          </Typography>
          {/* <Typography
            sx={{ fontSize: 15 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              color: "green",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "left",
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.subheading}
          </Typography> */}

          
          {/* <Divider /> */}
        {/* {console.log("props.content in Advanced card",props.content)}

          {props.content.map((contents, index) => (
            <>
              <Typography
                sx={{ fontSize: 15 }}
                id={props.filename}
                style={{
                  textDecoration: "underline",
                  color: "green",
                  cursor: "pointor",
                  fontWeight: "bold",
                  textAlign: "left",
                }}
                color="text.secondary"
                onClick={handleChange}
                gutterBottom
              >
                Paragraph {index}
              </Typography>

              <Typography
                component="div"
                style={{
                  maxHeight: "15rem",
                  fontSize: "15px",
                  overflow: "auto",
                  textTransform: "lowercase",
                }}
              >
                <Highlighter
                  highlightClassName="YourHighlightClass"
                  searchWords={[props.searchquery]}
                  autoEscape={true}
                  textToHighlight={contents}
                />
              </Typography>
            </>
          ))} */}
        {/* </CardContent> */}
        <CardActions></CardActions>
      </Card>
      <CustomDialog
        open={open}
        src={props.path}
        // src="/Projects/LYNX/INS_AJAY/MrotData/Maintenance/MR_IS_MODULE/SYSTEM_DETAILS/BD/exp1.pdf"
        handleClose={handleClose}
        title={props.filename}
      />
    </>
  );
}



// For DocxExtra
export  function BasicCardExtra(props) {
  const [open, setopen] = React.useState(false);
  const handleChange = () => {
    if (!props.filename.includes(".docx")) {
      // console.log("$$$$$$$$$$$$$$$$$$$44");
      setopen(true);
    }
  };
  const handleClose = () => {
    setopen(false);
  };

  let [Content,setContent]=React.useState()
 React.useEffect(()=>{
  //  let content=props.content.join("");
  //  console.log("VYYYYYYYYYYYYYYYYY",props.content)
   setContent(props.content)
  
 })






  return (
    <>
      <Card sx={{ minWidth: 120, maxWidth: "100vw", overflow: "auto" }}>
        <CardContent>
          <Typography
            sx={{ fontSize: 25 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "center",
              color:"blue"
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.filename}
          </Typography>
          {/* <Typography
            sx={{ fontSize: 15 }}
            id={props.filename}
            style={{
              textDecoration: "underline",
              color: "green",
              cursor: "pointor",
              fontWeight: "bold",
              textAlign: "left",
            }}
            color="text.secondary"
            onClick={handleChange}
            gutterBottom
          >
            {props.subheading}
          </Typography>

          <Divider />
          <Typography
            component="div"
            style={{
              maxHeight: "20rem",
              fontSize: "16px",
              overflow: "auto",
              textTransform: "lowercase",
            }}
          >
            {props.content}
            // {console.log("props.content in Basic Card",props.content)}
         
              <Highlighter
                  highlightClassName="YourHighlightClass"
                  searchWords={[props.searchquery]}
                  autoEscape={true}
                  textToHighlight={Content}
                />
          
            
          </Typography> */}
              {props.content.map((contents, index) => (
            <>
              <Typography
                sx={{ fontSize: 15 }}
                id={props.filename}
                style={{
                  textDecoration: "underline",
                  color: "green",
                  cursor: "pointor",
                  fontWeight: "bold",
                  textAlign: "left",
                }}
                color="text.secondary"
                onClick={handleChange}
                gutterBottom
              >
                {/* Paragraph {index} */}
                {contents.subheading}
              </Typography>

              <Typography
                component="div"
                style={{
                  maxHeight: "15rem",
                  fontSize: "15px",
                  overflow: "auto",
                  textTransform: "lowercase",
                }}
              >
                <Highlighter
                  highlightClassName="YourHighlightClass"
                  searchWords={[props.searchquery]}
                  autoEscape={true}
                  textToHighlight={contents.content}
                />
              </Typography>
            </>
          ))}
        </CardContent>
        <CardActions></CardActions>
      </Card>
      <CustomDialog
        open={open}
        src={props.path}
        // src="/Projects/LYNX/INS_AJAY/MrotData/Maintenance/MR_IS_MODULE/SYSTEM_DETAILS/BD/exp1.pdf"
        handleClose={handleClose}
        title={props.filename}
      />
    </>
  );
}


