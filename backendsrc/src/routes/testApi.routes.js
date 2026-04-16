// import express from "express";
import { testApiFunction } from "../controllers/TestApiController.js";


export const TestApiRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("BudgetaryQuotationRouter hitted");
  app.get("/api/test/leadReferenceNo", testApiFunction);
  // app.post("/getBudgetaryQuotation", CreateBudgetaryQuotation);
  // app.post("/bqbulkUpload", CreateBudgetaryQuotationBulk);
  // app.get("/getBudgetaryQuotation/downloadFile", DownloadFile);
  // app.get("/getBudgetaryQuotationFilters", GetBudgetaryQuotationFilters);
};
