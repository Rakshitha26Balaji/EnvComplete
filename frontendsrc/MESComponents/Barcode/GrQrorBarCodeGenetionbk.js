import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
  Box,
  MenuItem,
} from "@mui/material";
import axios from "axios";
import QRCode from "qrcode.react";
import JsBarcode from "jsbarcode";
import { useReactToPrint } from "react-to-print";
import { Camera, Table as TableIcon, Image, QrCode } from "lucide-react";

const GrQrorBarCodeGenetion = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [pendingData, setPendingData] = useState([]);
  const [generatedData, setGeneratedData] = useState([]);
  const [selectedPart, setSelectedPart] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [reprintSearch, setReprintSearch] = useState("");
  const [filteredReprint, setFilteredReprint] = useState([]);
  const [selectedReprint, setSelectedReprint] = useState(null);
  const [showQR, setShowQR] = useState(false);
  const [showBarcode, setShowBarcode] = useState(false);
  const [reprintQR, setReprintQR] = useState(false);
  const [reprintBarcode, setReprintBarcode] = useState(false);
  const printRef = useRef();

  // Dummy fetch simulation
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/pending");
        setPendingData(res.data);
      } catch {
        const dummy = [
          {
            partNumber: "7896541230",
            mpn: "ABCTEMP-16.000000MHZ",
            batchNo: "220,240200011-002",
            dateCode: "2512",
            quantity: "12000",
            poNo: "BEPO/EP/4100161001",
            oemMake: "EPSON",
            manufacture: "JAPAN",
            grNo: "15500",
            grDate: "28/10/2025",
            receiptNo: "457",
          },
          {
            partNumber: "4561237890",
            mpn: "XYZTEMP-12.000000MHZ",
            batchNo: "220,240200011-005",
            dateCode: "2510",
            quantity: "8000",
            poNo: "BEPO/EP/4100161005",
            oemMake: "SAMSUNG",
            manufacture: "KOREA",
            grNo: "15505",
            grDate: "25/10/2025",
            receiptNo: "460",
          },
        ];
        setPendingData(dummy);
        setGeneratedData(
          dummy.map((d) => ({ ...d, referenceNo: "REF" + d.grNo }))
        );
      }
    };
    fetchData();
  }, []);

  // Hover on Part Number
  const handleHover = (row) => {
    setSelectedPart(row);
    setShowQR(false);
    setShowBarcode(false);
    setDialogOpen(true);
  };

  // Generate QR
  const handleGenerateQR = () => {
    setShowQR(true);
    setShowBarcode(false);
  };

  // Generate Barcode
  const handleGenerateBarcode = () => {
    setShowBarcode(true);
    setShowQR(false);
    const canvas = document.createElement("canvas");
    JsBarcode(canvas, selectedPart.referenceNo || selectedPart.partNumber, {
      format: "CODE128",
    });
    document.getElementById("barcode").src = canvas.toDataURL("image/png");
  };

  // Print both QR and Barcode
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  // Update specific pending row
  const handleUpdateRow = (row) => {
    alert(`Updating data for Part: ${row.partNumber} (dummy POST request)`);
  };

  // Reprint search
  const handleSearchChange = (e) => {
    const val = e.target.value.toLowerCase();
    setReprintSearch(val);

    const filtered = generatedData.filter((d) =>
      Object.values(d).some((x) => x.toString().toLowerCase().includes(val))
    );

    setFilteredReprint(filtered);
    if (filtered.length === 1) {
      setSelectedReprint(filtered[0]);
    } else {
      setSelectedReprint(null);
    }
  };

  // Reprint QR + Barcode generation
  const handleReprintQR = () => {
    if (!selectedReprint) return;
    setReprintQR(true);
  };

  const handleReprintBarcode = () => {
    if (!selectedReprint) return;
    setReprintBarcode(true);
    const canvas = document.createElement("canvas");
    JsBarcode(canvas, selectedReprint.referenceNo, {
      format: "CODE128",
    });
    document.getElementById("reprint-barcode").src = canvas.toDataURL("image/png");
  };

  return (
    <div style={{ padding: 20 }}>
       <Box
        sx={{
          p: 4,
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e3f2fd 0%, #fce4ec 100%)",
        }}
      >
        
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#0e0b0bff",
            mb: 4,
            textShadow: "2px 4px 8px rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent:"center",
            gap: 1,
          }}
        >
          <QrCode size={42} />
           Welcome to IG Store
        </Typography>

      {/* --- Cards Section --- */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <Card
            onClick={() => setActiveCard("pending")}
            style={{ backgroundColor: "#ffcccc", cursor: "pointer" }}
          >
            <CardContent>
              <Typography variant="h6" align="center">
                QR/Barcode - Yet To Generate
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card
            onClick={() => setActiveCard("generated")}
            style={{ backgroundColor: "#ccffcc", cursor: "pointer" }}
          >
            <CardContent>
              <Typography variant="h6" align="center">
                QR/Barcode - Generated
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card
            onClick={() => setActiveCard("reprint")}
            style={{ backgroundColor: "#cce5ff", cursor: "pointer" }}
          >
            <CardContent>
              <Typography variant="h6" align="center">
                Reprint
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* --- Pending Table --- */}
      <div style={{ marginTop: 30 }}>
        {activeCard === "pending" && (
          <>
      
            <Typography variant="h6">Pending QR/Barcode Creation</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Part Number</TableCell>
                  <TableCell>MPN</TableCell>
                  <TableCell>Batch No</TableCell>
                  <TableCell>Date Code</TableCell>
                  <TableCell>Quantity</TableCell>
                  <TableCell>PO No</TableCell>
                  <TableCell>OEM Make</TableCell>
                  <TableCell>Manufacture</TableCell>
                  <TableCell>GR No</TableCell>
                  <TableCell>GR Date</TableCell>
                  <TableCell>Receipt No</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pendingData.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <a
                        href="#"
                        onMouseEnter={() => handleHover(row)}
                        style={{ color: "blue", textDecoration: "underline" }}
                      >
                        {row.partNumber}
                      </a>
                    </TableCell>
                    <TableCell>{row.mpn}</TableCell>
                    <TableCell>{row.batchNo}</TableCell>
                    <TableCell>{row.dateCode}</TableCell>
                    <TableCell>{row.quantity}</TableCell>
                    <TableCell>{row.poNo}</TableCell>
                    <TableCell>{row.oemMake}</TableCell>
                    <TableCell>{row.manufacture}</TableCell>
                    <TableCell>{row.grNo}</TableCell>
                    <TableCell>{row.grDate}</TableCell>
                    <TableCell>{row.receiptNo}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleUpdateRow(row)}
                      >
                        Update
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
          </>
        )}

        {/* --- Generated Table --- */}
        {activeCard === "generated" && (
          <>
            <Typography variant="h6">Generated QR/Barcode Details</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Part Number</TableCell>
                  <TableCell>Reference No</TableCell>
                  <TableCell>GR No</TableCell>
                  <TableCell>PO No</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {generatedData.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <a
                        href="#"
                        onMouseEnter={() => handleHover(row)}
                        style={{ color: "blue", textDecoration: "underline" }}
                      >
                        {row.partNumber}
                      </a>
                    </TableCell>
                    <TableCell>{row.referenceNo}</TableCell>
                    <TableCell>{row.grNo}</TableCell>
                    <TableCell>{row.poNo}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}

        {/* --- Reprint Section --- */}
        {activeCard === "reprint" && (
          <>
            <Typography variant="h6">Reprint QR/Barcode</Typography>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <TextField
                label="Search or Enter Data"
                value={reprintSearch}
                onChange={handleSearchChange}
                style={{ minWidth: 250 }}
              />

              {selectedReprint && (
                <>
                  <TextField
                    label="Receipt No"
                    value={selectedReprint.receiptNo}
                    disabled
                    style={{ width: 120 }}
                  />
                  <Button variant="contained" onClick={handleReprintQR}>
                    View QR
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleReprintBarcode}
                  >
                    View Barcode
                  </Button>
                  <Button variant="outlined" onClick={handlePrint}>
                    Print Both
                  </Button>
                </>
              )}
            </div>

            {/* Show generated QR & Barcode together */}
            {selectedReprint && (reprintQR || reprintBarcode) && (
              <div ref={printRef} style={{ textAlign: "center", marginTop: 20 }}>
                {reprintQR && (
                  <QRCode
                    value={JSON.stringify(selectedReprint)}
                    size={128}
                    includeMargin={true}
                  />
                )}
                {reprintBarcode && (
                  <img
                    id="reprint-barcode"
                   // alt="barcode"
                    style={{ marginTop: 10 }}
                  />
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* --- Details Dialog --- */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Details</DialogTitle>
        <DialogContent dividers>
          {selectedPart && (
            <Table size="small">
              <TableBody>
                {Object.entries(selectedPart).map(([key, value]) => (
                  <TableRow key={key}>
                    <TableCell style={{ fontWeight: "bold" }}>{key}</TableCell>
                    <TableCell>{value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}

          <div ref={printRef} style={{ textAlign: "center", marginTop: 10 }}>
            {showQR && selectedPart && (
              <QRCode
                value={JSON.stringify(selectedPart)}
                size={128}
                level="H"
                includeMargin={true}
              />
            )}
            {showBarcode && (
              <img id="barcode" alt="barcode" style={{ marginTop: 10 }} />
            )}
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleGenerateQR} variant="contained" color="primary">
            Generate QR
          </Button>
          <Button
            onClick={handleGenerateBarcode}
            variant="contained"
            color="secondary"
          >
            Generate Barcode
          </Button>
          <Button onClick={handlePrint} variant="outlined">
            Print
          </Button>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
      </Box>
    </div>
  );
};

export default GrQrorBarCodeGenetion;
