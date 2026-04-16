import React, { useEffect } from "react";

import { Box, Container } from "@mui/system";
import Button from "@mui/material/Button";
import "./quiz.css";
import { Divider, TextField } from "@mui/material";

import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Card from "@mui/material/Card";
import { useState } from "react";
import CustomHeader from "../Headerbk/CustomHeaderbk";

import OperatorProfile from "./OperatorProfile";
import { brown } from "@mui/material/colors";
import { Height, SendAndArchiveOutlined, ThirtyFpsSelect } from "@mui/icons-material";
import { useNavigate } from "react-router";
import { NavLink } from "react-router-dom";
import SimpleDialog from "../Dialog/SimpleDialog";
import Cancel  from "@mui/icons-material/Cancel";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon  from "@mui/icons-material/ArrowForwardIos";
import ArrowForwardRoundedIcon  from "@mui/icons-material/ArrowForwardRounded";
import TaskAltIcon from '@mui/icons-material/TaskAlt';

class ExamMainQuizSingle extends React.Component {
  constructor(props) {
    super(props);
  }




  state = {
    currentQuestion: 0,
    myAnswer: null,
    options: [],
    score: 0,
    disabled: true,
    isEnd: false,
    value: false,
    attempted: false,
    subStatus: false, //Added by Ria
    OperatorDetails: this.props.profiledata, //Added by Ria
    previousAnswers: [], //Added by Ria
    quizData: [], //Added by Ria
    totalAttempted: 0, //Added by Ria

    csvData: [], //Added by Ria

    scoreArr: [],

    initialstatus: true,
    openstatus: false,
    testStatus: false,
    cancelstatus: false,
    showResponses: false,
  };




  loadQuizData = () => {
    // console.log(quizData[0].question)
    // OperatorDetails.topic_type
 
    if (this.state.OperatorDetails && this.props.QuizDataUpdated!=undefined) {
      console.log(this.props.QuizDataUpdated)
      let FilteredQuizData = [];
      this.props.QuizDataUpdated.filter((item, index) => {
        if (item.topicName == this.state.OperatorDetails.topic_type) {
          FilteredQuizData.push(item.QuizData);
        }
      });
      this.setState({ quizData: FilteredQuizData[0] }, () => { });

      // this.forceUpdate()

      // console.log("FilteredQuizData", FilteredQuizData);

      this.setState(() => {
        return {
          questions: FilteredQuizData[0][this.state.currentQuestion].question,
          answer: FilteredQuizData[0][this.state.currentQuestion].answer,
          options: FilteredQuizData[0][this.state.currentQuestion]["options"],
        };
      });
    }


    // console.log(" FilteredQuizData[this.state.currentQuestion].answer,", quizData,FilteredQuizData)
  };

  nextQuestionHandler = () => {
    // console.log('test')
    const { myAnswer, answer, score, previousAnswers, scoreArr, attempted } =
      this.state;

    let localscore = [...scoreArr];
    let localTotalscore = score;
    let localarr = [...previousAnswers];

    // console.log("score check before", this.state.currentQuestion);

    //  This (if) is executed only when you r selecting the options first time
    if (
      localarr[this.state.currentQuestion] == undefined ||
      localarr[this.state.currentQuestion] == this.state.quizData.length
    ) {
      if (myAnswer === answer) {
        // console.log("score Plus Upper", score);
        localTotalscore = localTotalscore + 1;

        localscore[this.state.currentQuestion] = 1;
      } else {
        localscore[this.state.currentQuestion] = 0;
      }
    } else {
      //this (else) is executed when option is already selected previously and again selected now

      if (
        !(myAnswer === answer) &&
        score > 0 &&
        localscore[this.state.currentQuestion] == 1
      ) {
        // console.log("score Minus", score);
        localTotalscore = localTotalscore - 1;
        localscore[this.state.currentQuestion] = 0;
      } else {
        if (myAnswer === answer && !localarr.includes(myAnswer)) {
          // console.log("score Plus", score);
          localTotalscore = localTotalscore + 1;
          localscore[this.state.currentQuestion] = 1;
        }
      }
    }

    localarr[this.state.currentQuestion] = myAnswer;

    // code by Ria *****

    this.setState({
      currentQuestion: this.state.currentQuestion + 1,
      myAnswer: previousAnswers[this.state.currentQuestion + 1], // code by Ria
      previousAnswers: localarr,

      // initialstatus: false,
      scoreArr: localscore,
      score: localTotalscore,
    });
  };

