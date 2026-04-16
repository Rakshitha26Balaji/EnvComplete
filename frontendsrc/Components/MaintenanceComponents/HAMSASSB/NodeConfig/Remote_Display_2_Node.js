
import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

 

      export const Remote_Display_2_Node = [

        { id: '1' ,type: 'rectangle', position: { x:700, y:300}, data: { value: 1 ,text:'REMOTE DISPLAY-2',product_id:'(15)',proof_no:'(1110 011 322 90)',
         icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
      
      
         { id: '2', type: 'rectangle', position: { x: 1050, y: 100 }, data: { value: 2,text: 'KEYBOARD',product_id:'(15-1)',proof_no:'(1110 015 028 30)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
         { id: '3', type: 'rectangle', position: { x: 1050, y: 300 }, data: { value: 3,text: 'REMOTE DISPLAY PANEL PC',product_id:'(15-2)',proof_no:'(1110 101 452 39)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
         { id: '4', type: 'rectangle', position: { x: 1050, y: 500 }, data: { value: 4,text: 'REMOTE DISPLAY TRACKBALL',product_id:'(15-3)',proof_no:'(1110 101 453 36)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
         //{ id: '5', type: 'rectangle', position: { x: 1050, y: 700 }, data: { value: 5,text: 'EXTN CONN-NG (TYP 2)',product_id:'(21-4)',proof_no:'(1121 100 750 90)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
    
      ]