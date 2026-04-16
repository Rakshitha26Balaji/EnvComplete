import { useEffect, useState } from 'react';
import { Grid, Box } from '@mui/material';
import axios from 'axios';
import KPIGrid from '../components/KPIGrid';
import ChartCard from '../components/ChartCard';
import Charts, { SummaryBarChart, SummaryPieChart } from '../components/Charts';

export default function TenderSummary({ activeTab }) {
  const [data, setData] = useState(null);
  const [ServerIp, SetServerIp] = useState("");

  useEffect(() => {
    axios.get(`/config.json`).then(function (response) {
      console.log(
        "we are looking for server IP : ",
        response.data.project[0].ServerIP[0].NodeServerIP2
      );
      SetServerIp(response.data.project[0].ServerIP[0].NodeServerIP2);
    });
    const endpoint =
      activeTab === 'Export'
        ? `${ServerIp}/api/modules/tenderSummary/export`
        : `${ServerIp}/api/modules/tenderSummary/domestic`;

    axios.get(endpoint).then((res) => {
      setData(res.data.data);
    });
  }, [activeTab]);

  if (!data) return null;

  // ================= KPI =================
  const kpis = [
    { label: 'Tender Analysed', value: data.total },
    { label: 'Participated', value: data.participated },
    { label: 'Not Participated', value: data.notParticipated },
    { label: 'Won', value: data.won },
    { label: 'Lost', value: data.lost },
    { label: 'RFP', value: data.rfp },
    { label: 'RFI', value: data.rfi },
    { label: 'ST', value: data.st },
  ];

  // ================= TABLE =================
  const tableData = [
    { label: 'Tender Analysed', count: data.total },
    { label: 'Participated', count: data.participated },
    { label: 'Not Participated', count: data.notParticipated },
    { label: 'Participated-Won', count: data.won },
    { label: 'Participated-Lost', count: data.lost },
    { label: 'Pursuing', count: data.pursuing },
    { label: 'RFP', count: data.rfp },
    { label: 'RFI', count: data.rfi },
    { label: 'ST', count: data.st },
  ];

  return (
    <Box>

      {/* KPI */}
      <KPIGrid data={kpis} />

      {/* CONTENT */}
      <Grid container spacing={2}>

        {/* TABLE */}
        <Grid item xs={12} md={4}>
          <ChartCard title={`${activeTab} Summary Table`}>
            <table style={{ width: '100%', fontSize: '12px' }}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Description</th>
                  <th>Count</th>
                  <th>Value (Cr)</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{row.label}</td>
                    <td>{row.count}</td>
                    <td>{data.value.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ChartCard>
        </Grid>

        {/* BAR CHART */}
        <Grid item xs={12} md={6}>
        <SummaryPieChart
          data={tableData}
          xKey="label"
          yKey="count"
        />
      </Grid>

      {/* PIE CHART */}
      <Grid item xs={12} md={6}>
        <SummaryBarChart
          data={tableData.map((d) => ({
            name: d.label,
            value: d.count,
            color: '#'+Math.floor(Math.random()*16777215).toString(16) //random color
          }))}
        />
      </Grid>

      </Grid>
    </Box>
  );
}
