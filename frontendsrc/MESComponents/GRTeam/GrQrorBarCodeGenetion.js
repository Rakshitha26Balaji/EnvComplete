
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
  IconButton,
  Tabs,
  Tab,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import JsBarcode from "jsbarcode";
import { useReactToPrint } from "react-to-print";
import { QRCodeCanvas } from "qrcode.react";
import { jsPDF } from "jspdf";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PrintIcon from "@mui/icons-material/Print";
import QrCodeIcon from "@mui/icons-material/QrCode";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import ReplayIcon from "@mui/icons-material/Replay";

const GrQrorBarCodeGenetion = () => {
  const [activeCard, setActiveCard] = useState("pending");
  const [pendingData, setPendingData] = useState([]);
  const [generatedData, setGeneratedData] = useState([]);

  const [selectedPart, setSelectedPart] = useState(null);
  const [selectedReprint, setSelectedReprint] = useState(null);

  const [pendingDialogOpen, setPendingDialogOpen] = useState(false);
  const [generatedDialogOpen, setGeneratedDialogOpen] = useState(false);

  const [showQR, setShowQR] = useState(false);
  const [showBarcode, setShowBarcode] = useState(false);
  const [barcodeDataUrl, setBarcodeDataUrl] = useState(null);

  const [reprintQR, setReprintQR] = useState(false);
  const [reprintBarcode, setReprintBarcode] = useState(false);
  const [reprintBarcodeDataUrl, setReprintBarcodeDataUrl] = useState(null);

  const [reprintSearch, setReprintSearch] = useState("");
  const [reprintData, setReprintData] = useState([]); // all rows
  const [filteredReprint, setFilteredReprint] = useState([]); //
  const [loading, setLoading] = useState(false);
  const [updateCounter, setUpdateCounter] = useState(0);
  const [completionStatus, setCompletionStatus] = useState({});




  const printRef = useRef();

  // Helpers
  const toLabel = (key) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

  const formatDetailsAsText = (obj) =>
    Object.entries(obj)
      .map(([k, v]) => `${toLabel(k)}: ${v}`)
      .join("\n");

  const generateBarcodeDataUrl = (value, opts = {}) => {
    const canvas = document.createElement("canvas");
    JsBarcode(canvas, value, {
      format: "CODE128",
      displayValue: true,
      ...opts,
    });
    return canvas.toDataURL("image/png");
  };

  // Fetch data pending gr list
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://192.168.0.149:8000/details");
        const formattedData = res.data.map((item) => ({
          SL_No: item.SL_No,
          BEL_Part_Number: item.BEL_Part_Number,
          MPN: item.MPN,
          Batch_Lot_No: item.Batch_Lot_No,
          DateCode: item.DateCode,
          Quantity: item.Quantity,
          BEL_PO_No: item.BEL_PO_No,
          OEM_Make: item.OEM_Make,
          Manufacturing_Place: item.Manufacturing_Place,
          GR_No: item.GR_No || "",
          Vendor_Name: item.Vendor_Name,
          GR_Date: item.GR_Date ? item.GR_Date.split("T")[0] : "",
          Reference_No: item.Reference_No || "",
          Description: item.Description || "",
          Invoice_Dt: item.Invoice_Dt || "",
          Invoice_No: item.Invoice_No || "",
          Vendor_Code: item.Vendor_Code || ""

        }));
        setPendingData(formattedData);

        console.log("datadata", res.data)
      } catch {


      }
    };
    fetchData();
  }, []);

  // Barcode generation for selectedPart
  useEffect(() => {
    if (showBarcode && selectedPart) {
      const val = selectedPart.Reference_No || selectedPart.BEL_Part_Number || "";
      setBarcodeDataUrl(generateBarcodeDataUrl(val, { lineColor: "#0D47A1" }));
    }
  }, [showBarcode, selectedPart]);

  // Barcode generation for selectedReprint
  useEffect(() => {
    if (reprintBarcode && selectedReprint) {
      const val = selectedReprint.Reference_No || selectedReprint.BEL_Part_Number || "";
      setReprintBarcodeDataUrl(generateBarcodeDataUrl(val, { lineColor: "#0D47A1" }));
    }
  }, [reprintBarcode, selectedReprint]);



  // Fetch data pending gr list
  useEffect(() => {
    const fetchGeneratedData = async () => {
      try {
        const res = await axios.get("http://192.168.0.149:8000/generateddetails");
        const formattedData = res.data.map((item) => ({
          SL_No: item.SL_No,
          BEL_Part_Number: item.BEL_Part_Number,
          MPN: item.MPN,
          Batch_Lot_No: item.Batch_Lot_No,
          DateCode: item.DateCode,
          Quantity: item.Quantity,
          BEL_PO_No: item.BEL_PO_No,
          Vendor_Name: item.Vendor_Name,
          OEM_Make: item.OEM_Make,
          Manufacturing_Place: item.Manufacturing_Place,
          GR_No: item.GR_No || "",
          GR_Date: item.GR_Date ? item.GR_Date.split("T")[0] : "",
          Reference_No: item.Reference_No || "",
          Description: item.Description || "",
          Invoice_No: item.Invoice_No || "",
          Invoice_Dt: item.Invoice_Dt.split("T")[0] || "",
          Vendor_Code: item.Vendor_Code || ""


        }));
        setGeneratedData(formattedData);
      } catch (err) {
        console.error("Error fetching generated details:", err);
      }
    };

    fetchGeneratedData();
  }, [updateCounter]); // 👈 re-fetch every time counter increments



  const handleUpdateRow = (row) => {
    const updatedRow = {
      ...row,
      referenceNo: `REF-${row.grNo || Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    const data = {
      Timestamp: updatedRow.timestamp,
      SL_No: row.SL_No,
      BEL_Part_Number: row.BEL_Part_Number,
      MPN: row.MPN,
      Batch_Lot_No: row.Batch_Lot_No,
      DateCode: row.DateCode,
      Quantity: row.Quantity,
      BEL_PO_No: row.BEL_PO_No,
      Vendor_Name: row.Vendor_Name,
      OEM_Make: row.OEM_Make,
      Manufacturing_Place: row.Manufacturing_Place,
      GR_No: row.GR_No,
      GR_Date: row.GR_Date,
      Reference_No: row.Reference_No,
      Description: row.Description,
      Invoice_No: row.Invoice_No,
      Invoice_Dt: row.Invoice_Dt,
      Vendor_Code: row.Vendor_Code,
    };

    const baseURL = "http://192.168.0.149:8000/updatedetails";

    axios.post(baseURL, data)
      .then((response) => {
        console.log("✅ Update successful:", response.data);

        // remove from pending immediately
        setPendingData((prev) => prev.filter((r) => r.receiptNo !== row.receiptNo));

        // increment counter to trigger fresh fetch for generated list
        setUpdateCounter((prev) => prev + 1);

        alert(`✅ Updated successfully for Part: ${row.partNumber}`);
      })
      .catch((error) => {
        console.error("❌ Update failed:", error);
        alert("Update failed, please try again.");
      });
  };

  const handleGenerateQR = () => {
    setShowQR(true);
    setShowBarcode(false);
  };

  const handleGenerateBarcode = () => {
    setShowQR(false);
    setShowBarcode(true);
  };

  const handleReprintQR = () => {
    if (!selectedReprint) return;
    setReprintQR(true);
    setReprintBarcode(false);
  };

  const handleReprintBarcode = () => {
    if (!selectedReprint) return;
    setReprintQR(false);
    setReprintBarcode(true);
  };

  // const handleSearchChange = (e) => {
  //   setReprintSearch(e.target.value);
  // };

  useEffect(() => {
    setFilteredReprint(generatedData);
  }, [generatedData]);




  const handleSearchChange = (e) => {
    const value = e.target.value;
    setReprintSearch(value);

    if (!value) {
      setFilteredReprint(generatedData); // show all if search empty
      return;
    }

    const filtered = generatedData.filter((row) =>
      Object.values(row).some((field) =>
        field?.toString().toLowerCase().includes(value.toLowerCase())
      )
    );

    setFilteredReprint(filtered);
  };





  const handlePrintBothFromDialog = () => {
    if (!selectedPart) return;
    setShowQR(true);
    setShowBarcode(true);

    setTimeout(() => {
      try {
        const pdf = new jsPDF("p", "pt", "a4");
        pdf.setFontSize(14);
        pdf.text("QR & Barcode", 60, 40);

        const qrCanvas = document.querySelector("#pendingQR canvas");
        const qrImage = qrCanvas ? qrCanvas.toDataURL("image/png") : null;

        let y = 70;
        if (qrImage) {
          pdf.addImage(qrImage, "PNG", 40, y, 200, 200);
          y += 220;
        }

        if (barcodeDataUrl) {
          pdf.addImage(barcodeDataUrl, "PNG", 40, y, 300, 80);
          y += 100;
        }

        // const detailsText = Object.entries(selectedPart)
        //   .map(([k, v]) => `${k}: ${v}`)
        //   .join("\n");
        // const lines = pdf.splitTextToSize(detailsText, 500);
        // pdf.text(lines, 40, y + 30);

        pdf.save(`${selectedPart.partNumber || "label"}_Pending.pdf`);
      } catch (error) {
        console.error("PDF generation failed:", error);
      }
    }, 600);
  };

  const handlePrintBothFromReprint = () => {
    if (!selectedReprint) return;
    setReprintQR(true);
    setReprintBarcode(true);

    setTimeout(() => {
      try {
        const pdf = new jsPDF("p", "pt", "a4");
        pdf.setFontSize(14);
        pdf.text("QR & Barcode Reprint", 60, 40);

        const qrCanvas = document.querySelector("#reprintQR canvas");
        const qrImage = qrCanvas ? qrCanvas.toDataURL("image/png") : null;

        let y = 70;
        if (qrImage) {
          pdf.addImage(qrImage, "PNG", 40, y, 200, 200);
          y += 220;
        }

        if (reprintBarcodeDataUrl) {
          pdf.addImage(reprintBarcodeDataUrl, "PNG", 40, y, 300, 80);
          y += 100;
        }

        // const detailsText = Object.entries(selectedReprint)
        //   .map(([k, v]) => `${k}: ${v}`)
        //   .join("\n");
        // const lines = pdf.splitTextToSize(detailsText, 500);
        // pdf.text(lines, 40, y + 30);

        pdf.save(`${selectedReprint.partNumber || "label"}_Reprint.pdf`);
      } catch (error) {
        console.error("PDF generation failed:", error);
      }
    }, 600);
  };

  const renderDetailRows = (obj) =>
    Object.entries(obj).map(([k, v]) => (
      <TableRow key={k}>
        <TableCell sx={{ fontWeight: "bold", color: "#1565c0" }}>{toLabel(k)}</TableCell>
        <TableCell>{v}</TableCell>
      </TableRow>
    ));

  const cardStyle = (active, from, to) => ({
    background: active ? `linear-gradient(90deg, ${from}, ${to})` : "#f5f7fa",
    color: active ? "white" : "#222",
    cursor: "pointer",
    boxShadow: active ? "0 8px 20px rgba(16,24,40,0.12)" : "0 2px 8px rgba(16,24,40,0.06)",
    borderRadius: 1,
    transition: "all 0.18s ease",
  });

  const tabOptions = [
    { label: "Barcode - Yet to Generate", value: "pending", icon: <QrCodeScannerIcon /> },
    { label: "Barcode - Generated", value: "generated", icon: <QrCodeIcon /> },
    { label: "Reprint", value: "reprint", icon: <ReplayIcon /> },
  ];


  return (
    <Box
      sx={{
        p: 4,
        minHeight: "100vh",

      }}
    >
      <Typography variant="h3" sx={{ fontWeight: 900, color: "#a4243b", mb: 3, textAlign: "center", fontFamily: 'Times New Roman' }}>
        IG STORE
      </Typography>


      {/* 
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <Button onClick={() => setActiveCard("pending")} sx={cardStyle(activeCard === "pending", "#a1170dff", "#d23e19ff")}>
            <Typography variant="h6" align="center">Barcode - Yet to Generate</Typography>
          </Button>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Button onClick={() => setActiveCard("generated")} sx={cardStyle(activeCard === "generated", "#116466", "#388E3C")}>
            <Typography variant="h6" align="center">Barcode - Generated</Typography>
          </Button>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Button onClick={() => setActiveCard("reprint")} sx={cardStyle(activeCard === "reprint", "#4B0082", "#2E8B57")}>
            <Typography variant="h6" align="center">Reprint</Typography>
          </Button>
        </Grid>
      </Grid> */}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={activeCard}
          onChange={(e, newValue) => setActiveCard(newValue)}
          centered
          textColor="primary"
          indicatorColor="primary"
        >
          {tabOptions.map((tab) => (
            <Tab
              key={tab.value}
              value={tab.value}
              icon={tab.icon}
              iconPosition="start"
              label={tab.label}
              sx={{
                textTransform: "uppercase",
                fontWeight: activeCard === tab.value ? "bold" : "regular",
                fontFamily: 'Times New Roman'
              }}
            />
          ))}
        </Tabs>
      </Box>

      <Box mt={1}>
        {activeCard === "pending" && (
          <>
            <Typography variant="h4" sx={{ mb: 2, color: "#0D3B66", fontFamily: 'Times New Roman' }}>Pending QR/Barcode GR List</Typography>
            <Paper
                sx={{ maxHeight: 300, overflow: "auto", borderRadius: 2, mb: 2 }}
              >
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    {[
                      "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No",
                      "Vendor Name", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No",
                      "Description", "Invoice Number", "Invoice Date", "Vendor Code", "Action"
                    ].map(h => (
                      <TableCell
                        key={h}
                        sx={{
                          whiteSpace: "nowrap",   // 🔥 Force header text to stay on one line
                          fontWeight: 700,
                          fontFamily: "Times New Roman",
                          fontSize: "14px",
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pendingData.map((row, i) => (
                    <TableRow key={i} hover >
                      {/* <TableCell>{row.slno}</TableCell> */}
                      <TableCell
                        onClick={() => {
                          setSelectedPart(row);
                          setShowQR(false);
                          setShowBarcode(false);
                          setBarcodeDataUrl(null);
                          setPendingDialogOpen(true);
                        }}
                        sx={{ color: "#0D47A1", cursor: "pointer", textDecoration: "underline",whiteSpace: "nowrap", fontFamily: "Times New Roman" }}
                      >
                        {row.BEL_Part_Number}
                      </TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.MPN}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Batch_Lot_No}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.DateCode}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Quantity}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.BEL_PO_No}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Vendor_Name}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.OEM_Make}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Manufacturing_Place}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.GR_No}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.GR_Date}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Reference_No}</TableCell>


                      {/* <TableCell>
                        <Button size="small" variant="contained" onClick={() => handleUpdateRow(row)}>Update</Button>
                      </TableCell> */}

                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Description}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Invoice_No}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Invoice_Dt}</TableCell>
                      <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Vendor_Code}</TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>

                          {/* Partially Completed */}
                          <label>
                            <input
                              type="checkbox"
                              checked={completionStatus[row.Reference_No]?.partial || false}
                              onChange={(e) =>
                                setCompletionStatus(prev => ({
                                  ...prev,
                                  [row.Reference_No]: {
                                    partial: e.target.checked,
                                    full: false
                                  }
                                }))
                              }
                            />
                            {" "}Partially Completed
                          </label>

                          {/* Fully Completed */}
                          <label>
                            <input
                              type="checkbox"
                              checked={completionStatus[row.Reference_No]?.full || false}
                              onChange={(e) =>
                                setCompletionStatus(prev => ({
                                  ...prev,
                                  [row.Reference_No]: {
                                    partial: false,
                                    full: e.target.checked
                                  }
                                }))
                              }
                            />
                            {" "}Fully Completed
                          </label>

                          <Button
                            size="small"
                            variant="contained"
                            disabled={!completionStatus[row.Reference_No]?.full}
                            onClick={() => handleUpdateRow(row)}
                          >
                            Update
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </>
        )}

        {activeCard === "generated" && (
          <>
            <Typography variant="h4" sx={{ mb: 2, color: "#0D3B66", fontFamily: 'Times New Roman' }}>Generated QR/Barcode GR List</Typography>
            <Paper
                sx={{ maxHeight: 300, overflow: "auto", borderRadius: 2, mb: 2 }}
              >
              <Table stickyHeader>
                <TableHead >
                <TableRow>
                    {[
                      "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No",
                      "Vendor Name", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No",
                      "Description", "Invoice Number", "Invoice Date", "Vendor Code", "Action"
                    ].map(h => (
                      <TableCell
                        key={h}
                        sx={{
                          whiteSpace: "nowrap",   // 🔥 Force header text to stay on one line
                          fontWeight: 700,
                          fontFamily: "Times New Roman",
                          fontSize: "14px",
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {
                    generatedData != undefined && (
                      <>
                        {generatedData.map((row, i) => (
                          <TableRow key={i} hover>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.SL_No}</TableCell>
                            <TableCell
                              onClick={() => {
                                setSelectedReprint(row);
                                setReprintQR(false);
                                setReprintBarcode(false);
                                setGeneratedDialogOpen(true);
                              }}
                              sx={{ color: "#0D47A1", cursor: "pointer", textDecoration: "underline", fontFamily: 'Times New Roman' }}
                            >
                              {row.BEL_Part_Number}
                            </TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.MPN}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Batch_Lot_No}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.DateCode}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Quantity}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.BEL_PO_No}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Vendor_Name}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.OEM_Make}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Manufacturing_Place}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.GR_No}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.GR_Date}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Reference_No}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Description}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Invoice_No}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Invoice_Dt}</TableCell>
                            <TableCell style={{ fontFamily: 'Times New Roman' }}>{row.Vendor_Code}</TableCell>
                          </TableRow>
                        ))}
                      </>
                    )

                  }

                </TableBody>
              </Table>
            </Paper>
          </>
        )}

        {activeCard === "reprint" && (
          <>
            <Typography variant="h4" sx={{ mb: 2, color: "#0D3B66", fontFamily: 'Times New Roman' }}>
              Reprint QR/Barcode
            </Typography>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 2, justifyContent: "center" }}>
              <Typography>Search Completed QRCode Renegerated Data</Typography>
              <TextField
                label="Search or Enter Data"
                value={reprintSearch}
                onChange={handleSearchChange}
                sx={{ minWidth: 300, bgcolor: "white" }}
              />

            </Box>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 2 }}>


              {selectedReprint && (
                <>
                  <TextField
                    label="Receipt No"
                    value={selectedReprint.receiptNo}
                    disabled
                    sx={{ width: 140 }}
                  />
                  <Button variant="contained" onClick={handleReprintQR} style={{ width: '10rem' }}>
                    View QR
                  </Button>
                  <Button
                    variant="contained"
                    sx={{ background: "#0288d1", width: '10rem' }}
                    onClick={handleReprintBarcode}
                  >
                    View Barcode
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handlePrintBothFromReprint}
                    style={{ width: '10rem' }}
                  >
                    Print Both
                  </Button>
                </>
              )}
            </Box>

            {filteredReprint.length > 0 && (
              <Paper
                sx={{ maxHeight: 300, overflow: "auto", borderRadius: 2, mb: 2 }}
              >
                <Table stickyHeader size="small">
                  <TableHead sx={{ background: "#2E8B57" }}>
                  <TableRow>
                    {[
                      "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No",
                      "Vendor Name", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No",
                      "Description", "Invoice Number", "Invoice Date", "Vendor Code", "Action"
                    ].map(h => (
                      <TableCell
                        key={h}
                        sx={{
                          whiteSpace: "nowrap",   // 🔥 Force header text to stay on one line
                          fontWeight: 700,
                          fontFamily: "Times New Roman",
                          fontSize: "14px",
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                  </TableHead>
                  <TableBody>


                    {filteredReprint.map((row) => (
                      <TableRow
                        key={row.SL_No} // use unique sl.no
                        hover
                        onClick={() => setSelectedReprint(row)}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell sx={{ color: 'blue', textDecoration: 'underline' }}>{row.BEL_Part_Number}</TableCell>
                        <TableCell>{row.MPN}</TableCell>
                        <TableCell>{row.Batch_Lot_No}</TableCell>
                        <TableCell>{row.DateCode}</TableCell>
                        <TableCell>{row.Quantity}</TableCell>
                        <TableCell>{row.BEL_PO_No}</TableCell>
                        <TableCell>{row.Vendor_Name}</TableCell>
                        <TableCell>{row.OEM_Make}</TableCell>
                        <TableCell>{row.Manufacturing_Place}</TableCell>
                        <TableCell>{row.GR_No}</TableCell>
                        <TableCell>{row.GR_Date}</TableCell>
                        <TableCell>{row.Description}</TableCell>
                        <TableCell>{row.Invoice_No}</TableCell>
                        <TableCell>{row.Invoice_Dt}</TableCell>
                        <TableCell>{row.Vendor_Code}</TableCell>
                      </TableRow>
                    ))}

                  </TableBody>
                </Table>
              </Paper>
            )}






            {selectedReprint && (reprintQR || reprintBarcode) && (
              <Box ref={printRef} sx={{ textAlign: "center", mt: 2 }}>
                {reprintQR && (
                  <Box id="reprintQR">
                    <QRCodeCanvas
                      value={formatDetailsAsText(selectedReprint)}
                      size={220}
                      includeMargin
                    />
                  </Box>
                )}
                {reprintBarcode && reprintBarcodeDataUrl && (
                  <Box component="div" sx={{ mt: 1 }}>
                    <img
                      src={reprintBarcodeDataUrl}
                      alt="barcode"
                      style={{ marginTop: 10, height: 80 }}
                    />
                  </Box>
                )}
              </Box>
            )}
          </>
        )}


      </Box>

      {/* Pending Dialog */}
      <Dialog open={pendingDialogOpen} onClose={() => setPendingDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: "#0D47A1", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Pending Part Details</span>
          <IconButton size="small" sx={{ color: "white", backgroundColor: "red", width: "2rem" }} onClick={() => setPendingDialogOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>


          {selectedPart ? (
            <>
              <Table size="small"><TableBody>{renderDetailRows(selectedPart)}</TableBody></Table>
              <Box ref={printRef} sx={{ textAlign: "center", mt: 3, display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                {showQR && (
                  <Box id="pendingQR">
                    <QRCodeCanvas value={formatDetailsAsText(selectedPart)} size={220} includeMargin />
                  </Box>
                )}
                {showBarcode && barcodeDataUrl && (
                  <img src={barcodeDataUrl} alt="barcode" style={{ marginTop: 10, height: 80 }} />
                )}
              </Box>
            </>
          ) : (
            <Typography>No part selected.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          {/* <Button onClick={handleGenerateQR} variant="contained" color="primary">Generate QR</Button>
          <Button onClick={handleGenerateBarcode} variant="contained" color="secondary">Generate Barcode</Button>
          <Button onClick={handlePrintBothFromDialog} variant="outlined" color="success">Print Both</Button> */}


          <Button
            onClick={handleGenerateQR}
            variant="contained"
            color="primary"
            disabled={!completionStatus[selectedPart?.receiptNo]?.full}
          >
            Generate QR
          </Button>

          <Button
            onClick={handleGenerateBarcode}
            variant="contained"
            color="secondary"
            disabled={!completionStatus[selectedPart?.receiptNo]?.full}
          >
            Generate Barcode
          </Button>

          <Button
            onClick={handlePrintBothFromDialog}
            variant="outlined"
            color="success"
            disabled={!completionStatus[selectedPart?.receiptNo]?.full}
          >
            Print Both
          </Button>


        </DialogActions>
      </Dialog>

      {/* Generated Dialog */}
      <Dialog open={generatedDialogOpen} onClose={() => setGeneratedDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: "#116466", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Generated Part Details</span>
          <IconButton size="small" sx={{ color: "white", backgroundColor: "red", width: "2rem" }} onClick={() => setGeneratedDialogOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedReprint ? (
            <>
              <Table size="small"><TableBody>{renderDetailRows(selectedReprint)}</TableBody></Table>
              <Box ref={printRef} sx={{ textAlign: "center", mt: 3, display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                {reprintQR && (
                  <Box id="reprintQR">
                    <QRCodeCanvas value={formatDetailsAsText(selectedReprint)} size={150} includeMargin />
                  </Box>
                )}
                {reprintBarcode && reprintBarcodeDataUrl && (
                  <img src={reprintBarcodeDataUrl} alt="barcode" style={{ marginTop: 10, height: 80 }} />
                )}
              </Box>
            </>
          ) : (
            <Typography>No generated part selected.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={handleReprintQR}>View QR</Button>
          <Button variant="contained" sx={{ background: "#0288d1" }} onClick={handleReprintBarcode}>View Barcode</Button>
          <Button variant="outlined" onClick={handlePrintBothFromReprint}>Print Both</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default GrQrorBarCodeGenetion;

