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

function SubContractForm ({selectedRow}){
    const [formData, setFormData] = useState({
        controlNo: "",
        sample: "",
        date: "",
        partNo: "",
        drgIssueLevel: "",
        projectOrder: "",
        description: "",
        sanNo: "",
        poNo: "",
        vendor: "",
        quantityReceived: "",
        qtyInspected: "",
        qtyAccepted: "",
        qtyRejected: "",
        specialProcess: "",
    });

    const [checks, setChecks] = useState({
        vendorDim: "",
        visual: "",
        rawMat: "",
        rawMatReport: "",
    });

    // When parent updates selectedRow, update form fields
    useEffect(() => {
        if (selectedRow) {
            setFormData((prev) => ({
                ...prev,
                partNo: selectedRow.partNumber || "",
                description: selectedRow.description || "",
                poNo: selectedRow.poNo || "",
                vendor: selectedRow.vendor || "",
                quantityReceived: selectedRow.quantity || "",
            }));
        }
    }, [selectedRow]);

    const handleCheck = (name, value) => {
        setChecks({ ...checks, [name]: value });
    };

    const renderCheckboxGroup = (name, options) => (
        <FormGroup row sx={{ justifyContent: "space-evenly" }}>
            {options.map((opt) => (
                <FormControlLabel
                    key={opt}
                    control={
                        <Checkbox
                            checked={checks[name] === opt}
                            onChange={() => handleCheck(name, opt)}
                        />
                    }
                    label={opt}
                />
            ))}
        </FormGroup>
    );

    return(
        <>
        <Paper sx={{ p: 2 }}>
                                <Box p={2} sx={{ backgroundColor: "#fafafa" }}>
                                    <Typography
                                        variant="h6"
                                        align="center"
                                        sx={{ fontWeight: "bold", textDecoration: "underline", mb: 1 }}
                                    >
                                        SUB CONTRACTOR INSPECTION - MCE DIVISION
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        align="center"
                                        sx={{ fontWeight: "bold", textDecoration: "underline", mb: 2 }}
                                    >
                                        INSPECTION REPORT
                                    </Typography>

                                    <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
                                        <Table size="small">
                                            <TableBody>
                                                {/* ROW 1 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                                                        CONTROL NO:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                                                        SAMPLE:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                                                        DATE:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                                                        <TextField variant="standard" fullWidth type="date" />
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 2 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>PART NO:</TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                    <TextField variant="standard" fullWidth value={formData.partNo} />   
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        DRG ISSUE LEVEL:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        PROJECT / SALE ORDER:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 3 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>DESCRIPTION:</TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        VENDOR DIMENSION REPORT:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                                                        {renderCheckboxGroup("vendorDim", ["Received", "Not Received"])}
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 4 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>SAN NO:</TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        VISUAL INSPECTION 100%:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                                                        {renderCheckboxGroup("visual", ["OK", "Not OK"])}
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 5 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>PO NO:</TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                    <TextField variant="standard" fullWidth value={formData.poNo} />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        RAW MATERIAL SUPPLIED:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                                                        {renderCheckboxGroup("rawMat", ["BE", "Vendor"])}
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 6 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>VENDOR:</TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                    <TextField variant="standard" fullWidth value={formData.vendor} />   
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        RAW MATERIAL TEST REPORT:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                                                        {renderCheckboxGroup("rawMatReport", ["Received", "Not Received"])}
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 7 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        QUANTITY RECEIVED:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        QTY INSPECTED PER SAMPLING PLAN:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                </TableRow>

                                                {/* ROW 8 */}
                                                <TableRow>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        QUANTITY ACCEPTED:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        QUANTITY REJECTED:
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
                                                        <TextField variant="standard" fullWidth />
                                                    </TableCell>
                                                    <TableCell sx={{ border: "1px solid black" }}>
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
        </>
    )
}
export default SubContractForm;