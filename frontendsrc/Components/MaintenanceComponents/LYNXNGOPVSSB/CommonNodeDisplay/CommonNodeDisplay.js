import * as React from 'react';

import Button from '@mui/material/Button';

import Stack  from '@mui/material/Stack';
import { useCallback, useState } from 'react';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
  useEdgesState, MarkerType} from 'reactflow';
import Rectangle from './Reactangle';
import 'reactflow/dist/style.css';
import { TPC_Data } from '../DataConfig/TPC_Data';

import  ArrowBackIcon  from '@mui/icons-material/ArrowBack';
import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import { Grid } from 'antd';

import { TPC_NODE_COLOR } from '../ColorConfig/NodeColor';
import { TPC_Edge , TP} from '../NodeConfig/TPC_Edge';
import { TPC_Node } from '../NodeConfig/TPC_Node';


const nodeTypes = {  rectangle: Rectangle };



  function CommonNodeDisplay(props){
    
 
    function funtion(){
      window.location.href="/"
    }

    const [buttonID, SetbuttonID] = useState("1");
    const [NodeData, SetNodeData] = useState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState(TPC_Edge);
    const [nodes, setNodes] = useState(TPC_Node);
    
    
      const onNodesChange = useCallback(
        (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
        [setNodes]
    
       
      );
    
      const [position, setPosition] = useState({ x: 0, y: 0 });
      const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);
    
      const [isOpen, setIsOpen] = useState(false);
      const [elements, setElements] = useState([]);
      const [title, setTitle] = React.useState(0);
      const [Dopen, setDOpen] = React.useState(false);
      const [data, SetData] = React.useState();
    
   
    
      const handelClick1 = () =>{
       setNodes(TPC_Node )
       setEdges(TPC_Edge)

   
  
       }

       const handelClick2 = () =>{
      

    
       }

    //    const handelClick3 = () =>{
    //     setNodes(initialNodesPage3)
    //     setEdges(initialEdgesPage3)
  
       
    //    }
    return (
   
     <>
       <div>
        <>
        <div style={{ width: '100vw', height: '90vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        data = {data}

      />
      
</div>
        </>
      </div>
      <div>
        <Stack spacing={2} direction="row" justifyContent={"center"} >

          <Button id="1" ID={'1'} onClick={handelClick1} style={{backgroundColor:"tomato",color:"black",borderBottomLeftRadius:"10px",borderBottomRightRadius:"10px",borderTopLeftRadius:"10px",borderTopRightRadius:"10px"}}>
            TCC
          </Button>
         
          <Button id="2" ID={'2'} onClick={handelClick2}  style={{backgroundColor:"tomato",color:"black",borderBottomLeftRadius:"10px",borderBottomRightRadius:"10px",borderTopLeftRadius:"10px",borderTopRightRadius:"10px"}}>
      
            CMU
          </Button>
          {/* <Button id="3" onClick={handelClick3}   style={{backgroundColor:"tomato",color:"black",borderBottomLeftRadius:"10px",borderBottomRightRadius:"10px",borderTopLeftRadius:"10px",borderTopRightRadius:"10px"}} >
            TPC
          
          </Button> */}

        </Stack>
        </div>
        <div style={{display:"flex",justifyContent:"space-evenly"}}>
  
          {/* <Button onClick={funtion}style={{backgroundColor:"GrayText",color:"black"}}>Back To Home</Button> */}
          <Button
                                  style={{
                                    backgroundColor: "tomato",
                                    color: "white",
                                    textTransform:'none'
                                  }}
                                  onClick={funtion}
                                 
                                >
                                  <ArrowBackIcon></ArrowBackIcon>
                                  
            </Button>
          
        </div>
     
  
      </>
    );
  }
  
  export default CommonNodeDisplay;