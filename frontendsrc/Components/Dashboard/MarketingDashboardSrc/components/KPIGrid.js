import React, { useState } from 'react';
import { 
  Grid, Card, Dialog, DialogTitle, DialogContent, 
  IconButton, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, 
  Typography,
  CardContent,
  Box
} from "@mui/material";import { TrendingUp, TrendingDown, FiberManualRecord } from '@mui/icons-material';
import { useNavigate } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

// Theme configuration for different KPI states
const themeMap = {
  won: {
    border: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.04)',
    text: '#14532d'
  },
  lost: {
    border: '#ef4444',
    glow: 'rgba(239, 68, 68, 0.04)',
    text: '#7f1d1d'
  },
  pursuing: {
    border: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.04)',
    text: '#1e3a8a'
  },
  default: {
    border: '#e2e8f0',
    glow: 'transparent',
    text: '#475569'
  }
};

const getTheme = (label = "") => {
  const l = label.toLowerCase();
  if (l.includes('won')) return themeMap.won;
  if (l.includes('lost')) return themeMap.lost;
  if (l.includes('pursuing')) return themeMap.pursuing;
  return themeMap.default;
};


export default function KPIGrid({ kpis }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [leadsData, setLeadsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const handleClick = async (kpi) => {
    setSelectedStatus(kpi.label);
    setOpen(true);
    setLoading(true);

    try {
      // API call to fetch filtered data
      const response = await axios.get(`http://localhost:5000/api/modules/domestic/leads`, {
        params: { status: kpi.label }
      });
      setLeadsData(response.data.data);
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

  return (
    <>
    <Grid container spacing={2}>
      {kpis.map((kpi, idx) => {
        const theme = getTheme(kpi.label);
        

        return (
          <Grid item xs={12} sm={6} md={4} lg={2} key={idx}>
            <Card
              elevation={0}
              // onClick={() => handleClick(kpi)}
              sx={{
                cursor: "pointer",
                height: '100%',
                width: 250,
                position: 'relative',
                backgroundColor: '#ffffff',
                // Thick colored border on the left, standard light border elsewhere
                border: '1px solid #e2e8f0',
                borderLeft: `4px solid ${theme.border}`,
                borderRadius: '8px',
                // Subtle background glow using the theme color
                background: `linear-gradient(135deg, #ffffff 0%, ${theme.glow} 100%)`,
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  boxShadow: '0 8px 20px -12px rgba(0,0,0,0.15)',
                  transform: 'scale(1.02)',
                },
              }}
            >
              <CardContent sx={{ padding: '16px', '&:last-child': { pb: '16px' } }}>
                <Typography
                  sx={{
                    fontSize: '16px',
                    fontWeight: 900,
                    color: theme.text,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    mb: 1
                  }}
                >
                  {kpi.label}
                </Typography>

                <Typography
                  sx={{
                    fontSize: '24px',
                    fontWeight: 600,
                    color: '#1e293b',
                    fontFamily: 'Inter, sans-serif', // Cleaner sans-serif look
                    lineHeight: 1,
                    mb: 0.5
                  }}
                >
                  {kpi.value}
                </Typography>

                {kpi.delta && (
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      px: '6px',
                      py: '2px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: 600,
                      backgroundColor: kpi.deltaType === 'up' ? '#f0fdf4' : '#fef2f2',
                      color: kpi.deltaType === 'up' ? '#16a34a' : '#dc2626',
                    }}
                  >
                    {kpi.deltaType === 'up' ? <TrendingUp sx={{ fontSize: 12, mr: 0.5 }} /> : <TrendingDown sx={{ fontSize: 12, mr: 0.5 }} />}
                    {kpi.delta}
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>

    {/* --- POPUP WINDOW (DIALOG) --- */}
    <Dialog 
    open={open} 
    onClose={handleClose} 
    maxWidth="lg" // Makes it wide
    fullWidth={true} 
  >
    <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      {selectedStatus} Details
      <IconButton onClick={handleClose}>
        <CloseIcon />
      </IconButton>
    </DialogTitle>

    <DialogContent dividers>
      <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell><strong>SI No</strong></TableCell>
              <TableCell><strong>Tender Name</strong></TableCell>
              <TableCell><strong>Customer</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell align="right"><strong>Value (Cr)</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center">Loading...</TableCell></TableRow>
            ) : leadsData.length > 0 ? (
              leadsData.map((row, idx) => (
                <TableRow key={idx} hover>
                  <TableCell>{idx + 1}</TableCell>
                  <TableCell>{row.tenderName}</TableCell>
                  <TableCell>{row.customer}</TableCell>
                  <TableCell>{row.wonLostParticipated}</TableCell>
                  <TableCell align="right">{row.estimatedValueInCrWithoutGST}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow><TableCell colSpan={5} align="center">No data found</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </DialogContent>
  </Dialog>
</>

  );
}