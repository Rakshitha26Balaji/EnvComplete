import db from "../models/index.js";
const CRMLeadsModel = db.CRMLeadsModel;
const CRMLeadHistoryModel = db.CRMLeadHistoryModel;
import { logHistory, logBulkHistory } from "../services/historyService.js";
import multer from "multer";
import path from "path";
import generateUniqLeadNo from "../services/generateLeadNo.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    // cb(null, Date.now() + '-' + file.originalname)
    cb(null, file.originalname);
  },
});

// MULTER INSTANCE
const upload = multer({
  storage: storage,
  limits: { fileSize: 1000 * 1024 * 1024 }, // 1000 MB
});

export const CreateCRMLeadsBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log("CreateCRMLeadsBulk service Bulk called", BulkData);

    const { OperatorId, OperatorName } = req.body;
    const insertedRecords = await CRMLeadsModel.bulkCreate(BulkData, {
      validate: true,
    });

    // // Log bulk history
    // await logBulkHistory(
    //   CRMLeadHistoryModel,
    //   insertedRecords,
    //   OperatorId,
    //   OperatorName,
    // );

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
        "Error CreateCRMLeadsBulk: Duplicate key value violates unique constraint",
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
      console.error("Error CreateCRMLeadsBulk :", error);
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

export const GetCRMLeads = (request, response) => {
  CRMLeadsModel.findAll({
    raw: true,
  })
    .then((data) => {
      console.log("CRMLeadsModel Data", data);
      response.status(200).json({
        success: true,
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
        message: "No data found for GetBudgetaryQuotation",
        error: err,
      });
    });
};

export const CreateCRMLeads = async (req, res) => {
  try {
    const newLeadReferenceNo = await generateUniqLeadNo(
      CRMLeadsModel,
      "BEL",
      "BG",
      "SW",
      "CRM",
    );
    console.log("req body create of crm controller : ", req.body);
    const data = await CRMLeadsModel.create({
      ...req.body,
      leadReferenceNo: newLeadReferenceNo,
    });

    // // Log to history
    // await logHistory(
    //   CRMLeadHistoryModel,
    //   data.id,
    //   "ADDED",
    //   req.body.OperatorId,
    //   req.body.OperatorName,
    //   null,
    //   data.toJSON(),
    // );

    console.log("Success");
    res.status(200).json({
      success: true,
      data: data,
      message: "The Record inserted successfully",
      error: {},
    });
  } catch (err) {
    console.log("Error while saving CreateCRMLeads : ", err);
    res.status(500).send({
      success: false,
      data: [],
      message: err.message || "Some error occurred while CreateCRMLeads Data.",
      error: err,
    });
  }
};

// export const CreateCRMLeads = (req, res) => {
//   const CRMLeadsModelEx = {
//     leadID: req.body.leadID,
//     issueDate: req.body.issueDate,
//     tenderName: req.body.tenderName,
//     organisation: req.body.organisation,
//     documentType: req.body.documentType,
//     tenderType: req.body.tenderType,

//     emdInCrore: req.body.emdInCrore,
//     approxTenderValueCrore: req.body.approxTenderValueCrore,
//     lastDateSubmission: req.body.lastDateSubmission,
//     preBidDate: req.body.preBidDate,
//     teamAssigned: req.body.teamAssigned,
//     remarks: req.body.remarks,
//     corrigendumInfo: req.body.corrigendumInfo,
//     FileName: req.body.fileName,
//     FilePath: req.body.filePath,
//     HardDiskFileName: req.body.hardDiskFileName,
//     // submittedAt: req.body.submittedAt,
//     // // new fields
//     OperatorId: req.body.OperatorId,
//     OperatorName: req.body.OperatorName,
//     OperatorRole: req.body.OperatorRole,
//     OperatorSBU: req.body.OperatorSBU,

//     // leadID: '',
//     //   issueDate: '',
//     //   tenderName: '',
//     //   organisation: '',
//     //   documentType: '',
//     //   tenderType: '',
//     //   emdInCrore: '',
//     //   approxTenderValueCrore: '',
//     //   lastDateSubmission: '',
//     //   preBidDate: '',
//     //   teamAssigned: '',
//     //   remarks: '',
//     //   corrigendumInfo: ''
//   };

//   CRMLeadsModel.create(CRMLeadsModelEx)
//     .then((data) => {
//       // res.send(data);
//       console.log("Success");
//       res.send(data);
//     })
//     .catch((err) => {
//       console.log("Error while saving", err);
//       res.status(500).send({
//         message:
//           err.message ||
//           "Some error occurred while Create Budgetary Quotation Data.",
//       });
//     });

