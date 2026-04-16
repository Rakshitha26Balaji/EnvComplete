import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CardContent,
  Box,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

const themeMap = {
  won: {
    border: "#22c55e",
    glow: "rgba(34, 197, 94, 0.04)",
    text: "#14532d",
  },
  lost: {
    border: "#ef4444",
    glow: "rgba(239, 68, 68, 0.04)",
    text: "#7f1d1d",
  },
  pursuing: {
    border: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.04)",
    text: "#1e3a8a",
  },
  notParticipated: {
    border: "#eab308", // Specific Yellow
    glow: "rgba(234, 179, 8, 0.04)",
    text: "#854d0e",
  },
  documentType: {
    border: "#8b5cf6", // Specific Purple for Doc Types
    glow: "rgba(139, 92, 246, 0.04)",
    text: "#4c1d95",
  },
  default: {
    border: "#e2e8f0",
    glow: "transparent",
    text: "#475569",
  },
};

const getTheme = (label = "", isDocType = false) => {
  if (isDocType) return themeMap.documentType;
  const l = label.toLowerCase();
  if (l.includes("won")) return themeMap.won;
  if (l.includes("lost")) return themeMap.lost;
  if (l.includes("pursuing")) return themeMap.pursuing;
  if (l.includes("not-participated")) return themeMap.notParticipated;
  return themeMap.default;
};

export default function MonthlyKPIGrid({ kpis = [] }) {
  const [open, setOpen] = useState(false);
  const [isDocTypeKpi, setIsDocTypeKpi] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [leadsData, setLeadsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [ServerIp, SetServerIp] = useState("");

  const docTypeLabels = ["RFP", "RFI", "IFB", "ERP", "NIT", "Unknown", "RFB"];
  const docTypeSummary = kpis.filter((kpi) =>
    docTypeLabels.includes(kpi.description)
  );
  const leadsSummary = kpis.filter(
    (kpi) => !docTypeLabels.includes(kpi.description)
  );


  useEffect(()=> {
    axios.get(`/config.json`).then(function (response) {
      console.log(
        "we are looking for server IP : ",
        response.data.project[0].ServerIP[0].NodeServerIP2
      );
      const ipAddress = response.data.project[0].ServerIP[0].NodeServerIP2
      SetServerIp(ipAddress);
    })
  })
  const handleClick = async (description, isDocType) => {
    setIsDocTypeKpi(isDocType);
    setSelectedStatus(description);
    setOpen(true);
    setLoading(true);
    try {
      const response = await axios.get(
        `${ServerIp}/api/modules/domestic/leads`,
        {
          params: { description: description },
        }
      );
      console.log(" data of kpis : ", response.data);
      setLeadsData(response.data.data || []);
    } catch (err) {
      console.error("Error fetching lead details:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setLeadsData([]);
  };

  // Internal helper to render the grid of cards
  const RenderSection = (data, title, isDocType, gridWidth) => (
    <Box sx={{ flex: gridWidth, p: 1 }}>
      <Typography
        variant="subtitle2"
        sx={{
          mb: 2,
          fontSize: "24px",
          fontWeight: 800,
          color: "#28282B",
          textTransform: "uppercase",
        }}
      >
        {title}
      </Typography>
      <Grid container spacing={1.5}>
        {data.map((kpi, idx) => {
          const theme = getTheme(kpi.description, isDocType);
          return (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card
                onClick={() => handleClick(kpi.description, isDocType)}
                sx={{
                  cursor: "pointer",
                  borderLeft: `4px solid ${theme.border}`,
                  background: `linear-gradient(135deg, #ffffff 0%, ${theme.glow} 100%)`,
                  transition: "transform 0.2s",
                  "&:hover": { transform: "translateY(-2px)", boxShadow: 3 },
                }}
              >
                <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
                  <Typography
                    sx={{
                      fontSize: "18px",
                      fontWeight: 700,
                      color: theme.text,
                      mb: 0.5,
                    }}
                  >
                    {kpi.description}
                  </Typography>
                  <Typography sx={{ fontSize: "20px", fontWeight: 600 }}>
                    {kpi.count}
                  </Typography>
                  <Typography sx={{ fontSize: "14px",fontWeight: 600, color: "#28282B" }}>
                    {kpi.value} Cr
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: 2,
        }}
      >
        {/* LEADS SUMMARY - Left Side */}
        {RenderSection(leadsSummary, "Leads Summary", false, 6.75)}

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: "none", lg: "block" }, mx: 1 }}
        />

        {/* DOCUMENT TYPE SUMMARY - Right Side */}
        {RenderSection(docTypeSummary, "Document Type Summary", true, 6.25)}
      </Box>

      {/* --- POPUP DIALOG --- */}
      <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {selectedStatus} Details
          <IconButton
            onClick={handleClose}
            sx={{
              width: 20, // Sets button width to 20px
              p: 0, // Removes icon padding (critical!)
            }}
          >
            <CloseIcon style={{ width: "100%", height: "100%" }} />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>SI No</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Tender Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Customer</strong>
                  </TableCell>
                  <TableCell>
                    <strong>{isDocTypeKpi ? "Document Type" : "Status"}</strong>
                  </TableCell>
                  <TableCell align="right">
                    <strong>Value (Cr)</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : leadsData.length > 0 ? (
                  leadsData.map((row, idx) => (
                    <TableRow key={idx} hover>
                      <TableCell>{idx + 1}</TableCell>
                      <TableCell>{row.tenderName}</TableCell>
                      <TableCell>{row.customer}</TableCell>
                      <TableCell>
                        {isDocTypeKpi
                          ? row.documentType
                          : row.wonLostParticipated}
                      </TableCell>
                      <TableCell align="right">
                        {row.estimatedValueInCrWithoutGST}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No data found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
