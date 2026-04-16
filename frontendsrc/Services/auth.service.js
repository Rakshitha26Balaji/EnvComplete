// import axios from "axios";
// // import http from "../http-common";
// //const API_URL = 'http://127.0.0.1:8081/auth/'

// //const API_URL = 'http://192.168.0.150:8081/auth/'

// //const API_URL = 'http://192.168.0.20:8081/auth/'

// //var LogOutAddress='http://192.168.0.20:8081/auth/'
// var LogOutAddress = 'http://127.0.0.1:8081/auth/'


// const login = (userID, password,ServerIP) => {
  
//   LogOutAddress=ServerIP
//   return axios
//     .post(ServerIP + "signin", {
//       userID,
//       password,
//     })
//     .then((response) => {
//       //console.log(" service in auth.service.js",response.data)
//       if (response.data.accessToken) {
//         localStorage.setItem("user", JSON.stringify(response.data));
//       }
      
//       return response.data;
//     })
// };
// const logout = (userID,ServerIP) => {
//   localStorage.removeItem("user");
 
//   //console.log("UserID in logout",userID)

//   return axios
//   .post(ServerIP + "logout", {
//     userID,
//   })
//   .then((response) => {
//     //console.log(" service in auth.service.js logout",response.data);
//     // if (response.data.accessToken) {
//     //   localStorage.setItem("user", JSON.stringify(response.data));
//     // }
//     window.location.reload();
//     return response.data;
//   })


  
// };
// export default {
//   // register,
//   login,
//   logout,
// };


import axios from "axios";
// import http from "../http-common";
//const API_URL = 'http://127.0.0.1:8081/auth/'

//const API_URL = 'http://192.168.0.150:8081/auth/'

//const API_URL = 'http://192.168.0.20:8081/auth/'

//var LogOutAddress='http://192.168.0.20:8081/auth/'
var LogOutAddress = 'http://127.0.0.1:8081/auth/'


const login = (userID, password,ServerIP,company, sbu, subdivision) => {
  
  LogOutAddress=ServerIP
  return axios
    .post(ServerIP + "signin", {
      userID,
      password,
      company,
      sbu,
      subdivision
    })
    .then((response) => {
      //console.log(" service in auth.service.js",response.data)
      if (response.data.accessToken) {
        localStorage.setItem("user", JSON.stringify(response.data));
      }
      
      return response.data;
    })
};
const logout = (userID,ServerIP) => {
  localStorage.removeItem("user");
 
  //console.log("UserID in logout",userID)

  return axios
  .post(ServerIP + "logout", {
    userID,
  })
  .then((response) => {
    //console.log(" service in auth.service.js logout",response.data);
    // if (response.data.accessToken) {
    //   localStorage.setItem("user", JSON.stringify(response.data));
    // }
    window.location.reload();
    return response.data;
  })


  
};
export default {
  // register,
  login,
  logout,
};
