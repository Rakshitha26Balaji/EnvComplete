import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';



   export const Cab_5_Display_Cabinet_1_Edge = [
    { id: 'e1-2', source: '1', target: '2', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e1-3', source: '1', target: '3',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: "step",sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}}   ,
{ id: 'e1-4', source: '1', target: '4', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e1-5', source: '1', target: '5', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-6', source: '2', target: '6', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-7', source: '3', target: '7' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-8', source: '5', target: '8' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-9', source: '5', target: '9' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-9', source: '5', target: '11' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-9', source: '5', target: '12' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-9', source: '5', target: '13' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '1', target: '10' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '1', target: '14' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'bottom', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '10', target: '15' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},

{ id: 'e2-10', source: '14', target: '16' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '17' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '18' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '19' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '20' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '21' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '22' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '14', target: '23' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '16', target: '24' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '16', target: '25' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '23', target: '26' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '5', target: '15' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
];