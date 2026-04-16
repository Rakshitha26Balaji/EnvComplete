// // import React from "react";
// import { Typography, Box } from "@mui/material";

// export default function SubContractInspection() {
//   return (
//     <Box sx={{ p: 4, textAlign: "center" }}>
//       <Typography variant="h4" color="secondary" gutterBottom>
//         Sub Contract Inspection Page
//       </Typography>
//       <Typography>Details and inspection workflow will appear here.</Typography>
//     </Box>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
// MUI icons
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import SummarizeIcon from "@mui/icons-material/Summarize";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Tooltip,
} from "@mui/material";
import PauseCircleOutlineIcon from '@mui/icons-material/PauseCircleOutline';
import { QRCodeSVG } from "qrcode.react";
import axios from "axios";

// ---------------------------------------------------------
// Single-file comprehensive Inspection Form
// - Tabs: Pending / Accepted / Rejected / Total
// - Fetch GR data via axios (with dummy fallback on error)
// - Select a GR row -> shows details
// - Select item type (mechanical, electrical, electro mechanical)
// - If mechanical selected: choose sample size (no negatives)
// - Measurement table: basic value, tolerance, upper & lower limits
//   and sample observation columns created according to sample size
// - Add Row / Delete Row / Save
// - Indenter intervention checkbox which will put process on hold
// - Calculate accepted / rejected samples (based on limits)
// - Inspector & Approver: staff no, name and signature
// - ACCEPT QR and REJECT QR buttons (enabled only after sample selection
//   and computation)
// ---------------------------------------------------------

