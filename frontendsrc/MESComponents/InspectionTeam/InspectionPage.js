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
    Tabs,
    Tab,
    MenuItem,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { QRCodeSVG } from "qrcode.react";
import axios from "axios";
import DimensionalForm from './DimensionalForm';
import SubContractForm from "./SubContractForm";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CancelIcon from "@mui/icons-material/Cancel";
import SummarizeIcon from "@mui/icons-material/Summarize";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { QrCode2 } from "@mui/icons-material";
import { TaskAlt } from "@mui/icons-material";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import Tooltip from "@mui/material/Tooltip";
import PauseCircleOutlineIcon from "@mui/icons-material/PauseCircleOutline";




export default function GrTestV2() {
    // filter (pending/completed/rejected/total)
    const [filter, setFilter] = useState("pending");
    const [tab, setTab] = useState("pending");
    const [pendingData, setPendingData] = useState([]);
    const [showExtra, setShowExtra] = useState(false);
    const [inspectionSummary, setInspectionSummary] = useState({ accepted: 0, rejected: 0 });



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
        vendor: "",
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
    const [dimensiondata, setDimensionData] = useState(null);
    const [activeCard, setActiveCard] = useState("pending");
    const [percentError, setPercentError] = useState("");
    const [indenterIntervention, setIndenterIntervention] = useState(false);
    const [processOnHold, setProcessOnHold] = useState(false);
    const [isCardOpen, setIsCardOpen] = useState(false);





    const cardStyle = (active, from, to) => ({
        background: active ? `linear-gradient(90deg, ${from}, ${to})` : "#f5f7fa",
        color: active ? "white" : "#222",
        cursor: "pointer",
        boxShadow: active ? "0 8px 20px rgba(16,24,40,0.12)" : "0 2px 8px rgba(16,24,40,0.06)",
        borderRadius: 1,
        transition: "all 0.18s ease",
    });

    // update list based on filter
    const row = pendingData.find((r) => r.slno === selectedId);


    // when selectedId changes populate form
    useEffect(() => {
        if (selectedId == null) {
            // reset when nothing selected
            setForm((f) => ({
                ...f,
                partNumber: "",
                mpn: "",
                batchNo: "",
                poNo: "",
                vendor: "",
                totalQty: 0,
                sampleQty: 0,
                samplingPercent: 10,
                acceptedInSample: "",
                rejectedInSample: "",
            }));
            return;
        }

        const row = pendingData.find((r) => r.slno === selectedId);
        if (!row) return;

        // ✅ fill form with selected row
        setForm((f) => ({
            ...f,
            partNumber: row.partNumber,
            mpn: row.mpn,
            batchNo: row.batchNo,
            poNo: row.poNo,
            totalQty: row.quantity,
            vendor: row.vendor,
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


    // const handlePartNumberClick = async (row) => {
    //     try {
    //         const res = await axios.post("YOUR_API_URL_HERE", {
    //             partNumber: row.partNumber,
    //             mpn: row.mpn,
    //             batchNo: row.batchNo,
    //             receiptNo: row.receiptNo,
    //             // add whatever data your API needs
    //         });
    
    //         console.log("Response:", res.data);
    
    //         // If you still want to store something:
    //         // setHoveredRow(row);
    
    //     } catch (error) {
    //         console.error("API Error:", error);
    //         alert("Failed to send data");
    //     }
    // };
    

    const handlePartNumberClick = (row) => {
     
        const data = {
         
          Ref_No: row.receiptNo,
         
        };

        
    
        const baseURL = "http://192.168.0.149:8000/subcontractinspectionreport";
    
        axios.get(baseURL, {
            params: {
              Ref_No: row.receiptNo
            }
          })
          .then((res) => {
            console.log("API Response:", res.data);
            setHoveredRow(res.data);    // 👈 Save API response
            setIsCardOpen(true)
          })
          .catch((err) => console.error("API error:", err));




          const baseURL2 = "http://192.168.0.149:8000/dimensionreport";


          axios.get(baseURL2, {
            params: {
              Ref_No: row.receiptNo
            }
          })
          .then((res) => {
            console.log("API Response:", res.data);
            setDimensionData(res.data);    // 👈 Save API response
      
          })
          .catch((err) => console.error("API error:", err));

      };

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
        <Box sx={{ p: 1, minHeight: "100vh" }}>
            <Card sx={{ maxWidth: 3000, mx: "auto", borderRadius: 3, color: "#bf1212" }}>
                <CardContent>
                    <Typography variant="h4" align="center" sx={{ fontWeight: 800, mb: 5 ,fontFamily:'Roboto' }}>
                        SUB CONTRACT INSPECTION
                    </Typography>


                    {/* Top filter buttons */}
                    {/* <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 3 }}>
                        <FilterButton value="pending" label="INSPECTION PENDING" />
                        <FilterButton value="completed" label="INSPECTION COMPLETED" />
                        <FilterButton value="rejected" label="REJECTED" />
                        <FilterButton value="total" label="TOTAL" />
                    </Stack> */}

                    {/* <Grid container spacing={2}>
                        <Grid item xs={12} sm={3}>
                            <Button onClick={() => setActiveCard("pending")} sx={cardStyle(activeCard === "pending", "#a1170dff", "#d23e19ff")}>
                                <Typography variant="h6" align="center">INSPECTION PENDING</Typography>
                            </Button>
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Button onClick={() => setActiveCard("generated")} sx={cardStyle(activeCard === "generated", "#116466", "#388E3C")}>
                                <Typography variant="h6" align="center">INSPECTION COMPLETED</Typography>
                            </Button>
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Button onClick={() => setActiveCard("reprint")} sx={cardStyle(activeCard === "reprint", "#4B0082", "#2E8B57")}>
                                <Typography variant="h6" align="center">INSPECTION REJECTED</Typography>
                            </Button>
                        </Grid>
                        <Grid item xs={12} sm={3}>
                            <Button onClick={() => setActiveCard("total")} sx={cardStyle(activeCard === "total", "#116466", "blue")}>
                                <Typography variant="h6" align="center">Total</Typography>
                            </Button>
                        </Grid>
                    </Grid> */}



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
                                fontFamily:'Roboto'
                            },
                        }}
                    >
                        <Tab icon={<PendingActionsIcon />} label="Pending GR List" value="pending" />
                        <Tab
                            icon={<CheckCircleIcon color="success" />}
                            label="Accepted GR List"
                            value="accepted"
                        />
                        <Tab
                            icon={<CancelIcon color="error" />}
                            label="Rejected GR List"
                            value="rejected"
                        />
                        <Tab
                            icon={<SummarizeIcon color="primary" />}
                            label="Total"
                            value="total"
                        />
                    </Tabs>
                    <Box mt={4}>
                        {tab === "pending" && (
                            <>
                                <Grid container spacing={2}>
                                    {/* LEFT: Table */}
                                    <Grid item xs={12} md={12}>
                                        <Paper sx={{ p: 2, mb: 2 }}>
                                            <Typography variant="h5" sx={{ mb:2 , fontWeight: 'bold',fontFamily:'Times New Roman',color:'black' }}>
                                                PENDING GR LIST FOR INSPECTION
                                            </Typography>

                                            <Table size="small">
                                                <TableHead>
                                                    <TableRow>
                                                        {["Sl No", "BEL Part Number", "MPN", "Batch No", "Date Code", "Quantity", "BEL PO No", "Vendor", "OEM Make", "Manufacture", "GR No", "GR Date", "Reference No"].map((h) => (
                                                            <TableCell key={h} sx={{ fontWeight: 700, color: "black",fontFamily:"Times New Roman" }}>{h}</TableCell>
                                                        ))}
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {pendingData.map((row, i) => (
                                                        <TableRow
                                                            key={i}
                                                            hover
                                                            onClick={() => setSelectedId(row.slno)} // select the row
                                                            sx={{
                                                                backgroundColor: selectedId === row.slno ? "#cceaa6" : "inherit", // light green when selected
                                                                cursor: "pointer",
                                                                fontFamily:"Times New Roman"
                                                            }}
                                                        >
                                                            <TableCell>{row.slno}</TableCell>
                                                            <TableCell
                                                                style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}
                                                                onClick={() => handlePartNumberClick(row)}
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

                                        {isCardOpen  && (
                                            <SubContractForm
                                                selectedRow={hoveredRow}
                                                onClose={() =>  setIsCardOpen(false)}   // 👈 pass the close function down
                                            />
                                        )}


                                    </Grid>

                                    {/* RIGHT: Selected item details & inspection form */}
                                    <Grid item xs={12} md={12}>
                                        <Paper sx={{ p: 2, mb: 2 }}>
                                            <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold', color: 'black',fontFamily:'Times New Roman' }}>
                                                SELECTED ITEM IMPORTANT DETAILS
                                            </Typography>


                                            <Grid container spacing={1}>

                                                {/* <Grid item xs={3}>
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
                                                        <Typography sx={{ fontWeight: 800,color:'green' }}>{form.totalQty}</Typography>
                                                    </Box>
                                                </Grid> */}

                                                <Grid container spacing={2}>

                                                    {/* Part No */}
                                                    <Grid item xs={3}>
                                                        <Typography
                                                            variant="caption"
                                                            sx={{ fontWeight: 700, color: "#1565c0",fontFamily:'Times New Roman' }}   // darker shade of #fff3cd
                                                        >
                                                            Part No
                                                        </Typography>
                                                        <Box
                                                            sx={{
                                                                mt: 0.5,
                                                                px: 1,
                                                                py: 0.5,
                                                                bgcolor: "#e3f2fd",
                                                                borderRadius: 1
                                                            }}
                                                        >
                                                            <Typography sx={{ fontWeight: 700 }}>
                                                                {form.partNumber || "-"}
                                                            </Typography>
                                                        </Box>
                                                    </Grid>

                                                    {/* MPN */}
                                                    <Grid item xs={3}>
                                                        <Typography
                                                            variant="caption"
                                                            sx={{ fontWeight: 700, color: "#1565c0",fontFamily:'Times New Roman' }}  // darker shade of #e3f2fd
                                                        >
                                                            MPN
                                                        </Typography>
                                                        <Box
                                                            sx={{
                                                                mt: 0.5,
                                                                px: 1,
                                                                py: 0.5,
                                                                bgcolor: "#e3f2fd",
                                                                borderRadius: 1
                                                            }}
                                                        >
                                                            <Typography sx={{ fontWeight: 700 }}>
                                                                {form.mpn || "-"}
                                                            </Typography>
                                                        </Box>
                                                    </Grid>

                                                    {/* Batch No */}
                                                    <Grid item xs={3}>
                                                        <Typography
                                                            variant="caption"
                                                            sx={{ fontWeight: 800, color: "#1565c0",fontFamily:'Times New Roman' }}  // darker shade of #fce4ec
                                                        >
                                                            Batch No
                                                        </Typography>
                                                        <Box
                                                            sx={{
                                                                mt: 0.5,
                                                                px: 1,
                                                                py: 0.5,
                                                                bgcolor: "#e3f2fd",
                                                                borderRadius: 1
                                                            }}
                                                        >
                                                            <Typography sx={{ fontWeight: 700 }}>
                                                                {form.batchNo || "-"}
                                                            </Typography>
                                                        </Box>
                                                    </Grid>

                                                    {/* Total Qty */}
                                                    <Grid item xs={3}>
                                                        <Typography
                                                            variant="caption"
                                                            sx={{ fontWeight: 700, color: "#2e7d32",fontFamily:'Times New Roman' }}  // darker shade of #e8f5e9
                                                        >
                                                            Total Qty
                                                        </Typography>
                                                        <Box
                                                            sx={{
                                                                mt: 0.5,
                                                                px: 1.5,
                                                                py: 0.7,
                                                                bgcolor: "#e8f5e9",
                                                                borderRadius: 1
                                                            }}
                                                        >
                                                            <Typography sx={{ fontWeight: 800, color: "green" }}>
                                                                {form.totalQty}
                                                            </Typography>
                                                        </Box>
                                                    </Grid>

                                                </Grid>

                                                {/* <Grid item xs={12}>
                                                    <Divider sx={{ my: 1 }} />
                                                    <Typography variant="h6" sx={{ mb: 1, color: 'black', fontWeight: 'bold' }}>
                                                        Sampling Options
                                                    </Typography>


                                                    <Stack direction="row" spacing={4} alignItems="center" sx={{ ml: "10rem" }}>
                                                     
                                                        <TextField
                                                            select
                                                            label="Category"
                                                            size="small"
                                                            value={form.category || ""}
                                                            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                                                            sx={{ width: 200 }}
                                                        >
                                                            <MenuItem value="">Select Category</MenuItem>
                                                            <MenuItem value="Mechanical">Mechanical</MenuItem>
                                                            <MenuItem value="Electrical">Electrical</MenuItem>
                                                            <MenuItem value="Electromechanical">Electromechanical</MenuItem>
                                                        </TextField>

                                                      
                                                        <TextField
                                                            label="Sampling %"
                                                            type="number"
                                                            size="small"
                                                            value={form.samplingPercent}
                                                            onChange={(e) => {
                                                                const val = e.target.value === "" ? "" : Number(e.target.value);

                                                         
                                                                setForm((f) => {
                                                                    const updated = { ...f, samplingPercent: val };

                                                             
                                                                    if (updated.sampleQty > 50) {
                                                                        alert("⚠ Sample Quantity cannot exceed 50!");
                                                                    }

                                                                    return updated;
                                                                });
                                                            }}
                                                            inputProps={{ min: 0, max: 100 }}
                                                            sx={{ width: 120 }}
                                                            disabled={!form.category}
                                                        />




                                                        <Box sx={{ ml: 1 }}>
                                                            <Typography variant="caption">Sample Qty</Typography>
                                                            <Typography sx={{ fontWeight: 700 }}>
                                                                {form.sampleQty || "-"}
                                                            </Typography>
                                                        </Box>


                                                    </Stack>


                                                </Grid> */}
                                                <Grid item xs={12}>

                                                    <Typography variant="h6" sx={{ mb: 1, color: 'black', fontWeight: 'bold' ,fontFamily:'Times New Roman'}}>
                                                        Testing Options
                                                    </Typography>

                                                    <Stack direction="row" spacing={4} alignItems="center" sx={{ ml: "10rem" }}>

                                                        {/* Category Dropdown (Disabled if checked) */}
                                                        <TextField
                                                            select
                                                            label="Category"
                                                            size="small"
                                                            value={form.category || ""}
                                                            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                                                            sx={{ width: 200 }}
                                                            disabled={indenterIntervention || processOnHold}   // ⛔ Disable when checked
                                                        >
                                                            <MenuItem value="">Select Category</MenuItem>
                                                            <MenuItem value="Mechanical">Mechanical</MenuItem>
                                                            <MenuItem value="Electrical">Electrical</MenuItem>
                                                            <MenuItem value="Electromechanical">Electromechanical</MenuItem>
                                                        </TextField>

                                                        {/* Checkbox */}
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            <Checkbox
                                                                checked={indenterIntervention}
                                                                onChange={(e) => {
                                                                    setIndenterIntervention(e.target.checked);
                                                                    setProcessOnHold(e.target.checked);  // ⛔ Put process on hold
                                                                }}
                                                            />
                                                            <Typography style={{fontFamily:'Times New Roman',fontSize:'10'}}>Indenter Intervention Required</Typography>

                                                            {processOnHold && (
                                                                <Tooltip title="Process is on hold until indenter responds">
                                                                    <PauseCircleOutlineIcon color="warning" />
                                                                </Tooltip>
                                                            )}
                                                        </Box>

                                                    </Stack>

                                                </Grid>



                                                <Grid item xs={12}>
                                                    {!processOnHold && form.category && (     // ⛔ Hide when checkbox checked
                                                        <Box sx={{ mt: 3 }}>
                                                            {form.category === "Mechanical" && (
                                                                <DimensionalForm sampleCount={15} onSummaryChange={setInspectionSummary}  selectedRow={dimensiondata} />
                                                            )}
                                                            {form.category === "Electrical" && (
                                                                <DimensionalForm sampleCount={15} onSummaryChange={setInspectionSummary}  selectedRow={dimensiondata} />
                                                            )}
                                                            {form.category === "Electromechanical" && (
                                                                <DimensionalForm sampleCount={15} onSummaryChange={setInspectionSummary}   selectedRow={dimensiondata}/>
                                                            )}
                                                        </Box>
                                                    )}



                                                    <Divider sx={{ my: 1 }} />

                                                    {processOnHold && (
                                                        <Paper sx={{ mt: 2, p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                                                            <PauseCircleOutlineIcon color="warning" sx={{ fontSize: 40 }} />
                                                            <Box>
                                                                <Typography variant="body1">
                                                                    Process is on hold awaiting indenter response.
                                                                </Typography>
                                                                <Typography variant="caption">
                                                                    Click resume to continue.
                                                                </Typography>

                                                                <Box sx={{ mt: 1 }}>
                                                                    <Button
                                                                        variant="contained"
                                                                        onClick={() => {
                                                                            setProcessOnHold(false);
                                                                            setIndenterIntervention(false);   // re-enable dropdown and form
                                                                        }}
                                                                    >
                                                                        Resume Process
                                                                    </Button>
                                                                </Box>
                                                            </Box>
                                                        </Paper>
                                                    )}
                                                </Grid>


                                                {/* <Grid item xs={12}>
                                                    <Divider sx={{ my: 1 }} />

                                                    <Paper sx={{ p: 2 }}>
                                                        <Box p={2} sx={{ backgroundColor: "#fafafa" }}>
                                                            <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
                                                                <Table size="small">
                                                                    <TableBody>
                                                                        <TableRow>
                                                                            <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'monospace', fontWeight: 'bold' }}>
                                                                                QUANTITY RECEIVED:
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black" }}>
                                                                                <Typography sx={{ fontWeight: 800 }}>{form.totalQty}</Typography>
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'monospace', fontWeight: 'bold' }}>
                                                                                QTY INSPECTED PER SAMPLING PLAN:
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                                                                                <TextField variant="standard" fullWidth />
                                                                            </TableCell>
                                                                        </TableRow>
                                                                        <TableRow>
                                                                            <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'monospace', fontWeight: 'bold' }}>
                                                                                QUANTITY ACCEPTED:
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black" }}>
                                                                                <TextField
                                                                                    variant="standard"
                                                                                    fullWidth
                                                                                    value={inspectionSummary.accepted}
                                                                                    InputProps={{ readOnly: true }}
                                                                                />
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'monospace', fontWeight: 'bold' }}>
                                                                                QUANTITY REJECTED:
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black" }}>
                                                                                <TextField
                                                                                    variant="standard"
                                                                                    fullWidth
                                                                                    value={inspectionSummary.rejected}
                                                                                    InputProps={{ readOnly: true }}
                                                                                />
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'monospace', fontWeight: 'bold' }}>
                                                                                ANY SPECIAL PROCESS CALLED:
                                                                            </TableCell>
                                                                            <TableCell sx={{ border: "1px solid black" }}>
                                                                                <TextField variant="standard" fullWidth />
                                                                            </TableCell>
                                                                        </TableRow>
                                                                    </TableBody>
                                                                </Table>
                                                            </TableContainer>
                                                        </Box>
                                                    </Paper>




                                                </Grid> */}
                                                <Grid item xs={12}>
                                                    <Box
                                                        sx={{
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            gap: 3,
                                                            flexWrap: "wrap",
                                                            fontSize: "0.85rem",
                                                        }}
                                                    >
                                                        {/* QUANTITY RECEIVED */}
                                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Typography sx={{ fontSize: "0.85rem",fontFamily:'Times New Roman' }}>Qty Received:</Typography>
                                                            <Typography sx={{ fontSize: "0.85rem",fontFamily:'Times New Roman' }}>{form.totalQty}</Typography>
                                                        </Box>

                                                        {/* QTY INSPECTED */}
                                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Typography sx={{ fontSize: "0.85rem",fontFamily:'Times New Roman' }}>Qty Inspected:</Typography>
                                                            <TextField variant="standard" sx={{ width: 90 }} />
                                                        </Box>

                                                        {/* ACCEPTED */}
                                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Typography sx={{ fontSize: "0.85rem",fontFamily:'Times New Roman' }}>Accepted:</Typography>
                                                            <TextField
                                                                variant="standard"
                                                                sx={{ width: 80 }}
                                                                value={inspectionSummary.accepted}
                                                                InputProps={{ readOnly: true }}
                                                            />
                                                        </Box>

                                                        {/* REJECTED */}
                                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Typography sx={{ fontSize: "0.85rem",fontFamily:'Times New Roman' }}>Rejected:</Typography>
                                                            <TextField
                                                                variant="standard"
                                                                sx={{ width: 80 }}
                                                                value={inspectionSummary.rejected}
                                                                InputProps={{ readOnly: true }}
                                                            />
                                                        </Box>

                                                        {/* SPECIAL PROCESS */}
                                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Typography sx={{ fontSize: "0.85rem" ,fontFamily:'Times New Roman'}}>Special Process:</Typography>
                                                            <TextField variant="standard" sx={{ width: 130 }} />
                                                        </Box>
                                                    </Box>
                                                </Grid>


                                                <Grid item xs={12} sx={{ mt: 2 }}>
                                                    <Stack direction="row" spacing={2}>
                                                        <Button
                                                            fullWidth
                                                            variant="contained"
                                                            color="success"
                                                            onClick={() => handleOpenQr("accept")}
                                                            disabled={!form.partNumber}
                                                            style={{ width: '3rem' }}
                                                        >
                                                            <TaskAlt></TaskAlt><QrCode2></QrCode2>
                                                        </Button>
                                                        <Button
                                                            fullWidth
                                                            variant="contained"
                                                            color="error"
                                                            onClick={() => handleOpenQr("reject")}
                                                            disabled={!form.partNumber}
                                                            style={{ width: '3rem' }}
                                                        >
                                                            <HighlightOffIcon></HighlightOffIcon><QrCode2></QrCode2>
                                                        </Button>
                                                    </Stack>
                                                </Grid>
                                                <Grid>
                                                    {/* subcontract other form fields will be here   */}
                                                </Grid>
                                            </Grid>
                                        </Paper>
                                    </Grid>
                                </Grid>
                                {/* QR Dialog (horizontal card) */}

                            </>
                        )}
                    </Box>




                </CardContent>
            </Card>
        </Box>
    );
}

