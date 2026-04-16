import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';
    

export const TDS_With_JIM_Edge = [
    { id: 'e1-2', source: '1', target: '2', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e1-3', source: '1', target: '3',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: "step",sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}}   ,
{ id: 'e1-4', source: '1', target: '4', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e1-5', source: '1', target: '5', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-6', source: '2', target: '6', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-7', source: '2', target: '7' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-8', source: '3', target: '8' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-9', source: '8', target: '9' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-10', source: '1', target: '10' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},

];