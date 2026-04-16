
import { GetAllLeadReferences } from "../controllers/LeadReferenceController.js";

export const LeadReferenceRouter = (app) => {
  app.get("/getAllLeadReferences", GetAllLeadReferences);
};


// code added by priya


