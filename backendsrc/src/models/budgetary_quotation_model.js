export const BudgetaryQuotationModel = (sequelize, Sequelize) => {
  const BudgetaryQuotationModel = sequelize.define("BudgetaryQuotationModel", {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    leadReferenceNo: {
      type: Sequelize.STRING, // Ensure this is STRING, NOT ARRAY
      // unique: true,
    },
    bqTitle: {
      type: Sequelize.STRING,
    },
    customerName: {
      type: Sequelize.STRING,
    },
    customerAddress: {
      type: Sequelize.STRING,
    },
    leadOwner: {
      type: Sequelize.STRING,
    },
    defenceAndNonDefence: {
      type: Sequelize.STRING,
      allowNull: false, // Or true, depending on your needs
    },
    estimateValueInCrWithoutGST: {
      type: Sequelize.STRING,
    },
    submittedValueInCrWithoutGST: {
      type: Sequelize.STRING,
    },
    dateOfLetterSubmission: {
      type: Sequelize.STRING,
    },
    referenceNo: {
      type: Sequelize.STRING,
    },
    JSON_competitors: {
      type: Sequelize.STRING,
    },
    presentStatus: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    segment: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    project: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    remarks: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    OperatorId: {
      type: Sequelize.STRING,
    },
    OperatorName: {
      type: Sequelize.STRING,
    },
    OperatorRole: {
      type: Sequelize.STRING,
    },
    OperatorSBU: {
      type: Sequelize.STRING,
    },
    // field
    FileName: {
      type: Sequelize.JSON,
    },
    FilePath: {
      type: Sequelize.JSON,
    },
    HardDiskFileName: {
      type: Sequelize.JSON,
    },
  });

  //console.log(BudgetaryQuotationModel)

  return BudgetaryQuotationModel;
};