  PreviousQuestionHandler = () => {
    this.setState({
      currentQuestion: this.state.currentQuestion - 1,
      // code by Ria
      myAnswer: this.state.previousAnswers[this.state.currentQuestion - 1],
    });
    // console.log(this.state.currentQuestion);
  };

  componentDidUpdate(prevProps, prevState) {


    if (this.state.currentQuestion !== prevState.currentQuestion) {
      if (this.state.quizData.length > 0 && this.state.quizData.length > this.state.currentQuestion) {


        this.setState(() => {
          return {
            disabled: true,
            questions: this.state.quizData[this.state.currentQuestion].question,
            options: this.state.quizData[this.state.currentQuestion].options,
            answer: this.state.quizData[this.state.currentQuestion].answer,
          };
        });
      }
    }
  }

  componentDidMount() {
    this.setState({ subStatus: this.props.submitStatus, OperatorDetails: this.props.profiledata });
    this.loadQuizData()



  }
  //check answer
  checkAnswer = (answer) => {
    // console.log("Answer", answer);
    this.setState({ myAnswer: answer, disabled: false, attempted: true });
  };

  finishHandler = () => {
    // code by Ria




    let ExamBriefData = {
      score: 0,
      TotalQuestion: 0,
      attempted: 0,

    }

    let localscore = [...this.state.scoreArr];
    // To find number of attended questions
    let localarr = [...this.state.previousAnswers];
    if (this.state.options.includes(this.state.myAnswer)) {
      localarr.push(this.state.myAnswer);
    } else {
      localarr.push(undefined);
    }

    // To find number of attended questions
    let attempted = 0;
    localarr.map((item) => {
      if (item != undefined || null) attempted++;
    });

    this.setState({ previousAnswers: localarr, totalAttempted: attempted });

    // code by Ria

    if (this.state.currentQuestion === this.state.quizData.length - 1) {
      this.setState({
        isEnd: true,
      });
    }


    ExamBriefData.score=this.state.score;


    if (this.state.myAnswer === this.state.quizData[this.state.quizData.length - 1].answer) {
      console.log("get updated");

      ExamBriefData.score = this.state.score + 1;
      this.setState({
      score: this.state.score + 1,
   
      
      });
      localscore[this.state.currentQuestion] = 1;
    } else {
      localscore[this.state.currentQuestion] = 0;
    }

    this.setState({ testStatus: true, scoreArr: localscore });



    ExamBriefData.TotalQuestion = this.state.quizData.length;
    ExamBriefData.attempted = attempted;
   
    // console.log("vvvvvvvv",ExamBriefData.score);

    this.props.sendBriefDetails(ExamBriefData)





  };

  handleRadioChange = (event) => {
    this.setState({ value: event.target.value, attempted: true });
  };

  // Code by Ria
  // getSubmitStatus = (status) => {
  //   this.setState({ cancelstatus: false });
  //   this.setState({ subStatus: status });
  // };
  // GetOperatorDetails = (details) => {
  //   this.setState({ OperatorDetails: details }, () => {
  //     this.loadQuizData();
  //   });
  // };

