import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const TDS_With_JIM_Node = [

    { id: '1' ,type: 'rectangle', position: { x:300, y:370}, data: { value: 1 ,text:'TARGET  DESIGNATOR  SIGHT  WITH  JIM  LR',product_id:'(19)',proof_no:'(1121 101 713 14 AC)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00",nocolordata:'black'}},
     { id: '2', type: 'rectangle', position: { x: 550, y: 200 }, data: { value: 2,text: 'TARGET  DESIGNATOR  SIGHT  WIRED',product_id:'(19-1)',proof_no:'(1121 804 552 83 AC)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x: 550, y: 370 }, data: { value: 3,text: 'INTEGRATED PAYLOAD',product_id:'(19-2)',proof_no:'(1121 804 147 37)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    //  { id: '4', type: 'rectangle', position: { x:550, y: 470 }, data: { value: 4,text: 'SIGHT OPEN',product_id:'(19-3)',proof_no:'(1120 602 250 44)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '5', type: 'rectangle', position: { x:550, y: 570 }, data: { value: 5,text: 'BINOCULAR ASSY(L)',product_id:'(19-4)',proof_no:'(1121 899 919 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '6', type: 'rectangle', position: { x: 780, y: 150}, data: { value: 6 ,text:'INDICATION PANEL(L)',product_id:'(19-1-1)',proof_no:'(1121 803 082 31 AC)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '7', type: 'rectangle', position: { x: 780, y: 250 }, data: { value: 7 ,text:'TDS POWER SUPPLY(L)',product_id:'(19-1-2)',proof_no:'(1121 802 133 65 AB) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '8', type: 'rectangle', position: { x: 780, y: 370 }, data: { value: 8,text: 'MULTI FUNCTION PAY LOAD',product_id:'(19-2-1)',proof_no:'(1121 804 148 34)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '9', type: 'rectangle', position: { x:1000, y: 370 }, data: { value: 9,text: 'IHEO JIM LR (L)',product_id:'(19-2-1-1)',proof_no:'(1120 601 936 16 AB)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '10', type: 'rectangle', position: { x:550, y: 670 }, data: { value: 10,text: 'SIGHT OPEN(L)',product_id:'(19-3)',proof_no:'(1120 602 250 44)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},

]   