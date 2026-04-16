import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const Chiller_Unit_Node_NOPV = [

    { id: '1' ,type: 'rectangle', position: { x:700, y:300}, data: { value: 1 ,text:'CHILLER UNIT',product_id:'(8)',proof_no:'(1121 899 665 21)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x: 950, y: 300 }, data: { value: 2,text: 'CHILLER UNIT',product_id:'(8-1)',proof_no:'(1121 852 510 60)',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},

  ]