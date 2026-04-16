import {
  CreateCRMLeads,
  CreateCRMLeadsBulk,
  GetCRMLeads,
  UpdateCRMLead,
  DeleteCRMLead,
  GetCRMLeadsFilters,
  CrmUploadFile,
} from "../controllers/CRMLeadController.js";
import {
  uploadDocument,
  updateDocument,
} from "../controllers/OrderReceivedDocumentController.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/crmDocuments");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

export const CRMLeadsRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept",
    );
    next();
  });
  console.log("hitted CRMLeadsRouter");

  app.get("/getCRMLeads", GetCRMLeads);

  app.post("/getCRMLeads", CreateCRMLeads);

  app.post("/crmLeadsBulkUpload", CreateCRMLeadsBulk);

  app.put("/getUpdateCRMLeads", UpdateCRMLead);

  app.delete("/getDeleteCRMLeads", DeleteCRMLead);

  app.get("/getCRMLeadFilters", GetCRMLeadsFilters);

  app.post("/uploadDocument", upload.single("file"), uploadDocument);

  app.put("/updateDocument", updateDocument);

  app.post("/crmFileUpload", CrmUploadFile);
  //  app.post(
  //   "/pdfupload",
  //   UploadPdfFile
  //);
};
