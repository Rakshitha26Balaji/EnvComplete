import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
} from "@mui/material";
import KPIGrid from "../components/KPIGrid";
import ChartCard from "../components/ChartCard";
import { SummaryPieChart, SummaryBarChart } from "../components/Charts";
import * as mockData from "../mockData";
import axios from "axios";
import MonthlyKPIGrid from "../components/MonlthlyKPIGrid";

function MonthlyDomestic() {
  const [kpisData, setKpisData] = useState(mockData.monthlyKPIs);
  const [order5Years, setOrder5Years] = useState(mockData.fiveYearData);
  const [monthlyOrderTrends, setMonthlyOrderTrends] = useState(
    mockData.monthlyTrendData
  );
  const [leadOutcomesData, setLeadOutcomesData] = useState(
    mockData.leadOutcomesData
  );
  const [domesticTableData, setDomesticTableData] = useState(
    mockData.domesticLeadsTableData
  );
  const [topCustomers, setTopCustomers] = useState(mockData.topCustomers);
  const [lostLeads, setLostLeads] = useState([]);
  const [ownerData, setOwnerData] = useState([]);
  //   DOMESTIC CODE ===============
  const [data, setData] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [ServerIp, SetServerIp] = useState("");

  // useEffect(() => {
  //   const fetchData = async () => {
  //     axios.get(`/config.json`).then(function (response) {
  //       console.log(
  //         "we are looking for server IP : ",
  //         response.data.project[0].ServerIP[0].NodeServerIP2
  //       );
  //       SetServerIp(response.data.project[0].ServerIP[0].NodeServerIP2);
  //     });
  //     try {
  //       const response = await axios.get(
  //         `${ServerIp}/api/dashboard/overview/kpis`,
  //         {
  //           params: {
  //             year: selectedYear,
  //             month: selectedMonth,
  //           },
  //         }
  //       );

  //       setData(response.data.data);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //       // Handle error
  //       setData([]);
  //     }
  //   };

  //   fetchData();
  // }, [selectedYear, selectedMonth]);

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
  };

  // here, we apply the logic networking
  useEffect(() => {
    axios
      .get(`/config.json`)
      .then(function (response) {
        console.log(
          "we are looking for server IP : ",
          response.data.project[0].ServerIP[0].NodeServerIP2
          
        );
        const ipAddress = response.data.project[0].ServerIP[0].NodeServerIP2
        SetServerIp(ipAddress);

        // ===== FOR PRODUCTION - UNCOMMENT BELOW & COMMENT ABOVE =====
        axios
          .get(`${ipAddress}/api/modules/domestic/kpis`)
          .then((response) => {
            console.log(response.data?.data);
            setKpisData(response.data?.data);
          })
          .catch((error) => {
            console.log(error.message);
          })
          .finally(function () {
            // always executed
          });

        axios
          .get(`${ipAddress}/api/modules/domestic/owner-performance`)
          .then((res) => {
            setOwnerData(res.data.data);
          })
          .catch((err) => console.log(err));

        axios
          .get(`${ipAddress}/api/modules/domestic/all-description`)
          .then((response) => {
            const apiData = response.data?.data; // This is the Array from getAllDescription
            setDomesticTableData(apiData);

            // Find the Total count to calculate percentages
            const totalObj = apiData.find(
              (item) => item.description === "Total Tender Analysed"
            );
            const total = totalObj ? totalObj.count : 0;

            if (total > 0) {
              const chartMapping = [
                { key: "Participated-Won", name: "Won", color: "#16a34a" },
                { key: "Participated-Lost", name: "Lost", color: "#dc2626" },
                { key: "Participated", name: "Participated", color: "#2563eb" },
                {
                  key: "Not-participated",
                  name: "Not-Participated",
                  color: "#d97706",
                },
              ];

              const formattedPieData = chartMapping.map((map) => {
                const match = apiData.find((d) => d.description === map.key);
                const val = match ? match.count : 0;
                // Calculate percentage
                const percentage = Math.round((val / total) * 100);
                return { name: map.name, value: percentage, color: map.color };
              });

              setLeadOutcomesData(formattedPieData);
            }
          })
          .catch((error) => console.log(error.message));
      })
      .catch(function (error) {
        // console.log("config.json BudgetaryQuotationFormerror", error);
        SetServerIp("172.195.121.61");

        // console.log(error);
      })
      .finally(function () {
        // always executed
      });
  }, []);

  // Filter data for the Pie Chart (Exclude totals)
  // const chartData = domesticTableData
  // .filter(item =>
  //   item.description !== "Total Tender Analysed" &&
  //   item.description !== "Total Participated"
  // )
  // .map(item => ({
  //   ...item,
  //   // Ensure value is a number for Recharts
  //   value: typeof item.value === 'string'
  //     ? parseFloat(item.value.replace(/[^0-9.-]+/g, ""))
  //     : item.value
  // }));

  const chartData = domesticTableData
    .filter(
      (item) => !item.description.includes("Total") // Removes "Total Tender Analysed" and "Total Participated"
    )
    .map((item) => ({
      ...item,
      // Ensure value is a clean number for the math to work
      value:
        typeof item.value === "string"
          ? parseFloat(item.value.replace(/[^0-9.-]+/g, ""))
          : item.value,
    }));

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* KPIs */}
      <MonthlyKPIGrid kpis={kpisData} />

      {/* Tabel Graph Bar-Line Charts Grid 1 */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              border: "1px solid #e4e8ef",
              borderRadius: "14px",
              overflow: "hidden",
            }}
          >
            <TableContainer>
              <Table sx={{ fontSize: "16px" }}>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#23395d" }}>
                    <TableCell
                      sx={{
                        fontSize: "16px",
                        fontWeight: 1000,
                        textTransform: "uppercase",
                        color: "#fffff0",
                        borderColor: "#f9f6ee",
                      }}
                    >
                      SI No
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: "16px",
                        fontWeight: 1000,
                        textTransform: "uppercase",
                        color: "#fffff0",
                        borderColor: "#f9f6ee",
                      }}
                    >
                      Description
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: "16px",
                        fontWeight: 1000,
                        textTransform: "uppercase",
                        color: "#fffff0",
                        borderColor: "#f9f6ee",
                      }}
                    >
                      Count
                    </TableCell>
                    <TableCell
                      sx={{
                        fontSize: "16px",
                        fontWeight: 1000,
                        textTransform: "uppercase",
                        color: "#fffff0",
                        borderColor: "#f9f6ee",
                      }}
                    >
                      Value (Cr)
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {domesticTableData.map((row, idx) => (
                    <TableRow
                      key={idx}
                      sx={{
                        borderColor: "#e4e8ef",
                        "&:hover": { backgroundColor: "#f1f3f7" },
                      }}
                    >
                      <TableCell
                        sx={{ color: "#525868", borderColor: "#e4e8ef", fontWeight: 600 }}
                      >
                        {idx + 1}
                      </TableCell>
                      <TableCell
                        sx={{ color: "#525868", borderColor: "#e4e8ef", fontWeight: 600 }}
                      >
                        {row.description}
                      </TableCell>
                      <TableCell
                        sx={{ color: "#525868", borderColor: "#e4e8ef", fontWeight: 600 }}
                      >
                        {row.count}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: '"DM Mono", monospace',
                          fontWeight: 700,
                          color: "#121212",
                          borderColor: "#e4e8ef",
                        }}
                      >
                        {row.value}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <ChartCard
            title="Value (Crs.) vs Lead Description"
            subtitle="Leads count & value (Cr) by Description"
            chip={{ label: "Current FY", type: "green" }}
            legend={[
              { label: "Leads (count)", color: "#2563eb" },
              { label: "Value (Cr)", color: "#7c3aed" },
            ]}
          >
            <SummaryBarChart data={domesticTableData} />
          </ChartCard>
        </Grid>

        {/* <Grid item xs={12} md={3}>
          <ChartCard
            title="Summary Distribution (Value in Cr)"
            subtitle="All-time distribution"
            chip={{ label: "Current FY", type: "green" }}
            legend={[
              { label: "Won", color: "#16a34a" },
              { label: "Lost", color: "#dc2626" },
              { label: "Participated", color: "#2563eb" },
              { label: "Not-Participated", color: "#d97706" },
            ]}
          >
            <SummaryPieChart data={chartData} />
          </ChartCard>
        </Grid> */}

        {/* Pie Chart - Full Width of this segment */}
        <Grid item xs={12} md={6}>
          <ChartCard
            title="Summary Distribution (Value in Cr)"
            subtitle="All-time distribution"
            chip={{ label: "Current FY", type: "green" }}
            legend={[
              { label: "Participated-Won", color: "#16a34a" },
              { label: "Not-Participated", color: "#dc2626" },
              { label: "Pursuing", color: "#2563eb" },
              { label: "Participated-Lost", color: "#d97706" },
              { label: "Participated-Pursuing", color: "#7c3aed" },
            ]}
          >
            <SummaryPieChart data={chartData} />
          </ChartCard>
        </Grid>
      </Grid>

      {/* Lost Leads Table */}
    </Box>
  );
}

export default MonthlyDomestic;
