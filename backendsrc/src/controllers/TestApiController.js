import generateUniqLeadNo from "../services/generateLeadNo.js";

export const testApiFunction = async (request, response) => {
  try {
    const { company, unit, sbu } = request.query;
    const responseData = await generateUniqLeadNo("BEL", "BG", "SW");
    console.log("DomesticLeadsModel Data", request);
    response.status(200).json({
      success: false,
      data: responseData,
      message: "data is successfully matched",
      error: {},
    });
  } catch (err) {
    console.log(err); //read from CSV

    response.status(500).json({
      success: false,
      data: [],
      message: "No data found for GetBudgetaryQuotation",
      error: err,
    });
  }
};
