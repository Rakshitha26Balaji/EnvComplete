// MessageParser starter code in MessageParser.js

class MessageParser {
  constructor(actionProvider) {
    this.actionProvider = actionProvider;
  }

  parse(message) {
    const MROTMsg = [
      "mrot",
      "mrot flow",
      "mrot chart",
      "tell me about mrot",
      "list of mrot",
      "details about mrot",
      "maint",
      "maintenance",
      "rep",
      "repair",
      "opt",
      "operation",
      "train",
      "training",

    ];

    const ClearCommand=[
      "clear history",
      "clear screen",
      "clear chat",
      "clear message",
      "delete all message",
      "delete message",
      "clear",
      "clr",
      "cls"


    ];


    const HelpCommand=[
      "help",

    ];


    const MaintSpareManagement=[
      "spare management",
      "spares management",
      "spares managements",
      "spare mgmt",
      "spare etc",
      "spare.",
      "spare.*",
      "spare..",
      "spare...",

    ];



    const lowerCaseMessage = message.toLowerCase();

    if (lowerCaseMessage.includes("hi")) {
      this.actionProvider.greet();
    }
    else if(lowerCaseMessage.includes("what is your name")){
      this.actionProvider.greetMyName();
    }
    else if (lowerCaseMessage.includes("hello")) {
      this.actionProvider.greet();
    }

    else if (lowerCaseMessage.includes("javascript")) {
      this.actionProvider.handleJavascriptList();
    }
    else if (lowerCaseMessage.includes("apis")) {
      this.actionProvider.showApis();
    }

    else if (MROTMsg.some((x) => lowerCaseMessage.includes(x))) {
      this.actionProvider.showMROTMsg();
    } 
    else  if (ClearCommand.some((x) => lowerCaseMessage.includes(x))) {
      this.actionProvider.ClearChatScreen();
    }

    else if (HelpCommand.some((x) => lowerCaseMessage.includes(x))) {

      this.actionProvider.ShowHelpPage();
    }
    

    else {
      
      this.actionProvider.showDefaultMsg();
    }
  }
}

export default MessageParser;
