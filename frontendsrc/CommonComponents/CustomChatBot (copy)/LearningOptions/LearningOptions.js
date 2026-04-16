import React from "react";

import "./LearningOptions.css";

const LearningOptions = (props) => {
  const options = [
    {
      text: "Maintenance",
      handler: props.actionProvider.ShowMaintenanceMsg,
      
      id: 1,
    },
    { text: "Repair", handler: props.actionProvider.ShowMaintenanceMsg, id: 2 },
    { text: "Operation", handler: props.actionProvider.ShowMaintenanceMsg, id: 3 },
    { text: "Training",  handler: props.actionProvider.ShowMaintenanceMsg, id: 4 },
  
  ];

  const optionsMarkup = options.map((option) => (
    <button
      className="learning-option-button"
      key={option.id}
      onClick={option.handler}
    >
      {option.text}
    </button>
  ));

  return <div className="learning-options-container">{optionsMarkup}</div>;
};

export default LearningOptions;
