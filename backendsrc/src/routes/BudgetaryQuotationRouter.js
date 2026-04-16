// import express from "express";
import {
  CreateBudgetaryQuotation,
  GetBudgetaryQuotation,
  CreateBudgetaryQuotationBulk,
  UploadFile,
  UpdateBudgetaryQuotation,
  DeleteBudgetaryQuotation,
  DownloadFile,
  GetBudgetaryQuotationFilters,
  // GetBQByReference,
} from "../controllers/BudgetaryQuotationController.js";

export const BudgetaryQuotationRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("BudgetaryQuotationRouter hitted");
  app.get("/getBudgetaryQuotation", GetBudgetaryQuotation);
  app.post("/getBudgetaryQuotation", CreateBudgetaryQuotation);
  app.post("/bqbulkUpload", CreateBudgetaryQuotationBulk);
  app.post("/fileUpload", UploadFile);
  app.put("/getBudgetaryQuotation", UpdateBudgetaryQuotation);
  app.delete("/getBudgetaryQuotation", DeleteBudgetaryQuotation);
  app.get("/getBudgetaryQuotation/downloadFile", DownloadFile);
  app.get("/getBudgetaryQuotationFilters", GetBudgetaryQuotationFilters);
  // app.get("/getBudgetaryQuotationReference", GetBQByReference);
};