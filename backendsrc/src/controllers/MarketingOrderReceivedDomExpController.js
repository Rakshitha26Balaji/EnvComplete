import db from "../models/index.js";
import multer from "multer";
import path from "path";
import {
  logHistory,
  logBulkHistory,
  getRecordHistory,
} from "../services/historyService.js";

const MarketingOrderReceivedDomExp = db.MarketingOrderReceivedDomExp;
const OrderReceivedHistoryModel = db.OrderReceivedHistoryModel;

/* =========================================================
   FILE UPLOAD CONFIG
   ========================================================= */

// ABSOLUTE UPLOAD DIRECTORY
// const UPLOAD_DIR = "C:/FileUploads";

// CREATE FOLDER IF NOT EXISTS
// if (!fs.existsSync(UPLOAD_DIR)) {
//   fs.mkdirSync(UPLOAD_DIR, { recursive: true });
// }

// MULTER STORAGE
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, UPLOAD_DIR);
//   },
//   filename: function (req, file, cb) {
//     const uniqueName =
//       Date.now() +
//       "-" +
//       Math.round(Math.random() * 1e9) +
//       path.extname(file.originalname);
//     cb(null, uniqueName);
//   },
// });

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

export const CreateMarketingOrderReceivedDomExpBulk = async (req, res) => {
  try {
    const BulkData = req.body.excelData;
    console.log(
      "CreateMarketingOrderReceivedDomExpBulk service Bulk called",
      BulkData
    );
    const { OperatorId, OperatorName } = req.body;
    const insertedRecords = await MarketingOrderReceivedDomExp.bulkCreate(BulkData, {
      validate: true,
    });

    // Log bulk history
    await logBulkHistory(
      OrderReceivedHistoryModel,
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

// Right it acc

export const GetOrderReceivedData = (request, response) => {
  MarketingOrderReceivedDomExp.findAll({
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
        message: "No data found for GetBudgetaryQuotation",
        error: err,
      });
    });
};

export const CreateGetOrderReceivedData = async (req, res) => {
  const __dirname = path.resolve();
  let UPLOADS_DIR = path.join(__dirname, "Mar_uploads");
  console.log("UPLOADS_DIR", UPLOADS_DIR);

  try {
    const OrderReceivedReqData = {
      projectTitle: req.body.projectTitle,
      customerName: req.body.customerName,
      customerAddress: req.body.customerAddress,
      defenceOrNonDefence: req.body.defenceOrNonDefence,
      PoCoWoNo: req.body.PoCoWoNo,
      orderRxdDate: req.body.orderRxdDate,
      qty: req.body.qty,
      valueWithoutGST: req.body.valueWithoutGST,
      valueWithGST: req.body.valueWithGST,
      tenderType: req.body.tenderType,
      deliverySchedule: req.body.deliverySchedule,
      remarks: req.body.remarks,
      JSON_competitors: req.body.JSON_competitors,
      submittedAt: req.body.submittedAt,
      OperatorId: req.body.OperatorId,
      OperatorName: req.body.OperatorName,
      OperatorRole: req.body.OperatorRole,
      OperatorSBU: req.body.OperatorSBU,
      FileName: req.body.fileName,
      FilePath: req.body.filePath,
      HardDiskFileName: req.body.hardDiskFileName,
      Dom_or_Export: req.body.Dom_or_Export,
    };

    const data = await MarketingOrderReceivedDomExp.create(OrderReceivedReqData);

    // Log to history
    await logHistory(
      OrderReceivedHistoryModel,
      data.id,
      "ADDED",
      // OrderReceivedReqData.OperatorId,
      // OrderReceivedReqData.OperatorName,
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

export const OrderUploadFile = (req, res) => {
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
      savedName: file.fileName,
      filePath: file.path, // C:\FileUploads\filename
      size: file.size,
    }));

    // res.json({
    //   files: uploadedFiles.map(f => ({
    //   originalName: f.originalname,
    //   savedName: f.filename,
    //   filePath: `/uploads/${f.filename}`,
    //   }))

    // res.status(200).json(uploadedFiles);

    res.status(200).json({
      files: uploadedFiles.map((f) => ({
        originalName: f.originalname,
        savedName: f.filename,
        filePath: `/uploads/${f.filename}`,
      })),
    });
  });
};

export const UpdateOrderReceived = async (req, res) => {
  try {
    console.log("req.body from UpdateOrderReceived : ", req.body);

    const id = req.body["id"];

    // Validate that id is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        data: [],
        message: "OrderReceived ID is required",
        error: {},
      });
    }

    const orderReceived = await MarketingOrderReceivedDomExp.findByPk(id);

    if (!orderReceived) {
      return res.status(404).json({
        success: false,
        data: [],
        message: `Order Received with ID ${id} not found and is not valid`,
      });
    }

    // Store old data before update
    const previousData = orderReceived.toJSON();
    console.log(" previousData by primaryKey : ", previousData);

    const queryData = req.body;
    console.log("queryData TO UPDATE : ", queryData);

    const updatedQuotation = await orderReceived.update(queryData);

    // Log to history with old and new data
    await logHistory(
      OrderReceivedHistoryModel,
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
      message: "Order Received updated successfully",
      error: {}
    });
  } catch (error) {
    console.error("Error updating orderReceived:", error);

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
      message: "Error updating orderReceived",
      error: error.message,
    });
  }
};

export const DeleteOrderReceived = async (req, res) => {
  try {
    const id = req.body["id"];

    if (!id) {
      return res.status(400).json({
        success: false,
        data: [],
        message: "orderReceived ID is required"
      });
    }

    const orderReceived = await MarketingOrderReceivedDomExp.findByPk(id);

    if (!orderReceived) {
      return res.status(404).json({
        success: false,
        data: [],
        message: `orderReceived with ID ${id} not found`
      });
    }

    const recordData = orderReceived.toJSON();

    // Log to history before delete
    await logHistory(
      OrderReceivedHistoryModel,
      id,
      "DELETED",
      orderReceived.OperatorId,
      orderReceived.OperatorName,
      recordData,
      null
    );

    await orderReceived.destroy();

    res.status(200).json({
      success: true,
      data: recordData,
      message: "Order Received deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting orderReceived:", error);

    res.status(500).json({
      success: false,
      data: [],
      message: "Error deleting orderReceived",
      error: error.message
    });
  }
};
