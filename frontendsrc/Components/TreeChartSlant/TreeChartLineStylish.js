import React, { useEffect, useState } from "react";
import Tree from "react-d3-tree";
import TreeCards, {
  TreeCardView2,
} from "../../CommonComponents/Card/TreeCards";
import { useCenteredTree } from "./helpers";


import CustomContent from "../Dashboard/CustomContent";
import CustomSearch from "../../CommonComponents/CustomSearch/CustomSearch";
// import CustomPdfReader from "../../PdfReader/CustomPdfReader";

function DetailsView(event) {
  // console.log("OPnClick", event.target.id);
}

const containerStyles = {
  width: "100%",
  height: "50vh",
  background: "#eee",
};

export default function TreeChartLineStylish(props) {
  const sendRootNodeVal = (val) => {};
  return (
    <div>
      <TreeViewLine2
        data={props.data}
        header={props.header}
        path={props.path}
        // sendRootNodeVal={sendRootNodeVal}
      />
    </div>
  );
}

export function TreeViewLine2(props) {
  const [openLayout, setOpenLayout] = useState(true);
  const [content, setcontent] = useState("operation");

  useEffect(() => {
    setcontent(props.header);
  }, [props.data]);

  function DetailsView2(event) {
    // console.log("OPnClick2", event.target.textContent);

    setcontent(event.target.textContent);
    setOpenLayout(true);
  }

function  HandleRootClick(event){
  setcontent(event.target.textContent);
  setOpenLayout(true);
}

  const renderForeignObjectNode2 = ({
    nodeDatum,
    toggleNode,
    foreignObjectProps,
    handleNodeToggle,
    
    classes,
    props,
  }) => (
    <>
      <foreignObject {...foreignObjectProps}>
        <TreeCardView2
          jsonData={nodeDatum}
          name={nodeDatum.name}
          handleView={toggleNode}
          MoreInfo={DetailsView2}
          // RootInfo={HandleRootClick}
          id={nodeDatum.name}
        />
        {/* {console.log("Graph View ", nodeDatum)} */}
      </foreignObject>
    </>
  );

  const [translate, containerRef] = useCenteredTree();
  const nodeSize = { x: 180, y: 50 };
  const separation = { siblings: 1, nonSiblings: 2 };
  const foreignObjectProps = {
    width: nodeSize.x,
    height: nodeSize.y,
    x: -80,
    y: -30,
  };

  const [searchGraphData, setsearchGraphData] = useState([...props.data]);

  useEffect(() => {
    setsearchGraphData(props.data);
  }, [props.data]);

  const getrootNode = (val) => {
    // setrootNode(val);
    // console.log("What value it is receiving$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$",val);
    if(val){
      setcontent(props.header);
    }
   
    // props.sendRootNodeVal(val);
  };

  const sendSearchedArray = (searchObj) => {
    // console.log("Received data at TreeView", searchObj);
    setsearchGraphData(searchObj);
  };

  return (
    <div style={{ padding: "15px 15px"  }}>

      <CustomSearch
        datajson={props.data}
        sendSearchedArray={sendSearchedArray}
        rootNode={getrootNode}
      />

      <div style={containerStyles} ref={containerRef}>
        {searchGraphData.length > 0 && (
          <>
            <Tree
              data={searchGraphData}
              translate={translate}
              nodeSize={nodeSize}
              separation={separation}
              transitionDuration="1000"
              pathFunc="step"
              rootNodeClassName="node__root"
              branchNodeClassName="node__branch"
              leafNodeClassName="node__leaf"
              depthFactor={80}
              separation={{
                siblings: 1.0,
                nonSiblings: 1.0,
              }}
              nodeSize={{
                x: 180,
                y: 50,
              }}
              renderCustomNodeElement={(rd3tProps) =>
                renderForeignObjectNode2({
                  ...rd3tProps,
                  foreignObjectProps,
                  props,
                })
              }
              orientation="vertical"
            />
  

            {openLayout && (
              <>
             
              <ShowPCBDetailsLayout content={content} data={props.data} header={props.header} path={props.path} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function ShowPCBDetailsLayout(props) {
  return <CustomContent content={props.content} data={props.data} header={props.header} path={props.path}   />;
}