  openDialog = () => {


    this.setState({ openstatus: true });
  };
  reset = () => {
    this.setState({
      options: [],
      myAnswer: null,
      scoreArr: [],
      initialstatus: true,
      testStatus: false,
      showResponses: false,
      openstatus: false,
      cancelstatus: true,
      previousAnswers: [],
      currentQuestion: 0,
      score: 0,
      isEnd: false,
      subStatus: false,
      OperatorDetails: {},
      quizData: [],
      totalAttempted: 0,
    });
    this.props.OperatorCancel(true);
  };
  render() {
    const {
      options,
      myAnswer,
      currentQuestion,
      isEnd,
      attempted,
      OperatorDetails,
      scoreArr,
    } = this.state;
    const user = JSON.parse(localStorage.getItem("user"));
    // if (OperatorDetails.topic_type === "A") {
    if (isEnd) {
      return (
        <>

          <Box component="span" m={1}>
            <Container style={{ marginBottom: "2rem" }}>
              <h3 style={{ textAlign: 'center' }}>
                Dear {user == null ? "Lynx" : user.username}, your Final score is:  {this.state.score} / {" "}
                {this.state.quizData.length}.
              </h3>
              {/* <div>
                The correct answer's for the questions was
                <ul>
                  {this.state.quizData.map((item, index) => (
                    <li className="ui floating message options" key={index}>
                      {item.answer}
                    </li>
                  ))}
                </ul>
              </div> */}
              <br></br>
              <br></br>


              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Button
                  variant="contained"
                  onClick={() => this.setState({ showResponses: true })}
                  style={{ width: '10rem', marginRight: '1rem' }}
                >
                  Your Responses
                </Button>
                <div>

                </div>


                <Button
                  variant="contained"
                  style={{ width: '10rem' }}
                  onClick={() => {
                    this.reset();
                    this.loadQuizData();
                  }}
                >
                  Take Another Test
                </Button>
              </div>
            </Container>
          </Box>
          {this.state.showResponses && (
            <DetailResponseList
              data={this.state.quizData}
              useranswer={this.state.previousAnswers}
              scoreArray={this.state.scoreArr}
            />
          )}
        </>
      );
    } else {
      return (
        <>
          <Box component="span" m={1}>
            {!this.state.cancelstatus && (
              <>
                {this.state.subStatus && (
                  <>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "flex-start",
                        alignContent: "flex-start",
                        marginLeft: '2.2rem'
                      }}
                    >
                      <Button
                        variant="contained"
                        size="medium"
                          style={{ width: '5rem'}}
                        onClick={() => {
                          this.reset();
                          // this.setState({ cancelstatus: true,previousAnswers:[], currentQuestion:0});
                          this.loadQuizData();

                        }}
                      >
                       <Cancel/>
                      </Button> 
                    </div>




                    <Container style={{ marginBottom: "2rem" }}>


                      <Card elevation={1} style={{ marginTop: "1.2rem" }}>
                        <h3
                          style={{
                            color: "#11f",
                            textAlign: "center",
                            paddingBottom: "1.5rem",
                            paddingTop: "1.5rem",

                          }}
                        >
                          {`Question ${currentQuestion + 1}  of ${this.state.quizData.length
                            } `}
                        </h3>
                        <hr></hr>
                        <h3
                          style={{
                            color: "#f0f",
                            textAlign: "center",
                            paddingTop: "1rem",
                          }}
                        >
                          {this.state.questions}{" "}
                        </h3>

                        <hr style={{ marginTop: "0.7rem" }}></hr>

                        <Container>
                          <RadioGroup
                            aria-labelledby="demo-error-radios"
                            name="quiz"
                            onChange={this.handleRadioChange}
                            //checked={attempted}
                            value={myAnswer}
                          >
                            {options.map((option) => (
                              <>
                                {/* <p key={option.id} onClick={() => this.checkAnswer(option)}>
                          {option}
                        </p> */}

                                <FormControlLabel
                                  // defaultValue={option}
                                  key={option}
                                  value={option}
                                  control={<Radio />}
                                  label={option}
                                  onClick={() => this.checkAnswer(option)}
                                />
                              </>
                            ))}
                          </RadioGroup>
                        </Container>
                        <center>
                          {currentQuestion > 0 &&
                            currentQuestion < this.state.quizData.length && (
                              <Button
                                onClick={this.PreviousQuestionHandler}
                                style={{ width: '2rem' }}
                              >
                              <ArrowBackIosIcon style={{color:'white',backgroundColor:"#6E4555"}}></ArrowBackIosIcon>
                              </Button>
                              //    <Button
                              //    onClick={this.PreviousQuestionHandler}
                              //    style={{ color: "#40f", fontWeight: "bold", textAlign: 'center', width: '10rem' }}
                              //  >
                              //    Previous
                              //  </Button>
                            )}


                          {currentQuestion < this.state.quizData.length - 1 && (
                            <Button
                              // disabled={this.state.disabled}
                              onClick={this.nextQuestionHandler}
                              style={{  width: '2rem'}}
                             
                            >
                              <ArrowForwardIosIcon style={{color:'white',backgroundColor:'#315659'}} ></ArrowForwardIosIcon>
                          
                            </Button>
                                //   <Button
                                //   // disabled={this.state.disabled}
                                //   onClick={this.nextQuestionHandler}
                                //   style={{ color: "#f00", fontWeight: "bold", textAlign: 'center', width: '10rem' }}
                                 
                                // >
                                //   Next
                                // </Button>
                          )}

                        </center>
                        <center>
                          <hr></hr>

                          {/* //adding a finish button */}
                          {currentQuestion === this.state.quizData.length - 1 && (
                            <Button
                              // disabled={this.state.disabled}
                              className="ui inverted button"
                              // onClick={this.finishHandler}
                              onClick={this.openDialog}
                              style={{ fontWeight: "bold", textAlign: 'center', width: '3rem',height:'3rem', backgroundColor: '#d9ffb3', fontSize: "1.5rem" ,color:'black'}}
                            >
                              <TaskAltIcon  style={{  width: '3rem', color:'black',backgroundColor:'#0af70a'}}></TaskAltIcon>
                            </Button>
                          )}
                        </center>

                      </Card>
                    </Container>
                  </>
                )}
              </>
            )}
          </Box>
          <br style={{ paddingBottom: "10rem" }}></br>
          {/* {console.log("previousAnswers",this.state.previousAnswers)} */}
          <SimpleDialog
            open={this.state.openstatus}
            handleClose={this.finishHandler}
            handleopen={() => {
              this.setState({ openstatus: false });
            }}
          />
        </>
      );
    }
  }
}
//}

