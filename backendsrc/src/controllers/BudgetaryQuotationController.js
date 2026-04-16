import db from "../models/index.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";

const BudgetaryQuotationModel = db.BudgetaryQuotationModel;
const BudgetaryQuotationHistoryModel = db.BudgetaryQuotationHistoryModel;

// const OperationHistory = db.OperationHistory;
// const MODEL_NAME = "BudgetaryQuotation";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    // cb(null, Date.now() + '-' + file.originalname)
    cb(null, file.originalname);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 1000 * 1024 * 1024 }, // set file size limit to 1000 MB
});

export const CreateBudgetaryQuotationBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log("CreateBudgetaryQuotationBulk service Bulk called", BulkData);
    const { OperatorId, OperatorName } = req.body;
    
    const insertedRecords = await BudgetaryQuotationModel.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      BudgetaryQuotationHistoryModel,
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
        "Error CreateBudgetaryQuotationBulk: Duplicate key value violates unique constraint"
      );
      // Return appropriate error res to client
      res.status(400).json({
        success: false,
        data: [],
        message: "Duplicate key value violates unique constraint",
        error: error,
      });
    } else {
      // Handle other errors
      console.error("Error CreateBudgetaryQuotationBulk :", error);
      // Return appropriate error res to client
      res.status(500).json({
        success: false,
        data: [],
        message: "An error occurred",
        error: error,
      });
    }
  }
};

export const GetBudgetaryQuotation = (request, response) => {
  BudgetaryQuotationModel.findAll({
    raw: true,
  })
    .then((data) => {
      // console.log("MarketingOrderReceivedDomExp Data", data);
      response.status(200).json({
        success: true, // <--- CHANGED TO TRUE
        data: data,
        message: "Data retrieved successfully",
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

export const CreateBudgetaryQuotation = async (req, res) => {
  try {
    const BudgetaryQuotationModelEx = {
      leadReferenceNo: req.body.leadReferenceNo,
      bqTitle: req.body.bqTitle,
      customerName: req.body.customerName,
      customerAddress: req.body.customerAddress,
      leadOwner: req.body.leadOwner,
      defenceAndNonDefence: req.body.defenceAndNonDefence,
      estimateValueInCrWithoutGST: req.body.estimateValueInCrWithoutGST,
      submittedValueInCrWithoutGST: req.body.submittedValueInCrWithoutGST,
      dateOfLetterSubmission: req.body.dateOfLetterSubmission,
      referenceNo: req.body.referenceNo,
      JSON_competitors: req.body.JSON_competitors,
      presentStatus: req.body.presentStatus,
      segment: req.body.segment,
      project: req.body.project,
      remarks: req.body.remarks,
      OperatorId: req.body.OperatorId,
      OperatorName: req.body.OperatorName,
      OperatorRole: req.body.OperatorRole,
      OperatorSBU: req.body.OperatorSBU,
    };

    const data = await BudgetaryQuotationModel.create(BudgetaryQuotationModelEx);

    // Log to history
    await logHistory(
      BudgetaryQuotationHistoryModel,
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
};

export const UpdateBudgetaryQuotation = async (req, res) => {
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

    const quotation = await BudgetaryQuotationModel.findByPk(id);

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
      BudgetaryQuotationHistoryModel,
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
      message: "Budgetary Quotation updated successfully",
      error: {}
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

export const DeleteBudgetaryQuotation = async (req, res) => {

  try {
    const id = req.body["id"];

    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Quotation ID is required"
      });
    }

    const quotation = await BudgetaryQuotationModel.findByPk(id);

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
      BudgetaryQuotationHistoryModel,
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
      message: "Budgetary Quotation deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting budgetary quotation:", error);

    res.status(500).json({
      success: false,
      data: null,
      message: "Error deleting budgetary quotation",
      error: error.message
    });
  }
};

export const UploadFile = (req, res) => {
  console.log(" Upload File into Harddisk");

  {
    const __dirname = path.resolve();
    let UPLOADS_DIR = path.join(__dirname, "uploads");

    upload.single("video")(req, res, function (err) {
      if (err instanceof multer.MulterError) {
        // A Multer error occurred when uploading.
        console.log("Multer error occurred", err);
        res.status(500).json({ error: err });
      } else if (err) {
        // An unknown error occurred when uploading.
        console.log("Unknown error occurred", err);
        res.status(500).json({ error: err });
      } else {
        const now = new Date(Date.now());
        const dateString = now.toString();
        // Everything went fine.
        const filename = req.file.filename;
        res.status(200).json({
          success: true,
          message: "File uploaded successfully",
          data: {
            fileName: filename,
            dateTime: dateString,
            filePath: UPLOADS_DIR,
          },
        });
      }
    });
  }
};

export const DownloadFile = (req, res) => {
  const hardDiskFileName = req.query.hardDiskFileName;
  console.log(" req.query of DownloadFile ", req.query);

  const __dirname = path.resolve();
  console.log("fullpath : ", __dirname);

  const UPLOADS_DIR = path.join(__dirname, "uploads");
  console.log("fullpath : ", UPLOADS_DIR);

  const fullPath = path.join(UPLOADS_DIR, hardDiskFileName);

  console.log("fullpath : ", fullPath);

  // Security: Sanitize the filename to prevent path traversal attacks.
  //  This is ESSENTIAL.  Don't just use the filename directly from the request.
  // const safeFilename = path.basename(filename); // Extract just the filename

  // Check if the file exists
  // if (!fs.existsSync(fullPath)) {
  //   return res.status(404).send('File not found');
  // }

  try {
    if (fs.existsSync(fullPath)) {
      const fileStats = fs.statSync(fullPath);

      // Ensure that the file is not a directory
      if (fileStats.isFile()) {
        // Create a readable stream for the file
        const fileStream = fs.createReadStream(fullPath);

        // Set response headers
        res.writeHead(200, {
          "Content-Type": "application/pdf",
          "Content-Length": fileStats.size,
          filename: "rakshithaFile",
        });
        // res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        // Pipe the file stream to the response object
        fileStream.pipe(res);
        console.log(`The ${hardDiskFileName} is sent successfully.`);
      } else {
        // Handle the case where the path points to a directory
        console.error("Error: The specified path is  not Configured.");
        res.status(400).send("The specified path is  not Configured.");
      }
    } else {
      // Handle the case where the file does not exist
      console.error("Error: The specified file does not exist.");
      res.status(404).json({
        success: false,
        data: null,
        message: "The specified file does not exist.",
        error: {},
      });
    }
  } catch (error) {
    // Handle other errors such as permission issues or unexpected errors

    console.error("Error sending file:", error);
    res.status(500).json({
      success: false,
      data: null,
      message: "Error while downloading the documents",
      error: error,
    });
  }
};

export const GetBudgetaryQuotationHistory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        data: null,
        message: "Quotation ID is required"
      });
    }

    const history = await BudgetaryQuotationHistory.findAll({
      where: {
        budgetary_quotation_id: id
      },
      order: [["timestamp", "DESC"]],
      raw: true
    });

    res.status(200).json({
      success: true,
      data: history,
      message: "Quotation history retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching quotation history:", error);

    res.status(500).json({
      success: false,
      data: null,
      message: "Error fetching quotation history",
      error: error.message
    });
  }
};

