import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const Transducer_Array_Assy_Node = [

    { id: '1' ,type: 'rectangle', position: { x:700, y:300}, data: { value: 1 ,text:'TRANSDUCER ARRAY ASSY',product_id:'(21)',proof_no:'(1120 601 675 23 AA)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x: 1050, y: 100 }, data: { value: 2,text: 'ARRAY STRUCTURE',product_id:'(21-1)',proof_no:'(1121 000 653 69)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x: 1050, y: 300 }, data: { value: 3,text: 'CONN-CHAIN-NG (TYPE B)',product_id:'(21-2)',proof_no:'(1121 100 749 93)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '4', type: 'rectangle', position: { x: 1050, y: 500 }, data: { value: 4,text: 'TRANSDUCER STAVE ASSY',product_id:'(21-3)',proof_no:'(1120 603 100 16 AA)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '5', type: 'rectangle', position: { x: 1050, y: 700 }, data: { value: 5,text: 'EXTN CONN-NG (TYP 2)',product_id:'(21-4)',proof_no:'(1121 100 750 90)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},

  ]