//   // console.log(" UploadPdfFile into Harddisk");
// };

// export const UpdateCRMLead = async (req, res) => {
//   try {
//     const { id, ...updateData } = req.body;
//     const { OperatorId, OperatorName } = req.body; // These must exist in req.body
//     console.log("ID:", id);
//     const record = await CRMLeadsModel.findByPk(id);
//     if (!record) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Record not found" });
//     }

//     const previousData = record.toJSON();
//     await record.update(updateData);

//     // This service fails if OperatorId/OperatorName are null or undefined
//     await logHistory(
//       CRMLeadHistoryModel,
//       id,
//       "UPDATED",
//       OperatorId || "SYSTEM",
//       OperatorName || "SYSTEM",
//       previousData,
//       record.toJSON(),
//     );

//     res
//       .status(200)
//       .json({ success: true, message: "Record updated successfully" });
//   } catch (error) {
//     // LOG THE ACTUAL ERROR TO YOUR NODE TERMINAL
//     console.error("Internal Server Error Details:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message, // This sends the specific DB error back to your browser
//       errorType: error.name,
//     });
//   }
// };

export const UpdateCRMLead = async (req, res) => {
  try {
    console.log("req.body from UpdateCRMLead : ", req.body);

    const id = req.body["id"];

    // Validate that id is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "CRM Lead ID is required",
        error: {},
      });
    }

    const crmLead = await CRMLeadsModel.findByPk(id);

    if (!crmLead) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `CRM Lead with ID ${id} not found and is not valid`,
      });
    }

    // Store old data before update
    const previousData = crmLead.toJSON();
    console.log(" previousData by primaryKey : ", previousData);

    const queryData = req.body;
    console.log("queryData TO UPDATE : ", queryData);

    const updatedCRMLead = await crmLead.update(queryData);

    // Log to history with old and new data
    // await logHistory(
    //   CRMLeadHistoryModel,
    //   id,
    //   "UPDATED",
    //   queryData.OperatorId,
    //   queryData.OperatorName,
    //   previousData,
    //   updatedCRMLead.toJSON()
    // );

    res.status(200).json({
      success: true,
      data: updatedCRMLead,
      message: "CRM Lead updated successfully",
      error: {},
    });
  } catch (error) {
    console.error("Error updating Domestic Lead:", error);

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
      message: "Error updating CRM Lead",
      error: error.message,
    });
  }
  // }
};

export const DeleteCRMLead = async (req, res) => {
  try {
    const id = req.body["id"];

    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Quotation ID is required",
      });
    }

    const crmLead = await CRMLeadsModel.findByPk(id);

    if (!crmLead) {
      return res.status(404).json({
        success: false,
        data: null,
        message: `crmLead with ID ${id} not found`,
      });
    }

    const recordData = crmLead.toJSON();

    // // Log to history before delete
    // await logHistory(
    //   CRMLeadHistoryModel,
    //   id,
    //   "DELETED",
    //   crmLead.OperatorId,
    //   crmLead.OperatorName,
    //   recordData,
    //   null
    // );

    await crmLead.destroy();

    res.status(200).json({
      success: true,
      data: null,
      message: "CRM Leads deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting CRM Leads:", error);

    res.status(500).json({
      success: false,
      data: null,
      message: "Error deleting CRM Leads",
      error: error.message,
    });
  }
};


export const GetCRMLeadsFilters = async (req, res) => {
  try {
    // 1. Get Distinct Tender Type options
    const typeData = await CRMLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("tenderType")),
          "colValue",
        ],
      ],
      raw: true,
    });

    const defenceData = await CRMLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("defenceOrNonDefence")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // 2. Get Distinct Status options
    const statusData = await CRMLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("presentStatus")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Doc Type options
    const docData = await CRMLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("documentType")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Domain Type options
    const domainData = await CRMLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("businessDomain")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Open/Closed Type options
    const openData = await CRMLeadsModel.findAll({
      attributes: [
        [
          db.Sequelize.fn("DISTINCT", db.Sequelize.col("openClosed")),
          "colValue",
        ],
      ],
      raw: true,
    });

    // Get Distinct Won/Lost Type options
    const wonLostData = await CRMLeadsModel.findAll({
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
        doc: doc,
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

export const CrmUploadFile = (req, res) => {
  console.log(" CrmUploadFile into Harddisk", req.body);
  upload.array("files", 10)(req, res, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const uploadedFiles = req.files.map((file) => ({
      originalName: file.originalname,
      savedName: file.filename,
      filePath: file.path, // C:\FileUploads\filename
      size: file.size,
    }));

    res.status(200).json(uploadedFiles);
  });
};
