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
import TimelineFrontPage from "./TimeLineFrontPage";
import WorkIcon from "@mui/icons-material/Work";
import { Container } from "@mui/system";
import CustomHeader from "../CommonComponents/Header/CustomHeader";
import { connect } from "react-redux";

function TimeLineData(props) {
  return (
    <>
      {/* {console.log("Timeline", props.trackedData)} */}
      <CustomHeader path={props.path} />
      <Timeline />
    </>
  );
}

function Timeline() {
  return (
    <div style={{ background: "#FFE6E1", fontFamily: "Trebuchet Ms" }}>
      <Container>
        <h1 style={{ textAlign: "center" }}>MROT Timeline</h1>
        <VerticalTimeline>
          {events.map((event) => (
            <VerticalTimelineElement
              // className="vertical-timeline-element--work"
              date={event.date}
              iconStyle={{ background: "rgb(33, 150, 243)", color: "#fff" }}
              icon={<WorkIcon />}
            >
              <h3
                style={{ textAlign: "center" }}
                className="vertical-timeline-element-title"
                dangerouslySetInnerHTML={{ __html: event.event }}
              />
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </Container>
    </div>
  );
}

function mapStateToProps(state) {
  return {
    trackedData: state.TrackerReducer.trackData,
  };
}
export default connect(mapStateToProps)(TimeLineData);