export default function InspectionFormFull() {
  // ---------- Tabs ----------
  const [tab, setTab] = useState("Pending");

  // ---------- GR Data (from axios) ----------
  const [grData, setGrData] = useState([]);
  useEffect(() => {
    let mounted = true;
    (async function fetchGR() {
      try {
        const res = await axios.get("http://192.168.0.149:8000/generateddetails");
        if (!mounted) return;
        const formatted = res.data.map((it, idx) => ({
          slno: it.SL_No ?? idx + 1,
          partNumber: it.BEL_Part_Number ?? "",
          mpn: it.MPN ?? "",
          batchNo: it.Batch_Lot_No ?? "",
          dateCode: it.DateCode ?? "",
          quantity: it.Quantity ?? 0,
          poNo: it.BEL_PO_No ?? "",
          vendor: it.Vendor_Name ?? "",
          oemMake: it.OEM_Make ?? "",
          manufacture: it.Manufacturing_Place ?? "",
          grNo: it.GR_No ?? "",
          grDate: it.GR_Date ? String(it.GR_Date).split("T")[0] : "",
          receiptNo: it.Reference_No ?? "",
        }));
        setGrData(formatted);
      } catch (e) {
        // dummy fallback data
        if (!mounted) return;
        setGrData([
          {
            slno: 1,
            partNumber: "BEL-12345",
            mpn: "MPN-67890",
            batchNo: "BATCH-001",
            dateCode: "2025-01-15",
            quantity: 100,
            poNo: "PO-5678",
            vendor: "ABC Electronics",
            oemMake: "XYZ Corp",
            manufacture: "Bangalore",
            grNo: "GR-001",
            grDate: "2025-01-20",
            receiptNo: "REF-123",
          },
          {
            slno: 2,
            partNumber: "BEL-54321",
            mpn: "MPN-09876",
            batchNo: "BATCH-002",
            dateCode: "2025-02-10",
            quantity: 200,
            poNo: "PO-9012",
            vendor: "DEF Components",
            oemMake: "LMN Industries",
            manufacture: "Chennai",
            grNo: "GR-002",
            grDate: "2025-02-15",
            receiptNo: "REF-456",
          },
        ]);
      }
    })();
    return () => (mounted = false);
  }, []);

  // ---------- Selected GR Row ----------
  const [selectedSlNo, setSelectedSlNo] = useState(null);
  const selectedRow = grData.find((r) => r.slno === selectedSlNo) || null;

  // ---------- Item Type & Sample Size ----------
  const [itemType, setItemType] = useState(""); // mechanical/electrical/electro mechanical
  const [sampleSize, setSampleSize] = useState(0); // must be >= 0

  // ---------- Measurement rows ----------
  // each measurement row: { id, basicValue, tolerance, upperLimit, lowerLimit, observed: [n values], acceptedCount, rejectedCount }
  const defaultMeasurementRow = () => ({
    id: Date.now() + Math.random(),
    basicValue: "",
    tolerance: "",
    upperLimit: "",
    lowerLimit: "",
    observed: Array(sampleSize).fill("") ,
    acceptedCount: 0,
    rejectedCount: 0,
  });

  const [measurementRows, setMeasurementRows] = useState([defaultMeasurementRow()]);

  // whenever sampleSize changes, update observed arrays in each measurement row
  useEffect(() => {
    setMeasurementRows((rows) =>
      rows.map((r) => ({ ...r, observed: Array(sampleSize).fill("") }))
    );
  }, [sampleSize]);

  // ---------- Indenter intervention (process hold) ----------
  const [indenterIntervention, setIndenterIntervention] = useState(false);
  const [processOnHold, setProcessOnHold] = useState(false);

  useEffect(() => {
    // if intervention required, put on hold
    setProcessOnHold(indenterIntervention);
  }, [indenterIntervention]);

  // ---------- Inspector / Approver ----------
  const [inspector, setInspector] = useState({ staffNo: "", name: "", signature: "" });
  const [approver, setApprover] = useState({ staffNo: "", name: "", signature: "" });




  // ---------- Helpers: add / delete measurement row ----------
  const addMeasurementRow = () =>
    setMeasurementRows((r) => [...r, { ...defaultMeasurementRow(), observed: Array(sampleSize).fill("") }]);
  const deleteMeasurementRow = () =>
    setMeasurementRows((r) => (r.length > 1 ? r.slice(0, -1) : r));

  // ---------- Change handlers for measurement table ----------
  const handleMeasurementChange = (rowId, field, value) => {
    setMeasurementRows((rows) =>
      rows.map((r) => (r.id === rowId ? { ...r, [field]: value } : r))
    );
  };

  const handleObservedChange = (rowId, obsIndex, value) => {
    const numericRegex = /^\d*\.?\d*$/; // allow decimal numbers
    if (value !== "" && !numericRegex.test(value)) return; // simple validation
    setMeasurementRows((rows) =>
      rows.map((r) =>
        r.id === rowId ? { ...r, observed: r.observed.map((o, i) => (i === obsIndex ? value : o)) } : r
      )
    );
  };

  // ---------- Compute results (accepted/rejected) ----------
  const computeResults = () => {
    setMeasurementRows((rows) =>
      rows.map((r) => {
        const upper = Number(r.upperLimit);
        const lower = Number(r.lowerLimit);
        let accepted = 0;
        for (let i = 0; i < sampleSize; i++) {
          const val = Number(r.observed[i]);
          if (isNaN(val)) continue; // ignore empty
          if (!isNaN(lower) && !isNaN(upper) && val >= lower && val <= upper) accepted++;
        }
        const rejected = sampleSize - accepted;
        return { ...r, acceptedCount: accepted, rejectedCount: rejected };
      })
    );
  };

  // total accepted/rejected across all measurement rows
  const totals = measurementRows.reduce(
    (acc, r) => ({
      accepted: acc.accepted + Number(r.acceptedCount || 0),
      rejected: acc.rejected + Number(r.rejectedCount || 0),
    }),
    { accepted: 0, rejected: 0 }
  );

  // ---------- Save handler ----------
  const handleSave = () => {
    // basic validation
    if (!selectedRow) return alert("Select a GR row first.");
    if (!itemType) return alert("Select item type.");
    if (itemType === "mechanical" && sampleSize <= 0) return alert("Set a positive sample size for mechanical items.");

    // compute results if not computed
    computeResults();

    const payload = {
      gr: selectedRow,
      itemType,
      sampleSize,
      measurementRows,
      inspector,
      approver,
      totals,
      indenterIntervention,
    };

    console.log("Saved Inspection Payload:", payload);
    alert("Saved locally (console). Implement backend POST as required.");
  };

  // ---------- QR dialog ----------
  const [qrOpen, setQrOpen] = useState(false);
  const [qrType, setQrType] = useState(null);
  const [qrPayload, setQrPayload] = useState("");

  const buildQrPayload = (type) => {
    const p = {
      result: type === "accept" ? "ACCEPTED" : "REJECTED",
      grNo: selectedRow?.grNo || "",
      partNumber: selectedRow?.partNumber || "",
      sampleSize,
      totals,
      inspectorName: inspector.name,
      approverName: approver.name,
      date: new Date().toISOString().split("T")[0],
    };
    return Object.entries(p).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join("\n");
  };

  const openQr = (type) => {
    // QR only allowed if there is at least one sample and totals computed
    if (sampleSize <= 0) return alert("Set sample size and compute results before generating QR.");
    const payload = buildQrPayload(type);
    setQrType(type);
    setQrPayload(payload);
    setQrOpen(true);
  };

  // ---------- Render UI ----------
  return (
    <Box sx={{ p: 2 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" align="center" sx={{ fontWeight: 800, mb: 2 }}>
            SUB CONTRACT INSPECTION FORM
          </Typography>

          {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(e, val) => setTab(val)}
          centered
          textColor="primary"
          indicatorColor="primary"
          sx={{
            mb: 3,
            "& .MuiTab-root": {
              fontWeight: "bold",
              fontSize: "1rem",
              textTransform: "none",
              display: "flex",
              alignItems: "center",
              gap: 1,
            },
          }}
        >
          <Tab icon={<PendingActionsIcon />} label="Pending" value="Pending" />
          <Tab
            icon={<CheckCircleIcon color="success" />}
            label="Accepted"
            value="Accepted"
          />
          <Tab
            icon={<CancelIcon color="error" />}
            label="Rejected"
            value="Rejected"
          />
          <Tab
            icon={<SummarizeIcon color="primary" />}
            label="Total"
            value="Total"
          />
        </Tabs>

          <Box mt={3}>
            {tab === "Pending" && (
              <Grid container spacing={2}>
                {/* LEFT: GR table */}
                <Grid item xs={12} md={12}>
                  <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      Pending GRs
                    </Typography>
                    <TableContainer>
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            {[
                              "Sl No",
                              "BEL Part Number",
                              "MPN",
                              "Batch No",
                              "Date Code",
                              "Quantity",
                              "BEL PO No",
                              "Vendor",
                            ].map((h) => (
                              <TableCell key={h} sx={{ fontWeight: 700 }}>
                                {h}
                              </TableCell>
                            ))}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {grData.map((r) => (
                            <TableRow
                              key={r.slno}
                              hover
                              onClick={() => setSelectedSlNo(r.slno)}
                              sx={{ backgroundColor: selectedSlNo === r.slno ? "#e8f5e9" : 'inherit', cursor: 'pointer' }}
                            >
                              <TableCell>{r.slno}</TableCell>
                              <TableCell>{r.partNumber}</TableCell>
                              <TableCell>{r.mpn}</TableCell>
                              <TableCell>{r.batchNo}</TableCell>
                              <TableCell>{r.dateCode}</TableCell>
                              <TableCell>{r.quantity}</TableCell>
                              <TableCell>{r.poNo}</TableCell>
                              <TableCell>{r.vendor}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Paper>

                  {/* Brief GR details below */}
                  <Paper sx={{ p: 2, mt: 2 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Selected GR Details
                    </Typography>
                    {selectedRow ? (
                      <Table size="small">
                        <TableBody>
                          {Object.entries({
                            "Part No": selectedRow.partNumber,
                            "MPN": selectedRow.mpn,
                            "Batch No": selectedRow.batchNo,
                            "Qty": selectedRow.quantity,
                            "PO No": selectedRow.poNo,
                            "Vendor": selectedRow.vendor,
                            "GR No": selectedRow.grNo,
                            "GR Date": selectedRow.grDate,
                          }).map(([k, v]) => (
                            <TableRow key={k}>
                              <TableCell sx={{ fontWeight: 700 }}>{k}</TableCell>
                              <TableCell>{v}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <Typography variant="body2">Click a GR in the left table to view details.</Typography>
                    )}
                  </Paper>
                </Grid>

                {/* RIGHT: Inspection form */}
                <Grid item xs={12} md={12}>
                  <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      Inspection Configuration
                    </Typography>

                    {/* Select item type */}
                    <Stack direction="row" spacing={2} alignItems="center">
                      <TextField
                        select
                        label="Select Item Type"
                        value={itemType}
                        onChange={(e) => setItemType(e.target.value)}
                        size="small"
                        sx={{ minWidth: 220 }}
                      >
                        <MenuItem value="mechanical">Mechanical</MenuItem>
                        <MenuItem value="electrical">Electrical</MenuItem>
                        <MenuItem value="electro-mechanical">Electro Mechanical</MenuItem>
                      </TextField>

                      {/* sample size only shown for mechanical */}
                      {itemType === "mechanical" && (
                        <TextField
                          label="Sample Size"
                          type="number"
                          size="small"
                          inputProps={{ min: 0 }}
                          value={sampleSize}
                          onChange={(e) => {
                            const v = Math.max(0, Number(e.target.value || 0));
                            setSampleSize(Number.isNaN(v) ? 0 : v);
                          }}
                          sx={{ width: 140 }}
                        />
                      )}

                      {/* Indenter intervention control */}
                      <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Checkbox
                          checked={indenterIntervention}
                          onChange={(e) => setIndenterIntervention(e.target.checked)}
                        />
                        <Typography>Indenter Intervention Required</Typography>
                        {processOnHold && (
                          <Tooltip title="Process is on hold until indenter responds">
                            <PauseCircleOutlineIcon color="warning" />
                          </Tooltip>
                        )}
                      </Box>
                    </Stack>

                    <Divider sx={{ my: 2 }} />

                    {/* Measurements table: disabled when processOnHold is true */}
                    <Box sx={{ opacity: processOnHold ? 0.6 : 1 }}>
                      <Typography variant="subtitle2" sx={{ mb: 1 }}>Measurements</Typography>

                      <TableContainer component={Paper}>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell sx={{ fontWeight: 700 }}>#</TableCell>
                              <TableCell sx={{ fontWeight: 700 }}>Basic Value</TableCell>
                              <TableCell sx={{ fontWeight: 700 }}>Tolerance</TableCell>
                              <TableCell sx={{ fontWeight: 700 }}>Upper Limit</TableCell>
                              <TableCell sx={{ fontWeight: 700 }}>Lower Limit</TableCell>
                              {Array.from({ length: Math.max(1, sampleSize) }).map((_, i) => (
                                <TableCell key={i} sx={{ fontWeight: 700, textAlign: 'center' }}>{`S${i + 1}`}</TableCell>
                              ))}
                              <TableCell sx={{ fontWeight: 700 }}>Accepted</TableCell>
                              <TableCell sx={{ fontWeight: 700 }}>Rejected</TableCell>
                            </TableRow>
                          </TableHead>

                          <TableBody>
                            {measurementRows.map((mr, idx) => (
                              <TableRow key={mr.id}>
                                <TableCell>{idx + 1}</TableCell>
                                <TableCell>
                                  <TextField
                                    variant="standard"
                                    value={mr.basicValue}
                                    onChange={(e) => handleMeasurementChange(mr.id, 'basicValue', e.target.value)}
                                    size="small"
                                    disabled={processOnHold}
                                  />
                                </TableCell>
                                <TableCell>
                                  <TextField
                                    variant="standard"
                                    value={mr.tolerance}
                                    onChange={(e) => handleMeasurementChange(mr.id, 'tolerance', e.target.value)}
                                    size="small"
                                    disabled={processOnHold}
                                  />
                                </TableCell>
                                <TableCell>
                                  <TextField
                                    variant="standard"
                                    value={mr.upperLimit}
                                    onChange={(e) => handleMeasurementChange(mr.id, 'upperLimit', e.target.value)}
                                    size="small"
                                    disabled={processOnHold}
                                  />
                                </TableCell>
                                <TableCell>
                                  <TextField
                                    variant="standard"
                                    value={mr.lowerLimit}
                                    onChange={(e) => handleMeasurementChange(mr.id, 'lowerLimit', e.target.value)}
                                    size="small"
                                    disabled={processOnHold}
                                  />
                                </TableCell>

                                {Array.from({ length: Math.max(1, sampleSize) }).map((_, i) => (
                                  <TableCell key={i}>
                                    <TextField
                                      variant="standard"
                                      value={mr.observed[i] ?? ''}
                                      onChange={(e) => handleObservedChange(mr.id, i, e.target.value)}
                                      size="small"
                                      disabled={processOnHold}
                                    />
                                  </TableCell>
                                ))}

                                <TableCell>{mr.acceptedCount}</TableCell>
                                <TableCell>{mr.rejectedCount}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>

                      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                        <Button variant="contained" onClick={addMeasurementRow} disabled={processOnHold}>
                          Add Row
                        </Button>
                        <Button variant="contained" color="error" onClick={deleteMeasurementRow} disabled={processOnHold}>
                          Delete Row
                        </Button>
                        <Button variant="contained" color="primary" onClick={computeResults} disabled={processOnHold}>
                          Compute Results
                        </Button>
                        <Button variant="contained" color="success" onClick={handleSave} disabled={processOnHold}>
                          Save
                        </Button>
                      </Stack>

                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2">Totals: Accepted: {totals.accepted} | Rejected: {totals.rejected}</Typography>
                      </Box>

                      {/* Inspector / Approver section */}
                      <Divider sx={{ my: 2 }} />
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Typography sx={{ fontWeight: 700 }}>Inspected By</Typography>
                          <TextField
                            label="Staff No"
                            size="small"
                            fullWidth
                            value={inspector.staffNo}
                            onChange={(e) => setInspector((s) => ({ ...s, staffNo: e.target.value }))}
                            sx={{ my: 1 }}
                          />
                          <TextField
                            label="Name"
                            size="small"
                            fullWidth
                            value={inspector.name}
                            onChange={(e) => setInspector((s) => ({ ...s, name: e.target.value }))}
                            sx={{ my: 1 }}
                          />
                          <Typography variant="caption">Signature</Typography>
                          <Box sx={{ border: '1px solid #ccc', mt: 1 }}>
                            
                          </Box>
                        
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <Typography sx={{ fontWeight: 700 }}>Approved By</Typography>
                          <TextField
                            label="Staff No"
                            size="small"
                            fullWidth
                            value={approver.staffNo}
                            onChange={(e) => setApprover((s) => ({ ...s, staffNo: e.target.value }))}
                            sx={{ my: 1 }}
                          />
                          <TextField
                            label="Name"
                            size="small"
                            fullWidth
                            value={approver.name}
                            onChange={(e) => setApprover((s) => ({ ...s, name: e.target.value }))}
                            sx={{ my: 1 }}
                          />
                          <Typography variant="caption">Signature</Typography>
                          <Box sx={{ border: '1px solid #ccc', mt: 1 }}>
                  
                          </Box>
                        
                        </Grid>
                      </Grid>

                      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                        <Button variant="contained" color="success" onClick={() => openQr('accept')}>
                          ACCEPT QR
                        </Button>
                        <Button variant="contained" color="error" onClick={() => openQr('reject')}>
                          REJECT QR
                        </Button>
                      </Stack>
                    </Box>

                    {/* If process is on hold show a prominent message */}
                    {processOnHold && (
                      <Paper sx={{ mt: 2, p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                        <PauseCircleOutlineIcon color="warning" sx={{ fontSize: 40 }} />
                        <Box>
                          <Typography variant="body1">Process is on hold awaiting indenter response.</Typography>
                          <Typography variant="caption">Click resume to continue (simulate indenter reply).</Typography>
                          <Box sx={{ mt: 1 }}>
                            <Button onClick={() => setProcessOnHold(false)}>Resume Process</Button>
                          </Box>
                        </Box>
                      </Paper>
                    )}

                  </Paper>
                </Grid>
              </Grid>
            )}

            {/* Other tabs can have placeholders for now */}
            {tab !== 'Pending' && (
              <Paper sx={{ p: 4, mt: 2 }}>
                <Typography>"{tab}" tab content - implement filtering & listing similarly to Pending.</Typography>
              </Paper>
            )}

          </Box>
        </CardContent>
      </Card>

      {/* QR Dialog */}
      <Dialog open={qrOpen} onClose={() => setQrOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {qrType === 'accept' ? 'Accepted QR' : 'Rejected QR'}
          <IconButton onClick={() => setQrOpen(false)}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent>
          <Paper sx={{ display: 'flex', gap: 2, p: 2, alignItems: 'center' }}>
            <Box sx={{ flex: '0 0 260px', textAlign: 'center' }}>
              <QRCodeSVG value={qrPayload} size={220} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6">{qrType === 'accept' ? 'ACCEPTED' : 'REJECTED'}</Typography>
              <Divider sx={{ my: 1 }} />
              <Paper variant="outlined" sx={{ p: 1, maxHeight: 300, overflow: 'auto', whiteSpace: 'pre-line' }}>
                <Typography variant="body2">{qrPayload}</Typography>
              </Paper>
            </Box>
          </Paper>
        </DialogContent>
      </Dialog>
    </Box>
  );
}

