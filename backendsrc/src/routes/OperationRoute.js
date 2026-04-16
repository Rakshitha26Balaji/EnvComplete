// import express from "express";
import { OpenOperationWindow,CloseOperationWindow } from "../controllers/OperationController.js";

import authJwt from "../middleware/authJwt.js";
 



export const OperationRouter=(app)=> {
  app.use(function(req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });




  app.get(
    "/openoperation",
    OpenOperationWindow
  );

  app.get(
    "/closeoperation",
    CloseOperationWindow
  );

  
};

