// import express from "express";
import { CrmUploadFile } from "../controllers/CRMLeadController.js";
import {
  CreateTpcrForm,
  GetTpcrForm,
  CreateTpcrFormBulk,
  TpcrUploadFile,
  UpdateTpcrForm,
  DeleteTpcrForm
} from "../controllers/TpcrFormController.js";

export const TpcrFormRouter = (app) => {
  app.use(function (req, res, next) {
    console.log("req", req.body);
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("hitted TPCR Form Router");
  app.get("/getTPCRForm", GetTpcrForm);

  app.post("/getTPCRForm", CreateTpcrForm);

  app.post("/tpcrFormBulkUpload", CreateTpcrFormBulk);
  app.post("/tpcrFileUpload", TpcrUploadFile);

  app.put("/getTPCRForm", UpdateTpcrForm);

  app.delete("/getTPCRForm", DeleteTpcrForm);
};
