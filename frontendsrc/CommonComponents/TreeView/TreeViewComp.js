import React, { Component, useEffect, useState } from "react";
import TreeView from "@mui/lab/TreeView";
import TreeItem from "@mui/lab/TreeItem";
import { useNavigate } from "react-router";
import CustomSearch from "../CustomSearch/CustomSearch";
import axios from 'axios';
import SvgIcon from "@mui/material/SvgIcon";
import { alpha, styled } from "@mui/material/styles";
import { treeItemClasses } from "@mui/lab/TreeItem";
import Collapse from "@mui/material/Collapse";
// web.cjs is required for IE11 support
import { useSpring, animated } from "@react-spring/web";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import AdjustIcon from "@mui/icons-material/Adjust";
import { FilterCenterFocusOutlined } from "@mui/icons-material";


// import Tree from 'react-d3-tree';
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import PropTypes from "prop-types";
// import TreeView from '@mui/lab/TreeView';

function MinusSquare(props) {
  const [squaredata, setsquaredata] = useState();

  useEffect(() => {
    axios
      .get(`/color_config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.sidebar[0].minussquare;
        setsquaredata(data);

        // console.log("}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}", data);

      })
      .catch(function (error) {
        // handle error
        setsquaredata("sidebar[0]"); //Default value

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);
  return (
    <SvgIcon
      fontSize="inherit"
      // style={{ width: 14, height: 30, color: "blue" }}
      style={{ width: 20, height: 30, color: squaredata }}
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
      // style={{ width: 14, height: 30, color: "green" }}
      style={{ width: 20, height: 30, color: "green", marginTop:"0.2rem"}}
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
      style={{ width: 20, height: 30, color: "red" }}
      // style={{ width: 14, height: 30, color: "green" }}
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
    paddingLeft: 15,
    borderLeft: `1px dashed ${alpha(theme.palette.text.primary, 0.4)}`,

  },
}));

export default function TreeViewComp(props) {

  const navigate = useNavigate();
  const [selected, setSelected] = React.useState([]);

  const [selectedNode, setSelectedNode] = useState([]);
  const [selectedPath, setSelectedPath] = useState("");
  const [count, setCount] = useState(0);

  const [searchdata, setsearchdata] = useState([...props.data]);
  const [rootNode, setrootNode] = useState(false);
  const [path, setpath] = useState();
  const [Data, SetData] = useState();


  useEffect(() => {
    axios
      .get(`/color_config.json`)
      .then(function (response) {
        // handle success

        let data = response.data.sidebar[0];
        setpath(data);

        //console.log("}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}}", data);

      })
      .catch(function (error) {
        // handle error
        setpath("sidebar[0]"); //Default value

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);


  useEffect(() => {
    setsearchdata(props.data);
  }, [props.data]);
  //console.log("Props.data in TreeView",props.data)
  // Testing Recursion
  const findLastChild = (nodeId, nodes) => {
    let check = 0;
    let lastChild = 0;


    if (nodes != undefined) {
      nodes.map((item) => {
        if (item.name == nodeId[0]) {
          check = 1;

          if (item.children.length == 0) {
            lastChild = 1;
            props.getSelectedNodes(nodeId);
            console.log("Root is found in search",nodeId)
            //props.toggleDrawer();
           
          }
        }

        if (check == 0 && lastChild == 0) {
          findLastChild(nodeId, item.children);
        }
      });

    }


  };

  const handleChange = (event, nodeId) => {
   
     props.data.map((item) => {
     
      if (item.name == nodeId) {
      
        props.getSelectedNodes(nodeId);

      }
    })
    findLastChild(nodeId, searchdata);
  };



  const sendSearchedArray = (searchObj) => {
    // console.log("Received data at TreeView", searchObj);
    setsearchdata(searchObj);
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

  // I will fix this
  const getrootNode = (val) => {
    // setrootNode(val);
    // props.sendRootNodeVal(val);
    // console.log("Got what in treeview",val)
  }



  return (
    <>


      {/* <TryingTreeView searchdata={searchdata}> </TryingTreeView> */}


      <div style={{  marginBottom: '5rem' }}> 
        <CustomSearch
          datajson={props.data}
          sendSearchedArray={sendSearchedArray}
          rootNode={getrootNode}
        />

        <TreeView
          aria-label="controlled"
          style={{ color: "#000" }}
          defaultExpanded={[1]}
          defaultCollapseIcon={<MinusSquare  />}
          defaultExpandIcon={<PlusSquare />}
          defaultEndIcon={<FilterCenterFocusOutlined style={{border:'1px solid rgb(255, 145, 145)',color:'rgb(255, 145, 145)'}} ></FilterCenterFocusOutlined>}
          multiSelect
          onNodeSelect={handleChange}
         

        >
          {searchdata.map((element) => renderTree(element))}


        </TreeView>
      </div>
    </>
  );
}





// const TryingTreeView = (props) => {

//   console.log(props.searchdata)



//   return (
//     <div>
//       <h1>react-ui-tree Example</h1>
//       <Tree data={props.searchdata}  separation={{ siblings: 0.5, nonSiblings: 0.5 }}/>
//     </div>
//   );
// };

