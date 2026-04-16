import {
  deleteDocument,
  downloadDocument,
  getDocumentsByLead,
  uploadDocument,
  updateDocument,
  replaceDocumentFile,
} from "../controllers/OrderReceivedDocumentController.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/orderReceivedDocument");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

export const OrderReceivedDocumentRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("hitted Order Received Document Router");

  app.post("/uploadDocument", upload.single("file"), uploadDocument);

  app.put("/updateDocument", updateDocument);

  app.put("/documents/:documentId/replace",upload.single("file"), replaceDocumentFile);

  app.get("/getOrderReceived/:leadId/documents", getDocumentsByLead);

  app.get("/getOrderReceived/:documentId/download", downloadDocument);

  app.delete("/documents/:documentId", deleteDocument);
};
