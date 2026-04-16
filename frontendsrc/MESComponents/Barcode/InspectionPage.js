// GrTestV2.jsx
import React, { useEffect, useState } from "react";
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
    FormGroup,
    TableContainer,
    Paper,
    Radio,
    RadioGroup,
    FormControlLabel,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { QRCodeSVG } from "qrcode.react";
import axios from "axios";
import DimensionalForm from './DimensionalForm';
import SubContractForm from "./SubContractForm";

export default function GrTestV2() {
    // filter (pending/completed/rejected/total)
    const [filter, setFilter] = useState("pending");
    const [pendingData, setPendingData] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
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
                    vendor: item.Vendor_Name,
                    oemMake: item.OEM_Make,
                    manufacture: item.Manufacturing_Place,
                    grNo: item.GR_No || "",
                    grDate: item.GR_Date ? item.GR_Date.split("T")[0] : "",
                    receiptNo: item.Reference_No || "",
                }));
                setPendingData(formattedData);
            } catch {


            }
        };
        fetchData();
    }, []);

    // table selection (single select)
    const [selectedId, setSelectedId] = useState(null);

    // form state (inspection form - left / main)
    const [form, setForm] = useState({
        partNumber: "",
        mpn: "",
        batchNo: "",
        poNo: "",
        vendor:"",
        totalQty: 0,
        samplingPercent: 10,
        sampleQty: 0,
        acceptedInSample: "",
        rejectedInSample: "",
        inspectedBy: "",
        date: "",
        signature: "",
    });

    // second form (inspection report) - simplified
    const [report, setReport] = useState({
        controlNo: "",

        remarks: "",
    });

    // QR dialog state
    const [qrOpen, setQrOpen] = useState(false);
    const [qrType, setQrType] = useState(null); // "accept" | "reject"
    const [qrPayload, setQrPayload] = useState("");
    const [hoveredRow, setHoveredRow] = useState(null);


    // update list based on filter
    const filteredData = pendingData.filter((d) => (filter === "total" ? true : d.status === filter));

    // when selectedId changes populate form
    useEffect(() => {
        if (selectedId == null) {
            // reset
            setForm((f) => ({
                ...f,
                partNumber: "",
                mpn: "",
                batchNo: "",
                poNo: "",
                vendor:"",
                totalQty: 0,
                sampleQty: 0,
                samplingPercent: 10,
                acceptedInSample: "",
                rejectedInSample: "",
            }));
            return;
        }
        const row = pendingData.find((r) => r.id === selectedId);
        if (!row) return;
        setForm((f) => ({
            ...f,
            partNumber: row.partNumber,
            mpn: row.mpn,
            batchNo: row.batchNo,
            poNo: row.poNo,
            totalQty: row.quantity,
            vendor:row.vendor,
            samplingPercent: 10,
            sampleQty: Math.round((row.quantity * 10) / 100),
            acceptedInSample: "",
            rejectedInSample: "",
        }));
    }, [selectedId]);

    // recalc sample qty when samplingPercent or totalQty changes
    useEffect(() => {
        const p = Number(form.samplingPercent || 0);
        const total = Number(form.totalQty || 0);
        if (isNaN(p) || p < 0) return;
        const s = Math.round((total * Math.max(0, Math.min(100, p))) / 100);
        setForm((f) => ({ ...f, sampleQty: s }));
    }, [form.samplingPercent, form.totalQty]);

    // when acceptedInSample changes recalc rejectedInSample
    useEffect(() => {
        const acc = form.acceptedInSample === "" ? null : Number(form.acceptedInSample);
        if (acc === null || isNaN(acc)) {
            setForm((f) => ({ ...f, rejectedInSample: "" }));
            return;
        }
        const rej = Number(form.sampleQty) - acc;
        setForm((f) => ({ ...f, rejectedInSample: String(rej >= 0 ? rej : 0) }));
    }, [form.acceptedInSample, form.sampleQty]);

    // helper: create QR payload as multiline text
    function buildQrPayload(type) {
        const payload = {
            result: type === "accept" ? "ACCEPTED" : "REJECTED",
            partNumber: form.partNumber,
            mpn: form.mpn,
            batchNo: form.batchNo,
            poNo: form.poNo,
            totalQuantity: form.totalQty,
            samplingPercent: form.samplingPercent,
            sampleQty: form.sampleQty,
            acceptedInSample: form.acceptedInSample || (type === "accept" && form.totalQty) || 0,
            rejectedInSample: form.rejectedInSample || (type === "reject" && form.totalQty) || 0,
            inspectedBy: form.inspectedBy,
            date: form.date,
            signature: form.signature,
            controlNo: report.controlNo,
            vendor: report.vendor,
            remarks: report.remarks,
        };

        return Object.entries(payload)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\n");
    }

    // validation before QR
    function validateBeforeQr() {
        if (!form.partNumber) return "Select a row first.";
        if (form.totalQty <= 0) return "Invalid total quantity.";
        if (!form.inspectedBy) return "Enter 'Inspected By' in the form.";
        if (!form.date) return "Enter Date.";
        // if sampling, acceptedInSample must be within range (or we allow empty for 'accept all' behavior)
        const acc = form.acceptedInSample === "" ? null : Number(form.acceptedInSample);
        if (form.sampleQty > 0 && acc !== null) {
            if (isNaN(acc) || acc < 0 || acc > form.sampleQty) {
                return `Accepted must be between 0 and ${form.sampleQty}`;
            }
        }
        return null;
    }

    function handleOpenQr(type) {
        const err = validateBeforeQr();
        if (err) {
            alert(err);
            return;
        }
        setQrType(type);
        const payload = buildQrPayload(type);
        setQrPayload(payload);
        setQrOpen(true);
    }

    function handleCloseQr() {
        setQrOpen(false);
        setQrPayload("");
        setQrType(null);
    }

    // simple UI pieces
    const FilterButton = ({ value, label, color }) => (
        <Button
            variant={filter === value ? "contained" : "outlined"}
            onClick={() => setFilter(value)}
            sx={{
                mr: 1,
                textTransform: "none",
                minWidth: 160,
                background: filter === value ? undefined : "transparent",
            }}
        >
            {label}
        </Button>
    );

    // 





    return (
        <Box sx={{ p: 3, minHeight: "100vh", background: "#f4f6f9" }}>
            <Card sx={{ maxWidth: 3000, mx: "auto", borderRadius: 3 }}>
                <CardContent>
                    <Typography variant="h5" align="center" sx={{ fontWeight: 800, mb: 2 }}>
                        Welcome to Inspection Page
                    </Typography>

                    {/* Top filter buttons */}
                    <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 3 }}>
                        <FilterButton value="pending" label="INSPECTION PENDING" />
                        <FilterButton value="completed" label="INSPECTION COMPLETED" />
                        <FilterButton value="rejected" label="REJECTED" />
                        <FilterButton value="total" label="TOTAL" />
                    </Stack>

                    <Grid container spacing={2}>
                        {/* LEFT: Table */}
                        <Grid item xs={12} md={12}>
                            <Paper sx={{ p: 2, mb: 2 }}>
                                <Typography variant="h6" sx={{ mb: 1 }}>
                                    Pending Inspection GR List
                                </Typography>

                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            {["Sl No", "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No", "Vendor", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No"].map((h) => (
                                                <TableCell key={h} sx={{ fontWeight: 700, color: "black" }}>{h}</TableCell>
                                            ))}
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {pendingData.map((row, i) => (
                                            <TableRow key={i} hover>
                                                <TableCell key={i}
                                                    hover
                                                    >{row.slno}</TableCell>
                                                <TableCell
                                                    style={{ color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}
                                                    onMouseEnter={() => setHoveredRow(row)}
                                                >
                                                    {row.partNumber}
                                                </TableCell>
                                                <TableCell>{row.mpn}</TableCell>
                                                <TableCell>{row.batchNo}</TableCell>
                                                <TableCell>{row.dateCode}</TableCell>
                                                <TableCell>{row.quantity}</TableCell>
                                                <TableCell>{row.poNo}</TableCell>
                                                <TableCell>{row.vendor}</TableCell>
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

                            {/* second form area (inspection report) - simplified "pic1" */}
                            <SubContractForm selectedRow={hoveredRow} />
                        </Grid>

                        {/* RIGHT: Selected item details & inspection form */}
                        <Grid item xs={12} md={12}>
                            <Paper sx={{ p: 2, mb: 2 }}>
                                <Typography variant="h6" sx={{ mb: 1 }}>
                                    Selected Item (Important Details)
                                </Typography>

                                <Grid container spacing={1}>
                                    <Grid item xs={3}>
                                        <Typography variant="caption" color="text.secondary">
                                            Part No
                                        </Typography>
                                        <Typography sx={{ fontWeight: 700 }}>{form.partNumber || "-"}</Typography>
                                    </Grid>

                                    <Grid item xs={3}>
                                        <Typography variant="caption" color="text.secondary">
                                            MPN
                                        </Typography>
                                        <Typography sx={{ fontWeight: 700 }}>{form.mpn || "-"}</Typography>
                                    </Grid>

                                    <Grid item xs={3}>
                                        <Typography variant="caption" color="text.secondary">
                                            Batch No
                                        </Typography>
                                        <Typography sx={{ fontWeight: 700 }}>{form.batchNo || "-"}</Typography>
                                    </Grid>

                                    <Grid item xs={3} sx={{ mt: 1 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Total Qty
                                        </Typography>
                                        <Box
                                            sx={{
                                                mt: 0.5,
                                                display: "inline-block",
                                                px: 2,
                                                py: 0.5,
                                                borderRadius: 1,
                                                background: "#e8f5e9",
                                            }}
                                        >
                                            <Typography sx={{ fontWeight: 800 }}>{form.totalQty}</Typography>
                                        </Box>
                                    </Grid>

                                    <Grid item xs={12}>
                                        <Divider sx={{ my: 1 }} />
                                        <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                            Sampling Options
                                        </Typography>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <TextField
                                                label="Sampling %"
                                                type="number"
                                                size="small"
                                                value={form.samplingPercent}
                                                onChange={(e) =>
                                                    setForm((f) => ({ ...f, samplingPercent: e.target.value === "" ? "" : Number(e.target.value) }))
                                                }
                                                inputProps={{ min: 0, max: 100 }}
                                                sx={{ width: 120 }}
                                            />
                                            <Box sx={{ ml: 1 }}>
                                                <Typography variant="caption">Sample Qty</Typography>
                                                <Typography sx={{ fontWeight: 700 }}>{form.sampleQty}</Typography>
                                            </Box>
                                            <Stack direction="row" spacing={1} alignItems="center" >
                                                <TextField
                                                    label={`Accepted (0 - ${form.sampleQty})`}
                                                    type="number"
                                                    size="small"
                                                    value={form.acceptedInSample}
                                                    onChange={(e) =>
                                                        setForm((f) => ({ ...f, acceptedInSample: e.target.value === "" ? "" : Number(e.target.value) }))
                                                    }
                                                />
                                                <TextField label="Rejected (auto)" size="small" value={form.rejectedInSample} disabled />
                                            </Stack>
                                        </Stack>
                                    </Grid>

                                    {/* accepted/rejected in sampling */}
                                    <Grid item xs={6} sx={{ mt: 1 }}>

                                    </Grid>

                                    <Grid item xs={12}>
                                        <Divider sx={{ my: 1 }} />

                                        <DimensionalForm />


                                    </Grid>

                                    <Grid item xs={12} sx={{ mt: 2 }}>
                                        <Stack direction="row" spacing={2}>
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                color="success"
                                                onClick={() => handleOpenQr("accept")}
                                                disabled={!form.partNumber}
                                            >
                                                ACCEPT QR
                                            </Button>
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                color="error"
                                                onClick={() => handleOpenQr("reject")}
                                                disabled={!form.partNumber}
                                            >
                                                REJECT QR
                                            </Button>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Grid>
                    </Grid>

                    {/* QR Dialog (horizontal card) */}
                    <Dialog open={qrOpen} onClose={handleCloseQr} fullWidth maxWidth="md">
                        <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            {qrType === "accept" ? "Accepted QR" : "Rejected QR"}
                            <IconButton onClick={handleCloseQr}>
                                <CloseIcon />
                            </IconButton>
                        </DialogTitle>

                        <DialogContent>
                            <Paper
                                elevation={3}
                                sx={{
                                    display: "flex",
                                    gap: 2,
                                    alignItems: "center",
                                    p: 2,
                                    borderRadius: 2,
                                    background: qrType === "accept" ? "#e8f5e9" : "#ffebee",
                                }}
                            >
                                <Box sx={{ flex: "0 0 260px", textAlign: "center" }}>
                                    <QRCodeSVG value={qrPayload} size={220} />
                                </Box>

                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h6" sx={{ color: qrType === "accept" ? "green" : "darkred", fontWeight: 800 }}>
                                        {qrType === "accept" ? "ACCEPTED" : "REJECTED"}
                                    </Typography>
                                    <Divider sx={{ my: 1 }} />
                                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                        Payload (scannable)
                                    </Typography>

                                    <Paper variant="outlined" sx={{ p: 1, maxHeight: 300, overflow: "auto", whiteSpace: "pre-line" }}>
                                        <Typography variant="body2">{qrPayload}</Typography>
                                    </Paper>

                                    <Box sx={{ mt: 2 }}>
                                        <Typography variant="caption" color="text.secondary">
                                            Note: QR payload contains the inspection & sampling details.
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </Box>
    );
}

