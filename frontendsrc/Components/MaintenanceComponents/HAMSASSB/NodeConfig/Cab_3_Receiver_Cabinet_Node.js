import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    


export const Cab_3_Receiver_Cabinet_Node =[


    // { id: '1' ,type: 'rectangle', position: { x:200, y:400}, data: { value: 1 ,text:'CAB-1-TRANSMITTER CABINET-1',product_id:'(1)',proof_no:'(1110 011 306 41)',nocolordata:'black',
    //  icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x: 500, y: 400 }, data: { value: 2,text: 'CAB-3-RECEIVER CABINET',product_id:'(3)',proof_no:'(1110 011 308 35)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
    //  { id: '3', type: 'rectangle', position: { x: 780, y: 15}, data: { value: 3 ,text:'LOWER MOUNT',product_id:'(1-1-1)',proof_no:'(1121 847 910 86)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '4', type: 'rectangle', position: { x: 1050, y: 15 }, data: { value: 4 ,text:'FAN FAIL & TEMPERATURE MONITORING MODULE(FFTM)',product_id:'(3-1-1)',proof_no:'(1110 015 457 04) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '5', type: 'rectangle', position: { x: 780, y: 115 }, data: { value: 5,text: 'LEVEL-A',product_id:'(3-1)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '6', type: 'rectangle', position: { x: 1050, y: 115 }, data: { value: 6,text: 'RECEIVER EMI FILTER CIRCUIT',product_id:'(3-1-2)',proof_no:'(1110 015 453 16)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '7', type: 'rectangle', position: { x:780, y: 320 }, data: { value: 7,text: 'LEVEL-B',product_id:'(3-2)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '8', type: 'rectangle', position: { x:780, y: 520 }, data: { value: 8,text: 'LEVEL-C & E',product_id:'(3-3)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '9', type: 'rectangle', position: { x:1050, y: 750 }, data: { value: 9,text: 'RX-FAN TRAY ASSY',product_id:'(3-4-1)',proof_no:'(1110 017 378 61)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '10', type: 'rectangle', position: { x:780, y: 750 }, data: { value: 10,text: 'LEVEL-D & F',product_id:'(3-4)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '11', type: 'rectangle', position: { x:1050, y: 215 }, data: { value: 11,text: 'POWER SUPPLY (+5 V/12 A,+12 V/5A)',product_id:'(3-1-3)',proof_no:'(4579 299 901 01)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '12', type: 'rectangle', position: { x:1050, y: 320 }, data: { value: 12,text: 'RX-BLOWER TRAY ASSY',product_id:'(3-2-1)',proof_no:'(1110 017 375 70)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '13', type: 'rectangle', position: { x:1050, y: 420 }, data: { value: 13,text: 'CONTROLLER CUM DSP PROCESSOR',product_id:'(3-3-1)',proof_no:'(1110 014 995 32)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '14', type: 'rectangle', position: { x:1050, y: 520 }, data: { value: 14,text: 'VPX GIGABIT ETHERNET SWITCH',product_id:'(3-3-2)',proof_no:'(1110 014 996 23)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '15', type: 'rectangle', position: { x:1050, y: 620 }, data: { value: 15,text: 'VPX POWER SUPPLY WITH BACKPLANE ASSEMBLY',product_id:'(3-3-3)',proof_no:'(1110 016 006 06)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:1050, y: 850 }, data: { value: 16,text: 'CAPACITOR BANK ASSEMBLY',product_id:'(3-5-1)',proof_no:'(1110 015 031 21)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:780, y: 850 }, data: { value: 17,text: 'LEVEL-G1 & G2',product_id:'(3-5)',proof_no:'',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     

];

