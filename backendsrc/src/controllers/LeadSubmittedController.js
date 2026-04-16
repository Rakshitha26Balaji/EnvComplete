import db from "../models/index.js";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";
const LeadSubmittedModel = db.LeadSubmittedModel;
const LeadSubmittedHistoryModel = db.LeadSubmittedHistoryModel;

export const CreateLeadSubmittedBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    const { OperatorId, OperatorName } = req.body;
    console.log("CreateLeadSubmittedBulk service Bulk called", BulkData);

    const insertedRecords = await LeadSubmittedModel.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      LeadSubmittedHistoryModel,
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
      console.error(
        "Error CreateLeadSubmittedBulk: Duplicate key value violates unique constraint"
      );
      res.status(400).json({
        success: false,
        data: [],
        message: "Duplicate key value violates unique constraint",
        error: error,
      });
    } else {
      console.error("Error CreateLeadSubmittedBulk :", error);
      res.status(500).json({
        success: false,
        data: [],
        message: "An error occurred",
        error: error,
      });
    }
  }
};

export const GetLeadSubmitted = (request, response) => {
  LeadSubmittedModel.findAll({
    raw: true,
  })
    .then((data) => {
      // console.log("MarketingOrderReceivedDomExp Data", data);
      response.json({ data });
    })
    .catch((err) => {
      console.log(err); //read from CSV

      response.json({ data: "No data found for GetLeadSubmitted" });
    });
};

export const CreateLeadSubmitted = async (req, res) => {
  try {
    const LeadSubmittedModelEx = {
      tenderName: req.body.tenderName,
      customerName: req.body.customerName,
      customerAddress: req.body.customerAddress,
      tenderDate: req.body.tenderDate,
      bidOwner: req.body.bidOwner,
      rfpReceivedOn: req.body.rfpReceivedOn,
      valueEMDInCrore: req.body.valueEMDInCrore,
      rfpDueDate: req.body.rfpDueDate,
      dmktgInPrincipalApprovalRxdOn: req.body.dmktgInPrincipalApprovalRxdOn,
      sellingPriceApprovalInitiatedOn: req.body.sellingPriceApprovalInitiatedOn,
      bidSubmittedOn: req.body.bidSubmittedOn,
      approvalSBUFinanceOn: req.body.approvalSBUFinanceOn,
      approvalGMOn: req.body.approvalGMOn,
      sentToFinanceGMDmktgApprovalRxdOn:
        req.body.sentToFinanceGMDmktgApprovalRxdOn,
      dmktgApprovalRxdOn: req.body.dmktgApprovalRxdOn,
      tenderReferenceNo: req.body.tenderReferenceNo,
      tenderType: req.body.tenderType,
      website: req.body.website,
      presentStatus: req.body.presentStatus,
      competitorsInfo: req.body.competitorsInfo,
      participatedWithPartner: req.body.participatedWithPartner,
      OperatorId: req.body.OperatorId,
      OperatorName: req.body.OperatorName,
      OperatorRole: req.body.OperatorRole,
      OperatorSBU: req.body.OperatorSBU,
    };

    const data = await LeadSubmittedModel.create(LeadSubmittedModelEx);

    console.log(" data id of lead submitted : ", data.id);
    // Log to history
    await logHistory(
      LeadSubmittedHistoryModel,
      data.id,
      "ADDED",
      req.body.OperatorId,
      req.body.OperatorName,
      null,
      data.toJSON()
    );

    console.log("Success");
    res.status(201).json({
      success: true,
      data: data,
      message: "Lead Submitted created successfully",
    });
  } catch (err) {
    console.log("Error while saving", err);
    res.status(500).send({
      success: false,
      data: [],
      message:
        err.message || "Some error occurred while Create Lead Submitted Data.",
    });
  }
};

export const UpdateLeadSubmitted = async (req, res) => {
  try {
    console.log("req.body from UpdateLeadSubmitted : ", req.body);

    const id = req.body["id"];

    // Validate that id is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Lead ID is required",
        error: {},
      });
    }

    const quotation = await LeadSubmittedModel.findByPk(id);

    if (!quotation) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Lead with ID ${id} not found`,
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
      LeadSubmittedHistoryModel,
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
      message: "Lead Submitted updated successfully",
      error: {},
    });
  } catch (error) {
    console.error("Error updating lead submission:", error);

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
      message: "Error updating lead submission",
      error: error.message,
    });
  }
};

export const DeleteLeadSubmitted = async (req, res) => {
  try {
    const leadId = req.body.id;
    console.log(" req.body.id : ", req.body.id);

    if (!leadId) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Lead ID is required",
      });
    }
    // console.log("recordData----------------------------");
    if (isNaN(leadId)) {
      // Handle the case where the input is not a valid number
      console.error("Invalid ID provided");
      return res.status(400).send("Invalid ID");
    }
    const lead = await LeadSubmittedModel.findByPk(req.body.id);
    console.log("recordData----------------------------", lead);

    if (!lead) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Lead with ID ${leadId} not found`,
      });
    }

    console.log(
      "recordData----------------------------------------------------- : "
    );
    const recordData = lead.toJSON();

    await lead.destroy();

    // Log to history before delete
    await logHistory(
      LeadSubmittedHistoryModel,
      leadId,
      "DELETED",
      lead.OperatorId,
      lead.OperatorName,
      recordData,
      null
    );

    res.status(200).json({
      success: true,
      data: [],
      message: " Lead deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting Lead Submitted:", error);

    res.status(500).json({
      success: false,
      data: [],
      message: "Error deleting Lead Submitted",
      error: error.message,
    });
  }
};

export const GetLeadSubmittedFilters = async (req, res) => {
  try {
    // 1. Get Distinct Defence/Civil options
    const typeData = await LeadSubmittedModel.findAll({
      attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('tenderType')), 'colValue']],
      raw: true
    });

    // 2. Get Distinct Status options
    const statusData = await LeadSubmittedModel.findAll({
      attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('presentStatus')), 'colValue']],
      raw: true
    });

    // 3. Extract values and remove nulls/undefined
    const type = typeData
      .map(item => item.colValue)
      .filter(v => v !== null && v !== undefined && v !== "");

    const status = statusData
      .map(item => item.colValue)
      .filter(v => v !== null && v !== undefined && v !== "");

    // 4. Return the data
    res.status(200).json({
      success: true,
      data: { 
        type: type, 
        status: status 
      }
    });
  } catch (error) {
    console.error("Filter Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch filters",
      error: error.message 
    });
  }
};
