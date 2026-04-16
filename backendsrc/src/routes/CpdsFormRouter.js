// import express from "express";
import {
    CreateCpdsForm,
    CreateCpdsBulkUpload,
    GetCpdsForm,
    CpdsUploadFile,
    UpdateCpdsForm,
    DeleteCpdsForm,
  } from "../controllers/CpdsFormController.js";
  
  export const CpdsFormRouter = (app) => {
    app.use(function (req, res, next) {
      //console.log("req",req.body)
      res.header(
        "Access-Control-Allow-Headers",
        "x-access-token, Origin, Content-Type, Accept"
      );
      next();
    });
    console.log("hitted CpdsFormRouter");
  
    app.get("/getCpdsForm", GetCpdsForm);
  
    app.post("/getCpdsForm", CreateCpdsForm);
    app.post("/cpdsFileUpload", CpdsUploadFile);
  
    app.post("/cpdsFormBulkUpload", CreateCpdsBulkUpload);

    app.put("/getCpdsForm", UpdateCpdsForm);

    app.delete("/getCpdsForm", DeleteCpdsForm);
  };
  