// export const GetBudgetaryQuotationFilters = async (req, res) => {
//   try {
//     const defenceData = await BudgetaryQuotationModel.findAll({
//       attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('defenceAndNonDefence')), 'colValue']],
//       raw: true
//     });

//     const statusData = await BudgetaryQuotationModel.findAll({
//       attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('presentStatus')), 'colValue']],
//       raw: true
//     });

//     // Extract the values into simple arrays and filter out nulls/empties
//     const defence = defenceData.map(item => item.colValue).filter(v => v != null && v !== "");
//     const status = statusData.map(item => item.colValue).filter(v => v != null && v !== "");

//     console.log("Found Filters:", { defence, status }); // Check your server console!

//     res.status(200).json({
//       success: true,
//       data: { defence, status }
//     });
//   } catch (error) {
//     console.error("Filter Error:", error);
//     res.status(500).json({ success: false, error: error.message });
//   }
// };


export const GetBudgetaryQuotationFilters = async (req, res) => {
  try {
    // 1. Get Distinct Defence/Civil options
    const defenceData = await BudgetaryQuotationModel.findAll({
      attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('defenceAndNonDefence')), 'colValue']],
      raw: true
    });

    // 2. Get Distinct Status options
    const statusData = await BudgetaryQuotationModel.findAll({
      attributes: [[db.Sequelize.fn('DISTINCT', db.Sequelize.col('presentStatus')), 'colValue']],
      raw: true
    });

    // 3. Extract values and remove nulls/undefined
    const defence = defenceData
      .map(item => item.colValue)
      .filter(v => v !== null && v !== undefined && v !== "");

    const status = statusData
      .map(item => item.colValue)
      .filter(v => v !== null && v !== undefined && v !== "");

    // 4. Return the data
    res.status(200).json({
      success: true,
      data: { 
        defence: defence, 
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