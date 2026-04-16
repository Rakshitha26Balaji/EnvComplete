import React from "react";
import { createChatBotMessage } from "react-chatbot-kit";

import LearningOptions from "./LearningOptions/LearningOptions";
import LinkList from "./LinkList/LinkList";

import TreeViewComp from "../TreeView/TreeViewComp";


import MaintenanceTreeViewOptions from "./MaintenanceChat/MaintenanceTreeView";
import HelpDialogBox from "./HelpDialogBox/HelpDialogBox";
import Logoutforbot from "../Logoutforbot";
import ChatObSpareDailog from "./HelpDialogBox/chatobsparedailog";
import ChatBdSpareDailog from "./HelpDialogBox/chatbdsparedailog";
import ChatPerodicMaintenance from "./HelpDialogBox/chatperodicmaintenancedailog";
import ChatDefectLog from "./HelpDialogBox/ChatDefectLogPage";





const config = {

 
  botName: "MROT Bot",
  
  initialMessages: [
    createChatBotMessage("Hi, I'm here to help. What do you want to learn?", {
      widget: "learningOptions",
    }),
  ],
  customStyles: {
    botMessageBox: {
      backgroundColor: "#376B7E",
    },
    chatButton: {
      backgroundColor: "#376B7E",
    },
  },
  widgets: [
    {
      widgetName: "learningOptions",
      widgetFunc: (props) => <LearningOptions {...props} />,
    },
    {
      widgetName: "javascriptLinks",
      widgetFunc: (props) => <LinkList {...props} />,
      props: {
        options: [
          {
            text: "Introduction to JS",
            url:
              "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/basic-javascript/",
            id: 1,
          },
          {
            text: "Mozilla JS Guide",
            url:
              "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
            id: 2,
          },
          {
            text: "Frontend Masters",
            url: "https://frontendmasters.com",
            id: 3,
          },
        ],
      },
    },

    {
      widgetName: "MROTLinks",
      widgetFunc: (props) => <LearningOptions {...props} />,
      
    },

    {
      widgetName: "MROTMaintenanceLinks",
      widgetFunc: (props) => <MaintenanceTreeViewOptions  {...props} />,
      
    },

    {
      widgetName: "logoutmsg",
      widgetFunc: (props) =><Logoutforbot/>
      
    },

    {
      widgetName: "chatObspare",
      widgetFunc: (props) =><ChatObSpareDailog/>
      
    },

    {
      widgetName: "chatBdspare",
      widgetFunc: (props) =><ChatBdSpareDailog/>
      
    },

    {
      
      widgetName:"defectlog",
      widgetFunc:(props)=><ChatDefectLog></ChatDefectLog>
     
    },

    {
      widgetName:"chatperodicmaint",
      widgetFunc: (props) =><ChatPerodicMaintenance/> 
    },

    {
      widgetName:"chatvideoupload",
      
    },

    

    
  
{
  widgetName:'HelpDialogBox',
  widgetFunc:(props)=> <HelpDialogBox {...props}/>
}



  ],
};

export default config;




