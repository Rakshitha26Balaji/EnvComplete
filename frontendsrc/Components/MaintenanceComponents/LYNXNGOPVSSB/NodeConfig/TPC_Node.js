
import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const TPC_Node = [

    { id: '1' ,type: 'rectangle', position: { x:5, y:400}, data: { value: 1 ,text:'TRACKER PROCESSOR CABINET',product_id:'(7)',proof_no:'1121 100 896 40 AA',nocolordata:'black',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x: 200, y: 400 }, data: { value: 2,text: 'TRACKER PROCESSOR CABINET',product_id:'(7-1)',proof_no:'(1121 802 570 15 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x: 450, y: 250}, data: { value: 3 ,text:'PROCESSOR VME ,TPC',product_id:'(7-1-1)',proof_no:'(1121 804 099 84 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '4', type: 'rectangle', position: { x: 450, y: 350 }, data: { value: 4 ,text:'VENTILATION(L)',product_id:'(7-1-2)',proof_no:'(1121 891 720 91) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '5', type: 'rectangle', position: { x: 450, y: 450 }, data: { value: 5,text: 'RS-232 & RS-422 CONVERTER(L)',product_id:'(7-1-3)',proof_no:'(1123 600 459 33 )',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '6', type: 'rectangle', position: { x: 450, y: 550 }, data: { value: 6,text: 'FILTER PCB(L)',product_id:'(7-1-4)',proof_no:'(1123 601 469 10 AD)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '7', type: 'rectangle', position: { x:680, y: 200 }, data: { value: 7,text: 'ELECTRONICS RACK',product_id:'(7-1-1-2)',proof_no:'(1121 847 536 44 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '8', type: 'rectangle', position: { x:680, y: 300 }, data: { value: 8,text: 'PCBA SET,TPC',product_id:'(7-1-1-1)',proof_no:'(1121 804 100 81 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '9', type: 'rectangle', position: { x:900, y: 100 }, data: { value: 9,text: 'POWER SUPPLY AC:24 V/6 A(L)',product_id:'(7-1-1-1-1)',proof_no:'(1121 846 706 12)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '10', type: 'rectangle', position: { x:900, y: 2 }, data: { value: 10,text: 'POWER SUPPLY AC:+- 15 V/1.7 A(L)',product_id:'(7-1-1-1-2)',proof_no:'(1121 846 707 09)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '11', type: 'rectangle', position: { x:900, y: 300 }, data: { value: 11,text: 'POWER SUPPLY AC:+- 3.3 V/5 V/+- 12V/250 W(L)',product_id:'(7-1-1-1-3)',proof_no:'(1121 846 708 06)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '12', type: 'rectangle', position: { x:900, y: 200 }, data: { value: 12,text: 'PCBA,VME,CPU,PRO(L)',product_id:'(7-1-1-1-4)',proof_no:'(1123 615 575 81)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '13', type: 'rectangle', position: { x:1130, y: 200 }, data: { value: 13,text: 'PCB SYSTEM CNT UNPROGRAMMED(L)',product_id:'(7-1-1-1-4-1)',proof_no:'(1121 908 213 82)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '14', type: 'rectangle', position: { x:1360, y: 150 }, data: { value: 14,text: 'PCB SYSTEM CNTRLR UNPROGRAMMED',product_id:'(7-1-1-1-4-1-1)',proof_no:' (1121 857 250 02)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '15', type: 'rectangle', position: { x:1360, y: 250 }, data: { value: 15,text: 'PCBA,BOARD ETHERNET 4-CHANNEL',product_id:'(7-1-1-1-4-1-2)',proof_no:' (1123 653 261 28)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:900, y: 400 }, data: { value: 16,text: 'PCBA,DAISY CHAIN JUMPERS',product_id:'(7-1-1-1-5)',proof_no:'(1123 613 206 10) ',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:900, y: 500 }, data: { value: 17,text: 'PCBA,TRACKER,VIDEO(L)',product_id:'(7-1-1-1-6)',proof_no:'(1123 563 227 82)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '18', type: 'rectangle', position: { x:900, y: 600}, data: { value: 18,text: 'SYNC TIMER INTERFACE PCB(L)',product_id:'(7-1-1-1-7)',proof_no:'(1123 601 517 60 AA)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '19', type: 'rectangle', position: { x:900, y: 700}, data: { value: 19,text: 'I/O PARALLEL IN/OUT(L)',product_id:'(7-1-1-1-8)',proof_no:'(1123 601 697 05 AA)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '20', type: 'rectangle', position: { x:1130, y: 600}, data: { value: 20,text: 'DISCRETE IO,VME BASE PCB',product_id:'(7-1-1-1-8-1)',proof_no:'(1123 615 137 37)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '21', type: 'rectangle', position: { x:1130, y: 700}, data: { value: 21,text: 'DISCRETE IO,VME INPUT MODULE',product_id:'(7-1-1-1-8-2)',proof_no:'(1123 615 138 34)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '22', type: 'rectangle', position: { x:1130, y: 800}, data: { value: 22,text: 'DISCRETE IO,VME OUTPUT MODULE ',product_id:'(7-1-1-1-8-3)',proof_no:'(1123 615 139 31)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '23', type: 'rectangle', position: { x:900, y: 800}, data: { value: 23,text: 'PCB, VIDEO DISTRIBUTION(L)',product_id:'(7-1-1-1-9)',proof_no:'(1123 615 540 89)(OSB)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '24', type: 'rectangle', position: { x:900, y:900}, data: { value: 24,text: 'TERMINATOR, SIGNAL',product_id:'(7-1-1-1-10)',proof_no:'(1123 600 154 75)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
]