export const PMS_Node_NOPV = [

    { id: '1' ,type: 'rectangle', position: { x:130, y:400}, data: { value: 1 ,text:'PMS (VISTA CONSOLE, PROC H/W & S/W)',product_id:'(20)',proof_no:'(1121 906 877 16 AA)',nocolordata:'black',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x:1100, y: 90 }, data: { value: 2,text: 'PMS-B5_T/D_VCE_CONSOLE',product_id:'(20-1)',proof_no:'(4773 234 701 49)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x:350, y: 500}, data: { value: 3,text: 'SYSTEM CONTROLLER PMS(L)',product_id:'(20-2)',proof_no:'(1283 400 047 04 AA)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '4', type: 'rectangle', position: { x:350, y: 400}, data: { value: 4,text: 'DVI-EXTENDER CARD(L)',product_id:'(20-3)',proof_no:'(1121 900 327 72)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '5', type: 'rectangle', position: { x:350, y: 200}, data: { value: 5,text: 'SDI RECEIVER(L)',product_id:'(20-4)',proof_no:'(1123 615 199 45)',colordata:'blue',nocolordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '6', type: 'rectangle', position: { x:350, y:300}, data: { value: 6,text: 'SWITCH ETHERNET 32-PORTS (L)',product_id:'(20-5)',proof_no:'(1121 603 762 83)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '7', type: 'rectangle', position: { x:350, y:710 }, data: { value: 7,text: 'MOBILE OPERATOR PANEL(L)',product_id:'(20-6)',proof_no:'(1121 907 362 16 AA)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '8', type: 'rectangle', position: { x:600, y:450}, data: { value: 8,text: 'DISPLAY CONTROLLER(L)',product_id:'(20-2-1)',proof_no:'(1121 899 653 57)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '9', type: 'rectangle', position: { x:600, y:550} , data: { value: 9,text: 'H/W ACCE 4-CH , RS-232 & 12-CH RS-422 PMC(L)',product_id:'(20-2-2)',proof_no:'(4805 132 606 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '10', type: 'rectangle', position: { x: 1400, y: 300}, data: { value: 10 ,text:'THINLITE MONITOR (TL-354 VISTA K9346927)(L)',product_id:'(20-1-1)',proof_no:'(1121 902 051 41)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '11', type: 'rectangle', position: { x: 820, y: 300}, data: { value: 11 ,text:'TRACKBALL (VISTA K5890564K)(L)',product_id:'(20-1-2)',proof_no:'(1121 902 052 38) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '12', type: 'rectangle', position: { x: 1400, y: 400 }, data: { value: 12,text: 'DESK CTRL BOARD (VISTAK5890262K)(L)',product_id:'(20-1-3)',proof_no:'(1121 902 054 32)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '13', type: 'rectangle', position: { x: 820, y: 400 }, data: { value: 13,text: 'PMS B5 C&I CTRL & ICB K5890823K_0397/K5092108(L)',product_id:'(20-1-4)',proof_no:'(1121 002 397 75)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '14', type: 'rectangle', position: { x:1400, y: 500 }, data: { value: 14,text: 'I/O C&I(VISTA K5890406K)(L)',product_id:'(20-1-5)',proof_no:'(1121 902 061 11)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '15', type: 'rectangle', position: { x:820, y: 500 }, data: { value: 15,text: 'C&I POWER (VISTA K5890250K)(L)',product_id:'(20-1-6)',proof_no:'(1121 902 062 08)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:1400, y: 600 }, data: { value: 16,text: 'LCD CTRL TERMINAL(VISTA K5890214K)(L)',product_id:'(20-1-7)',proof_no:'(1121 902 066 93)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:820, y: 600 }, data: { value: 17,text: 'RACK CTRL UNIT (VISTA K5890422K)(L)',product_id:'(20-1-8)',proof_no:'(1121 902 067 90)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '18', type: 'rectangle', position: { x:1400, y: 700 }, data: { value: 18,text: '101 LIT US KBD (VISTA K5890280K)(L)',product_id:'(20-1-9)',proof_no:'(1121 902 053 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '19', type: 'rectangle', position: { x:1400, y: 200 }, data: { value: 19,text: 'HARD DISK & SSD VISTA V7870470V/V7870471V(L)',product_id:'(20-1-10)',proof_no:'(1121 902 074 69)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '20', type: 'rectangle', position: { x:820, y: 200 }, data: { value: 20,text: 'VME NG PMS RACK 64 X (V7870431V)(L)',product_id:'(20-1-11)',proof_no:'(1121 002 398 72)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '21', type: 'rectangle', position: { x:600, y: 660 }, data: { value: 21,text: 'MOBILE OPERATOR PANEL(MOP)',product_id:'(20-6-1)',proof_no:'(1121 907 362 16) ',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '22', type: 'rectangle', position: { x:600, y: 760 }, data: { value: 22,text: 'H/W TABLET RUGGED i-5,8 GB WIN 10',product_id:'(20-6-1-1)',proof_no:'(4806 127 201 67)',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},

];

export const PMS_Node_TALWAR190 = [

    { id: '1' ,type: 'rectangle', position: { x:130, y:400}, data: { value: 1 ,text:'PMS(VISTA CONSOLE ,PROC H/W & S/W)',product_id:'(20)',proof_no:'(1121 906 877 16 AC)',nocolordata:'black',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x:1100, y: 90 }, data: { value: 2,text: 'PMS-B5_T/D_VCE_CONSOLE(L)',product_id:'(20-1)',proof_no:'(4773 234 701 49)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x:350, y: 500}, data: { value: 3,text: 'SYSTEM CONTROLLER PMS(L)',product_id:'(20-2)',proof_no:'(1283 400 047 04 AE)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '4', type: 'rectangle', position: { x:350, y: 400}, data: { value: 4,text: 'DVI-EXTENDER CARD(L)',product_id:'(20-3)',proof_no:'(1121 900 327 72)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '5', type: 'rectangle', position: { x:350, y: 200}, data: { value: 5,text: 'SDI RECEIVER(L)',product_id:'(20-4)',proof_no:'(1123 615 199 45)',colordata:'blue',nocolordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '6', type: 'rectangle', position: { x:350, y:300}, data: { value: 6,text: 'SWITCH ETHERNET 32-PORTS (L)',product_id:'(20-5)',proof_no:'(1121 603 762 83)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '7', type: 'rectangle', position: { x:350, y:710 }, data: { value: 7,text: 'MOBILE OPERATOR PANEL(L)',product_id:'(20-6)',proof_no:'(1121 907 362 16 AC)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '8', type: 'rectangle', position: { x:600, y:450}, data: { value: 8,text: 'DISPLAY CONTROLLER(L)',product_id:'(20-2-1)',proof_no:'(1121 899 653 57)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '9', type: 'rectangle', position: { x:600, y:550} , data: { value: 9,text: 'H/W ACCE 4-CH , RS-232 & 12-CH RS-422 PMC(L)',product_id:'(20-2-2)',proof_no:'(4805 132 606 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '10', type: 'rectangle', position: { x: 1400, y: 300}, data: { value: 10 ,text:'THINLITE MONITOR (TL-354 VISTA K9346927)(L)',product_id:'(20-1-1)',proof_no:'(1121 902 051 41)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '11', type: 'rectangle', position: { x: 820, y: 300}, data: { value: 11 ,text:'TRACKBALL (VISTA K5890564K)(L)',product_id:'(20-1-2)',proof_no:'(1121 902 052 38) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '12', type: 'rectangle', position: { x: 1400, y: 400 }, data: { value: 12,text: 'DESK CTRL BOARD (VISTAK5890262K)(L)',product_id:'(20-1-3)',proof_no:'(1121 902 054 32)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '13', type: 'rectangle', position: { x: 820, y: 400 }, data: { value: 13,text: 'PMS B5 C&I CTRL & ICB K5890823K_0397/K5092108(L)',product_id:'(20-1-4)',proof_no:'(1121 002 397 75)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '14', type: 'rectangle', position: { x:1400, y: 500 }, data: { value: 14,text: 'I/O C&I(VISTA K5890406K)(L)',product_id:'(20-1-5)',proof_no:'(1121 902 061 11)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '15', type: 'rectangle', position: { x:820, y: 500 }, data: { value: 15,text: 'C&I POWER (VISTA K5890250K)(L)',product_id:'(20-1-6)',proof_no:'(1121 902 062 08)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:1400, y: 600 }, data: { value: 16,text: 'LCD CTRL TERMINAL(VISTA K5890214K)(L)',product_id:'(20-1-7)',proof_no:'(1121 902 066 93)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:820, y: 600 }, data: { value: 17,text: 'RACK CTRL UNIT (VISTA K5890422K)(L)',product_id:'(20-1-8)',proof_no:'(1121 902 067 90)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '18', type: 'rectangle', position: { x:1400, y: 700 }, data: { value: 18,text: '101 LIT US KBD (VISTA K5890280K)(L)',product_id:'(20-1-9)',proof_no:'(1121 902 053 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '19', type: 'rectangle', position: { x:1400, y: 200 }, data: { value: 19,text: 'HARD DISK & SSD VISTA V7870470V/V7870471V(L)',product_id:'(20-1-10)',proof_no:'(1121 902 074 69)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '20', type: 'rectangle', position: { x:820, y: 200 }, data: { value: 20,text: 'VME NG PMS RACK 64 X (V7870431V)(L)',product_id:'(20-1-11)',proof_no:'(1121 002 398 72)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '21', type: 'rectangle', position: { x:600, y: 660 }, data: { value: 21,text: 'MOBILE OPERATOR PANEL(MOP)',product_id:'(20-6-1)',proof_no:'(1121 907 362 16) ',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '22', type: 'rectangle', position: { x:600, y: 760 }, data: { value: 22,text: 'H/W TABLET RUGGED i-5,8 GB WIN 10',product_id:'(20-6-1-1)',proof_no:'(4806 127 201 67)',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},

];

export const PMS_Node_TEG190 = [

    { id: '1' ,type: 'rectangle', position: { x:130, y:400}, data: { value: 1 ,text:'PMS(VISTA CONSOLE ,PROC H/W & S/W)',product_id:'(20)',proof_no:'(1121 906 877 16 AD)',nocolordata:'black',
     icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00"}},
  
  
     { id: '2', type: 'rectangle', position: { x:1100, y: 90 }, data: { value: 2,text: 'PMS-B5_T/D_VCE_CONSOLE(L)',product_id:'(20-1)',proof_no:'(4773 234 701 49)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
     { id: '3', type: 'rectangle', position: { x:350, y: 500}, data: { value: 3,text: 'SYSTEM CONTROLLER PMS',product_id:'(20-2)',proof_no:'(1283 400 047 04 AF)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '4', type: 'rectangle', position: { x:350, y: 400}, data: { value: 4,text: 'DVI-EXTENDER CARD(L)',product_id:'(20-3)',proof_no:'(1121 900 327 72)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '5', type: 'rectangle', position: { x:350, y: 200}, data: { value: 5,text: 'SDI RECEIVER(L)',product_id:'(20-4)',proof_no:'(1123 615 199 45)',colordata:'blue',nocolordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '6', type: 'rectangle', position: { x:350, y:300}, data: { value: 6,text: 'SWITCH ETHERNET 32-PORTS (L)',product_id:'(20-5)',proof_no:'(1121 603 762 83)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '7', type: 'rectangle', position: { x:350, y:710 }, data: { value: 7,text: 'MOBILE OPERATOR PANEL',product_id:'(20-6)',proof_no:'(1121 907 362 16 AD)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '8', type: 'rectangle', position: { x:600, y:450}, data: { value: 8,text: 'DISPLAY CONTROLLER(L)',product_id:'(20-2-1)',proof_no:'(1121 899 653 57)(OBS)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '9', type: 'rectangle', position: { x:600, y:550} , data: { value: 9,text: 'H/W ACCE 4-CH , RS-232 & 12-CH RS-422 PMC(L)',product_id:'(20-2-2)',proof_no:'(4805 132 606 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '10', type: 'rectangle', position: { x: 1400, y: 300}, data: { value: 10 ,text:'THINLITE MONITOR (TL-354 VISTA K9346927)(L)',product_id:'(20-1-1)',proof_no:'(1121 902 051 41)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
     { id: '11', type: 'rectangle', position: { x: 820, y: 300}, data: { value: 11 ,text:'TRACKBALL (VISTA K5890564K)(L)',product_id:'(20-1-2)',proof_no:'(1121 902 052 38) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
     { id: '12', type: 'rectangle', position: { x: 1400, y: 400 }, data: { value: 12,text: 'DESK CTRL BOARD (VISTAK5890262K)(L)',product_id:'(20-1-3)',proof_no:'(1121 902 054 32)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '13', type: 'rectangle', position: { x: 820, y: 400 }, data: { value: 13,text: 'PMS B5 C&I CTRL & ICB K5890823K_0397/K5092108(L)',product_id:'(20-1-4)',proof_no:'(1121 002 397 75)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '14', type: 'rectangle', position: { x:1400, y: 500 }, data: { value: 14,text: 'I/O C&I(VISTA K5890406K)(L)',product_id:'(20-1-5)',proof_no:'(1121 902 061 11)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
     { id: '15', type: 'rectangle', position: { x:820, y: 500 }, data: { value: 15,text: 'C&I POWER (VISTA K5890250K)(L)',product_id:'(20-1-6)',proof_no:'(1121 902 062 08)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '16', type: 'rectangle', position: { x:1400, y: 600 }, data: { value: 16,text: 'LCD CTRL TERMINAL(VISTA K5890214K)(L)',product_id:'(20-1-7)',proof_no:'(1121 902 066 93)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '17', type: 'rectangle', position: { x:820, y: 600 }, data: { value: 17,text: 'RACK CTRL UNIT (VISTA K5890422K)(L)',product_id:'(20-1-8)',proof_no:'(1121 902 067 90)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
     { id: '18', type: 'rectangle', position: { x:1400, y: 700 }, data: { value: 18,text: '101 LIT US KBD (VISTA K5890280K)(L)',product_id:'(20-1-9)',proof_no:'(1121 902 053 35)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '19', type: 'rectangle', position: { x:1400, y: 200 }, data: { value: 19,text: 'HARD DISK & SSD VISTA V7870470V/V7870471V(L)',product_id:'(20-1-10)',proof_no:'(1121 902 074 69)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '20', type: 'rectangle', position: { x:820, y: 200 }, data: { value: 20,text: 'VME NG PMS RACK 64 X (V7870431V)(L)',product_id:'(20-1-11)',proof_no:'(1121 002 398 72)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '21', type: 'rectangle', position: { x:600, y: 660 }, data: { value: 21,text: 'MOBILE OPERATOR PANEL(MOP)',product_id:'(20-6-1)',proof_no:'(1121 907 362 16 ) ',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '22', type: 'rectangle', position: { x:600, y: 760 }, data: { value: 22,text: 'H/W TABLET RUGGED i-5,8 GB WIN 10',product_id:'(20-6-1-1)',proof_no:'(4806 127 201 67)',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},

];


