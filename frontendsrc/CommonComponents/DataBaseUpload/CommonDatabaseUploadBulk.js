import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

// var LbaseURLAddress = "http://192.168.0.20:8081";
// var APIURL = "http://192.168.0.20:8081/CriticalMaintHistory";
// var APIURLBULK = "http://192.168.0.20:8081/CriticalMaintHistoryCreateBulk";


var LbaseURLAddress = "http://127.0.0.1:8081";
var APIURL = "http://127.0.0.1:8081/CriticalMaintHistory";
var APIURLBULK = "http://127.0.0.1:8081/CriticalMaintHistoryCreateBulk";

function CommonDatabaseUploadBulk() {
  const [selectedOption, setSelectedOption] = useState("Maintenance");
  const [csvData, setCsvData] = useState([]);
  const [csvDataJSON, setCsvDataJSON] = useState([]);
  const [APIName, SetAPIName] = useState("");
  const [ResData, SetResData] = useState([]);
  const [filename, Setfilename] = useState("Maintenance");

  // Data for dropdown options
  const options = ["Maintenance", "OB Spares", "B&D Spares", "users"];

  // Event handler for selecting an option
  const handleOptionChange = (event) => {
    Setfilename(event.target.value);
    setSelectedOption(event.target.value);
  };

  switch (selectedOption) {
    case "Maintenance":
      var API = "/CriticalMaintHistory";
      APIURL = LbaseURLAddress + API;
      APIURLBULK = LbaseURLAddress + "/CriticalMaintHistoryCreateBulk";

      break;
    case "OB Spares":
      var API = "/GetSparesOBS";
      APIURL = LbaseURLAddress + API;
      APIURLBULK = LbaseURLAddress + "/GetSparesOBSCreateBulk";

      break;

    case "B&D Spares":
      var API = "/GetSparesBD";
      APIURL = LbaseURLAddress + API;
      APIURLBULK = LbaseURLAddress + "/GetSparesBDCreateBulk";
      break;

    case "users":
      var API = "/userhelp";
      APIURL = LbaseURLAddress + API;
      APIURLBULK = LbaseURLAddress + "/userhelp";

      break;
  }

  // Function to handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const text = event.target.result;
      const data = parseCSV(text);
      const dataJSON = parseCSVJSON(text);
      if (dataJSON.length > 0 && dataJSON[dataJSON.length - 1] === undefined) {
        dataJSON.pop();
        console.log(dataJSON)
      }

 

      setCsvData(data);
      setCsvDataJSON(dataJSON);
    };

    reader.readAsText(file);
  };

  // Function to parse CSV data
  const parseCSV = (text) => {
    const rows = text.split("\n");
    const data = rows.map((row) => row.split(","));
    return data;
  };

  const parseCSVJSON = (text) => {
    const rows = text.split("\n");
    const headers = rows[0].split(","); // Extract headers

    const jsonData = rows.slice(1).map((row) => {
      const rowValues = row.split(",");
      return headers.reduce((obj, header, index) => {

        if(rowValues[index]!=undefined && rowValues[index].length>0)
        {
          obj[header] = rowValues[index].replace(/\r$/, ''); // Remove '\r' at the end;
         
          //console.log("rowValues[index]",obj[header],rowValues[index].length)
          return obj;

        }
   
      }, {});
    });

    console.log(jsonData)
    return jsonData;
  };

  useEffect(() => {
    // console.log("csvDataJSON from upload", csvDataJSON);

    // console.log("csvDataJSON from Database", ResData);
  }, [csvDataJSON]);

  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );

  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        LbaseURLAddress = configDetails.project[0].ServerIP[0].NodeServerIP;
      }
    }
  }

  React.useEffect(() => {
    console.log("useEffect", APIURL, selectedOption);
    axios
      .get(APIURL)
      .then((response) => {
        if (response.data != undefined) {
          switch (selectedOption) {
            case "Maintenance":
              SetResData(response.data.MaintData);
              console.log("Response Data", response.data.MaintData);
              break;
            case "OB Spares":
              SetResData(response.data.data);
              console.log("Response Data", response.data.data);

              break;

            case "B&D Spares":
              SetResData(response.data.data);
              console.log("Response Data", response.data.data);
              break;
            case "users":
              SetResData(response.data.data);
              console.log("Response Data", response.data.data);

              break;
          }
        }
      })
      .catch((err) => {
        console.log("Default data Set Error");
      });
  }, [APIURL]);

  const downloadCSV = () => {
    // Convert JSON to CSV string
    const csvContent = convertToCSV(ResData);

    // Create a Blob containing the CSV data
    const blob = new Blob([csvContent], { type: "text/csv" });

    // Create a temporary URL for the Blob
    const url = window.URL.createObjectURL(blob);

    // Create a temporary <a> element to trigger the download
    const a = document.createElement("a");
    a.href = url;
    a.download = filename + ".csv";

    // Simulate a click on the <a> element to trigger the download
    document.body.appendChild(a);
    a.click();

    // Clean up resources
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const convertToCSV = (jsonData) => {
    if (jsonData.length === 0) return "";

    // Extract all keys from the objects in the JSON data
    const keys = Array.from(
      new Set(jsonData.flatMap((obj) => Object.keys(obj)))
    );
    
    // Create header
    const header = keys.join(",") + "\n";
    

    // Create rows
    const rows = jsonData.map((obj) => {
      return keys
        .map((key) => {
          // Handle undefined or null values gracefully
          if (obj[key] === undefined || obj[key] === null) return "";
          // Handle nested objects
          if (typeof obj[key] === "object" && obj[key] !== null)
            return JSON.stringify(obj[key]);
          // Escape quotes and special characters
          // return String(obj[key]).replace(/"/g, '""');
          return String(obj[key]).replace(/[\n,"]/g, '');
      
        })
        .join(",");
    });

    return header + rows.join("\n");
  };

  function CreateInDataBase() {
    // Function to check if keys of two objects are exactly matching
    const areKeysMatching = (obj1, obj2) => {
      const keysTemp = Object.keys(obj1);
      const keys1=keysTemp.map(key=>key.replace(/\r/g,""))
      const keys2 = Object.keys(obj2);
      // console.log(keys1)
      // console.log(keys2)

      console.log(JSON.stringify(keys1.sort()))
      console.log(JSON.stringify(keys2.sort()))
      // Sort and compare keys arrays
      return JSON.stringify(keys1.sort()) === JSON.stringify(keys2.sort());
    };

    // Check if keys of csvDataJSON and ResData are exactly matching
    console.log(csvDataJSON[0],ResData[0])
    const keysMatching = areKeysMatching(csvDataJSON[0], ResData[0]);

    // Log whether the keys are matching

    if (keysMatching == true) {
      alert("Data key matched with table keys");

      let data = {
        csvDataJSON
      };
      // this will save the data in the database
      console.log("Keys Matching: with Data", keysMatching, data);
      axios
        .post(APIURLBULK, data)
        .then((response) => {
          // console.log(response);
        })
        .then((data) => {
          // console.log(data);
          alert("Updated Sucessfully");
        })
        .catch((error) => {
          // console.log(error);
          alert(" Not Updated Sucessfully,Error");
        });
    } else {
      alert(
        "Header is not ok as per table please download record then edit carefully"
      );
    }
  }

  return (
    <>
      <Box>
        <h2 style={{ textAlign: "center", marginTop: "1rem" }}>
          Retrieve DataBase Records and Format{" "}
        </h2>
        <hr></hr>
        <center>
          <h4 style={{ textAlign: "center", marginTop: "1rem" }}>
            Select the Module from Available Option
          </h4>
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <select
              value={selectedOption}
              onChange={handleOptionChange}
              style={{ fontSize: "16px", marginBottom: "2rem" }}
            >
              {options.map((option, index) => (
                <option key={index} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
          <hr></hr>
          {selectedOption && <p>You selected: {selectedOption}</p>}
          <hr></hr>

          <div>
            <button onClick={downloadCSV} style={{ color: "green" }}>
              {" "}
              Download CSV
            </button>
          </div>
        </center>

        <h2 style={{ textAlign: "center", marginTop: "1rem" }}>
          Create Your Database Record as per Selected Option{" "}
        </h2>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <select
            value={selectedOption}
            onChange={handleOptionChange}
            style={{ fontSize: "16px", marginBottom: "2rem" }}
          >
            {options.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <center>
          <hr></hr>
          <h2>CSV Reader</h2>
          <input
            type="file"
            onChange={handleFileUpload}
            style={{ marginTop: "2rem", marginBottom: "2rem" }}
          />
          {csvData.length > 0 && (
            <>
              <hr></hr>
              <h4>CSV Data Display Area</h4>
              <div
                style={{
                  maxHeight: "300px",
                  overflow: "auto",
                  marginBottom: "3rem",
                }}
              >
                <table>
                  <tbody>
                    {csvData.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <hr></hr>
                <button onClick={CreateInDataBase} style={{ color: "green" }}>
                  {" "}
                  Create in Database
                </button>
              </div>
            </>
          )}
        </center>
      </Box>
    </>
  );
}

export default CommonDatabaseUploadBulk;