export default ExamMainQuizSingle;

// This is Exam2







































































































export function ExamDetailsQuestionList(props) {
  const [data, setData] = useState([]);
  const [subStatus, setSubStatus] = useState(false);

  const [OperatorDetails, setOperatorDetails] = useState({});
  const [myAnswer, setmyAnswer] = useState(null);
  const [previousAnswers, setpreviousAnswers] = useState([]);
  const [scoreArr, setscoreArr] = useState([]);
  const [score, setscore] = useState(0);

  const [openstatus, setopenstatus] = useState(false);
  const [attempted, setattempted] = useState(0);
  const [testStatus, settestStatus] = useState(false);

  const [isEnd, setIsEnd] = useState(false);
  const [showResponses, setshowResponses] = useState(false);
  const [cancelstatus, setcancelstatus] = useState(false);

  const getSubmitStatus = (status) => {
    setSubStatus(status);
    setcancelstatus(false);
  };

  const loadQuizData = () => {
    let FilteredQuizData = [];
    this.props.QuizDataUpdated.filter((item, index) => {
      if (item.topicName == OperatorDetails.topic_type) {
        FilteredQuizData.push(item.QuizData);
      }
    });
    setData(FilteredQuizData[0]);
  };

  const GetOperatorDetails = (details) => {
    setOperatorDetails(details);
  };

  useEffect(() => {
    setSubStatus(props.submitStatus);
    setOperatorDetails(props.profiledata);

  }, [props.submitStatus]);

  useEffect(() => {
    if (subStatus) {
      loadQuizData();
    }
  });

  const checkAnswer = (useranswer, currQuestion, correctAnswer) => {
    setmyAnswer(useranswer);
    let localarr = [...previousAnswers];
    let localScore = [...scoreArr];
    let totalScore = score;

    // console.log("Exam 2 checking localarr", localarr);
    // console.log("Exam 2 checking localScore", localScore);
    // console.log("Exam 2 checking totalScore", totalScore);

    if (localarr[currQuestion] == undefined) {
      if (correctAnswer == useranswer) {
        totalScore = totalScore + 1;
        localScore[currQuestion] = 1;
      } else {
        localScore[currQuestion] = 0;
      }
    } else {
      if (
        !(correctAnswer == useranswer) &&
        score > 0 &&
        localScore[currQuestion] == 1
      ) {
        // console.log("score Minus", score);
        totalScore = totalScore - 1;
        localScore[currQuestion] = 0;
      } else {
        if (correctAnswer == useranswer && !localarr.includes(useranswer)) {
          // console.log("score Plus", score);
          totalScore = totalScore + 1;
          localScore[currQuestion] = 1;
        }
      }
    }
    localarr[currQuestion] = useranswer;

    // console.log("LocalArray", localarr, useranswer);
    // console.log("score", totalScore);

    setscore(totalScore);
    setpreviousAnswers(localarr);
    setscoreArr(localScore);
  };

  const openDialog = () => {
    setopenstatus(true);
  };

  const finishHandler = () => {

    let ExamBriefData = {
      score: 0,
      attempted: 0,
      TotalQuestion: 0,
    };


    let localarr = [...previousAnswers];
    let localscorearr = [...scoreArr];

    // console.log("data", data.length);
    // console.log("localscore in finish", localarr);

    if (localarr.length < data.length) {
      // console.log("localarr.length", localarr.length, data.length);
      for (let i = localarr.length; i <= data.length - 1; i++) {
        localarr.push(undefined);
        localscorearr.push(0);
      }
    }

    localscorearr.forEach((item, index) => {
      // console.log("localscorearr",localscorearr)
      if (item == undefined) {
        localscorearr[index] = 0;
      }
    });
    // console.log("localscore in finish2", localarr);
    let attempted = 0;
    localarr.map((item) => {
      if (item != undefined || null) attempted++;
    });

    // console.log("localscore in finish3", localarr);
    setscoreArr(localscorearr);
    setpreviousAnswers(localarr);
    setattempted(attempted);
    setIsEnd(true);
    setopenstatus(false);
    settestStatus(true);
    // console.log("localarr",localarr,localscorearr,attempted)



  };

  const reset = () => {
    setData([]);
    setSubStatus(false);
    setOperatorDetails({});
    setmyAnswer(null);
    setpreviousAnswers([]);
    setscoreArr([]);
    setscore(0);
    setopenstatus(false);
    setattempted(0);
    settestStatus(false);
    setIsEnd(false);
    setshowResponses(false);

    props.OperatorCancel(true);
    // setcancelstatus(false)

    // this.setState({options:[],myAnswer:null,scoreArr:[],initialstatus:true,testStatus:false,showResponses:false, openstatus: false,cancelstatus: true,previousAnswers:[], currentQuestion:0,score:0,isEnd:false,subStatus:false,OperatorDetails:{},quizData:[],totalAttempted:0 });
  };

  if (isEnd) {
    return (
      <>
        {/* <MainQuizHeadeing
          sendStatus={getSubmitStatus}
          SendOperatorDetails={GetOperatorDetails}
          score={score}
          attempted={attempted}
          total={data.length}
          testStatus={testStatus}
          cancelstatus={cancelstatus}
        ></MainQuizHeadeing> */}
        <br></br>
        <Container>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Button variant="contained" onClick={() => setshowResponses(true)}>
              Your Responses
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                reset();
                setcancelstatus(true);

                loadQuizData();
              }}
            >
              Take Another Test
            </Button>
          </div>
          {/* Take Another Test */}
          {showResponses && (
            <DetailResponseList
              data={data}
              useranswer={previousAnswers}
              scoreArray={scoreArr}
            />
          )}
        </Container>
      </>
    );
  } else {
    return (
      <>
        {/* {console.log(
          "Operator Details",
          OperatorDetails,
          subStatus,
          data,
          score,
          scoreArr,
          previousAnswers
        )} */}

        {!cancelstatus && subStatus && data.length > 0 && (
          <>
            {data.map((options, index) => (
              <>
                <Container>
                  {(index === 0 || index === data.length) && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignContent: "center",
                      }}
                    >
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => {
                          setcancelstatus(true);
                          reset();


                        }

                        }
                      >
                        Cancel
                      </Button>
                    </div>
                  )}

                  <Card elevation={1}>
                    <RadioGroup aria-labelledby="demo-error-radios" name="quiz">
                      <Divider />
                      <h3
                        style={{
                          color: "#f0f",
                          textAlign: "center",
                          paddingTop: "1rem",
                        }}
                      >
                        {options.question}
                      </h3>
                      <h3
                        style={{
                          color: "#39f",
                          textAlign: "left",
                          paddingLeft: "1rem",
                          paddingBottom: "2rem",
                        }}
                      >
                        Question {options.id + 1}:
                      </h3>
                      {options.options.map((option) => (
                        // <p key={option.id} onClick={() => this.checkAnswer(option)}>
                        //   {option}
                        // </p>
                        <>
                          <FormControlLabel
                            value={option}
                            control={<Radio />}
                            label={option}
                            onClick={() =>
                              checkAnswer(option, index, options.answer)
                            }
                            style={{ paddingLeft: "2rem" }}
                          />
                        </>
                      ))}
                    </RadioGroup>

                    {index == data.length - 1 && (
                      <Button
                        // disabled={this.state.disabled}
                        className="ui inverted button"
                        // onClick={this.finishHandler}
                        onClick={openDialog}
                      >
                        Finish
                      </Button>
                    )}
                  </Card>
                </Container>

                <SimpleDialog
                  open={openstatus}
                  handleClose={finishHandler}
                  handleopen={() => {
                    setopenstatus(false);
                  }}
             
                ></SimpleDialog>
              </>
            ))}
          </>
        )}
        <br style={{ paddingBottom: "10rem" }}></br>
      </>
    );
  }
}



