import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import {
  Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper
} from "@mui/material";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function LeadsDetails() {
  const query = useQuery();
  const status = query.get("status");

  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/modules/domestic/leads`, {
        params: { status }
      })
      .then(res => setData(res.data.data))
      .catch(err => console.log(err));
  }, [status]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>{status} Leads</h2>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>SI No</TableCell>
              <TableCell>Tender Name</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Value (Cr)</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{row.tenderName}</TableCell>
                <TableCell>{row.customer}</TableCell>
                <TableCell>{row.wonLostParticipated}</TableCell>
                <TableCell>{row.estimatedValueInCrWithoutGST}</TableCell>
              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
    </div>
  );
}