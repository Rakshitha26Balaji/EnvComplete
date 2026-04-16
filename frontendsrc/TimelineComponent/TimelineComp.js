import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";

import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

import events from "./TimeLineData.json";

import { CSVLink } from "react-csv";
import Papa from "papaparse";
import { readString } from "react-papaparse";
import example from "./example.csv";
import TimelineFrontPage from './TimeLineFrontPage'
import WorkIcon from '@mui/icons-material/Work';
import { Container } from "@mui/system";

//import "./styles.css";

// const papaConfig = {
//     complete: (results, file) => {
//       console.log('Parsing complete:', results, file);
//     },
//     download: true,
//     error: (error, file) => {
//       console.log('Error while parsing:', error, file);
//     },
//   };
//   readString(example, papaConfig);

export default function TimeLineData() {
  const [Timeline, setTimelineData] = useState();

  const [FinalTimelineData,setFinaTimelineData]=useState([]);

  const ReadCSVFile = (example) => {
    const arr = [];
    Papa.parse(example, {
      download: true,
      complete: function (input) {
        const records = input.data;
        //  arr.push(input.data);
        setTimelineData(records);
        // console.log("CSV File Parsed Successfully");
      },
    });
  };

  //Converting CSV file to json
  const ConvertCSVToArraysOfObj = (Data) => {
    if (Timeline != undefined) {
      let arr = [...Timeline];
  
      let updatedarr = [];
      for (let i = 1; i < arr.length-2 ; i++) {
          let arr2=[];
         
              arr2.push(['Date',arr[i][0]]);
              arr2.push(['events',arr[i][1]]);
               
        //   console.log("Array2",arr2)
       
        let obj = Object.fromEntries(arr2);
        updatedarr.push(obj);
       
      }
      // console.log("CSV File read and Converted to json Succesfully")
    //   console.log("Updated Timeline DAta", updatedarr);
      setFinaTimelineData(updatedarr);
    }
  };


  useEffect(() => {
    ReadCSVFile(example);
    // console.log("Rendering");
  }, []);

  useEffect(() => {
    ConvertCSVToArraysOfObj(Timeline);
  }, [Timeline]);


  
  const headers = [
    { label: "Date", key: "date" },
    { label: "Events ", key: "event" },
  ];

  const csvReport = {
    data: events,
    headers: headers,
    filename: "example1.csv",
  };




//   Experimenting


















  return (
    <>
      {/* {console.log("TimelineData", Timeline, events)} */}
{/* 
      <TimelineFrontPage/> */}
      {/* <p>Hello TimeLine</p>
      <CSVLink {...csvReport}>Export to CSV</CSVLink> */}

      {/* <a href={process.env.PUBLIC_URL + "/csv/example.csv"} download>Download CSV</a> */}

      <div
       
       style={{ background: "#FFE6E1", fontFamily: "Trebuchet Ms" ,}}
     >
<Container>

      
        <h1 style={{textAlign:"center"}}>MROT Timeline</h1>
        <VerticalTimeline>
          {FinalTimelineData.map((event) => (
            <VerticalTimelineElement
              // className="vertical-timeline-element--work"
              date={event.Date}
              iconStyle={{ background: "rgb(33, 150, 243)", color: "#fff" }}
              icon={<WorkIcon />}
            >
              <h3
              style={{textAlign:"center"}}
                className="vertical-timeline-element-title"
                dangerouslySetInnerHTML={{ __html: event.events }}
              
              />
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
     
      </Container>
      </div>
    </>
  );
}
