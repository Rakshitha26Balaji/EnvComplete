import { Grid } from "@mui/material";
import React, { Component } from "react";
import TreeView from "@mui/lab/TreeView";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TreeItem from "@mui/lab/TreeItem";

const MROTMsg = [
  "mrot",
  "mrot flow",
  "mrot chart",
  "tell me about mrot",
  "list of mrot",
  "details about mrot",
  "maint",
  "maintenance",
  "rep",
  "repair",
  "opt",
  "operation",
  "train",
  "training",
];

const ClearCommand = [
  "clear history",
  "clear screen",
  "clear chat",
  "clear message",
  "delete all message",
  "delete message",
  "clear",
];

const HelpCommand = ["help"];

const MaintSpareManagement = [
  "spare management",
  "spares management",
  "spares managements",
  "spare mgmt",
  "spare etc",
  "spare.",
  "spare.*",
  "spare..",
  "spare...",
];

export default function CommandPage() {
  return (
    <div>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <TreeViewCompForBot data={MROTMsg} name={"Mrot Related Commands"} />
        </Grid>
        <Grid item xs={4}>
          <TreeViewCompForBot data={HelpCommand} name={"Help Commands"} />
        </Grid>
        <Grid item xs={4}>
          <TreeViewCompForBot
            data={MaintSpareManagement}
            name={"Spare Commands"}
          />
        </Grid>
        <Grid item xs={4}>
          <TreeViewCompForBot data={ClearCommand} name={"Clear Commands"} />
        </Grid>
      </Grid>
    </div>
  );
}

const handleChange = (nodeId) => {
  //console.log("NodeId", nodeId);
};

export function TreeViewCompForBot(props) {
  return (
    <>
      <TreeView
        aria-label="controlled"
        defaultExpanded={[1]}
        defaultCollapseIcon={<ExpandMoreIcon />}
        defaultExpandIcon={<ChevronRightIcon />}
        defaultEndIcon={<ChevronRightIcon />}
        multiSelect
        onNodeSelect={handleChange}
      >
        <TreeItem nodeId={props.name} label={props.name}>
          {props.data.map((item, index) => {
            return <TreeItem nodeId={item + index} label={item}></TreeItem>;
          })}
        </TreeItem>
      </TreeView>
    </>
  );
}
