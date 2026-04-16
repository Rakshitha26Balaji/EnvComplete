import React, { useEffect, useState } from "react";
import { AppBar, Button, Grid } from "@mui/material";
import "./Banner1.css";
import { Outlet, useNavigate } from "react-router";
import { CSVLink } from "react-csv";

import events from "./TimeLineData.json";
import CustomHeader from "../CommonComponents/Header/CustomHeader";

import CSVReader from "react-csv-reader";
import Plot from "react-plotly.js";

function TimelineFrontPage(props) {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/Time");
  };

  // Experimenting
  const fileName = "example.csv";
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);

  const headers = [
    { label: "Date", key: "date" },
    { label: "Events ", key: "event" },
  ];

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = () => {
    setLoading(true);

    setUserData(events);
    setLoading(false);

    // axios.get('https://jsonplaceholder.typicode.com/users')
    //     .then((res) => {
    //         setUserData(res.data);
    //         setLoading(false);
    //     })
    //     .catch((err) => {
    //         console.log("Error: ", err);
    //         setLoading(false);
    //     })
  };

  return (
    <>
      {/* Experimenting */}

      <CustomHeader path={props.path} />
    

      <hr></hr>
      <div className="banner">
      
        <Grid
          container
          spacing={2}
          style={{ minHeight: "100vh", maxHeight: "100%" }}
        >
          <div className="des-div">
            <Grid item xs={11} md={3} sm={2} lg={2} xl={2}>
              <h1 className="head">
                See <br /> <span className="extn">YOUR TimeLine</span>
              </h1>
              {/* <p className="para">Refresh your style with on-trend <br/>pieces from our best clothing collection</p> */}
              <button className="btn" onClick={handleClick}>
                SEE NOW
              </button>
            </Grid>
          </div>
          {/* <Grid item xs={2}></Grid> */}
          <Grid
            item
            xs={12}
            md={4}
            sm={6}
            lg={6}
            xl={6}
            style={{ paddingTop: "10%" }}
          >
            <div style={{ height: "50vh" }}>
              <img
                style={{ width: "100%", height: "100%" }}
                src="/Timeline/pic1.png"
                alt=""
              />
            </div>
          </Grid>
        </Grid>
      </div>
      {/* <Outlet /> */}
      {/* Experimenting */}
    </>
  );
}



const CsvLineChart = () => {
  const [data, setData] = useState([]);
  const [selectedHeader, setSelectedHeader] = useState("");
  const [chartData, setChartData] = useState(null);
  const [DataHeader, SetDataHeader] = useState([]);

  const handleFileLoaded = (csvData) => {
    // Extract headers from CSV data
    const headers = csvData[0];

    // console.log("CsvLineChart", headers);

    setSelectedHeader(headers[0]); // Set the first header as the default selected header

    const arrayOfObjects = csvData.slice(1).map((row) => {
      return headers.reduce((obj, header, index) => {
        obj[header] = row[index];
        return obj;
      }, {});
    });

    // console.log(arrayOfObjects);

    setData(arrayOfObjects);
    SetDataHeader(headers);
  };

  const handleHeaderChange = (e) => {
    let selectedHeader = e.target.value;

    // Update chart data based on selected header
    let updatedChartData = {
      labels: data.map((row) => row["Time"]),
      labels2: data.map((row) => row[selectedHeader]),
      datasets: [
        {
          label: selectedHeader,
          data: data.map((row) => row[selectedHeader]),
          fill: false,
          borderColor: "#8884d8",
        },
      ],
    };

    setChartData(updatedChartData);
    setSelectedHeader(selectedHeader);
  };

  // Create chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div style={{paddingBottom:"3rem" ,width:"100vw" ,height:"100vh"}}>
      <h2>CSV Line Chart</h2>
      <CSVReader onFileLoaded={handleFileLoaded} />
      {data.length > 0 && (
        <select value={selectedHeader} onChange={handleHeaderChange}>
          {DataHeader.map((header) => (
            <option key={header} value={header}>
              {header}
            </option>
          ))}
        </select>
      )}
      {chartData && <MyPlotlyChart jsonData={chartData} />}
    </div>
  );
};

const MyPlotlyChart = ({ jsonData }) => {
  const data = [
    {
      x: jsonData.labels,
      y: jsonData.labels2,
      type: "line",
    },
  ];

  const layout = {
    title: "My Plotly Chart",


  };

  return (
    <>
      <div style={{width:"100vw",alignItems:"center"}}>
        <Plot data={data} layout={layout} />
      </div>
    </>
  );
};

export default TimelineFrontPage;