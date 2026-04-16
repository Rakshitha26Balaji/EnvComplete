import { DataTypes } from "sequelize";

export default (sequelize) => {
  const BudgetaryQuotationHistoryModel = sequelize.define(
    "BudgetaryQuotationHistoryModel",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,  
        allowNull: false,
      },

      // This stores the original BudgetaryQuotation record id
      quotation_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        index: true,
      },

      // ADDED / UPDATED / DELETED
      status: {
        type: DataTypes.ENUM("ADDED", "UPDATED", "DELETED"),
        allowNull: false,
        index: true,
      },

      operator_id: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      operator_name: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      previous_data: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      new_data: {
        type: DataTypes.JSONB,
        allowNull: true,
      },
      changes: {
        type: DataTypes.JSONB,
        allowNull: true,
      },

      action_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "_history_budgetary_quotation",
      timestamps: false,
      indexes: [
        {
          fields: ["quotation_id"],
        },
        {
          fields: ["operator_id", "action_date"],
        },
        {
          fields: ["status", "action_date"],
        },
      ],
    }
  );

  return BudgetaryQuotationHistoryModel;
};
