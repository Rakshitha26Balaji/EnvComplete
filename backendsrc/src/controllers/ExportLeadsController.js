import db from "../models/index.js";
import generateUniqLeadNo from "../services/generateLeadNo.js";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";
const ExportLeadsModel = db.ExportLeadsModel;
const ExportLeadsHistoryModel = db.ExportLeadsHistoryModel;

export const CreateExportLeadsBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log("CreateExportLeadsBulk service Bulk called", BulkData);
    const { OperatorId, OperatorName } = req.body;

    const insertedRecords = await ExportLeadsModel.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      ExportLeadsHistoryModel,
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
        "Error CreateExportLeadsBulk: Duplicate key value violates unique constraint"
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
      console.error("Error CreateExportLeadsBulk :", error);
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

export const GetExportLeads = (request, response) => {
  ExportLeadsModel.findAll({
    raw: true,
  })
    .then((data) => {
      console.log("ExportLeadsModel Data", data);
      response.json({ data });
    })
    .catch((err) => {
      console.log(err); //read from CSV

      response.json({ data: "No data found for GetExportLeads" });
    });
};

export const CreateExportLeads = async (req, res) => {
  try {
    const ExportLeadData = {
      tenderName: req.body.tenderName,
      tenderReferenceNo: req.body.tenderName,
      customerName: req.body.customerName,
      customerAddress: req.body.customerAddress,
      tenderType: req.body.tenderType,
      documentType: req.body.documentType,
      leadOwner: req.body.leadOwner,
      defenceOrNonDefence: req.body.defenceOrNonDefence,
      businessDomain: req.body.businessDomain,
      businessDomain: req.body.businessDomain,
      segment: req.body.segment,
      project: req.body.project,
      valueOfEMD: req.body.valueOfEMD,
      estimatedValueInCrWithoutGST: req.body.estimatedValueInCrWithoutGST,
      submittedValueInCrWithoutGST: req.body.submittedValueInCrWithoutGST,
      tenderDated: req.body.tenderDated,
      lastDateOfSub: req.body.lastDateOfSub,
      soleOrConsortium: req.body.soleOrConsortium,
      prebidMeetingDateTime: req.body.prebidMeetingDateTime,
      competitorsInfo: req.body.competitorsInfo,
      wonLostParticipated: req.body.wonLostParticipated,
      openClosed: req.body.openClosed,
      orderWonValueInCrWithoutGST: req.body.orderWonValueInCrWithoutGST,
      presentStatus: req.body.presentStatus,
      reasonForLossingOpp: req.body.reasonForLossingOpp,
      corrigendumsDateFile: req.body.corrigendumsDateFile,
      OperatorId: req.body.OperatorId,
      OperatorName: req.body.OperatorName,
      OperatorRole: req.body.OperatorRole,
      OperatorSBU: req.body.OperatorSBU,
    };

    const newLeadReferenceNo = await generateUniqLeadNo(ExportLeadsModel,"BEL", "BG", "SW", "EXP");
    const data = await ExportLeadsModel.create({...ExportLeadData, leadReferenceNo:newLeadReferenceNo});


    // Log to history
    await logHistory(
      ExportLeadsHistoryModel,
      data.id,
      "ADDED",
      ExportLeadData.OperatorId,
      ExportLeadData.OperatorName,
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
        err.message || "Some error occurred while Create Export lead Data.",
      error: err,
    });
  }
};

export const UpdateExportLead = async (req, res) => {
  try {
    console.log("req.body from UpdateExportlead : ", req.body);

    const id = req.body["id"];

    // Validate that id is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Export lead ID is required",
        error: {},
      });
    }

    const exportLead = await ExportLeadsModel.findByPk(id);

    if (!exportLead) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `Export lead with ID ${id} not found and is not valid`,
      });
    }

    // Store old data before update
    const previousData = exportLead.toJSON();
    console.log(" previousData by primaryKey : ", previousData);

    const queryData = req.body;
    console.log("queryData TO UPDATE : ", queryData);

    const updatedExportLead = await exportLead.update(queryData);

    // Log to history with old and new data
    await logHistory(
      ExportLeadsHistoryModel,
      id,
      "UPDATED",
      queryData.OperatorId,
      queryData.OperatorName,
      previousData,
      updatedExportLead.toJSON()
    );

    res.status(200).json({
      success: true,
      data: updatedExportLead,
      message: "Export lead updated successfully",
      error: {},
    });
  } catch (error) {
    console.error("Error updating budgetary quotation:", error);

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
      message: "Error updating budgetary quotation",
      error: error.message,
    });
  }
};

export const DeleteExportLead = async (req, res) => {
  try {
    const id = req.body.id;

    if (!id) {
      return res.status(400).json({
        success: false,
        data: [],
        message: "Export lead ID is required",
        error: {},
      });
    }

    const exportLead = await ExportLeadsModel.findByPk(id);

    if (!exportLead) {
      return res.status(404).json({
        success: false,
        data: [],
        message: `Export lead with ID ${id} not found`,
        error: {},
      });
    }

    const recordData = exportLead.toJSON();

    // Log to history before delete
    await logHistory(
      ExportLeadsHistoryModel,
      id,
      "DELETED",
      exportLead.OperatorId,
      exportLead.OperatorName,
      recordData,
      null
    );

    await exportLead.destroy();

    res.status(200).json({
      success: true,
      data: [],
      message: "Export lead deleted successfully",
      error: {},
    });
  } catch (error) {
    console.error("Error deleting budgetary quotation:", error);

    res.status(500).json({
      success: false,
      data: null,
      message: "Error deleting budgetary quotation",
      error: error.message,
    });
  }
};

export const GetExportLeadsFilters = async (req, res) => {
  try {
    // 1. Get Distinct Tender Type options
    const typeData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("tenderType")),
          "colValue",
        ],
      ],
      raw: true,
    });

    const defenceData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("defenceOrNonDefence")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // 2. Get Distinct Status options
    const statusData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("presentStatus")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Doc Type options
    const docData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("documentType")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Domain Type options
    const domainData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("businessDomain")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Open/Closed Type options
    const openData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("openClosed")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Won/Lost Type options
    const wonLostData = await ExportLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("wonLostParticipated")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // 3. Extract values and remove nulls/undefined
    const type = typeData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    const status = statusData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    const defence = defenceData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    const doc = docData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    const domain = domainData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    const open = openData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    const wonLost = wonLostData
      .map((item) => item.colValue)
      .filter((v) => v !== null && v !== undefined && v !== "");

    // 4. Return the data
    res.status(200).json({
      success: true,
      data: {
        type: type,
        status: status,
        defence: defence,
        doc:doc,
        domain: domain,
        open: open,
        wonLost: wonLost,
      },
    });
  } catch (error) {
    console.error("Filter Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch filters",
      error: error.message,
    });
  }
};
