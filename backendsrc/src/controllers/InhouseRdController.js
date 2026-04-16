import db from "../models/index.js";
import path from "path";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";


const InHouseRDModel = db.InHouseRDModel;
const InHouseRdHistoryModel = db.InHouseRdHistoryModel;
export const CreateInHouseRDBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log(
      "CreateLostFormBulk service Bulk called",
      BulkData
    );
    const { OperatorId, OperatorName } = req.body;
    const insertedRecords = await InHouseRDModel.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      InHouseRdHistoryModel,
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
        "Error CreateInHouseRDBulk: Duplicate key value violates unique constraint"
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
      console.error("Error CreateInHouseRDBulk :", error);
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


export const GetInHouseRDData = (request, response) => {
  InHouseRDModel.findAll({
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
      message: "No data found for GetInHouseRDData",
      error: err,
    });
  });
};

export const CreateInHouseRD =async (req, res) => {

try{

  const InHouseRDModelEx = {
    projectName: req.body.projectName,
    teamMembers: req.body.teamMembers,
    dateOfInitiation: req.body.dateOfInitiation,
    dateOfCompletion: req.body.dateOfCompletion,
    description: req.body.description,
    projectValue: req.body.projectValue,
    //submittedAt: req.body.submittedAt,
    OperatorId: req.body.OperatorId,
    OperatorName: req.body.OperatorName,
    OperatorRole: req.body.OperatorRole,
    OperatorSBU: req.body.OperatorSBU,

  };

  const data = await InHouseRDModel.create(InHouseRDModelEx);

    // Log to history
    await logHistory(
      InHouseRdHistoryModel,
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

export const UpdateInHouseRD = async(req, res) => {
  try {
    console.log("req.body from UpdateInHouseRD : ", req.body);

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

    const inHouseRd = await InHouseRDModel.findByPk(id);

    if (!inHouseRd) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Quotation with ID ${id} not found and is not valid`,
      });
    }

    // Store old data before update
    const previousData = inHouseRd.toJSON();
    console.log(" previousData by primaryKey : ", previousData);

    const queryData = req.body;
    console.log("queryData TO UPDATE : ", queryData);

    const updatedQuotation = await inHouseRd.update(queryData);

    // Log to history with old and new data
    await logHistory(
      InHouseRdHistoryModel,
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
    console.error("Error updating InHouse R&D data:", error);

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

export const DeleteInHouseRD = async(req, res) => {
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

    const inHouseRd = await InHouseRDModel.findByPk(id);

    if (!inHouseRd) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Quotation with ID ${id} not found`
      });
    }

    const recordData = inHouseRd.toJSON();

    // Log to history before delete
    await logHistory(
      InHouseRdHistoryModel,
      id,
      "DELETED",
      inHouseRd.OperatorId,
      inHouseRd.OperatorName,
      recordData,
      null
    );

    await inHouseRd.destroy();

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
