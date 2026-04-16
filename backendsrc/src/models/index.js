// const dbConfig = require("../config/db.config.js");
import { dbConfig } from "../config/db.config.js";
import Sequelize from "sequelize";
//
import { userModel } from "./users.model.js";
import { RoleModel } from "./role.model.js";
import { userProfileModel } from "./users_profile.model.js";
import { sessionManagement } from "./session_model.js";
// 
import { MarketingOrderReceivedDomExp } from "./marketing_order_received_dom_exp.js";
import { BudgetaryQuotationModel } from "./budgetary_quotation_model.js";
import { LeadSubmittedModel } from "./lead_submitted_model.js";
import { DomesticLeadsModel } from "./domestic_leads_model.js";
import { ExportLeadsModel } from "./export_leads_model.js";
import { CRMLeadsModel } from "./crm_leads_model.js";
import { LostFormModel } from "./lost_form_model.js";
import { TPCRFormModel } from "./tpcr_form_model.js";
import { CPDSFormModel } from "./cpds_form_model.js";
import { InHouseRDModel } from "./inhouserd_model.js";
import { OrderReceivedDocumentModel } from "./order_received_document_model.js";
import { TpcrDocumentModel } from "./tpcr_document_models.js";
import { CpdsDocumentModel } from "./cpds_document_model.js";
// importing for history
import OperationHistoryModel from "./history_model.js";
import BudgetaryQuotationHistoryModel from "./budgetary_quotation_history_model.js";
import LeadSubmittedHistorModel from "./lead_submitted_history_model.js";
import DomesticLeadsHistoryModel from "./domestic_leads_history_model.js";
import ExportLeadsHistoryModel from "./export_leads_history_model.js";
import CrmLeadHistoryModel from "./crm_lead_history_model.js";
import OrderReceivedHistoryModel from "./order_received_history_model.js";
import LostLeadHistoryModel from "./lost_lead_history_model.js";
import TpcrFormHistoryModel from "./tpcr_form_history_model.js";
import CpdsFormHistoryModel from "./cpds_form_history_model.js";
import InHouseRdHistoryModel from "./inhouse_rd_history_model.js";

// const Sequelize = require("sequelize");
export const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    operatorsAliases: 0,
    pool: {
      max: dbConfig.pool.max,
      min: dbConfig.pool.min,
      acquire: dbConfig.pool.acquire,
      idle: dbConfig.pool.idle,
    },
  }
);
//
const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.user = userModel(sequelize, Sequelize);
db.role = RoleModel(sequelize, Sequelize);
db.userprofile = userProfileModel(sequelize, Sequelize); //New Code by Ria
db.sessionMngt = sessionManagement(sequelize, Sequelize); //For Session Management added by Ria

// edited by vivek ------------
db.MarketingOrderReceivedDomExp = MarketingOrderReceivedDomExp(
  sequelize,
  Sequelize
);
db.BudgetaryQuotationModel = BudgetaryQuotationModel(sequelize, Sequelize);
db.LeadSubmittedModel = LeadSubmittedModel(sequelize, Sequelize);
db.DomesticLeadsModel = DomesticLeadsModel(sequelize, Sequelize);
db.ExportLeadsModel = ExportLeadsModel(sequelize, Sequelize);
db.CRMLeadsModel = CRMLeadsModel(sequelize, Sequelize);
db.LostFormModel = LostFormModel(sequelize, Sequelize);
db.TPCRFormModel = TPCRFormModel(sequelize, Sequelize);
db.CPDSFormModel = CPDSFormModel(sequelize, Sequelize);
db.InHouseRDModel = InHouseRDModel(sequelize, Sequelize);
db.OrderReceivedDocumentModel = OrderReceivedDocumentModel(
  sequelize,
  Sequelize
);
db.TpcrDocumentModel = TpcrDocumentModel(sequelize, Sequelize);
db.CpdsDocumentModel = CpdsDocumentModel(sequelize, Sequelize);
// HERE WE MAINTAIN HISTORY OF THE SYSTEM
db.OperationHistory = OperationHistoryModel(sequelize);
db.BudgetaryQuotationHistoryModel = BudgetaryQuotationHistoryModel(sequelize);
db.LeadSubmittedHistoryModel = LeadSubmittedHistorModel(sequelize);
db.DomesticLeadsHistoryModel = DomesticLeadsHistoryModel(sequelize);
db.ExportLeadsHistoryModel = ExportLeadsHistoryModel(sequelize);
// db.CrmLeadHistoryModel = CrmLeadHistoryModel(sequelize);
db.OrderReceivedHistoryModel = OrderReceivedHistoryModel(sequelize);
db.LostLeadHistoryModel = LostLeadHistoryModel(sequelize);
db.TpcrFormHistoryModel = TpcrFormHistoryModel(sequelize);
db.CpdsFormHistoryModel = CpdsFormHistoryModel(sequelize);
db.InHouseRdHistoryModel = InHouseRdHistoryModel(sequelize);

// Need to Learn this
db.role.belongsToMany(db.user, {
  through: "user_roles",
  foreignKey: "roleId",
  otherKey: "userId",
});
db.user.belongsToMany(db.role, {
  through: "user_roles",
  foreignKey: "userId",
  otherKey: "roleId",
});
db.ROLES = ["user", "admin", "moderator"];
// module.exports = db;
export default db;
