
import db from "../models/index.js";

export const GetAllLeadReferences = async (req, res) => {
  try {
    const domestic = await db.DomesticLeadsModel.findAll({ raw: true });
    const exportLeads = await db.ExportLeadsModel.findAll({ raw: true });
    const crm = await db.CRMLeadsModel.findAll({ raw: true });

    const mapLead = (d, source) => ({
      leadReferenceNo: d.leadReferenceNo,
      tenderName: d.tenderName || "",
      customerName: d.customerName || d.organisation || "",
      customerAddress: d.customerAddress || "",
      leadOwner: d.leadOwner || d.teamAssigned || "",
      defenceOrNonDefence: d.defenceOrNonDefence || "",
      estimateValueInCrWithoutGST: d.estimatedValueInCrWithoutGST || "",
      submittedValueInCrWithoutGST: d.estimatedValueInCrWithoutGST || "",
      referenceNo: d.tenderReferenceNo || d.leadID || "",
      segment: d.segment || "",
      project: d.project || "",
      source,
    });

    const allLeads = [
      ...domestic.map((d) => mapLead(d, "DOMESTIC")),
      ...exportLeads.map((d) => mapLead(d, "EXPORT")),
      ...crm.map((d) => mapLead(d, "CRM")),
    ];

    res.json({ success: true, data: allLeads });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
};
