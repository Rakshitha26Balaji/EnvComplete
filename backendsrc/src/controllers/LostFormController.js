import db from "../models/index.js";
import fs from "fs";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";

const LostFormModel = db.LostFormModel;
const LostLeadHistoryModel = db.LostLeadHistoryModel;


export const CreateLostFormBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log(
      "CreateLostFormBulk service Bulk called",
      BulkData
    );
    const { OperatorId, OperatorName } = req.body;
    const insertedRecords = await LostFormModel.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      LostLeadHistoryModel,
      insertedRecords,
      OperatorId,
      OperatorName
    );

    res.status(200).json({
      success: true,
      data: insertedRecords,
      message: "All records inserted successfully",
      error: {},
    });
  } catch (error) {
    console.error("Error has encountered...");
    if (error.name === "SequelizeUniqueConstraintError") {
      // Handle unique constraint violation error
      console.error(
        "Error CreateMarketingOrderReceivedDomExpBulk: Duplicate key value violates unique constraint"
      );
      // Return appropriate error response to client
      res.status(400).json({
        success: false,
        data: [],
        message: "Duplicate key value violates unique constraint",
        error: error,
      });
    } else {
      // Handle other errors
      console.error("Error CreateMarketingOrderReceivedDomExpBulk :", error);
      // Return appropriate error response to client
      res.status(500).json({
        success: false,
        data: [],
        message: "An error occurred",
        error: error,
      });
    }
  }
};

export const GetLostForm = (request, response) => {
  LostFormModel.findAll({
    raw: true,
  })
  .then((data) => {
    // console.log("MarketingOrderReceivedDomExp Data", data);
    response.status(200).json({
      success: false,
      data: data,
      message: "data is successfully matched",
      error: {},
    });
  })
  .catch((err) => {
    console.log(err); //read from CSV
    response.status(500).json({
      success: false,
      data: [],
      message: "No data found for GetLostLead",
      error: err,
    });
  });
};

export const CreateLostForm = async(req, res) => {

  console.log("data received by lost controller req: ", req)
  try {
  const LostFormModelEx = {
    tenderName: req.body.tenderName,
    tenderReferenceNo: req.body.tenderReferenceNo,
    customerName: req.body.customerName,
    customerAddress: req.body.customerAddress,
    tenderType: req.body.tenderType,
    documentType: req.body.documentType,
    valueInCrWithoutGST: req.body.valueInCrWithoutGST,

    valueInCrWithGST: req.body.valueInCrWithGST,
    reasonForLossing: req.body.reasonForLossing,
    yearWeLost: req.body.yearWeLost,
    partners: req.body.partners,
    competitors: req.body.competitors,
    competitorstechnicalScore: req.body.competitorstechnicalScore,
    competitorsquotedPrice: req.body.competitorsquotedPrice,
    beltechnicalScore: req.body.beltechnicalScore,
    belquotedPrice: req.body.belquotedPrice,
    //   competitors: "",
    //   competitorstechnicalScore: "",
    //   competitorsquotedPrice: "",
    //   beltechnicalScore: "",
    //   belquotedPrice: "",

    // submittedAt: req.body.submittedAt,
    // // new fields
    OperatorId: req.body.OperatorId,
    OperatorName: req.body.OperatorName,
    OperatorRole: req.body.OperatorRole,
    OperatorSBU: req.body.OperatorSBU,
  };

  const data = await LostFormModel.create(LostFormModelEx);

    // Log to history
    await logHistory(
      LostLeadHistoryModel,
      data.id,
      "ADDED",
      req.body.OperatorId,
      req.body.OperatorName,
      null,
      data.toJSON()
    );

    console.log("Success");
    res.status(200).json({
      success: true,
      data: data,
      message: "The Record inserted successfully",
      error: {},
    });
  } catch (err) {
    console.log("Error while saving", err);
    res.status(500).send({
      success: false,
      data: [],
      message:
        err.message ||
        "Some error occurred while Create Budgetary Quotation Data.",
      error: err,
    });
  }

  // console.log(" UploadPdfFile into Harddisk");
};

export const UpdateLostForm = async(req, res) => {
  console.log("req.body for  : ", req.body);

  try {
    console.log("req.body from UpdateBudgetaryQuotation : ", req.body);

    const id = req.body["id"];

    // Validate that id is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Quotation ID is required",
        error: {},
      });
    }

    const quotation = await LostFormModel.findByPk(id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Quotation with ID ${id} not found and is not valid`,
      });
    }

    // Store old data before update
    const previousData = quotation.toJSON();
    console.log(" previousData by primaryKey : ", previousData);

    const queryData = req.body;
    console.log("queryData TO UPDATE : ", queryData);

    const updatedQuotation = await quotation.update(queryData);

    // Log to history with old and new data
    await logHistory(
      LostLeadHistoryModel,
      id,
      "UPDATED",
      queryData.OperatorId,
      queryData.OperatorName,
      previousData,
      updatedQuotation.toJSON()
    );

    res.status(200).json({
      success: true,
      data: updatedQuotation,
      message: "Lost Lead updated successfully",
      error: {}
    });
  } catch (error) {
    console.error("Error updating lost lead:", error);

    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Reference number already exists",
        error: error.message,
      });
    }

    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Validation error",
        error: error.errors.map((e) => e.message),
      });
    }

    res.status(500).json({
      success: false,
      data: null,
      message: "Error updating lost lead",
      error: error.message,
    });
  }
};


export const DeleteLostForm= async(req, res) => {

  const id = req.body["id"];

  try {
    const id = req.body["id"];

    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Quotation ID is required"
      });
    }

    const quotation = await LostFormModel.findByPk(id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Quotation with ID ${id} not found`
      });
    }

    const recordData = quotation.toJSON();

    // Log to history before delete
    await logHistory(
      LostLeadHistoryModel,
      id,
      "DELETED",
      quotation.OperatorId,
      quotation.OperatorName,
      recordData,
      null
    );

    await quotation.destroy();

    res.status(200).json({
      success: true,
      data: null,
      message: "Lost Lead deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting lost lead:", error);

    res.status(500).json({
      success: false,
      data: null,
      message: "Error deleting lost lead",
      error: error.message
    });
  }

};

