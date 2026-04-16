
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
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import JsBarcode from "jsbarcode";
import { useReactToPrint } from "react-to-print";
import { QRCodeCanvas } from "qrcode.react";
import { jsPDF } from "jspdf";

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
          slno: item.SL_No,
          partNumber: item.BEL_Part_Number,
          mpn: item.MPN,
          batchNo: item.Batch_Lot_No,
          dateCode: item.DateCode,
          quantity: item.Quantity,
          poNo: item.BEL_PO_No,
          oemMake: item.OEM_Make,
          manufacture: item.Manufacturing_Place,
          grNo: item.GR_No || "",
          vendorname:item.Vendor_Name,
          grDate: item.GR_Date ? item.GR_Date.split("T")[0] : "",
          receiptNo: item.Reference_No || "",
        }));
        setPendingData(formattedData);
      } catch {
  
      }
    };
    fetchData();
  }, []);

  // Barcode generation for selectedPart
  useEffect(() => {
    if (showBarcode && selectedPart) {
      const val = selectedPart.referenceNo || selectedPart.partNumber || "";
      setBarcodeDataUrl(generateBarcodeDataUrl(val, { lineColor: "#0D47A1" }));
    }
  }, [showBarcode, selectedPart]);

  // Barcode generation for selectedReprint
  useEffect(() => {
    if (reprintBarcode && selectedReprint) {
      const val = selectedReprint.referenceNo || selectedReprint.partNumber || "";
      setReprintBarcodeDataUrl(generateBarcodeDataUrl(val, { lineColor: "#0D47A1" }));
    }
  }, [reprintBarcode, selectedReprint]);

  // useEffect(()=>{
  //    const fetchData1 = async () => {
  //     try {
  //       setLoading(true);

  //       setGeneratedData(response.data); // Save fetched data
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  // })


  //   // Fetch data initially
  //   useEffect(() => {
  //     fetchData1();
  //   }, [generatedData]);


  // Fetch data pending gr list
  useEffect(() => {
    const fetchGeneratedData = async () => {
      try {
        const res = await axios.get("http://192.168.0.149:8000/generateddetails");
        const formattedData = res.data.map((item) => ({
          slno: item.SL_No,
          partNumber: item.BEL_Part_Number,
          mpn: item.MPN,
          batchNo: item.Batch_Lot_No,
          dateCode: item.DateCode,
          quantity: item.Quantity,
          poNo: item.BEL_PO_No,
          vendorname:item.Vendor_Name,
          oemMake: item.OEM_Make,
          manufacture: item.Manufacturing_Place,
          grNo: item.GR_No || "",
          grDate: item.GR_Date ? item.GR_Date.split("T")[0] : "",
          receiptNo: item.Reference_No || "",
        }));
        setGeneratedData(formattedData);
      } catch (err) {
        console.error("Error fetching generated details:", err);
      }
    };

    fetchGeneratedData();
  }, [updateCounter]); // 👈 re-fetch every time counter increments


  // Handlers
  // const handleUpdateRow = (row) => {
  //   // Create updated row with unique reference number
  //   const updatedRow = { ...row, referenceNo: `REF-${row.grNo || Date.now()}` };

  //   // Add updated row to generatedData
  //   setGeneratedData((prev) => [...prev, updatedRow]);

  //   // Remove only the row with the matching sl.no from pendingData
  //   setPendingData((prev) => prev.filter((r) => r.slno !== row.slno));

  //   alert(`Barcode generated for Part: ${row.partNumber}, Sl.No: ${row.slno}`);

  //   let data = {





  //     "Timestamp":"2025-10-31T13:13:34",
  //     "SL_No":1,
  //     "BEL_Part_Number":451513820147,
  //     "MPN":"XIHEECNASF-12.000000MHZ",
  //     "Batch_Lot_No":"118-250900019-001",
  //     "DateCode":2534,
  //     "Quantity":65000,
  //     "BEL_PO_No":"BEPO / EP / 4100162120",
  //     "Vendor_Name":"DTDS TECHNOLOGY",
  //     "OEM_Make":"TAITIEN",
  //     "Manufacturing_Place":"CHINA",
  //     "GR_No":"E6A4A739",
  //     "GR_Date":"2025-10-31T00:00:00",
  //     "Reference_No":"85A22059"



  // }  


  // console.log("after changing    fdsgfsgfdgdgdgd", data)

  // var API2 = '/updatedetails';
  // // var baseURL = "http://192.168.0.20:8081" + API2

  // var baseURL = "http://192.168.0.149:8000" + API2

  // axios.post(baseURL, data)
  // .then((response) => {
  //     console.log(response);

  // })
  // .then((data) => {
  //     // console.log(data);
  //     alert("Updated Sucessfully");
  // })
  // .catch((error) => {
  //     // console.log(error);
  //     alert(" Not Updated Sucessfully,Error");
  // })
  // };

  // const handleUpdateRow = (row) => {
  //   // Create updated row with unique reference number and current timestamp
  //   const updatedRow = {
  //     ...row,
  //     referenceNo: `REF-${row.grNo || Date.now()}`,
  //     timestamp: new Date().toISOString(), // Current timestamp in ISO format
  //   };

  //   // Prepare data for API (you can adjust field names as needed)
  //   const data = {
  //     Timestamp: updatedRow.timestamp,
  //     SL_No: row.slno,
  //     BEL_Part_Number: row.partNumber,
  //     MPN: row.mpn,
  //     Batch_Lot_No: row.batchNo,
  //     DateCode: row.dateCode,
  //     Quantity: row.quantity,
  //     BEL_PO_No: row.poNo,
  //     Vendor_Name: "Priya",
  //     OEM_Make: row.oemMake,
  //     Manufacturing_Place: row.manufacture,
  //     GR_No: row.grNo,
  //     GR_Date: row.grDate,
  //     Reference_No: updatedRow.referenceNo,
  //   };

  //   console.log("Updating row with data:", data);

  //   const baseURL = "http://192.168.0.149:8000/updatedetails";

  //   axios.post(baseURL, data)
  //     .then((response) => {
  //       console.log("Update successful:", response.data);

  //       // Remove the row from pendingData after successful update
  //       setPendingData((prev) => prev.filter((r) => r.slno !== row.slno));

  //       alert(`✅ Updated successfully for Part: ${row.partNumber}, Sl.No: ${row.slno}`);
  //     })
  //     .catch((error) => {
  //       console.error("❌ Update failed:", error);
  //       alert("Update failed, please try again.");
  //     });
  // };

  const handleUpdateRow = (row) => {
    const updatedRow = {
      ...row,
      referenceNo: `REF-${row.grNo || Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    const data = {
      Timestamp: updatedRow.timestamp,
      SL_No: row.slno,
      BEL_Part_Number: row.partNumber,
      MPN: row.mpn,
      Batch_Lot_No: row.batchNo,
      DateCode: row.dateCode,
      Quantity: row.quantity,
      BEL_PO_No: row.poNo,
      Vendor_Name: row.vendorname,
      OEM_Make: row.oemMake,
      Manufacturing_Place: row.manufacture,
      GR_No: row.grNo,
      GR_Date: row.grDate,
      Reference_No:row.receiptNo,
    };

    const baseURL = "http://192.168.0.149:8000/updatedetails";

    axios.post(baseURL, data)
      .then((response) => {
        console.log("✅ Update successful:", response.data);

        // remove from pending immediately
        setPendingData((prev) => prev.filter((r) => r.slno !== row.slno));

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



  // const filteredReprint = generatedData.filter((item) => {
  //   if (!reprintSearch) return true;
  //   const search = reprintSearch.toLowerCase();

  //   // Combine all searchable fields into one string
  //   return (
  //     item.partNumber?.toLowerCase().includes(search) ||
  //     item.mpn?.toLowerCase().includes(search) ||
  //     item.batchNo?.toLowerCase().includes(search) ||
  //     item.dateCode?.toLowerCase().includes(search) ||
  //     item.quantity?.toString().toLowerCase().includes(search) ||
  //     item.poNo?.toLowerCase().includes(search) ||
  //     item.oemMake?.toLowerCase().includes(search) ||
  //     item.manufacture?.toLowerCase().includes(search) ||
  //     item.grNo?.toLowerCase().includes(search) ||
  //     item.grDate?.toLowerCase().includes(search) ||
  //     item.receiptNo?.toLowerCase().includes(search)
  //   );
  // });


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

  return (
    <Box sx={{ p: 4, minHeight: "100vh", background: "linear-gradient(180deg,#f7f9fc 0%,#eef3f8 100%)" }}>
      <Typography variant="h4" sx={{ fontWeight: 700, color: "#0D3B66", mb: 3, textAlign: "center" }}>
        Welcome to IG Store
      </Typography>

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
      </Grid>

      <Box mt={4}>
        {activeCard === "pending" && (
          <>
            <Typography variant="h6" sx={{ mb: 2, color: "#0D3B66" }}>Pending QR/Barcode GR List</Typography>
            <Paper sx={{ overflow: "auto", borderRadius: 2 }}>
              <Table stickyHeader>
                <TableHead sx={{ background: "#0D47A1" }}>
                  <TableRow>
                    {["Sl No", "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No","Vendor Name", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No", "Action"].map((h) => (
                      <TableCell key={h} sx={{ fontWeight: 700, color: "black" }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pendingData.map((row, i) => (
                    <TableRow key={i} hover>
                      <TableCell>{row.slno}</TableCell>
                      <TableCell
                        onClick={() => {
                          setSelectedPart(row);
                          setShowQR(false);
                          setShowBarcode(false);
                          setBarcodeDataUrl(null);
                          setPendingDialogOpen(true);
                        }}
                        sx={{ color: "#0D47A1", cursor: "pointer", textDecoration: "underline" }}
                      >
                        {row.partNumber}
                      </TableCell>
                      <TableCell>{row.mpn}</TableCell>
                      <TableCell>{row.batchNo}</TableCell>
                      <TableCell>{row.dateCode}</TableCell>
                      <TableCell>{row.quantity}</TableCell>
                      <TableCell>{row.poNo}</TableCell>
                      <TableCell>{row.vendorname}</TableCell>
                      <TableCell>{row.oemMake}</TableCell>
                      <TableCell>{row.manufacture}</TableCell>
                      <TableCell>{row.grNo}</TableCell>
                      <TableCell>{row.grDate}</TableCell>
                      <TableCell>{row.receiptNo}</TableCell>
                      <TableCell>
                        <Button size="small" variant="contained" onClick={() => handleUpdateRow(row)}>Update</Button>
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
            <Typography variant="h6" sx={{ mb: 2, color: "#0D3B66" }}>Generated QR/Barcode GR List</Typography>
            <Paper sx={{ overflow: "auto", borderRadius: 2 }}>
              <Table stickyHeader>
                <TableHead sx={{ background: "#116466" }}>
                  <TableRow>
                    {["SL No", "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No","Vendor Name", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No"].map((h) => (
                      <TableCell key={h} sx={{ fontWeight: 700, color: "black" }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {
                    generatedData != undefined && (
                      <>
                        {generatedData.map((row, i) => (
                          <TableRow key={i} hover>
                            <TableCell>{row.slno}</TableCell>
                            <TableCell
                              onClick={() => {
                                setSelectedReprint(row);
                                setReprintQR(false);
                                setReprintBarcode(false);
                                setGeneratedDialogOpen(true);
                              }}
                              sx={{ color: "#0D47A1", cursor: "pointer", textDecoration: "underline" }}
                            >
                              {row.partNumber}
                            </TableCell>
                            <TableCell>{row.mpn}</TableCell>
                            <TableCell>{row.batchNo}</TableCell>
                            <TableCell>{row.dateCode}</TableCell>
                            <TableCell>{row.quantity}</TableCell>
                            <TableCell>{row.poNo}</TableCell>
                            <TableCell>{row.vendorname}</TableCell>
                            <TableCell>{row.oemMake}</TableCell>
                            <TableCell>{row.manufacture}</TableCell>
                            <TableCell>{row.grNo}</TableCell>
                            <TableCell>{row.grDate}</TableCell>
                            <TableCell>{row.receiptNo}</TableCell>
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
            <Typography variant="h6" sx={{ mb: 2, color: "#0D3B66" }}>
              Reprint QR/Barcode
            </Typography>
            <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 2 }}>
              <TextField
                label="Search or Enter Data"
                value={reprintSearch}
                onChange={handleSearchChange}
                sx={{ minWidth: 300, bgcolor: "white" }}
              />

              {selectedReprint && (
                <>
                  <TextField
                    label="Receipt No"
                    value={selectedReprint.receiptNo}
                    disabled
                    sx={{ width: 140 }}
                  />
                  <Button variant="contained" onClick={handleReprintQR} style={{width:'10rem'}}>
                    View QR
                  </Button>
                  <Button
                    variant="contained"
                    sx={{ background: "#0288d1",width:'10rem' }}
                    onClick={handleReprintBarcode}
                  >
                    View Barcode
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handlePrintBothFromReprint}
                    style={{width:'10rem'}}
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
                        "Part Number",
                        "MPN",
                        "Batch No",
                        "Date Code",
                        "Quantity",
                        "PO No",
                        "OEM Make",
                        "Manufacture",
                        "GR No",
                        "GR Date",
                        "Receipt No",
                      ].map((h) => (
                        <TableCell
                          key={h}
                          sx={{ fontWeight: 700, color: "black" }}
                        >
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
               

                    {filteredReprint.map((row) => (
                      <TableRow
                        key={row.slNo} // use unique sl.no
                        hover
                        onClick={() => setSelectedReprint(row)}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell sx={{color:'blue',textDecoration:'underline'}}>{row.partNumber}</TableCell>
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
          <Button onClick={handleGenerateQR} variant="contained" color="primary">Generate QR</Button>
          <Button onClick={handleGenerateBarcode} variant="contained" color="secondary">Generate Barcode</Button>
          <Button onClick={handlePrintBothFromDialog} variant="outlined" color="success">Print Both</Button>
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

