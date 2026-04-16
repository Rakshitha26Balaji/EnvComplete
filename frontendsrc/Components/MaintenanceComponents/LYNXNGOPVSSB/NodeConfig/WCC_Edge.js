import ReactFlow, { addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider ,Controls,useNodesState,
    useEdgesState, MarkerType} from 'reactflow';
    

export const WCC_Edge = [
 { id: 'e1-2', source: '1', target: '2', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'top', targetHandle: 'top',style:{StrokeWidth:4,stroke:'black'}},
 { id: 'e2-28', source: '2', target: '28', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'bottom', targetHandle: 'top',style:{StrokeWidth:4,stroke:'black'}},
 { id: 'e1-3', source: '28', target: '8',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: "step",sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}}   ,
 { id: 'e1-4', source: '28', target: '9', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
 { id: 'e1-5', source: '28', target: '10', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-6', source: '28', target: '11', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-7', source: '28', target: '12' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-8', source: '28', target: '13' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e2-9', source: '28', target: '14' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e3-10', source: '28', target: '15' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e5-11', source: '28', target: '16' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'right', targetHandle: 'left',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e5-12', source: '28', target: '17', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'bottom', targetHandle: 'top' ,style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e5-13', source: '28', target: '18' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e5-14', source: '28', target: '19', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e5-15', source: '28', target: '20', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e5-16', source: '28', target: '21', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-17', source: '28', target: '22',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-18', source: '1', target: '3' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-19', source: '1', target: '4',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-20', source: '1', target: '5', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-21', source: '1', target: '6',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-22', source: '1', target: '7' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-23', source: '3', target: '23',  markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-24', source: '4', target: '24', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-25', source: '4', target: '25' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-26', source: '1', target: '26', markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step' ,sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},
{ id: 'e4-27', source: '26', target: '27' , markerEnd: {type: MarkerType.ArrowClosed,color:'black',strokeWidth:4}, type: 'step',sourceHandle: 'left', targetHandle: 'right',style:{StrokeWidth:4,stroke:'black'}},

];