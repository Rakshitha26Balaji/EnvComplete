import React, { Component } from "react";
import CustomHeader from "../../CommonComponents/Header/CustomHeader";
import TreeChartLineStylish from "../TreeChartSlant/TreeChartLineStylish";

export default function TreeViewPage(props) {
  const sendRootNodeVal = (val) => {};
  return (
    <div>
      <CustomHeader
        header={props.header}
        path={props.path}
        width={0}
        breakpoint={0}
      />
      <div>
        <TreeChartLineStylish
          data={props.data}
          header={props.header}
          sendRootNodeVal={sendRootNodeVal}
          path={props.path}
        />
      </div>
    </div>
  );
}
