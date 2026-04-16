// import express from "express";
import {
  GetOrderReceivedData,
  CreateGetOrderReceivedData,
  OrderUploadFile,
  CreateMarketingOrderReceivedDomExpBulk,
  UpdateOrderReceived,
  DeleteOrderReceived
} from "../controllers/MarketingOrderReceivedDomExpController.js";

export const MarketingOrderReceivedDomExpRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("hitted");
  app.get("/getOrderReceived", GetOrderReceivedData);

  app.post("/getOrderReceived", CreateGetOrderReceivedData);

  app.post("/orderFileUpload", OrderUploadFile);

  app.post("/orderReceivedBulkUpload", CreateMarketingOrderReceivedDomExpBulk);

  app.put("/getOrderReceived", UpdateOrderReceived);
 

  app.delete("/getOrderReceived", DeleteOrderReceived);
};
