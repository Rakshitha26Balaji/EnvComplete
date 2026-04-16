// import verifySignUp from "../middleware/verifySignUp.js";
// import {signin,logout} from "../controllers/auth.controller.js";
// console.log("auth")
//  export const authRoutes=(app)=> {
//   app.use(function(req, res, next) {
//     //console.log("req",req.body)
//     res.header(
//       "Access-Control-Allow-Headers",
//       "x-access-token, Origin, Content-Type, Accept"
//     );
//     next();
//   });


//   app.post("/auth/logout",logout)
//   app.post("/auth/signin",signin);   //This we are using for Sign in for MROT
// };

// import verifySignUp from "../middleware/verifySignUp.js";
// import {signin,logout} from "../controllers/auth.controller.js";
// console.log("auth")
//  export const authRoutes=(app)=> {
//   app.use(function(req, res, next) {
//     //console.log("req",req.body)
//     res.header(
//       "Access-Control-Allow-Headers",
//       "x-access-token, Origin, Content-Type, Accept"
//     );
//     next();
//   });


//   app.post("/auth/logout",logout)
//   app.post("/auth/signin",signin);   //This we are using for Sign in for MROT
// };

import verifySignUp from "../middleware/verifySignUp.js";
import {signin,logout} from "../controllers/auth.controller.js";
console.log("auth")
 export const authRoutes=(app)=> {
  app.use(function(req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });


  app.post("/auth/logout",logout)
  app.post("/auth/signin",signin);   //This we are using for Sign in for MROT
};