function DetailResponseList(props) {
  // console.log("props in response List", props);
  const { useranswer, scoreArray } = props;
  return (
    <>
      {props.data.map((options, index) => (
        <>
          <Container style={{ paddingBottom: "2rem" }}>
            <Card elevation={1}>
              <RadioGroup
                aria-labelledby="demo-error-radios"
                name="quiz"
                value={useranswer[index] ? useranswer[index] : false}
              >
                <Divider />
                <h3
                  style={{
                    color: "#f0f",
                    textAlign: "center",
                    paddingTop: "1rem",
                  }}
                >
                  {options.question}
                </h3>
                <h3
                  style={{
                    color: "#39f",
                    textAlign: "left",
                    paddingLeft: "1rem",
                    paddingBottom: "2rem",
                  }}
                >
                  Question {options.id + 1}:
                </h3>
                {options.options.map((option) => (
                  <>
                    {/* {console.log("index in options", useranswer[index])} */}

                    <FormControlLabel
                      value={option}
                      control={<Radio />}
                      label={option}
                      // disabled={true}
                      // onClick={() => this.checkAnswer(option)}
                      style={{
                        paddingLeft: "2rem",
                        color:
                          useranswer[index] == undefined || null
                            ? props.data[index].answer == option
                              ? "black"
                              : "black"
                            : props.data[index].answer == useranswer[index]
                              ? props.data[index].answer == option
                                ? "green"
                                : "black"
                              : props.data[index].answer == option
                                ? "black"
                                : useranswer[index] == option
                                  ? "red"
                                  : "black",
                        fontWeight: "bold",
                        fontSize: '8rem'
                      }}
                    />
                  </>
                ))}
              </RadioGroup>
            </Card>
          </Container>
        </>
      ))}
      )
    </>
  );
}
