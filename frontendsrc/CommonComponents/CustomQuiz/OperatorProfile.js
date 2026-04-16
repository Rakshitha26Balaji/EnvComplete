import {
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  inputLabelClasses,
} from "@mui/material";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import MenuItem from "@mui/material/MenuItem";
import { Box, Container } from "@mui/system";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./quiz.css";

import ExamMainQuizSingle from "./ExamMainQuiz";
// import { ExamDetailsQuestionList } from "./ExamMainQuiz";
// import { InputLabelClasses } from "@mui/material";
import TextField from "@mui/material/TextField";
// import { Visibility } from "@mui/icons-material";
// import { relativeTimeRounding } from "moment";
import { Divider } from "antd";
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import { ArrowBackIos } from "@mui/icons-material";


import { NewquizData } from "./QuizData";
import { NewquizDataEON } from "./QuizData";
import {NewquizDataEON_TEG_TALWAR} from "./QuizData";
import {NewquizDataLynxNGOPV} from "./QuizData";
import axios from 'axios';


export default function OperatorProfile(props) {



const user = JSON.parse(localStorage.getItem("user"));
const[QuizDataUpdated,SetQuizDataUpdated]=useState(NewquizData) 
const [path, setpath] = useState();
const [ConfigDetails, SetConfigDetails] = useState([]);

const [searchPath, SetsearchPath] = useState("");
// useEffect(()=>{

//   if(props.type==2)
//   {
  
   
//     SetQuizDataUpdated(NewquizDataEON)
  
//   }
//   if(props.type==3)
//   {
  
   
//     SetQuizDataUpdated(NewquizDataEON_TEG_TALWAR)
  
//   }

// },[])

useEffect(() => {
  axios
    .get(`/config.json`)
    .then(function (response) {
      // handle success

      let data = response.data.project[0].current_project;
      setpath(data);
      SetConfigDetails(response.data);
      //  console.log("!!!!!!!!!", data)

      let data2 = response.data.project[0].search_path1;
      SetsearchPath(data2);
      // console.log("!!!!!!!!!", data2)

    })
    .catch(function (error) {
      // handle error
      setpath("EON-51/INS_TABAR/"); //Default value

      SetConfigDetails(ConfigDetails.project);

      // console.log(error);
    })
    .finally(function () {
      // always executed
    });
}, []);

useEffect(() => {
  
  if (path != undefined) {
    SetQuizDataUpdated(NewquizDataEON);

  }
  if (path === "EON-51/INS_SUNAYNA/" || path === "EON-51/INS_SUMITRA/" || path === "EON-51/INS_SARYU/" || path === "EON-51/INS_SUMEDHA/") {
    SetQuizDataUpdated(NewquizDataEON);
  
  }
  else if (path === "EON-51/INS_TABAR/" || path === "EON-51/INS_TALWAR/" || path === "EON-51/INS_TRISHUL/") {
    SetQuizDataUpdated(NewquizDataEON);
   
  }
  else if (path === "EON-51/INS_TEG/" || path === "EON-51/INS_TARKASH/" || path === "EON-51/INS_TRIKHAND/") {
    SetQuizDataUpdated(NewquizDataEON_TEG_TALWAR);
  
  }
  else if (path === "EON-51/INS_DEEPAK/" || path === "EON-51/INS_SHAKTI/") {
    SetQuizDataUpdated(NewquizDataEON);

  }
  else if (path === "EON-51/INS_DRONACHARYA/" || path === "EON-51/INS_VALSURA/") {
    SetQuizDataUpdated(NewquizDataEON);
 
  }
  else if (path === "EON-51/INS_SAHYADRI/" || path === "EON-51/INS_SATPURA/" || path === "EON-51/INS_SHIVALIK/") {
    SetQuizDataUpdated(NewquizDataEON);
  
  }
  else if (path === "LYNX/INS_SAHYADRI/" || path === "LYNX/INS_SATPURA/" || path === "LYNX/INS_SHIVALIK/"||path === "LYNX/INS_DRONACHARYA/" || path === "LYNX/INS_VALSURA/" || path === "LYNX/INS_SHAKTI/"||path === "LYNX/INS_DEEPAK/"||path === "LYNX/INS_TEG/" || path === "LYNX/INS_TARKASH/" || path === "LYNX/INS_TRIKAND/"||path === "LYNX/INS_TABAR/" || path === "LYNX/INS_TALWAR/" || path === "LYNX/INS_TRISHUL/"||path === "LYNX/INS_SUNAYNA/" || path === "LYNX/INS_SUMITRA/" || path === "LYNX/INS_SARYU/" || path === "LYNX/INS_SUMEDHA/") {
    SetQuizDataUpdated(NewquizData);
  
  }
  else if(path === "LYNX-NGOPV/INS_NGOPV/"){
    SetQuizDataUpdated(NewquizDataLynxNGOPV)
  }

}, [path]);


  const currencies = [
    {
      value: "Fresher",
      label: "$",
    },
    {
      value: "Experienced[1-3yrs]",
      label: "€",
    },
    {
      value: "Experienced[more than 3yrs]",
      label: "฿",
    },
    // {
    //   value: "JPY",
    //   label: "¥",
    // },
  ];
  const exampattern = [
    {
      value: "A",
      label: "Type-1(Single Questions at a Time)",
    },
    {
      value: "B",
      label: "Type-2(All Questions at a Time)",
    },

    // {
    //   value: "JPY",
    //   label: "¥",
    // },
  ];


  let QuizprofileData = [
    {
      id: 0,
      OperatorId:user==null?"B001":user.id,
      testDetails: [],
    },

  ];

  const [Quizprofile, setQuizprofile] = useState(QuizprofileData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  const [submitStatus, setSubmitStatus] = useState(false);
  const [opDetails, setopDetails] = useState({});
  const [score, setScore] = useState();
  const [attempted, setattempted] = useState();
  const [total, SetTotal] = useState();
  const [testStatus, setTestStatus] = useState(false);
  const [QuestionType, setQuestionType] = useState("");



  const handleError = (errors) => { };

  //   this is called after clicking Submit Button
  const handleRegistration = (data) => {
    // console.log("data", data);

    if (data) {
      setopDetails(data);
      setSubmitStatus(true);
      setTestStatus(false);
      //   props.sendStatus(true);
      //   props.sendOperatorDetails(data);
    } else {
      setSubmitStatus(false);
      setTestStatus(false);
      //props.sendStatus(false); //this is how we are sending the status to MainQuiz Component(using callbacks)
    }
  };


  const sendBriefDetails = (data) => {
    // console.log("sendBriefDetails parent data", data);

    if (data) {
//  console.log("vvvvvvvvvvvv",data);
      setScore(data.score);
      setattempted(data.attempted);
      SetTotal(data.TotalQuestion);
      setTestStatus(true);


    } else {
       
    }
  };



  const registerOptions = {
    name: { required: "Name is required" },
    operator_name: { required: "operator name is required" },
    password: {
      required: "Password is required",
      minLength: {
        value: 8,
        message: "Password must have at least 8 characters",
      },
    },
  };

  useEffect(() => {
    if (props.cancelstatus) {
      setSubmitStatus(false);
      setTestStatus(false);
    }
  }, [props.cancelstatus]);

  const UpdateSubmitStatus = (status) => {
    if (status) {
      // console.log("status Parent", status);
      setSubmitStatus(false);
      setTestStatus(false);
    }
  };
  // New Code for profile
  useEffect(() => {
    let info = {
      topic: "",
      score: [],
      NoofAttempt: 0,
    };

    if (props.testStatus) {
      // console.log("Entering");
      let localprofile = Quizprofile;
      //alert(localprofile)
      let userprofile = localprofile.filter((item) => {
        if (opDetails.operator_ID == item.OperatorId) {
          return item;
        }
        // console.log("", opDetails.operator_ID, item.OperatorId);
      });

      //alert(userprofile)
      // console.log("userprofile", userprofile);
      if (userprofile.length > 0) {
        let localtestdetails = userprofile[0].testDetails;
        if (localtestdetails.length > 0) {
          filterTopicWiseTestDetails(localtestdetails);
        }

        // console.log("info.NoofAttempt", info.NoofAttempt);
        //info.topic = opDetails.topic_type;

        info.topic = "A";  //we want single questions

        info.score = props.score;
        info.NoofAttempt = 1;
        // if(localtestdetails.length>0){
        // info.NoofAttempt=localtestdetails.NoofAttempt+1
        //   }
        // else{
        //     info.NoofAttempt=1
        // }

        localprofile.forEach((item) => {
          if (item.OperatorId == opDetails.operator_ID) {
            localtestdetails.push(info);
            localprofile.testDetails = localtestdetails;
          }
        });

        // console.log("localprofile", localprofile);
        setQuizprofile(localprofile);
      }
    }
  }, [props.testStatus]);

  //  filterTopicWiseTestDetails

  const filterTopicWiseTestDetails = (details) => {
    let localdetails = details;

    localdetails.map((test) => {
      localdetails[test.topic] = (localdetails[test.topic] || 0) + 1;
    });
    // console.log("localdetails filterTopicWiseTestDetails", localdetails);
  };

  const timeElapsed = Date.now();
  const today = new Date(timeElapsed);
  const [value, setValue] = React.useState(today);

  //   const handleChange1 = (newValue) => {
  //     setValue(newValue);
  //   };



  return (

    <Container>
      {/* {console.log("errors", errors)} */}


      {/* <h1
          style={{
            color: "#84f",
            textAlign: "center",
            paddingBottom: "1rem",
          }}
        >
          {" "}
          Welcome to Learning Page
        </h1> */}


      <Box>
        <form onSubmit={handleSubmit(handleRegistration, handleError)}>
          <Card>
            <CardHeader
              title="Operator Details"
              style={{ textAlign: "center", color: "blue" }}

            />
            <div style={{ textAlign: "center" }}>
            <Divider style={{color:"blue"}}></Divider>
              <label style={{ fontSize: "1.1rem", color: 'brown', paddingRight: "0.3rem",fontWeight:'bolder' }}>

                ID:

              </label>
              
              <label style={{ fontSize: "1.1rem", color: 'black' }}>

                {user==null?"B001":user.id}

              </label>

              <label style={{ fontSize: "1.1rem", color: 'brown', paddingRight: "0.3rem", paddingLeft: "1.3rem",fontWeight:'bolder' }}>

                Name:

              </label>
              <label style={{ fontSize: "1.1rem", color: 'black' }}>

               {user==null?"Lynx":user.username}

              </label>
              <Divider style={{color:"blue"}}></Divider>
            </div>
            <CardContent>
              <br></br>
              <div>
                <Grid container spacing={2}>
                  {/* <Grid item xs={6}>
                    <TextField
                      id="operator_exp"
                      select
                      fullWidth
                      label="Select Operator Experience"
                      disabled={submitStatus}
                      //   value={currency}
                      //   onChange={handleChange}

                      {...register(
                        "operator_exp",
                        { required: "Please Select Operator Experience" },
                        registerOptions.name
                      )}
                      helperText={
                        Object.keys(errors).length == 0
                          ? ""
                          : Object.keys(errors).includes("operator_exp")
                          ? errors.operator_exp.message
                            ? errors.operator_exp.message
                            : ""
                          : ""
                      }
                      error={
                        Object.keys(errors).length == 0
                          ? false
                          : Object.keys(errors).includes("operator_exp")
                          ? errors.operator_exp.message.length > 0
                            ? true
                            : false
                          : false
                      }
                      required
                    >
                      {currencies.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.value}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid> */}

                  <Grid item xs={6}>


                    <TextField
                      id="topic_type"
                      select
                      fullWidth
                      label="Select Topic"
                      disabled={submitStatus}
                      //   value={topic}
                      //   onChange={handleTopics}
                      {...register("topic_type", {
                        required: "Please Select Topic",
                      })}
                      helperText={
                        Object.keys(errors).length == 0
                          ? ""
                          : Object.keys(errors).includes("topic_type")
                            ? errors.topic_type.message
                              ? errors.topic_type.message
                              : ""
                            : ""
                      }
                      error={
                        Object.keys(errors).length == 0
                          ? false
                          : Object.keys(errors).includes("topic_type")
                            ? errors.topic_type.message.length > 0
                              ? true
                              : false
                            : false
                      }
                      required
                    >
                      {QuizDataUpdated.length>0 && QuizDataUpdated.map((option) => (
                        <MenuItem key={option.id} value={option.topicName}>
                          {option.topicName}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={6} > 
                     <LocalizationProvider  dateAdapter={AdapterDayjs}>  
                   
                      <DateTimePicker 
                        id="date_picker"
                        label="Exam Date & Time"
                        value={value}
                        disableFuture={true}
                        disablePast={true}
                        // onChange={handleChange1}
                        disabled={submitStatus}

                        // {...register("date_picker")}
                        // format={{
                        //   day:"numeric",
                        //   year:"numeric",
                        //   month:"long"
                        // }}


                        renderInput={(params) => (
                          <TextField
                            fullWidth
                            
                            {...params}
                            disabled={true}
                            {...register("date_picker")}

                          />
                          
                        )}
                      
                      /> 
                      
                     </LocalizationProvider>  
                  </Grid> 
                  {/* <Grid item xs={6}>
                    <TextField
                      id="exam_pattern"
                      select
                      fullWidth
                      label="Select Exam Pattern"
                      disabled={submitStatus}
                      //   value={topic}
                      //   onChange={handleTopics}
                      {...register("exam_pattern", {
                        required: "Please Select Topic",
                      })}
                      helperText={
                        Object.keys(errors).length == 0
                          ? ""
                          : Object.keys(errors).includes("exam_pattern")
                          ? errors.exam_pattern.message
                            ? errors.exam_pattern.message
                            : ""
                          : ""
                      }
                      error={
                        Object.keys(errors).length == 0
                          ? false
                          : Object.keys(errors).includes("exam_pattern")
                          ? errors.exam_pattern.message.length > 0
                            ? true
                            : false
                          : false
                      }
                      required
                    >
                      {exampattern.map((option) => (
                        <MenuItem key={option.id} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid> */}

                </Grid>
              </div>
              <br></br>
              <div>
                <Grid container spacing={2}>


                </Grid>
              </div>
            </CardContent>
            <CardActions>
              <Grid container spacing={2}>
                <Grid
                  item
                  xs={12}
                  sm={3}
                  md={3}
                  lg={3}
                  xl={3}
                  style={{ textAlign: "left",marginLeft:'1.7rem'}}
                 
                >
                   <Button
                    variant="contained"
                    color="success"
                    disabled={submitStatus}
                    type="submit"
                    style={{ width: '5rem'  }}
                  >
                    <TaskAltIcon></TaskAltIcon> 
                  </Button>  
                </Grid>
                {testStatus && (
                  <>
                    <Grid
                      item
                      xs={12}
                      sm={3}
                      md={3}
                      lg={3}
                      xl={3}
                      style={{ color: "green", fontWeight: "bold" }}
                    >
                        Your Score: {score}
                        
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sm={3}
                      md={3}
                      lg={3}
                      xl={3}
                      style={{ color: "orange", fontWeight: "bold" }}
                    >
                      Attempted Questions:{attempted}
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sm={3}
                      md={3}
                      lg={3}
                      xl={3}
                      style={{ color: "red", fontWeight: "bold",marginLeft:'rem' }}
                    >
                      Total Questions:{total}
                    </Grid>
                  </>
                )}
              </Grid>

              {/* onClick={handleSubmit1} */}
            </CardActions>
          </Card>
        </form>
      </Box>

      {submitStatus && (
        <CallingExamQuizPage
          profiledata={opDetails}
          submitStatus={submitStatus}
          UpdateSubmitStatus={UpdateSubmitStatus}
          sendBriefDetails={sendBriefDetails}
          QuizDataUpdated={QuizDataUpdated}
        ></CallingExamQuizPage>
      )}
    </Container>
  );
}

function CallingExamQuizPage(props) {




  // console.log("props in  CallingExamQuizPage", props)


  const OperatorCancel = (status) => {
    props.UpdateSubmitStatus(status);
    // console.log("CallingExamQuizPage status", status);
  };


  const sendBriefDetails = (data) => {
    props.sendBriefDetails(data);
    // console.log("CallingExamQuizPage sendBriefDetails data", data);
  };


  return (
    <>
      {/* //{console.log("Ria is Reacting on Single Exam", props)} */}

      <ExamMainQuizSingle
        profiledata={props.profiledata}
        submitStatus={props.submitStatus}
        OperatorCancel={OperatorCancel}
        sendBriefDetails={sendBriefDetails}
        QuizDataUpdated={props.QuizDataUpdated}
      ></ExamMainQuizSingle>
    </>
  );


  // if (props.profiledata.exam_pattern === "B") {
  //   return (
  //     <>
  //       {/* {console.log("Ria is Reacting on Full Exam", props)} */}

  //       <ExamDetailsQuestionList
  //         profiledata={props.profiledata}
  //         submitStatus={props.submitStatus}
  //         OperatorCancel={OperatorCancel}
  //         sendBriefDetails={sendBriefDetails}
  //       ></ExamDetailsQuestionList>
  //     </>
  //   );
  // }
}
