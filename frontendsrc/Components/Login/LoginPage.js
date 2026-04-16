import { Divider, Typography } from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { login } from "../../Redux/Actions/authUser";

function LoginPage(props) {
  const [company, setCompany] = useState("BEL");
  const [sbu, setSbu] = useState("");
  const [subdivision, setSubdivision] = useState("");

  const companies = ["BEL", "BDL"];
  const sbus = ["SOFTWARE"];
  const subdivisions = ["MARKETING", "SALES"];

  const handleCompanyChange = (event) => setCompany(event.target.value);
  const handleSbuChange = (event) => setSbu(event.target.value);
  const handleSubdivisionChange = (event) => setSubdivision(event.target.value);

  const UserMessage = useSelector((state) => state.AuthUserReducer.UserMessage);
  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails,
  );

  var ServerIP = "http://localhost:8082/auth/";

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [Login, setlogin] = useState(false);
  var CryptoJS = require("crypto-js");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(e.target);

    const userID = e.target.userID.value;
    const password = e.target.password.value;

    const company = e.target.company.value;
    const sbu = e.target.sbu.value;
    const subdivision = e.target.subdivision.value;

    // Validate fields
    if (!company) {
      alert("Please select a company");
      return;
    }
    if (!sbu) {
      alert("Please select an SBU");
      return;
    }
    if (!subdivision) {
      alert("Please select a subdivision");
      return;
    }
    if (!userID) {
      alert("User ID is required");
      return;
    }
    if (!password) {
      alert("Password is required");
      return;
    }

    // Hardcoded login
    if (userID === "lynx@bel.co.in" && password === "lynx") {
      setlogin(true);
      props.logedIn(true);
      navigate("/Main");
      return;
    }

    // Normal login — Send company, sbu, subdivision
    dispatch(login(userID, password, ServerIP, company, sbu, subdivision))
      .then(() => navigate("/Main/MES"))
      .catch(() => {});
  };

  return (
    <div
      className="mainApp"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      <div className="rootApp">
        <div
          className="login-card"
          style={{
            width: "500px",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
            color: "white",
          }}
        >
          <img
            width="60%"
            src="./Icons/bharatelectronics.jpg"
            style={{ borderRadius: "15px" }}
          ></img>
          <Typography
            gutterBottom
            variant="h4"
            component="div"
            style={{
              color: "white",
              paddingTop: "20px",
              fontFamily: "Times New Roman",
            }}
            // sx={{ fontWeight: "bold", mb: 1,fontFamily:'Times New Roman',color:'#0d47a1' }}
          >
            MARKETING PORTAL
          </Typography>
          <Divider style={{ backgroundColor: "white", fontSize: "5px" }} />
          <form className="form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="company">Company:</label>
              <select
                name="company"
                value={company}
                onChange={handleCompanyChange}
              >
                <option value="">Select Company</option>
                {companies.map((comp) => (
                  <option key={comp} value={comp}>
                    {comp}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="sbu">SBU:</label>
              <select name="sbu" value={sbu} onChange={handleSbuChange}>
                <option value="">Select SBU</option>
                {sbus.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="subdivision">Subdivision:</label>
              <select
                name="subdivision"
                value={subdivision}
                onChange={handleSubdivisionChange}
              >
                <option value="">Select Subdivision</option>
                {subdivisions.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="userID">User ID</label>
              <input name="userID" placeholder="userID" />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input type="password" name="password" />
            </div>

            <button className="primary" style={{ width: "10rem" }}>
              Login
            </button>
          </form>

          <label className="logo" style={{ color: "red" }}>
            {UserMessage}
          </label>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

// import { Divider, Typography } from "@mui/material";
// import React, { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router";
// import { login } from "../../Redux/Actions/authUser";

// function LoginPage(props) {
//   const [company, setCompany] = useState('BEL');
//   const [sbu, setSbu] = useState('');
//   const [subdivision, setSubdivision] = useState('');
//   const [subdivisions, setSubdivisions] = useState([]); // State to hold the filtered subdivisions

//   const companies = ['BEL'];
//   const sbus = ['MILCOM', 'COMPONENTS'];

//   const subdivisionMapping = {
//     'MILCOM': ['IG STORE', 'SUB CONTRACT INSPECTION', 'MATERIAL INSPECTION','LOGBOOK','TRACEABILITY','ASSEMBLY'],
//     'COMPONENTS': ['IG STORE', 'SUB CONTRACT INSPECTION', 'MATERIAL INSPECTION','LOGBOOK','TRACEABILITY','ASSEMBLY']
//   };

//   const handleCompanyChange = (event) => setCompany(event.target.value);
//   const handleSbuChange = (event) => {
//     setSbu(event.target.value);
//     setSubdivision(''); // Clear the subdivision when SBU changes
//     setSubdivisions(subdivisionMapping[event.target.value] || []); // Update subdivisions based on SBU
//   };

//   const handleSubdivisionChange = (event) => setSubdivision(event.target.value);

//   const UserMessage = useSelector((state) => state.AuthUserReducer.UserMessage);
//   const configDetails = useSelector(state => state.MROTDataSavingReducer.configDetails);
//   var ServerIP = 'http://127.0.0.1:8082/auth/';
//   if (configDetails?.project?.[0]?.ServerIP?.[0]?.NodeServerIP) {
//     ServerIP = configDetails.project[0].ServerIP[0].NodeServerIP + "/auth/";
//   }

//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [Login, setlogin] = useState(false);
//   var CryptoJS = require("crypto-js");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const userID = e.target.userID.value;
//     const password = e.target.password.value;

//     // Validate fields
//     if (!company) {
//       alert("Please select a company");
//       return;
//     }
//     if (!sbu) {
//       alert("Please select an SBU");
//       return;
//     }
//     if (!subdivision) {
//       alert("Please select a subdivision");
//       return;
//     }
//     if (!userID) {
//       alert("User ID is required");
//       return;
//     }
//     if (!password) {
//       alert("Password is required");
//       return;
//     }

//     // Hardcoded login
//     if (userID === "lynx@bel.co.in" && password === "lynx") {
//       setlogin(true);
//       props.logedIn(true);
//       navigate("/Main/MES");
//       return;
//     }

//     // Normal login — Send company, sbu, subdivision
//     dispatch(login(userID, password, ServerIP, company, sbu, subdivision))
//       .then(() => navigate("/Main/MES"))
//       .catch(() => {});
//   };

//   return (
//     <div className="mainApp">
//       <div className="rootApp">
//         <div className="login-card">
//         <img  width='100%' src='./Icons/Bel_logo.jpg'></img>
//           <Typography
//             gutterBottom
//             variant="h3"
//             component="div"
//             style={{ color: "white", paddingTop: "20px", fontFamily: 'Times New Roman' }}
//           >
//             INDUSTRY 4.0
//           </Typography>
//           <Divider style={{ backgroundColor: "white", fontSize: "5px" }} />
//           <form className="form" onSubmit={handleSubmit}>
//             <div className="input-group">
//               <label htmlFor="company">Company:</label>
//               <select value={company} onChange={handleCompanyChange}>
//                 <option value="">Select Company</option>
//                 {companies.map((comp) => (
//                   <option key={comp} value={comp}>
//                     {comp}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div className="input-group">
//               <label htmlFor="sbu">SBU:</label>
//               <select value={sbu} onChange={handleSbuChange}>
//                 <option value="">Select SBU</option>
//                 {sbus.map((s) => (
//                   <option key={s} value={s}>
//                     {s}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div className="input-group">
//               <label htmlFor="subdivision">Subdivision:</label>
//               <select value={subdivision} onChange={handleSubdivisionChange}>
//                 <option value="">Select Subdivision</option>
//                 {subdivisions.map((sub) => (
//                   <option key={sub} value={sub}>
//                     {sub}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div className="input-group">
//               <label htmlFor="userID">User ID</label>
//               <input name="userID" placeholder="userID" />
//             </div>
//             <div className="input-group">
//               <label htmlFor="password">Password</label>
//               <input type="password" name="password" />
//             </div>
//             <button className="primary" style={{ width: '10rem' }}>Login</button>
//           </form>
//           <label className="logo" style={{ color: "red" }}>
//             {UserMessage}
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;
