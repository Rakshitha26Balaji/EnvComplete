import React, { useEffect, useState } from "react";
import {
  Box,
  Chip,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import KPIGrid from "../components/KPIGrid";
import ChartCard from "../components/ChartCard";
import {
  ConversionFunnelChart,
  ValueDistributionChart,
  QuarterlyChart,
  DocumentTypeChart,
  OwnerPerformanceChart,
} from "../components/Charts";
import * as mockData from "../mockData";
import axios from "axios";

const analysisKpis = [
  {
    label: "Avg Deal Size (Cr)",
    value: "₹19.3",
    delta: "+₹2.1 vs last FY",
    deltaType: "up",
  },
  {
    label: "BQ Conversion",
    value: "48%",
    delta: "+4% vs last FY",
    deltaType: "up",
  },
  {
    label: "Pipeline Value (Cr)",
    value: "₹312",
    delta: "Active leads",
    deltaType: "neutral",
  },
  {
    label: "Avg Lead Age (days)",
    value: 47,
    delta: "+6 vs last FY",
    deltaType: "down",
  },
  { label: "Export Leads", value: 18, delta: "+5 vs last FY", deltaType: "up" },
  {
    label: "Sole Bidding",
    value: "62%",
    delta: "+8% vs last FY",
    deltaType: "up",
  },
];

export default function DashboardAnalysis() {
  const [funnelData, setFunnelData] = useState([]);
  const [distributionData, setDistributionData] = useState(
    mockData.orderValueDistributionData
  );
  const [quarterData, setQuarterData] = useState(mockData.quarterlyData);
  const [documentData, setDocumentData] = useState([mockData.documentTypeData]);
  const [ownerData, setOwnerData] = useState([]);
  const [analysisKpis, setAnalysisKpis] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [ServerIp, SetServerIp] = useState("");

  useEffect(() => {
    axios.get(`/config.json`).then(function (response) {
      console.log(
        "we are looking for server IP : ",
        response.data.project[0].ServerIP[0].NodeServerIP2
      );
      const ipAddress = response.data.project[0].ServerIP[0].NodeServerIP2
      SetServerIp(ipAddress);
      axios
        .get(`${ipAddress}/api/dashboard/analysis/bq-funnel`)
        .then((res) => setFunnelData(res.data.data));

      axios
        .get(`${ipAddress}/api/dashboard/analysis/order-distribution`)
        .then((res) => setDistributionData(res.data.data));

      axios
        .get(`${ipAddress}/api/dashboard/analysis/quarterly`)
        .then((res) => setQuarterData(res.data.data));

      axios
        .get(`${ipAddress}/api/dashboard/analysis/document-type`)
        .then((res) => setDocumentData(res.data.data));

      axios
        .get(`${ipAddress}/api/dashboard/analysis/owner-performance`)
        .then((res) => setOwnerData(res.data.data));

      axios
        .get(`${ipAddress}/api/dashboard/analysis/owner-leaderboard`)
        .then((res) => setLeaderboard(res.data.data))
        .catch((err) => console.log(err));

      axios.get(`${ipAddress}/api/dashboard/analysis/kpis`).then((res) => {
        const d = res.data.data;
        setAnalysisKpis([
          {
            label: "Avg Deal Size (Cr)",
            value: `₹${d.avgDealSize}`,
            delta: "+₹2.1 vs last FY",
            deltaType: "up",
          },
          {
            label: "BQ Conversion",
            value: `${d.conversion}%`,
            delta: "+4% vs last FY",
            deltaType: "up",
          },
          {
            label: "Pipeline Value (Cr)",
            value: `₹${d.pipelineValue}`,
            delta: "Active leads",
            deltaType: "neutral",
          },
          {
            label: "Avg Lead Age (days)",
            value: d.avgLeadAge,
            delta: "+6 vs last FY",
            deltaType: "down",
          },
          {
            label: "Export Leads",
            value: d.exportCount,
            delta: "+5 vs last FY",
            deltaType: "up",
          },
          {
            label: "Sole Bidding",
            value: `${d.solePercent}%`,
            delta: "+8% vs last FY",
            deltaType: "up",
          },
        ]);
      });
    });
  }, []);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* KPIs */}
      <KPIGrid kpis={analysisKpis} />

      {/* Charts Grid 1 */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <ChartCard
            title="BQ conversion funnel"
            subtitle="BQs submitted → Leads → Orders won"
            chip={{ label: "Funnel", type: "blue" }}
          >
            <ConversionFunnelChart data={funnelData} />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={6}>
          <ChartCard
            title="Order value distribution"
            subtitle="By deal size band (Cr)"
            chip={{ label: "Distribution", type: "amber" }}
          >
            <ValueDistributionChart data={distributionData} />
          </ChartCard>
        </Grid>
      </Grid>

      {/* Charts Grid 2 */}
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <ChartCard
            title="Quarter-on-quarter orders"
            subtitle="Q1–Q4 current vs previous FY"
          >
            <QuarterlyChart data={quarterData} />
          </ChartCard>
        </Grid>

        {/* 
        <Grid item xs={12} md={6}></Grid> */}

        <Grid item xs={12} md={6}>
          <ChartCard
            title="Lead owner performance"
            subtitle="Won value per team member (Cr)"
          >
            <OwnerPerformanceChart data={ownerData} />
          </ChartCard>
        </Grid>

        
        <Grid item xs={12} md={5} sx={{ minHeight: '400px' }}>
          <ChartCard
            title="Document type breakdown"
            subtitle="RFP / RFQ / RFI etc."
            chip={{ label: "4 types", type: "blue" }}
            legend={[
              { label: "RFP", color: "#4169E1" },
              { label: "RFQ", color: "#0d9488" },
              { label: "RFI", color: "#BC8F8F" },
              { label: "NIT", color: "#0d9488" },
              { label: "IFB", color: "#B6E7FA" },
              { label: "ERP", color: "#FF8C00" },
              { label: "RFB", color: "#DAA520" },
              { label: "Unknown", color: "#5F9EA0" },
            ]}
          >
            <DocumentTypeChart data={documentData} />
          </ChartCard>
        </Grid>

        {/* <Grid item xs={12}>
          <Paper
            sx={{
              border: "1px solid #e4e8ef",
              borderRadius: "14px",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                padding: "16px 20px",
                borderBottom: "1px solid #e4e8ef",
              }}
            >
              <div style={{ fontSize: "13px", fontWeight: 500 }}>
                🏆 Lead Owner Leaderboard
              </div>
              <div style={{ fontSize: "11px", color: "#8892a4" }}>
                Ranked by win rate and performance
              </div>
            </Box>

            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f1f3f7" }}>
                  <TableCell>Rank</TableCell>
                  <TableCell>Owner</TableCell>
                  <TableCell>Won</TableCell>
                  <TableCell>Lost</TableCell>
                  <TableCell>Total</TableCell>
                  <TableCell>Win %</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {leaderboard.map((row) => (
                  <TableRow key={row.rank}>
                    <TableCell>
                      {row.rank === 1
                        ? "🥇"
                        : row.rank === 2
                        ? "🥈"
                        : row.rank === 3
                        ? "🥉"
                        : row.rank}
                    </TableCell>

                    <TableCell>{row.owner}</TableCell>
                    <TableCell>{row.Won}</TableCell>
                    <TableCell>{row.Lost}</TableCell>
                    <TableCell>{row.Total}</TableCell>

                    <TableCell>
                      <Chip
                        label={`${row.winRate}%`}
                        sx={{
                          backgroundColor:
                            row.winRate > 70
                              ? "#dcfce7"
                              : row.winRate > 40
                              ? "#fef9c3"
                              : "#fee2e2",
                          color:
                            row.winRate > 70
                              ? "#166534"
                              : row.winRate > 40
                              ? "#854d0e"
                              : "#991b1b",
                          fontSize: "11px",
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid> */}
      </Grid>
    </Box>
  );
}
