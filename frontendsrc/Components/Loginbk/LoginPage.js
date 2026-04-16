import { Divider, Typography } from "@mui/material";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

import { login } from "../../Redux/Actions/authUser";

function LoginPage(props) {
  const UserMessage = useSelector((state) => state.AuthUserReducer.UserMessage);

  const configDetails = useSelector(
    (state) => state.MROTDataSavingReducer.configDetails
  );
  //var ServerIP = 'http://192.168.0.20:8081/auth/'

  var ServerIP = "http://127.0.0.1:8082/auth/";
  if (configDetails != undefined) {
    if (configDetails.project[0].ServerIP != undefined) {
      if (configDetails.project[0].ServerIP[0].NodeServerIP != undefined) {
        ServerIP = configDetails.project[0].ServerIP[0].NodeServerIP + "/auth/";
      }
    }
  }

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [Login, setlogin] = useState(false);
  var CryptoJS = require("crypto-js");

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e.target.userID.value);

    if (!e.target.userID.value) {
      alert("User ID is required");
    } else if (!e.target.userID.value) {
      alert("Valid User ID is required");
    } else if (!e.target.password.value) {
      alert("Password is required");
    } else if (
      e.target.userID.value === "lynx@bel.co.in" &&
      e.target.password.value === "lynx"
    ) {
      setlogin(true);
      //   alert("Successfully logged in");
      // {
      //   props.logedIn(true);
      // }
      {
        props.logedIn(true);
      }
      navigate("/Main");
      e.target.userID.value = "";
      e.target.password.value = "";
    }
    //  else {
    //   setlogin(false);
    //   alert("Wrong email or password combination");
    // }
    else {
      // var cipherpassword = CryptoJS.AES.encrypt(JSON.stringify(e.target.password.value), config.secret).toString();
      if (true) {
        dispatch(
          login(e.target.userID.value, e.target.password.value, ServerIP)
        )
          .then((res) => {
            // props.history.push("/profile");

            navigate("/Main");
            // window.location.reload();
          })
          .catch((err) => {
            // console.log("Error while Logged in");
            // console.log("Error while Logged in", err);
            // setLoading(false);
          });
      } else {
        // setLoading(false);
      }
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    // navigate('/Main');
    alert("Goes to registration page");
  };

  return (
    <div className="mainApp">
      <div className="rootApp">
        <div className="App">
          <Typography
            gutterBottom
            variant="h3"
            component="div"
            style={{ color: "#ac1717", paddingTop: "20px" }}
          >
            BEL-MARKETING-PORTAL
          </Typography>
          <Divider style={{ backgroundColor: "red", fontSize: "5px" }} />
          <form className="form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="userID">User ID</label>
              <input
                // type="email"
                name="userID"
                placeholder="userID"
              />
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
          <br></br>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
