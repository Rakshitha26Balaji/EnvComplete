import {
  uploadDocument,
  updateDocument,
  replaceDocumentFile,
  downloadDocumentById,
  deleteDocumentById,
  getDocumentsByYear,
} from "../controllers/TpcrDocumentController.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/tpcrDocument");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

export const TpcrDocumentRouter = (app) => {
  app.use(function (req, res, next) {
    //console.log("req",req.body)
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });
  console.log("hitted Order Received Document Router");

  app.post("/tpcr/uploadDocument", upload.single("file"), uploadDocument);

  app.put("/tpcr/updateDocument", updateDocument);

  app.put("/tpcr/documents/:documentId/replace",upload.single("file"), replaceDocumentFile);

  app.get("/tpcr/documents/:year/", getDocumentsByYear);

  app.get("/tpcr/documents/:documentId/download", downloadDocumentById);

  app.delete("/tpcr/documents/:documentId", deleteDocumentById);
};