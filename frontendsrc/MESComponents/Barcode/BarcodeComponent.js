
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import QRCode from "react-qr-code";
import Barcode from "react-barcode";


export default function BarcodeComponent(props) {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(false);
  const now = new Date().toISOString();


  useEffect(() => {
    // if (!user) return;
    const fetchItems = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://192.168.0.149:5000/details", {
          params: { staff_no: 21456 },
        });

        setParts(Array.isArray(res.data) ? res.data : [res.data]);

        console.log("data:", res.data);
      } catch (err) {
        console.error("Error fetching items:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const updatePart = async (index, field, value) => {
    const updated = [...parts];
    updated[index][field] = value;
    setParts(updated);

    const row = updated[index];
    if (field === "comment" || field === "accepted") {
      if (row.comment && row.accepted !== null) {
        try {
          await axios.post("http://192.168.0.149:5000/details", {
            comments:row.comment,
            date:new Date().toISOString(),
            description:row.description,
            division: row.division,
            item_no:row.item_no,
            name:"priya",
            part_no:row.part_no,
            po_number:row.po_number,
            quantity:row.quantity,
            staff_no:"21456",

          });
        } catch (err) {
          console.error("Error saving comment:", err);
        }
      }
    }
  };

  // --- Barcode Generators ---
 const generateFullBarcode = (row) => {
  // Example: concatenate multiple fields safely
  if (!row) return "";
  
  return `${row.division || ""}-${row.partNumber || ""}-${row.batch || ""}`;
};

const generateIdBarcode = (row) => {
  if (!row || !row.partno) return "";
  return String(row.partno); // ensure it’s always a string
};


  if (loading)
    return (
      <Box textAlign="center" mt={6}>
        <CircularProgress />
        <Typography mt={2}>Loading items...</Typography>
      </Box>
    );

  return (
    <Box
      sx={{
        maxWidth: "90%",
        mx: "auto",
        mt: 4,
        p: 3,
        borderRadius: 3,
        backgroundColor: "#f9fafb",
        boxShadow: 3,
      }}
    >
      <Box mb={3}>
        <Typography variant="h5" fontWeight="bold">
          Item Verification
        </Typography>
        <Typography variant="body2" color="text.secondary">

        </Typography>
      </Box>

      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ backgroundColor: "#e0f2f1" }}>
            <TableRow>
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

            {parts.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>
                  <TextField
                    size="small"
                    value={row.division || ""}
                    onChange={(e) => updatePart(idx, "division", e.target.value)}
                  />
                </TableCell>

                <TableCell>
                  <TextField
                    size="small"
                    value={row.part_no || ""}
                    onChange={(e) => updatePart(idx, "part_no", e.target.value)}
                  />
                </TableCell>

                <TableCell>
                  <TextField
                    size="small"
                    value={row.item_no || ""}
                    onChange={(e) => updatePart(idx, "item_no", e.target.value)}
                  />
                </TableCell>

                <TableCell>
                  <TextField
                    size="small"
                    value={row.description || ""}
                    onChange={(e) => updatePart(idx, "description", e.target.value)}
                  />
                </TableCell>

                <TableCell>
                  <TextField
                    size="small"
                    value={row.quantity || ""}
                    onChange={(e) => updatePart(idx, "quantity", e.target.value)}
                  />
                </TableCell>

                <TableCell>
                  <TextField
                    size="small"
                    value={row.po_number || ""}
                    onChange={(e) => updatePart(idx, "po_number", e.target.value)}
                  />
                </TableCell>

                <TableCell>
                  <TextField
                    size="small"
                    placeholder="Add comment..."
                    value={row.comment || ""}
                    onChange={(e) => updatePart(idx, "comment", e.target.value)}
                    sx={{ width: 180 }}
                  />
                </TableCell>

                <TableCell>
                  <RadioGroup
                    row
                    value={
                      row.accepted === true
                        ? "accept"
                        : row.accepted === false
                          ? "reject"
                          : ""
                    }
                    onChange={(e) =>
                      updatePart(idx, "accepted", e.target.value === "accept")
                    }
                  >
                    <FormControlLabel
                      value="accept"
                      control={<Radio color="success" />}
                      label="Accept"
                    />
                    <FormControlLabel
                      value="reject"
                      control={<Radio color="error" />}
                      label="Reject"
                    />
                  </RadioGroup>
                </TableCell>

                {/* ✅ QR Code Cell */}
                <TableCell>
                  {row.comment && row.accepted !== null && (
                    <Box display="flex" flexDirection="column" gap={2} alignItems="center">
                      {/* --- Full QR Code --- */}
                      <Box textAlign="center">
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          display="block"
                        >
                          Product Details
                        </Typography>

                        <QRCode
                          // value={`${row.part_no}-${row.description}-${row.quantity}-${row.po_number}-${
                          //   row.accepted ? "ACCEPTED" : "REJECTED"
                          // }`}
                          value={`Division :${row.division}\nPart No ${row.part_no}\nItem No: ${row.item_no}\nDescription: ${row.description}\nQuantity: ${row.quantity}\nPO Number: ${row.po_number}\nStatus: ${row.accepted ? "ACCEPTED" : "REJECTED"}`}
                          size={100}
                          bgColor="#ffffff"
                          fgColor="#000000"
                          level="M"
                        />
                        {/* <Barcode
                          value={generateFullBarcode(row)}
                          format="CODE128"
                          width={1.4}
                          height={50}
                        /> */}
                      </Box>

                      {/* --- ID QR Code --- */}
                      <Box textAlign="center">
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          display="block"
                        >
                          Product ID
                        </Typography>
                        <QRCode
                          value={`Product No :${row.part_no}`}
                          size={80}
                          bgColor="#ffffff"
                          fgColor="#000000"
                          level="M"
                        />
                         {/* <Barcode
                          value={generateIdBarcode(row.part_no)}
                          format="CODE128"
                          width={1.4}
                          height={50}
                        /> */}
                      </Box>
                    </Box>
                  )}
                </TableCell>
              </TableRow>
            ))}


          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
