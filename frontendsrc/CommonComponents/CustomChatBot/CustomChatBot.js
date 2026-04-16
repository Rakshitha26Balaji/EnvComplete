import React, { Component, useState } from "react";
import Chatbot from "react-chatbot-kit";
import "../../chatBox.css";
import config from "./config";

import ActionProvider from "./ActionProvider";
import MessageParser from "./MessageParser";
import { Button, Tooltip, Zoom } from "@mui/material";
import zIndex from "@mui/material/styles/zIndex";
import { flexbox } from "@mui/system";

export default function CustomChatBot() {
  const [showBot, setBot] = useState(false);
  // const [toolOpen,settoolOpen]=useState(true);

  function handleBot() {
    const botState = !showBot;
    setBot(botState);
  }

  return (
    <>
      <div className="BotButton">
        <div style={{ display: showBot ? "flex" : "none" }}>
          <Chatbot
            className="App-header"
            config={config}
            messageParser={MessageParser}
            actionProvider={ActionProvider}
          />
        </div>

        <Tooltip
          open={showBot ? false : true}
          placement="top-start"
          title={<h3 style={{ fontSize: "15px" }}>Hi I am Lynxaa!</h3>}
          arrow
          TransitionComponent={Zoom}
          TransitionProps={{ timeout: 400}}
        >
          <button className="app-chatbot-button" onClick={handleBot}>
          <Button className="app-chatbot-button-icon" />
          </button>
        </Tooltip>
      </div>
    </>
  );
}
