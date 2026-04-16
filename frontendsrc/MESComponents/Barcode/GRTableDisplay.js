import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Typography,
  Box,
} from "@mui/material";

export default function GRTableComponent() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch data from backend when component mounts
  useEffect(() => {
    const fetchData = async (res) => {
      try {
        const response = await fetch("http://192.168.0.149:8000/details"); // ✅ your Python backend API
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        //const data = await response.json();
        setItems(Array.isArray(res.data) ? res.data : [res.data]);
        //setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Loading spinner
  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: 300,
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Error message
  if (error) {
    return (
      <Typography color="error" align="center">
        ⚠️ {error}
      </Typography>
    );
  }

  return (
    <TableContainer
      component={Paper}
      sx={{
        maxHeight: 600,
        overflowY: "auto",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        borderRadius: 3,
      }}
    >
      <Table stickyHeader>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            <TableCell><b>BEL Part Number</b></TableCell>
            <TableCell><b>MPN</b></TableCell>
            <TableCell><b>Batch/Lot No</b></TableCell>
            <TableCell><b>Date Code</b></TableCell>
            <TableCell><b>Quantity</b></TableCell>
            <TableCell><b>BEL PO No</b></TableCell>
            <TableCell><b>OEM/Make</b></TableCell>
            <TableCell><b>Manufacture</b></TableCell>
            <TableCell><b>GR No</b></TableCell>
            <TableCell><b>GR Date</b></TableCell>
            <TableCell><b>Receipt No</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={11} align="center">
                No data available
              </TableCell>
            </TableRow>
          ) : (
            items.map((item, index) => (
              <TableRow key={index} hover>
                <TableCell>{item.belPartNumber}</TableCell>
                <TableCell>{item.mpn}</TableCell>
                <TableCell>{item.batchNo}</TableCell>
                <TableCell>{item.dateCode}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{item.belPoNo}</TableCell>
                <TableCell>{item.oemMake}</TableCell>
                <TableCell>{item.manufacture}</TableCell>
                <TableCell>{item.grNo}</TableCell>
                <TableCell>{item.grDate}</TableCell>
                <TableCell>{item.receiptNo}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
