import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';



export const Cab_7_Front_End_Cabinet_Node =[


    // { id: '1' ,type: 'rectangle', position: { x:200, y:400}, data: { value: 1 ,text:'CAB-1-TRANSMITTER CABINET-1',product_id:'(1)',proof_no:'(1110 011 306 41)',nocolordata:'black',
    //  icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x: 500, y: 400 }, data: { value: 2,text: 'CAB-7-FRONT-END CABINET',product_id:'(7)',proof_no:'(1110 011 309 32)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
    //  { id: '3', type: 'rectangle', position: { x: 780, y: 15}, data: { value: 3 ,text:'LOWER MOUNT',product_id:'(1-1-1)',proof_no:'(1121 847 910 86)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '4', type: 'rectangle', position: { x: 50, y: 15 }, data: { value: 4 ,text:'FAN FAIL & TEMPERATURE MONITORING MODULE(FFTM)',product_id:'(7-1-1)',proof_no:'(1110 015 457 04) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '5', type: 'rectangle', position: { x: 300, y: 115 }, data: { value: 5,text: 'LEVEL-A',product_id:'(7-1)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '6', type: 'rectangle', position: { x: 50, y: 115 }, data: { value: 6,text: 'FRONT-END EMI FILTER CIRCUIT',product_id:'(7-1-2)',proof_no:'(1113 193 179 95)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '7', type: 'rectangle', position: { x:780, y: 15 }, data: { value: 7,text: 'LEVEL-B',product_id:'(7-2)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '8', type: 'rectangle', position: { x:780, y: 160 }, data: { value: 8,text: 'LEVEL-C ',product_id:'(7-3)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '9', type: 'rectangle', position: { x:1050, y: 415 }, data: { value: 9,text: 'RX-FAN TRAY ASSY',product_id:'(3-4-1)',proof_no:'(1110 017 378 61)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '10', type: 'rectangle', position: { x:780, y: 550 }, data: { value: 10,text: 'LEVEL-D ',product_id:'(7-4)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '11', type: 'rectangle', position: { x:50, y: 215 }, data: { value: 11,text: 'POWER SUPPLY (+5 V/12 A,+12 V/5A)',product_id:'(7-1-3)',proof_no:'(4579 299 901 01)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '12', type: 'rectangle', position: { x:1050, y: 15 }, data: { value: 12,text: 'FE-BLOWER TRAY ASSY',product_id:'(7-2-1)',proof_no:'(1110 017 376 67)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '13', type: 'rectangle', position: { x:1050, y: 115 }, data: { value: 13,text: 'T/R SWITCH PCB',product_id:'(7-3-1)',proof_no:'(1110 015 002 11)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '14', type: 'rectangle', position: { x:1050, y: 215 }, data: { value: 14,text: 'FRONT PANEL PCB',product_id:'(7-3-2)',proof_no:'(1110 015 001 14)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '15', type: 'rectangle', position: { x:1050, y: 315 }, data: { value: 15,text: 'PREAMPLIFIER PCB',product_id:'(7-4-1)',proof_no:'(1110 015 006 96)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:1050, y: 415 }, data: { value: 16,text: 'ADC CARD',product_id:'(7-4-2)',proof_no:'(1110 015 007 93)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},

     { id: '18', type: 'rectangle', position: { x:1050, y: 515 }, data: { value: 18,text: 'ADC CONTROLLER CARD',product_id:'(7-4-3)',proof_no:'(1110 015 008 90)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '19', type: 'rectangle', position: { x:1050, y: 615 }, data: { value: 19,text: 'AC-DC CONVERTER +3.3 V/ +- 5V',product_id:'(7-4-4)',proof_no:'(1110 015 012 78)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '25', type: 'rectangle', position: { x:1050, y: 715 }, data: { value: 25,text: 'AC-DC CONVERTER +28V',product_id:'(7-4-5)',proof_no:'(1110 015 003 08)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     
     { id: '20', type: 'rectangle', position: { x:50, y: 320 }, data: { value: 20,text: 'DAC CARD',product_id:'(7-5-1)',proof_no:'(1110 015 015 69)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '21', type: 'rectangle', position: { x:50, y: 420 }, data: { value: 21,text: 'DAC CONTROLLER CARD',product_id:'(7-5-2)',proof_no:'(1110 015 014 72)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '22', type: 'rectangle', position: { x:50, y: 520 }, data: { value: 22,text: 'VME GIGABIT ETHERNET SWITCH',product_id:'(7-5-3)',proof_no:'(1110 015 580 23)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '23', type: 'rectangle', position: { x:50, y: 620 }, data: { value: 23,text: 'POWER SUPPLY MODULE',product_id:'(7-5-4)',proof_no:'(1110 015 039 94)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '24', type: 'rectangle', position: { x:50, y: 720 }, data: { value: 24,text: 'AC-DC CONVERTER +3.3 V/+- 5V',product_id:'(7-5-5)',proof_no:'(1110 015 012 78)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},


    //  { id: '26', type: 'rectangle', position: { x:1550, y: 320 }, data: { value: 26,text: 'CAPACITOR BANK ASSEMBLY',product_id:'(3-5-1)',proof_no:'(1110 015 031 21)',nocolordata:'black',colordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '27', type: 'rectangle', position: { x:1550, y: 420 }, data: { value: 27,text: 'NACS-DAQ PCB',product_id:'(7-6-1)',proof_no:'(1110 015 018 60)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '28', type: 'rectangle', position: { x:1550, y: 520 }, data: { value: 28,text: 'NACS-RELAY CARD',product_id:'(7-6-2)',proof_no:'(1110 015 017 63)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '29', type: 'rectangle', position: { x:1550, y: 620 }, data: { value: 29,text: 'NACS-DRIVER CARD',product_id:'(7-6-3)',proof_no:'(1110 015 016 66)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '31', type: 'rectangle', position: { x:1550, y: 720 }, data: { value: 31,text: 'AC-DC CONVERTER NACS +3.3 V/+- 5V',product_id:'(7-6-4)',proof_no:'(1110 015 019 57)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},

     { id: '30', type: 'rectangle', position: { x:780, y: 850 }, data: { value: 30,text: 'LEVEL-F',product_id:'(7-6)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:300, y: 520 }, data: { value: 17,text: 'LEVEL-E',product_id:'(7-5)',proof_no:'',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     

];