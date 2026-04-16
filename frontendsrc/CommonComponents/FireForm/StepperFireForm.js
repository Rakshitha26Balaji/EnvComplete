import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { AdditionalData, EquipmentDetails, FaultorRepairData, ResourceData, UsageData } from "./FireForm";
import { BackpackSharp, SendSharp } from "@mui/icons-material";
import { sendFireFormData } from "../../Redux/Actions/FireFormAction";
import { useDispatch } from "react-redux";

const steps = [
  "Provide Equipment Details",
  "Provide Usage Data",
  "Provide Fault/Repair Data",
  "Provide Resource Data",
  "Provide Additional Data",
];

export default function StepperFireForm() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const [errors, seterrors] = React.useState(true);

  const [status, setstatus] = React.useState(false);

  const [enabled, setEnable] = React.useState(true);
  const [data, setData] = React.useState([]);

  const [stepFormwiseData, setStepFormwiseData] = React.useState({});

  const submitRef = React.useRef();
  const submitRef2 = React.useRef();
  const [backbtn,setbackbtn]=React.useState(true);

  const dispatch=useDispatch();


// React.useEffect(()=>
// {

//   seterrors(false);
// }
//   ,
// [activeStep])

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    // console.log("errors in handleNext", errors,data[activeStep]);
    submitRef.current.click();
    // console.log("Main DATA in HandleNext",data,activeStep)
    setTimeout(()=>{
      // console.log("Timeout called")
      if (errors && data[activeStep]) {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
        setStepFormwiseData(data[activeStep]);  //New Code by Ria on 6/12/2022
       
        // console.log("handlenext",data[activeStep-1],activeStep);
        setstatus(true);
        setEnable(true);
     
      }
    },500)







    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }
    // console.log("errors", errors, data);

    // let arr=[]
    // if(data.length>0){

    //   arr=Array.of(data)

    // }

    // console.log("arr[activeStep]", data[activeStep],errors);

    // if (errors && data[activeStep]) {
    //   setActiveStep((prevActiveStep) => prevActiveStep + 1);
    //   setSkipped(newSkipped);
    //   setstatus(true);
    //   setEnable(true);
   
    // }
  };


  const getdata = (ldata) => {

    if(Object.keys(ldata).length>0)
    {
      let localdata = data;
      // console.log("......", localdata);
      localdata[activeStep] = ldata;
  // ....
      // console.log("localdata",localdata)
     
      setData(localdata);
      // console.log("localdata get data",localdata)

    }

  };

  const handleBack = () => {
    // console.log("Active Step",activeStep)
    if(activeStep=="4"){
      // console.log("last Step ");
      submitRef.current.click();
    }



    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    setStepFormwiseData(data[activeStep - 1]);
    // console.log("Main DATA in HAndleBack",data,activeStep)
    // console.log("handleBack",data[activeStep - 1],activeStep);
    setbackbtn(false);

  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
    setData([])

  };

  const geterrors = (err) => {
    // console.log("errors",err,Object.keys(err).length)
    if (Object.keys(err).length == 0) {
      seterrors(true);
    } else {
      seterrors(false);
    }
  };

  const handleFinish=()=>{
    // console.log("handleFinish",data);
    submitRef.current.click();
    setTimeout(()=>{
    
    
    
      let localData=data
      // console.log("localData",localData);
      let sendFireData={}
    
      // handleNext();
    //  var arr=[{"name1":"value1"},{"name2":"value2"}];
     //create the empty output object
     localData.map( function(item){ 
      //  console.log("Key",item)
  
        var key = Object.keys(item); 
        // console.log("Keysss",key)
        for(let i=0;i<key.length;i++){
          sendFireData[ key[i] ] = item [ key[i] ];
        }
    })
    // console.log( "sendFireData",sendFireData );
    dispatch(sendFireFormData(sendFireData));
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setstatus(true);
        setEnable(true);
       //assign the key and value to output obj
     
   },500);


  


   

    // console.log("Data at Finish",data)
   
  }
  

  // const geterrors1 = (err) => {
  //   console.log("errors", err);
  //   if (Object.keys(err).length == 0) {
  //     //  seterrors(true)
  //   }
  // };

  // const onBlurred=(status)=>{
  //   console.log("OnBlur",status)
  //   if(status){
  //     setEnable(false)
  //   }
  //   else{
  //     setEnable(true)
  //   }

  // }


  // const getdata1 = (ldata) => {
  //   let localdata = data;
  //   console.log("......", localdata);
  //   localdata[activeStep] = ldata;

  //   // console.log("localdata",localdata)
  //   setData(localdata);
  // };

  return (
    <Box sx={{ width: "100%" }}>
      {/* {console.log("Data in Main", data)} */}
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = <Typography variant="caption"></Typography>;
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished........

            Form is submitted Successfully!
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          {/* {console.log("activeStep", activeStep)} */}

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            {/* <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button> */}
            <Box sx={{ flex: "1 1 auto" }} />
            {/* {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )} */}

            {/* <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? "Finish" : "Next"}
            </Button> */}
          </Box>

          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {/* onBlurred={onBlurred} */}
          {activeStep == 0 && (
            <EquipmentDetails
              submitRef={submitRef}
              geterrors={geterrors}
              data={getdata}
              // sendUserDataForm={stepFormwiseData }
              sendUserDataForm={data[0]?data[0]:{}}
              activestep={activeStep}

          
              
            />
          )}
          {activeStep == 1 && (
            <UsageData
              submitRef={submitRef}
              geterrors={geterrors}
              data={getdata}
              // sendUserDataForm={stepFormwiseData}
              sendUserDataForm={data[1]?data[1]:{}}
              activestep={activeStep}
            />
          )}
          {activeStep == 2 && (
            <FaultorRepairData
              submitRef={submitRef}
              geterrors={geterrors}
              data={getdata}
              sendUserDataForm={data[2]?data[2]:{}}
              activestep={activeStep}



              
            />
          )}

{activeStep == 3 && (
            <ResourceData
              submitRef={submitRef}
              geterrors={geterrors}
              data={getdata}
              sendUserDataForm={data[3]?data[3]:{}}
              activestep={activeStep}
              
            />
          )}

{activeStep == 4 && (
            <AdditionalData
              submitRef={submitRef}
              geterrors={geterrors}
              data={getdata}
              sendUserDataForm={data[4]?data[4]:{}}
              activestep={activeStep}
              
            />
          )}

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2,  }}>
            <Button
              color="primary"
              disabled={activeStep === 0}
              onClick={handleBack}
              variant="contained"
              startIcon={<BackpackSharp/>} style={{width: "auto"}}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />
            {/* {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )} */}
 {activeStep != steps.length - 1 &&(
            <Button onClick={handleNext} type="submit"   variant="contained" startIcon={<SendSharp/>} style={{width: "auto"}}>
              Next
            </Button>
 )}
            {activeStep === steps.length - 1 &&(
  <Button type="submit"   variant="contained" onClick={handleFinish}> Finish</Button>
            )}
          
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}
