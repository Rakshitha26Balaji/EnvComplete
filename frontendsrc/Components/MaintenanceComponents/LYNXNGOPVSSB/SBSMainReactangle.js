import { Button, buttonBaseClasses, Grid, Tooltip, Container } from '@mui/material';
import React from 'react';
import { useCallback, useState } from 'react';
import { Handle, Position } from 'reactflow';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Dialog from '@mui/material/Dialog';
import { SBS_MAIN_Node } from './SBSMainNodeData';
import { SBS_MAIN_Edge } from './SBSMainNodeData';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import { TPC_NODE_COLOR } from './ColorConfig/NodeColor';
import { TPC_Data } from './DataConfig/TPC_Data';
import Data from './LYNXNGOPVSBSMainNodeLayoutMain';
import ReactFlow, {
  addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider, Controls, useNodesState,
  useEdgesState
} from 'reactflow';
import Typography from '@mui/material/Typography';

const CustomTooltip = ({ title, color, fontSize }) => (
  <Tooltip title={title}>

  </Tooltip>
);

const handleStyle = { left: 10 };

function SBSMainReactangle({ data }: NodeProps) {

  const [buttonID, SetbuttonID] = useState("1");
  const [ID, SetID] = React.useState(0);
  const [Dopen, setDOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [title, setTitle] = React.useState(0);
  const open = Boolean(anchorEl);
  const [Display, SetDisplay] = useState("1");
  const [edges, setEdges, onEdgesChange] = useEdgesState(SBS_MAIN_Edge);
  const [nodes, setNodes] = useState(SBS_MAIN_Node);
  const [ImageData, SetImageData] = useState([]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes]


  );

  const onChange = useCallback((evt) => {

    //console.log(evt.target);


  },);



  function BackToHome() {
    SetDisplay("1")
  }


  return (
    <>

      <Grid item sm={12} md={12} xl={12} lg={12}>

        {/* <Handle type="target" position={Position.Top} /> */}
        <Handle type="source" position={Position.Right} id="left" style={{ opacity: 0 }} />
        <Handle type="source" position={Position.Top} id="top" style={{ opacity: 0 }} />
        <div >

          <>
            {/* <Tooltip title={
              <Typography
                style={{
                  color: 'red',
                  fontSize: '14px',
                  backgroundColor: 'white',
                  marginTop: "-1rem"
                }}
              >
                {data.text}
              </Typography>
            } > */}
              <Grid container direction="column" justifyContent="center" alignItems="center">

                <Button id={data.value} name="text"
                  style={{ color: data.colordata, backgroundColor: '#e0ece6', height: 37, width: 200, fontSize: "12px", fontWeight: "bolder", borderRadius: '0px' }}>
                  {data.text}

                </Button>
                <Button id={data.value} name="text"
                  style={{ color: data.nocolordata, backgroundColor: '#e0ece6', height: 10, width: 200, fontSize: "9px", fontWeight: "bolder", borderRadius: '0px ', paddingBottom: '1rem' }}>
                  {data.product_id}

                </Button>
                <Button id={data.value} name="text"
                  style={{ color: data.nocolordata, backgroundColor: '#e0ece6', height: 10, width: 200, fontSize: "9px", fontWeight: "bolder", borderRadius: '0px', }}>
                  {data.proof_no}

                </Button>
                <Button id={data.value} name="text"
                  style={{ color: data.nocolordata, backgroundColor: '#e0ece6', height: 2, width: 200, fontSize: "10px", fontWeight: "bolder", borderRadius: '0px' }}>


                </Button>


              </Grid>
            {/* </Tooltip> */}

          </>


        </div>
        <Handle type="source" position={Position.Left} id="right" style={{ opacity: 0 }} />
        <Handle type="source" position={Position.Bottom} id="bottom" style={{ opacity: 0 }} />
        {/* <Handle type="source" position={Position.Bottom} id="bottom" style={{opacity:0}}/> * in styling opacity is given 0 to hide handle if we want to see handle we can remove opacity/}
                {/* <Handle type="source" position={Position.Bottom} id="b" /> */}

      </Grid>

    </>
  );
}



export default SBSMainReactangle;