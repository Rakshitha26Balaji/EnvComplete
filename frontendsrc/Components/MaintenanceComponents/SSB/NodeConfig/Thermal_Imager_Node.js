import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const Thermal_Imager_Node = [

    { id: '1' ,type: 'rectangle', position: { x:900, y:300}, data: { value: 1 ,text:'THERMAL IMAGER(WITH 640 X 512 DET ELEMENT)(L)',product_id:'(2)',proof_no:'(1120 037 078 97  AC)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'blue',nocolordata:'black',backgroundcolordata:"#00ff00"}},
  
  
    //  { id: '2', type: 'rectangle', position: { x: 250, y: 300 }, data: { value: 2,text: 'CHILLER UNIT',product_id:'(8-1)',proof_no:'(1121 852 510 60)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},

  ]