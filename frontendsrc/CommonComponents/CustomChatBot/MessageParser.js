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


    const ChatOBSpare=[
      "obspare",
      "ob spare",
      "obspares",
      "ob spares",
      "obs",
      "ob",
    ];

    const ChatBDSpare=[
      "bdspare",
      "bd spare",
      "bdspares",
      "bd spares",
      "bds",
      "bd",
    ];

    const ChatDefectLog=[
      "defectlog",
      "defect log",
      "defect",
      "log",
      "dl"  
    ];

    const ChatPerodicMaint=[
      "perodic maintenance",
      "perodicmaintenance",
      "perodic",
      "maintenance",
      "perodic maint",
      "perodicmaint",
      "pm",
    ];

    



    const VideoUpload=[
      "uploadvideo",
      "upload video",
      "upload",
      "video",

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

    else if (lowerCaseMessage.includes("logout")){
      this.actionProvider.logoutcall();
    }

    else if (lowerCaseMessage.includes("javascript")) {
      this.actionProvider.handleJavascriptList();
    }
    else if (lowerCaseMessage.includes("apis")) {
      this.actionProvider.showApis();
    }

    else if (ChatOBSpare.some((x)=>lowerCaseMessage.includes(x)))
    {

      this.actionProvider.ChatOBSpareFunction();
    }

    else if (ChatBDSpare.some((x)=>lowerCaseMessage.includes(x)))
    {
     this.actionProvider.ChatBDSpareFunction();
      
    }

    else if (MROTMsg.some((x) => lowerCaseMessage.includes(x))) {
      this.actionProvider.showMROTMsg();
    } 

    else if (ChatPerodicMaint.some((x) => lowerCaseMessage.includes(x))){
      this.actionProvider.ChatPerodicMaintPage();
    }

    else if (ChatDefectLog.some((x)=>lowerCaseMessage.includes(x))){
      this.actionProvider.ChatDefectLog();
    }

    else  if (ClearCommand.some((x) => lowerCaseMessage.includes(x))) {
      this.actionProvider.ClearChatScreen();
    }

    else if (HelpCommand.some((x) => lowerCaseMessage.includes(x))) {

      this.actionProvider.ShowHelpPage();
    }

    else if(VideoUpload.show((x)=> lowerCaseMessage.includes(x))){
      this.actionProvider.ChatVideoUpload();
    }

    else {
      this.actionProvider.showDefaultMsg();
    }
  }
}

export default MessageParser;
