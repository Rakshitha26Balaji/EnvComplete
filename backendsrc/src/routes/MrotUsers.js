// import express from "express";
import {GetUsers} from "../controllers/MrotUsers.js"
import { CreateUser,deleteUser,updateUser,SingleUserFirstTime } from "../controllers/MrotUsers.js";
// import authJwt from "../middleware/authJwt";
// export const UserRouter =express.Router();

// UserRouter.get("/users",GetUsers);
// UserRouter.post("/user",CreateUser)
// UserRouter.delete("/deleteuser",deleteUser)
// UserRouter.put("/updateuser",updateUser,)


// import authJwt from "../middleware/authJwt";
import verifySignUp from "../middleware/verifySignUp.js";
import {signin} from "../controllers/auth.controller.js";
import authJwt from "../middleware/authJwt.js";
 

export const userRouter=(app)=> {
  app.use(function(req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  app.get("/users", [authJwt.verifyToken],GetUsers);

  app.post(
    "/user",
    [authJwt.verifyToken],
    CreateUser
  );

  app.delete(
    "/deleteuser",
    [authJwt.verifyToken],
    deleteUser
  );
  

  app.put(
    "/updateuser",
    [authJwt.verifyToken],
    updateUser
  );
  app.get(
    "/userhelp",
  
    SingleUserFirstTime
  );
  


};

