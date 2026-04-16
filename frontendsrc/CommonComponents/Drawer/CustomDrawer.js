import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";

import ClearIcon from "@mui/icons-material/Clear";
import { styled, useTheme } from "@mui/material/styles";
import { ButtonBase, Grid } from "@mui/material";
import TreeViewComp from "../TreeView/TreeViewComp";


// import IconButton from "@mui/material/IconButton";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// import Button from "@mui/material/Button";
// import List from "@mui/material/List";
// import Divider from "@mui/material/Divider";
// import ListItem from "@mui/material/ListItem";
// import ListItemButton from "@mui/material/ListItemButton";
// import ListItemIcon from "@mui/material/ListItemIcon";
// import ListItemText from "@mui/material/ListItemText";
// import InboxIcon from "@mui/icons-material/MoveToInbox";
// import MailIcon from "@mui/icons-material/Mail";
// import { useEffect } from "react";

export default function CustomDrawer(props) {
  const theme = useTheme();

  const toggleDrawer = () => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    props.closeDrawerChild();
  };

  const onClickItem = (event) => {
    // console.log("event", event.target.id);
    props.onClick(event.target.id);
  };
  const getSelectedNodes = (node) => {
    // console.log("Node1314", node);
    props.nodesend(node);
    //console.log(node[0])
    switch (node[0]) {
      case "MAINTENANCE":
      case "MAINTENANCE":
      case "MAINTENANCE":
      case "MAINTENANCE":
        break;
      default:
        props.closeDrawerChild();



    }


    //  setTimeout(()=>{
    //   // console.log("Timeout called")
    //   props.closeDrawerChild();
    // },25000)
  };

  const list = (anchor) => (
    <Box role="presentation">
      <TreeViewComp data={props.data} getSelectedNodes={getSelectedNodes} />
    </Box>
  );

  return (
    <div>
      <React.Fragment key={"left"}>
        <Drawer anchor={"left"} open={props.Open} onClose={toggleDrawer()}>
          <Grid container spacing={0}>
            <Grid item xs={12} style={{ paddingTop: "0.5rem" }} minWidth="400px">
              <center>

                <ClearIcon style={{ backgroundColor: 'green', color: 'black', border: '1px solid black', cursor: "pointer" }} onClick={toggleDrawer()} />


              </center>

            </Grid>
          </Grid>

          {list("left")}
        </Drawer>
      </React.Fragment>
    </div>
  );
}
