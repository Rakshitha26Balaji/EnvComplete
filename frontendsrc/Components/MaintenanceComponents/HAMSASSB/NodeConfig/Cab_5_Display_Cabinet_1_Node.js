import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';

    
    

    export const Cab_5_Display_Cabinet_1_Node = [

        { id: '1' ,type: 'rectangle', position: { x:300, y:370}, data: { value: 1 ,text:'CAB-5-DISPLAY CABINET-1',product_id:'(5)',proof_no:'(1110 011 310 29)',
         icon:<EngineeringIcon style={{fontSize:"10px"}} />,colordata:'black',backgroundcolordata:"#00ff00",nocolordata:'black'}},
         { id: '2', type: 'rectangle', position: { x: 650, y: 50 }, data: { value: 2,text: 'LEVEL-A & B',product_id:'(5-1)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"20px",textAlign:'right'}}/>}},
         { id: '3', type: 'rectangle', position: { x: 650, y: 150 }, data: { value: 3,text: 'LEVEL-C',product_id:'(5-2)',proof_no:'',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '4', type: 'rectangle', position: { x:550, y: 470 }, data: { value: 4,text: 'SIGHT OPEN',product_id:'(19-3)',proof_no:'(1120 602 250 44)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
         { id: '5', type: 'rectangle', position: { x:650, y: 450 }, data: { value: 5,text: 'LEVEL-D',product_id:'(5-3)',proof_no:'',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
         { id: '6', type: 'rectangle', position: { x: 1000, y: 50}, data: { value: 6 ,text:'20.1"PANEL PC',product_id:'(5-1-1)',proof_no:'(1110 015 024 42)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ConstructionIcon style={{fontSize:"20px"}} />},},
         { id: '7', type: 'rectangle', position: { x: 1000, y: 150 }, data: { value: 7 ,text:'10.4" TID',product_id:'(5-2-1)',proof_no:'(1110 015 027 33) ',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<MiscellaneousServicesIcon style={{fontSize:"20px"}} />}},
         { id: '8', type: 'rectangle', position: { x: 1000, y: 350 }, data: { value: 8,text: 'TRACKBALL',product_id:'(5-3-2)',proof_no:'(1110 015 029 27)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '11', type: 'rectangle', position: { x: 1000, y: 450 }, data: { value: 11,text: 'DISPLAY EMI FILTER CIRCUIT',product_id:'(5-3-3)',proof_no:'(1110 015 454 13)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '12', type: 'rectangle', position: { x: 1000, y: 550 }, data: { value: 12,text: 'FAN FAIL & TEMPERATURE MONITORING MODULE(FFTM)',product_id:'(5-3-4)',proof_no:'(1110 015 457 04)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '13', type: 'rectangle', position: { x: 1000, y: 650 }, data: { value: 13,text: 'POWER SUPPLY(+5 V/12 A,+12 V/5 A)',product_id:'(5-3-5)',proof_no:'(4579 299 901 01)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '15', type: 'rectangle', position: { x: 1000, y: 750 }, data: { value: 15,text: 'POWER SUPPLY AC-DC CH-MT 60W,85-264 VIN ,24 V',product_id:'(5-3-6)',proof_no:'(4579 265 501 90)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    
         
         { id: '16', type: 'rectangle', position: { x: 1550, y: 450 }, data: { value: 16,text: 'EXTERNAL SSD HARD DRIVE 1 TB ASSEMBLY',product_id:'(5-4-1)',proof_no:'(1110 015 977 93)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '17', type: 'rectangle', position: { x: 1550, y: 550 }, data: { value: 17,text: 'DVD WRITER ASSY',product_id:'(5-4-2)',proof_no:'(1110 014 925 48)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '18', type: 'rectangle', position: { x: 1550, y: 650 }, data: { value: 18,text: 'VME GIGABIT ETHERNET SWITCH',product_id:'(5-4-3)',proof_no:'(1110 015 580 23)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '19', type: 'rectangle', position: { x: 1550, y: 750 }, data: { value: 19,text: 'POWER SUPPLY MODULE',product_id:'(5-4-4)',proof_no:'(1110 015 039 94)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '20', type: 'rectangle', position: { x: 1000, y: 1250 }, data: { value: 20,text: 'POWER SUPPLY MODULE',product_id:'(4-5-5)',proof_no:'(1110 015 039 94)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '21', type: 'rectangle', position: { x: 1000, y: 1350 }, data: { value: 21,text: 'RUGGED PC',product_id:'(4-5-6)',proof_no:'(1110 015 045 76)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '22', type: 'rectangle', position: { x: 1000, y: 1450 }, data: { value: 22,text: 'HIGH END RUGGED PC ASSEMBLY',product_id:'(4-5-7)',proof_no:'(1110 016 221 40)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '23', type: 'rectangle', position: { x: 1000, y: 1550 }, data: { value: 23,text: 'ESI 2 PCB',product_id:'(4-5-8)',proof_no:'(1110 015 041 88 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    
    
        //  { id: '24', type: 'rectangle', position: { x: 1300, y: 850 }, data: { value: 24,text: 'PMC 4-PORT GIGABIT CARD',product_id:'(4-5-1-1)',proof_no:'(1110 015 042 85)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '25', type: 'rectangle', position: { x: 1300, y: 950 }, data: { value: 25,text: 'PMC 4-PORT RS-422A CARD',product_id:'(4-5-1-2)',proof_no:'(1110 014 961 37)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '26', type: 'rectangle', position: { x: 1300, y: 1550 }, data: { value: 26,text: 'PMC 4-PORT GIGABIT CARD',product_id:'(4-5-8-1)',proof_no:'(1110 015 042 85)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         
         
         { id: '9', type: 'rectangle', position: { x:1000, y: 250 }, data: { value: 9,text: 'KEYBOARD',product_id:'(5-3-1)',proof_no:'(1110 015 028 30)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
        //  { id: '10', type: 'rectangle', position: { x:650, y: 750 }, data: { value: 10,text: 'LEVEL-D',product_id:'(4-4)',proof_no:'',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
         { id: '14', type: 'rectangle', position: { x:650, y: 850 }, data: { value: 14,text: 'LEVEL-E',product_id:'(5-4)',proof_no:'',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    
    ]   

