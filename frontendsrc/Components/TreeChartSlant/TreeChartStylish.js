import React from "react";
import Tree from "react-d3-tree";

import { useCenteredTree } from "./helpers";
import "./styles.css";

import { Repairjson } from "../../CustomData/Repairjson";

const containerStyles = {
  width: "100vw",
  height: "100vh",
};

// Here we're using `renderCustomNodeElement` to represent each node
// as an SVG `rect` instead of the default `circle`.
const renderRectSvgNode = ({ nodeDatum, toggleNode }) => (
  <g>
    <rect
      width="300"
      height="30"
      x="-40"
      y="0"
      onClick={toggleNode}
      fill="rgb(232, 247, 255)
"
    ></rect>
    <text fill="black" strokeWidth="1" x="-25" y="20" width="100">
      {nodeDatum.name}
    </text>
    {nodeDatum.attributes?.department && (
      <text fill="black" x="20" dy="20" strokeWidth="1">
        Department: {nodeDatum.attributes?.department}
      </text>
    )}
  </g>
);

export default function TreeChartStylish() {
  const [translate, containerRef] = useCenteredTree();
  return (
    <>
      <div style={containerStyles} ref={containerRef}>
        <Tree
          data={Repairjson}
          translate={translate}
          renderCustomNodeElement={renderRectSvgNode}
          orientation="vertical"
          separation={{
            siblings: 1.15,
            nonSiblings: 1.15,
          }}
          nodeSize={{
            x: 300,
            y: 200,
          }}
        />
      </div>
    </>
  );
}
