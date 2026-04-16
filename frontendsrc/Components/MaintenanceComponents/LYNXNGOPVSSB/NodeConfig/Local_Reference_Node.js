import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const Local_Reference_Node = [

    { id: '1' ,type: 'rectangle', position: { x:500, y:300}, data: { value: 1 ,text:'LOCAL REFERENCE SYSTEM-MARINS(L)',product_id:'(10)',proof_no:'(1121 804 536 34)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
     { id: '2' ,type: 'rectangle', position: { x:900, y:300}, data: { value: 2 ,text:'INTL NAVIGATION SYS (W/UPS & MOUNTING P)(L)',product_id:'(10-1)',proof_no:'(4769 151 701 83)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
     { id: '3' ,type: 'rectangle', position: { x:900, y:100}, data: { value: 3 ,text:'POWER SUPPLY UPS MARINS ACCS',product_id:'(10-2)',proof_no:'(4769 151 702 80)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
     { id: '4' ,type: 'rectangle', position: { x:900, y:500}, data: { value: 4 ,text:'REFERENCE DATA I/F-BOX',product_id:'(10-3)',proof_no:'(1120 602 235 89)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
     { id: '5' ,type: 'rectangle', position: { x:1200, y:100}, data: { value: 5 ,text:'BUS COMPUTER BOARD MARINS',product_id:'(10-1-1)',proof_no:'(1123 601 837 70)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
     { id: '6' ,type: 'rectangle', position: { x:1200, y:300}, data: { value: 6 ,text:'POWER SUPPLY BOARD MARINS',product_id:'(10-1-2)',proof_no:'(1123 601 833 82)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
     { id: '7' ,type: 'rectangle', position: { x:1200, y:500}, data: { value: 7 ,text:'INTERFACE PCB BOARD MARINS',product_id:'(10-1-3)',proof_no:'(1123 601 834 79)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},

  
  
    //  { id: '2', type: 'rectangle', position: { x: 250, y: 300 }, data: { value: 2,text: 'CHILLER UNIT',product_id:'(8-1)',proof_no:'(1121 852 510 60)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},

  ]