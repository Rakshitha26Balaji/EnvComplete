// ✅ BEST & INDUSTRY-STANDARD (Recommended)
// Way-1: Create LEAD first (Draft / Pending), then upload documents

// Backend flow

// 2. POST /leads/{tcprId}/documents
//    → upload files
//    → save metadata with tcprId

// 1. POST /leads
//    → create lead with status = DRAFT
//    → return tcprId

// 3. PUT /leads/{tcprId}
//    → submit / finalize lead
//    → status = SUBMITTED
import db from "../models/index.js";
const TpcrDocumentModel = db.TpcrDocumentModel;
import path from "path";
import fs from "fs";

export const uploadDocument = async (req, res) => {
  try {
    const { documentType, uploadedBy } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "File is required" });
    }

    const doc = await TpcrDocumentModel.create({
      documentType,
      originalFileName: file.originalname,
      storedFileName: file.filename,
      filePath: file.path,
      fileSize: file.size,
      // mime_type: file.mimetype,
      uploadedBy,
    });

    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const replaceDocumentFile = async (req, res) => {
  try {
    const { documentId } = req.params;
    const file = req.file;
    console.log(documentId, file);

    if (!file) {
      return res.status(400).json({ message: "File is required" });
    }

    const doc = await TpcrDocumentModel.findByPk(documentId);

    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    // ✅ delete old file from disk (if exists)
    if (doc.filePath && fs.existsSync(doc.filePath)) {
      fs.unlinkSync(doc.filePath);
    }

    // ✅ update db record
    await doc.update({
      originalFileName: file.originalname,
      storedFileName: file.filename,
      filePath: file.path,
      fileSize: file.size,
    });

    res.status(200).json({
      message: "Document replaced successfully",
      doc,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateDocument = async (req, res) => {
  try {
    console.log("req.body from updateDocument controller : ", req.body);
    // const { tcprId } = req.params;
    const { tcprId, documentId } = req.body;

    const doc = await TpcrDocumentModel.findByPk(documentId);
    // console.log("doc", doc);
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    const updatedDoc = await doc.update({
      tcprId: tcprId,
      // documentType,
      // originalFileName: file.originalName,
      // storedFileName: file.fileName,
      // filePath: file.path,
      // fileSize: file.size,
      // mime_type: file.mimetype,
      // uploadedBy
    });

    res.status(201).json(updatedDoc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDocumentsBySlno = async (req, res) => {
  try {
    const { tcprId } = req.params;

    const docs = await TpcrDocumentModel.findAll({
      where: { tcprId },
    });

    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const downloadDocument = async (req, res) => {
  try {
    const __dirname = path.resolve();
    let UPLOADS_DIR = path.join(__dirname, "uploads/orderReceivedDocument/");
    const { documentId } = req.params;

    const doc = await TpcrDocumentModel.findByPk(documentId);
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }
    console.log(" UPLOADS_DIR : ", UPLOADS_DIR);
    console.log(" doc : ", doc.storedFileName);
    res.download(UPLOADS_DIR + doc.storedFileName, doc.originalFileName);
    // res.setHeader("Content-Disposition",`attachment; filename="${doc.originalFileName}"`);
    // res.setHeader("Content-Type", "application/pdf");
    // res.sendFile(UPLOADS_DIR + doc.storedFileName);
  } catch (err) {
    res.status(500).json({ 
      error: err.message 
    });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    const { documentId } = req.params;

    const doc = await TpcrDocumentModel.findByPk(documentId);
    if (!doc) {
      return res.status(404).json({ message: "Document not found" });
    }

    fs.unlinkSync(doc.filePath);
    await doc.destroy();

    res.json({ message: "Document deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
