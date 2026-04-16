
import EngineeringIcon from '@mui/icons-material/Engineering';
import ConstructionIcon from '@mui/icons-material/Construction';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices'
import Groups2Icon from '@mui/icons-material/Groups2';
import ManageHistoryIcon from '@mui/icons-material/ManageHistory';

import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';



export const SBS_MAIN_Node = [
    // { id: '1' ,type: 'rectangle', position: { x: 480, y: 20}, data: { value:1,text:'LYNX U2 GFCS-TALWAR-A190',proof_no:'(1121 000 734 20 AA)',colordata:'black',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<EngineeringIcon style={{fontSize:"7px"}} />}},
    // { id: '2', type: 'rectangle', position: { x: 100, y: 200 }, data: { value:2,text: 'TRACKER MOUNT TMX',product_id:'(1)',proof_no:'(1121 907 368 95)/(1121 101 708 29 AA*) ', colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<ManageHistoryIcon style={{fontSize:"7px"}}/>}},
    // { id: '3', type: 'rectangle', position: { x:850, y: 600 }, data: { value: 3,text: 'THERMAL IMAGER(WITH 640 X 512 DET ELEMENT)(L)',product_id:'(2)',proof_no:'(1120 037 078 97 AC)',nocolordata:'black',colordata:'blue',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    // { id: '4', type: 'rectangle', position: { x:850, y: 500 }, data: { value: 4,text: 'LASER RANGE FINDER(L)',product_id:'(3)',proof_no:'(1120 037 079 94 AC)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    // { id: '5', type: 'rectangle', position: { x:850, y: 200 }, data: { value: 5,text: 'TV CAMERA UNIT(L)',product_id:'(4)',proof_no:'(1121 900 798 17)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '6', type: 'rectangle', position: { x:350, y: 300 }, data: { value: 6,text: 'X-BAND RADAR',product_id:'(5)',proof_no:'(1121 902 076 63)/(1121 102 088 53*)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '7', type: 'rectangle', position: { x:600, y: 400 }, data: { value: 7,text: 'TRACKER SERVO CABINET',product_id:'(6)',proof_no:'(1121 891 532 73)/(1121 102 152 55*)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    { id: '8', type: 'rectangle', position: { x:500, y: 100 }, data: { value: 8,text: 'TRACKER PROCESSOR CABINET',product_id:'(7)',proof_no:'(1121 100 896 40 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '9', type: 'rectangle', position: { x:850, y: 400 }, data: { value: 9,text: 'CHILLER UNIT(L)',product_id:'(8)',proof_no:'(1121 899 665 21)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '10', type: 'rectangle', position: { x:350, y: 500}, data: { value: 10,text: 'MAN ALOFT SWITCH',product_id:'(9)',proof_no:'(1120 036 771 48 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '11', type: 'rectangle', position: { x:350, y: 200 }, data: { value: 11,text: 'CMU (WITH VDU AND FCC)',product_id:'(11)',proof_no:'(1121 906 866 49 AC)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '12', type: 'rectangle', position: { x:350, y: 600 }, data: { value: 12,text: 'TCC(VISTA CONSOLE,PROC H/W & S/W)',product_id:'(12)',proof_no:'(1121 906 867 46 AC)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '13', type: 'rectangle', position: { x:100, y: 300 }, data: { value: 13,text: 'WCC(VISTA CONSOLE,PROC H/W & S/W)',product_id:'(13)',proof_no:'(1121 906 868 43 AC)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '14', type: 'rectangle', position: { x:350, y: 700 }, data: { value: 14,text: 'COMPACT WEAPON CONTROL MODULE-A190',product_id:'(52)',proof_no:'(1121 900 245 27)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}} />}},
    // { id: '15', type: 'rectangle', position: { x:100, y: 600 }, data: { value: 15,text: 'COMPACT WEAPON CONTROL MODULE-SR',product_id:'(45)',proof_no:'(1121 852 374 80 AD)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '16', type: 'rectangle', position: { x:100, y: 500 }, data: { value: 16,text: 'TARGET DESIGNATOR SIGHT WITH JIM LR',product_id:'(19)',proof_no:'(1121 101 713 14 AA)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '17', type: 'rectangle', position: { x:100, y: 400}, data: { value: 17,text: 'PMS (VISTA CONSOLE,PROC H/W & S/W)',product_id:'(20)',proof_no:'(1121 906 877 16 AC)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '18', type: 'rectangle', position: { x:600, y: 500}, data: { value: 18,text: 'POWER DISTRIBUTION PANEL',product_id:'(53)',proof_no:'(1121 902 077 60)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '19', type: 'rectangle', position: { x:600, y:200}, data: { value: 19,text: 'FILTER UNIT',product_id:'(37)',proof_no:'(1121 802 694 31 AC)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '20', type: 'rectangle', position: { x:600, y: 600}, data: { value: 20,text: 'TRANSFORMER UNIT',product_id:'(39)',proof_no:'(1121 102 303 87)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '21', type: 'rectangle', position: { x:600, y: 300}, data: { value: 21,text: 'CAMERA CONNECTION BOX',product_id:'(26)',proof_no:'(1120 602 992 49)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '22', type: 'rectangle', position: { x:600, y:700}, data: { value: 22,text: 'VOLTAGE CONVERTER',product_id:'(25)',proof_no:'(1120 604 219 54)',colordata:'#000000',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
    // { id: '23', type: 'rectangle', position: { x:850, y:300}, data: { value: 23,text: 'LOCAL REFERENCE SYSTEM-MARINS(L)',product_id:'(10)',proof_no:'(1121 804 536 34)',colordata:'blue',nocolordata:'black',backgroundcolordata:"#ffff00",icon:<Groups2Icon style={{fontSize:"20px"}}/>}},
  ];




export const SBS_MAIN_Edge = [{ id: '1', source: '1', target: '2', markerEnd: {type: MarkerType.ArrowClosed ,color:'black',strokeWidth:4}, type: 'step', sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '2', source: '1', target: '3',  markerEnd: {type: MarkerType.ArrowClosed ,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '3', source: '1', target: '4', markerEnd: {type: MarkerType.ArrowClosed, color:'black',strokeWidth:4}, type: 'step', sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'} },
{ id: '4', source: '1', target: '5', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '5', source: '1', target: '6', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step', sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'} },
{ id: '6', source: '1', target: '7' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '7', source: '1', target: '8' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step', sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '8', source: '1', target: '9' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '9', source: '1', target: '10' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step', sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '10', source: '1', target: '11' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '11', source: '1', target: '12', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' , sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '12', source: '1', target: '13' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '13', source: '1', target: '14', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' , sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '14', source: '1', target: '15', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '15', source: '1', target: '16', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' , sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '16', source: '1', target: '17',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: '17', source: '1', target: '18' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step', sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '18', source: '1', target: '19',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '19', source: '1', target: '20', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '20', source: '1', target: '21',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '21', source: '1', target: '22' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle:'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: '22', source: '1', target: '23' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},

];