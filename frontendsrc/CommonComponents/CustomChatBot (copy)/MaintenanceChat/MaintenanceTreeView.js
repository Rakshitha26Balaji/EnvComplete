import React, { Component, useEffect, useState } from "react";
import TreeView from "@mui/lab/TreeView";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import TreeItem from "@mui/lab/TreeItem";
import { useNavigate } from "react-router";

import "./LearningOptions.css";

import PropTypes from "prop-types";
import SvgIcon from "@mui/material/SvgIcon";
import { alpha, styled } from "@mui/material/styles";
// import TreeView from '@mui/lab/TreeView';
import { treeItemClasses } from "@mui/lab/TreeItem";
import Collapse from "@mui/material/Collapse";
// web.cjs is required for IE11 support
import { useSpring, animated } from "@react-spring/web";

import { useSelector } from "react-redux";

function MinusSquare(props) {
  return (
    <SvgIcon
      fontSize="inherit"
      style={{ width: 14, height: 30, color: "blue" }}
      {...props}
    >
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 11.023h-11.826q-.375 0-.669.281t-.294.682v0q0 .401.294 .682t.669.281h11.826q.375 0 .669-.281t.294-.682v0q0-.401-.294-.682t-.669-.281z" />
    </SvgIcon>
  );
}

function PlusSquare(props) {
  return (
    <SvgIcon
      fontSize="inherit"
      style={{ width: 14, height: 30, color: "green" }}
      {...props}
    >
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0zM17.873 12.977h-4.923v4.896q0 .401-.281.682t-.682.281v0q-.375 0-.669-.281t-.294-.682v-4.896h-4.923q-.401 0-.682-.294t-.281-.669v0q0-.401.281-.682t.682-.281h4.923v-4.896q0-.401.294-.682t.669-.281v0q.401 0 .682.281t.281.682v4.896h4.923q.401 0 .682.281t.281.682v0q0 .375-.281.669t-.682.294z" />
    </SvgIcon>
  );
}

function CloseSquare(props) {
  return (
    <SvgIcon
      className="close"
      fontSize="inherit"
      style={{ width: 14, height: 30, color: "red" }}
      {...props}
    >
      {/* tslint:disable-next-line: max-line-length */}
      <path d="M17.485 17.512q-.281.281-.682.281t-.696-.268l-4.12-4.147-4.12 4.147q-.294.268-.696.268t-.682-.281-.281-.682.294-.669l4.12-4.147-4.12-4.147q-.294-.268-.294-.669t.281-.682.682-.281.696 .268l4.12 4.147 4.12-4.147q.294-.268.696-.268t.682.281 .281.669-.294.682l-4.12 4.147 4.12 4.147q.294.268 .294.669t-.281.682zM22.047 22.074v0 0-20.147 0h-20.12v0 20.147 0h20.12zM22.047 24h-20.12q-.803 0-1.365-.562t-.562-1.365v-20.147q0-.776.562-1.351t1.365-.575h20.147q.776 0 1.351.575t.575 1.351v20.147q0 .803-.575 1.365t-1.378.562v0z" />
    </SvgIcon>
  );
}

function TransitionComponent(props) {
  const style = useSpring({
    from: {
      opacity: 0,
      transform: "translate3d(20px,0,0)",
    },
    to: {
      opacity: props.in ? 1 : 0,
      transform: `translate3d(${props.in ? 0 : 20}px,0,0)`,
    },
  });
  return (
    <animated.div style={style}>
      <Collapse {...props} />
    </animated.div>
   
  );
}

const StyledTreeItem = styled((props) => (
  <TreeItem {...props} TransitionComponent={TransitionComponent} />
))(({ theme }) => ({
  [`& .${treeItemClasses.iconContainer}`]: {
    "& .close": {
      opacity: 0.3,
    },
  },
  [`& .${treeItemClasses.group}`]: {
    marginLeft: 15,
    paddingLeft: 18,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,
  },
}));

const MaintenanceTreeViewOptions = (props) => {
  // console.log("Tree View meh kya mila??", props.state.messages);

  const OperationData = useSelector(
    (state) => state.MROTDataSavingReducer.OperationData
  );
  const MaintenanceData = useSelector(
    (state) => state.MROTDataSavingReducer.MaintenanceData
  );

  const RepairData = useSelector(
    (state) => state.MROTDataSavingReducer.RepairData
  );
  const TrainingData = useSelector(
    (state) => state.MROTDataSavingReducer.TrainingData
  );
  const MesData = useSelector(
    (state) => state.MROTDataSavingReducer.MESData
  );


  

  const TreeData = {
    Maintenance: MaintenanceData,
    Operation: OperationData,
    Repair: RepairData,
    Training: TrainingData,
    Mes:MesData
    
  };



  const [CustomData, setCustomData] = useState("Maintenance");

  useEffect(() => {
    let popedItem = props.state.messages.pop();
    if (popedItem != undefined) {
      // console.log("Popped Item", popedItem);
      Object.keys(TreeData).map((item) => {
        if (popedItem.message.includes(item)) {
          setCustomData(item);
          props.state.messages.push(popedItem);
        }
      });
    }
  }, []);

  // testing Recursion

  const findLastChild = (id, nodes) => {
    let check = 0;
    let lastChild = 0;

    nodes.map((item) => {
      if (item.name == id) {
        check = 1;

        if (item.children.length == 0) {
          lastChild = 1;
          // console.log("last Child Found", item);
        }
      }

      if (check == 0 && lastChild == 0) {
        //console.log("Entering into recursion");
        findLastChild(id, item.children);
      }
    });
  };

  const handleChange = (event, nodeId) => {
    findLastChild(nodeId[0], TreeData[CustomData]);
  };

  const renderTree = (nodes) => (
    <>
      {/* {console.log("Render Tree", nodes)} */}
      <StyledTreeItem
        key={`${nodes.name}`}
        nodeId={nodes.name}
        label={nodes.name}
      >
        {Array.isArray(nodes.children)
          ? nodes.children.map((node) => renderTree(node))
          : null}
      </StyledTreeItem>
    </>
  );

  return (
    <div className="learning-options-container">
      {console.log("CustomData", CustomData, TreeData[CustomData])}
      <TreeView
        aria-label="controlled"
        defaultExpanded={[1]}
        defaultCollapseIcon={<MinusSquare />}
        defaultExpandIcon={<PlusSquare />}
        defaultEndIcon={<CloseSquare />}
        multiSelect
        onNodeSelect={handleChange}
      >
        {TreeData[CustomData].map((element) => renderTree(element))}
      </TreeView>
    </div>
  );
};

export default MaintenanceTreeViewOptions;
