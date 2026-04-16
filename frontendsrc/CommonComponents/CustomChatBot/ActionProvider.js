
class ActionProvider {
  constructor(createChatBotMessage, setStateFunc) {
    this.createChatBotMessage = createChatBotMessage;
    this.setState = setStateFunc;
  }

  // new method
  greet() {
    const greetingMessage = this.createChatBotMessage("Hi, MROT Operator.");
    this.updateChatbotState(greetingMessage);
  }
  greetMyName(){
    const greetingMessage = this.createChatBotMessage("My Name is Lynxaa! How can I help You?");
    this.updateChatbotState(greetingMessage);
  }
  handleJavascriptList = () => {
    const message = this.createChatBotMessage(
      "Fantastic, I've got the following resources for you on Javascript:",
      {
        widget: "javascriptLinks",
      }
    );

    this.updateChatbotState(message);
  };
  showApis=()=>{
    const message = this.createChatBotMessage(
      "Fantastic, I've got the following resources for you on Javascript:",
      {
        widget: "javascriptLinks",
      }
    );

    this.updateChatbotState(message);
  }

  ChatOBSpareFunction=()=>{
    const obmessage = this.createChatBotMessage("hi this is obspares",
    {
      widget:"chatObspare",
    });
    this.updateChatbotState(obmessage);
  }

  ChatPerodicMaintPage=()=>{
    const pmmessage = this.createChatBotMessage("perodic maint will open soon",
      {
        widget:"chatperodicmaint",
      });
      this.updateChatbotState(pmmessage);

  }

  ChatVideoUpload=()=>{
    const Uploadmsg =this.createChatBotMessage("Video upload page will open soon",
    {
      widget:"chatvideoupload",
    });
    this.updateChatbotState(Uploadmsg);
  }

  ChatBDSpareFunction=()=>{
    const bdmessage = this.createChatBotMessage("hi this is bdspares",
    {
      widget:"chatBdspare",
    });
    this.updateChatbotState(bdmessage);
  }

  logoutcall=()=>{
    const message = this.createChatBotMessage(
      "loging out from this website",
      {
        widget: "logoutmsg",
      }
    )
  }

  showDefaultMsg=()=>{
    const message = this.createChatBotMessage(
      "Dear MROT user/Operator, as of now I do not have answer",
      // {
      //   widget: "javascriptLinks",
      // }
    );

    this.updateChatbotState(message);
  }
  

  showMROTMsg=()=>{
    const message = this.createChatBotMessage(
      "Dear MROT user/Operator, please choose following options",
      {
        widget: "MROTLinks",
      }
    );

    this.updateChatbotState(message);
  }
  
  ShowMaintenanceMsg=(props)=>{
    // console.log("Show Maintenance Message",props.target.innerText);
    const message = this.createChatBotMessage(
      `Welcome to ${props.target.innerText} options`,
      {
        widget: "MROTMaintenanceLinks",
      }
    );

    this.updateChatbotState(message);
  }

  ChatDefectLog=(props)=>{
     const message = this.createChatBotMessage(
       "Defect log will open soon",
       {
         widget:"defectlog",
         
       }
     );
     this.updateChatbotState(message)
     
   }
  

  ClearChatScreen=(props)=>{
    
    const message = this.createChatBotMessage("clear");

    this.updateChatbotState(message);
  }
  


  ShowHelpPage=(props)=>{
    const message = this.createChatBotMessage(
      `Help List`,
      {
        widget: "HelpDialogBox",
      }
    );
    this.updateChatbotState(message);
    
     
     
  }

  



  updateChatbotState(message) {
    // NOTICE: This function is set in the constructor, and is passed in from the top level Chatbot component. The setState function here actually manipulates the top level state of the Chatbot, so it's important that we make sure that we preserve the previous state.
    // console.log(message);
    if(message.message=="clear")
    {
      // console.log(message)
      this.setState((prevState) => ({
      
        ...prevState,
        messages: [""],
      }));

    }

    else{

      this.setState((prevState) => ({
      
        ...prevState,      
        messages: [...prevState.messages, message],
      }));
    }

    }
  
 
}

export default ActionProvider;
