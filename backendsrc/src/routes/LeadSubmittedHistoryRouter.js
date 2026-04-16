import express from "express";

import {
  GetAllBudgetaryQuotationHistory,
  GetHistoryByQuotationId,
  DeleteHistoryRow,
  ClearAllHistory,
} from "../controllers/BudgetaryQuotationHistoryController.js";

export const LeadSubmittedHistoryRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("hitted CPDS Document Router");
  // Get all history
  app.get(
    "/getAllBudgetaryQuotationHistory",
    GetAllBudgetaryQuotationHistory
  );

  // Get history for specific quotationId
  app.get(
    "/getBudgetaryQuotationHistory/:quotationId",
    GetHistoryByQuotationId
  );

  // Delete one history row (optional)
  app.delete("/deleteBudgetaryQuotationHistoryRow", DeleteHistoryRow);

  // Clear all history (optional)
  app.delete("/clearBudgetaryQuotationHistory", ClearAllHistory);
};
