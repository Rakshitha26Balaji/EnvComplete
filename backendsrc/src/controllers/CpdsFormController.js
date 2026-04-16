import db from "../models/index.js";
import multer from "multer";
import path from "path";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";

const CPDSFormModel = db.CPDSFormModel;
const CpdsFormHistoryModel = db.CpdsFormHistoryModel;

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
  storage : storage,
  limits: { fileSize: 1000 * 1024 * 1024 }, // 1000 MB
});

export const CreateCpdsBulkUpload = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log(
      "CreateCpdsFormBulk service Bulk called",
      BulkData
    );
    const { OperatorId, OperatorName } = req.body;
    const insertedRecords = await CPDSFormModel.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      CpdsFormHistoryModel,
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
        "Error CreateCpdsFormBulk: Duplicate key value violates unique constraint"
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
      console.error("Error CreateCpdsFormBulk :", error);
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



export const GetCpdsForm = (request, response) => {
  CPDSFormModel.findAll({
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

export const CreateCpdsForm = async(req, res) => {

try {
  const CPDSFormModelEx = {
    pdsNo: req.body.pdsNo,
    title: req.body.title,
    remarks: req.body.remarks,
    // 
    OperatorId: req.body.OperatorId,
    OperatorName: req.body.OperatorName,
    OperatorRole: req.body.OperatorRole,
    OperatorSBU: req.body.OperatorSBU,
    //submittedAt: req.body.submittedAt,

    
    // defaultValues: {
        //     pdsNo: "",
        //     title: "",
        //     remarks: "",

  };

  
  const data = await CPDSFormModel.create(CPDSFormModelEx);

  // Log to history
  await logHistory(
    CpdsFormHistoryModel,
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
      "Some error occurred while Create TPCR Data.",
    error: err,
  });
// console.log(" UploadPdfFile into Harddisk");
}
};

export const CpdsUploadFile = (req, res) => {
  console.log(" OrderUploadFile into Harddisk", req.body);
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

export const UpdateCpdsForm = async(req, res) => {
  console.log("req.body for  : ", req.body);

  const id = req.body["id"];

  try {
    console.log("req.body from UpdateTpcrForm : ", req.body);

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

    const quotation = await CPDSFormModel.findByPk(id);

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
      CpdsFormHistoryModel,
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
      message: "CPDS Form updated successfully",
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


export const DeleteCpdsForm= async(req, res) => {

  try {
    const id = req.body["id"];

    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Quotation ID is required"
      });
    }

    const quotation = await CPDSFormModel.findByPk(id);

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
      CpdsFormHistoryModel,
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

