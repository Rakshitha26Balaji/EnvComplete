import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
export const CWCM_SR_Node = [

    { id: '1' ,type: 'rectangle', position: { x:5, y:300}, data: { value: 1 ,text:'COMPACT  WEAPON  CONTROL  MODULE-SR',product_id:'(45)',proof_no:'(1121 852 374 80 AG)',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',nocolordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x: 200, y: 300 }, data: { value: 2,text: 'CWCM  CGFCS  SR  P  &  SB  CABINET',product_id:'(45-1)',proof_no:'(1121 853 630 95 AG)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x:435, y: 0}, data: { value: 3,text: 'POWER  DISTRIBUTION  UNIT-SR',product_id:'(45-1-1)',proof_no:'(1121 889 379 33)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '4', type: 'rectangle', position: { x:435, y: 300}, data: { value: 4,text: 'VME CARD CAGE ASSY P & SB',product_id:'(45-1-3)',proof_no:'(1121 004 773 28)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '5', type: 'rectangle', position: { x:435, y: 500}, data: { value: 5,text: 'PLUG-IN UNIT,FAN(L)',product_id:'(45-1-2)',proof_no:'(1121 851 195 28)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '6', type: 'rectangle', position: { x:435, y:650}, data: { value: 6,text: 'HOUSING CABINET',product_id:'(45-1-4)',proof_no:'(1121 003 239 71)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '7', type: 'rectangle', position: { x:1070, y:0}, data: { value: 7,text: 'POWER SUPPLY AC:24V/6 A(L)',product_id:'(45-1-1-1)',proof_no:'(1121 846 706 12)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '8', type: 'rectangle', position: { x: 1070, y: 100}, data: { value: 8 ,text:'SYS CNTLR M1(L)',product_id:'(45-1-3-1)',proof_no:'(1283 200 707 19)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '9', type: 'rectangle', position: { x: 1070, y: 725 }, data: { value: 9 ,text:'SYS CNTLR M2(L)',product_id:'(45-1-3-2)',proof_no:'(1283 200 708 16) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '10', type: 'rectangle', position: { x: 1070, y: 500 }, data: { value: 10,text: 'RESOLVER  INTERFACE  PCB (ASSY) (L)',product_id:'(45-1-3-3)',proof_no:'(1123 653 215 69 AB)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '11', type: 'rectangle', position: { x: 1070, y: 300 }, data: { value: 11,text: 'DISCRETE INTERFACE PCB AK360(L)',product_id:'(45-1-3-4)',proof_no:'(1123 653 238 97 AB)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '31', type: 'rectangle', position: { x: 1300, y: 300 }, data: { value: 31,text: 'DISCRETE INTERFACE PCB',product_id:'(45-1-3-4-1)',proof_no:'(1123 653 238 97 AA)',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '12', type: 'rectangle', position: { x:1070, y: 400 }, data: { value: 12,text: 'RATE  GENERATION  CARD-WCMSR(L)',product_id:'(45-1-3-5)',proof_no:'(1123 601 528 27 AB)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '13', type: 'rectangle', position: { x:1070, y: 820 }, data: { value: 13,text: 'ETHERNET SWITCH(L)',product_id:'(45-1-3-6)',proof_no:'(1121 857 252 93)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '14', type: 'rectangle', position: { x:1070, y: 600 }, data: { value: 14,text: 'WIO_CWCM30_P_SB(L)',product_id:'(45-1-3-7)',proof_no:'(1123 653 278 74 BC)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '15', type: 'rectangle', position: { x:1070, y: 200 }, data: { value: 15,text: 'POWER SUPPLY(L)',product_id:'(45-1-3-8)',proof_no:'(1121 846 462 65)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:1320, y: 100 }, data: { value: 16,text: 'PCB  SYSTEM CNT UNPROGRAMMED(L)',product_id:'(45-1-3-1-1)',proof_no:'(1121 908 213 82)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:1320, y: 725 }, data: { value: 17,text: 'PCB  SYSTEM CNT UNPROGRAMMED(L)',product_id:'(45-1-3-2-1)',proof_no:'(1121 908 213 82)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '18', type: 'rectangle', position: { x:1320, y: 500 }, data: { value: 18,text: 'RESOLVER  SYNCHRO  INTERFACE PCB ',product_id:'(45-1-3-3-1)',proof_no:'(1123 601 939 55 AB)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '19', type: 'rectangle', position: { x:1580, y: 250 }, data: { value: 19,text: 'MULTI-FUNCTION I/O  PCB',product_id:'(45-1-3-4-1-1)',proof_no:'(1123 601 999 69)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '20', type: 'rectangle', position: { x:1580, y: 350 }, data: { value: 20,text: 'ISOLATED  VOLTAGE  MEASUREMENT T PCB',product_id:'(45-1-3-4-1-2)',proof_no:'(1123 602 022 97)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '21', type: 'rectangle', position: { x:1320, y: 600 }, data: { value: 21,text: 'I/O CONTROLLER',product_id:'(45-1-3-7-1)',proof_no:'(1123 653 278 74)(OBS) ',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '22', type: 'rectangle', position: { x:1580, y: 40 }, data: { value: 22,text: 'PCB , SYS CNTRLR UNPROGRAMMED',product_id:'(45-1-3-1-1-1)',proof_no:'(1121 857 250 02)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '23', type: 'rectangle', position: { x:1580, y: 140}, data: { value: 23,text: 'PCBA, BOARD  ETHERNET  4-CHANNEL',product_id:'(45-1-3-1-1-2)',proof_no:'(1123 653 261 28)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '24', type: 'rectangle', position: { x:1600, y: 680}, data: { value: 24,text: 'PCB , SYS CNTRLR UNPROGRAMMED',product_id:'(45-1-3-2-1-1)',proof_no:'(1121 857 250 02)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '25', type: 'rectangle', position: { x:1600, y: 780}, data: { value: 25,text: 'PCBA , BOARD  ETHERNET  4-CHANNEL ',product_id:'(45-1-3-2-1-2)',proof_no:'(1123 653 261 28 )',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '26', type: 'rectangle', position: { x:660, y: 500 }, data: { value: 26,text: 'RS-232  &  RS-422  CONVERTER (L)',product_id:'(45-1-4-1)',proof_no:'(1123 600 459 33)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '27', type: 'rectangle', position: { x:660, y: 600}, data: { value: 27,text: 'FILTER PCB(L)',product_id:'(45-1-4-2)',proof_no:'(1123 601 469 10 AB)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '28', type: 'rectangle', position: { x:660, y: 700}, data: { value: 28,text: 'PCB ASSY CHOKE',product_id:'(45-1-4-3)',proof_no:'(1123 600 208 10)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '29', type: 'rectangle', position: { x:435, y: 800}, data: { value: 29,text: 'TRANSFORMER CARDCAGE ',product_id:'(45-1-5)',proof_no:'(1121 005 005 11)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '30', type: 'rectangle', position: { x:660, y: 800}, data: { value: 30,text: 'FILTER ASSY ',product_id:'(45-1-5-1)',proof_no:'(1121 892 276 72)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     
   
  ]