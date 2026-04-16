
// import React, { useEffect, useState } from "react";
// import {
//     Box,
//     Button,
//     Card,
//     CardContent,
//     Checkbox,
//     Dialog,
//     DialogContent,
//     DialogTitle,
//     Divider,
//     Grid,
//     IconButton,
//     FormGroup,
//     TableContainer,
//     Paper,
//     Radio,
//     RadioGroup,
//     FormControlLabel,
//     Stack,
//     Table,
//     TableBody,
//     TableCell,
//     TableHead,
//     TableRow,
//     TextField,
//     Typography,
// } from "@mui/material";

// function DimensionalForm() {
//     const rows = Array.from({ length: 10 }, (_, i) => ({
//         slno: i + 1,
//         instrument: "",
//         basicDimension: "",
//         min: "",
//         max: "",
//         observed: ["", "", "", "", ""],
//     }));
//     return (
//         <>
//             <Grid item xs={12}>
//                 <Divider sx={{ my: 1 }} />

//                 <Box p={2} sx={{ backgroundColor: "#fff" }}>
//                     <Typography
//                         variant="h6"
//                         align="center"
//                         sx={{ fontWeight: "bold", mb: 2, textDecoration: "underline" }}
//                     >
//                         DIMENSIONAL INSPECTION REPORT
//                     </Typography>

//                     <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
//                         <Table size="small">
//                             <TableHead>
//                                 <TableRow>
//                                     <TableCell
//                                         sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
//                                         rowSpan={2}
//                                     >
//                                         SL NO
//                                     </TableCell>
//                                     <TableCell
//                                         sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
//                                         rowSpan={2}
//                                     >
//                                         Instrument Used
//                                     </TableCell>
//                                     <TableCell
//                                         sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
//                                         rowSpan={2}
//                                     >
//                                         Basic Dimension
//                                     </TableCell>
//                                     <TableCell
//                                         sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
//                                         colSpan={2}
//                                     >
//                                         Acceptable Dimensions (in mm)
//                                     </TableCell>
//                                     <TableCell
//                                         sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
//                                         colSpan={5}
//                                     >
//                                         Observed Dimensions (Samples)
//                                     </TableCell>
//                                 </TableRow>
//                                 <TableRow>
//                                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                                         Min
//                                     </TableCell>
//                                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                                         Max
//                                     </TableCell>
//                                     {[1, 2, 3, 4, 5].map((s) => (
//                                         <TableCell
//                                             key={s}
//                                             sx={{ border: "1px solid black", textAlign: "center" }}
//                                         >
//                                             {s}
//                                         </TableCell>
//                                     ))}
//                                 </TableRow>
//                             </TableHead>

//                             <TableBody>
//                                 {rows.map((row, i) => (
//                                     <TableRow key={i}>
//                                         <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                                             {row.slno}
//                                         </TableCell>
//                                         <TableCell sx={{ border: "1px solid black" }}>
//                                             <TextField variant="standard" fullWidth />
//                                         </TableCell>
//                                         <TableCell sx={{ border: "1px solid black" }}>
//                                             <TextField variant="standard" fullWidth />
//                                         </TableCell>
//                                         <TableCell sx={{ border: "1px solid black" }}>
//                                             <TextField variant="standard" fullWidth />
//                                         </TableCell>
//                                         <TableCell sx={{ border: "1px solid black" }}>
//                                             <TextField variant="standard" fullWidth />
//                                         </TableCell>
//                                         {row.observed.map((_, j) => (
//                                             <TableCell key={j} sx={{ border: "1px solid black" }}>
//                                                 <TextField variant="standard" fullWidth />
//                                             </TableCell>
//                                         ))}
//                                     </TableRow>
//                                 ))}
//                             </TableBody>
//                         </Table>
//                     </TableContainer>

//                     <Typography sx={{ mt: 2, fontWeight: "bold" }}>General Tolerance: ± 0.3 mm</Typography>

//                     <Box mt={3} display="flex" justifyContent="space-between">
//                         <Box>
//                             <Typography>INSPECTED BY:</Typography>
//                             <Typography>Signature:</Typography>
//                             <Typography>Date:</Typography>
//                             <Typography>Stamp:</Typography>
//                         </Box>
//                         <Box>
//                             <Typography>APPROVED BY:</Typography>
//                             <Typography>Signature:</Typography>
//                             <Typography>Date:</Typography>
//                             <Typography>Stamp:</Typography>
//                         </Box>
//                     </Box>
//                 </Box>
//             </Grid>
//         </>
//     )
// }

// export default DimensionalForm;
import React, { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import {
  Box,
  Button,
  Divider,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

function DimensionalForm() {
  const [rows, setRows] = useState([
    {
      slno: 1,
      instrument: "",
      basicDimension: "",
      min: "",
      max: "",
      observed: ["", "", "", "", ""],
    },
  ]);

  const [errors, setErrors] = useState([]); // store validation errors
  const inspectorSigRef = useRef();
  const approverSigRef = useRef();

  // ➕ Add Row
  const handleAddRow = () => {
    setRows((prev) => [
      ...prev,
      {
        slno: prev.length + 1,
        instrument: "",
        basicDimension: "",
        min: "",
        max: "",
        observed: ["", "", "", "", ""],
      },
    ]);
  };

  // 🧮 Floating point validation
  const handleChange = (index, field, value, obsIndex = null) => {
    const regex = /^\d*\.?\d{0,2}$/;
    setRows((prev) => {
      const newRows = [...prev];
      const row = { ...newRows[index] };

      if (["instrument", "basicDimension"].includes(field)) {
        row[field] = value;
      } else if (field === "observed" && obsIndex !== null) {
        if (value === "" || regex.test(value)) {
          const updatedObserved = [...row.observed];
          updatedObserved[obsIndex] = value;
          row.observed = updatedObserved;
        }
      } else {
        if (value === "" || regex.test(value)) {
          row[field] = value;
        }
      }

      newRows[index] = row;
      return newRows;
    });
  };

  // ✅ Validate fields before saving
  const validateForm = () => {
    const newErrors = [];

    rows.forEach((row, i) => {
      const rowErrors = {
        instrument: !row.instrument,
        basicDimension: !row.basicDimension,
        min: !row.min,
        max: !row.max,
        observed: row.observed.map((val) => !val),
      };
      newErrors[i] = rowErrors;
    });

    setErrors(newErrors);

    // Check if any field is true (means missing)
    return !newErrors.some(
      (rowErr) =>
        rowErr.instrument ||
        rowErr.basicDimension ||
        rowErr.min ||
        rowErr.max ||
        rowErr.observed.some((o) => o)
    );
  };

  // 💾 Save Handler
  const handleSave = () => {
    if (!validateForm()) {
      alert("Please fill in all required fields before saving.");
      return;
    }

    const inspectorSig = inspectorSigRef.current.getTrimmedCanvas().toDataURL("image/png");
    const approverSig = approverSigRef.current.getTrimmedCanvas().toDataURL("image/png");

    const formData = {
      rows,
      inspectorSignature: inspectorSig,
      approverSignature: approverSig,
    };

    console.log("✅ Saved Data:", formData);
    alert("Data & signatures saved successfully! (Check console)");
  };

  // 🧹 Clear signatures
  const clearSignatures = () => {
    inspectorSigRef.current.clear();
    approverSigRef.current.clear();
  };

  return (
    <Grid item xs={12}>
      <Divider sx={{ my: 1 }} />
      <Box p={2} sx={{ backgroundColor: "#fff" }}>
        <Typography
          variant="h6"
          align="center"
          sx={{ fontWeight: "bold", mb: 2, textDecoration: "underline" }}
        >
          DIMENSIONAL INSPECTION REPORT
        </Typography>

        {/* Buttons */}
        <Box mb={2} display="flex" justifyContent="flex-end" gap={2}>
          <Button variant="contained" onClick={handleAddRow}>
            Add Row
          </Button>
          <Button variant="contained" color="success" onClick={handleSave}>
            Save
          </Button>
          <Button variant="outlined" color="error" onClick={clearSignatures}>
            Clear Signatures
          </Button>
        </Box>

        {/* TABLE */}
        <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
                  rowSpan={2}
                >
                  SL NO
                </TableCell>
                <TableCell
                  sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
                  rowSpan={2}
                >
                  Instrument Used
                </TableCell>
                <TableCell
                  sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
                  rowSpan={2}
                >
                  Basic Dimension
                </TableCell>
                <TableCell
                  sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
                  colSpan={2}
                >
                  Acceptable Dimensions (in mm)
                </TableCell>
                <TableCell
                  sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}
                  colSpan={5}
                >
                  Observed Dimensions (Samples)
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Min</TableCell>
                <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Max</TableCell>
                {[1, 2, 3, 4, 5].map((s) => (
                  <TableCell key={s} sx={{ border: "1px solid black", textAlign: "center" }}>
                    {s}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={i}>
                  <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
                    {row.slno}
                  </TableCell>

                  {/* Instrument */}
                  <TableCell sx={{ border: "1px solid black" }}>
                    <TextField
                      variant="standard"
                      fullWidth
                      value={row.instrument}
                      error={errors[i]?.instrument}
                      helperText={errors[i]?.instrument ? "Required" : ""}
                      onChange={(e) => handleChange(i, "instrument", e.target.value)}
                    />
                  </TableCell>

                  {/* Basic Dimension */}
                  <TableCell sx={{ border: "1px solid black" }}>
                    <TextField
                      variant="standard"
                      fullWidth
                      value={row.basicDimension}
                      error={errors[i]?.basicDimension}
                      helperText={errors[i]?.basicDimension ? "Required" : ""}
                      onChange={(e) => handleChange(i, "basicDimension", e.target.value)}
                    />
                  </TableCell>

                  {/* Min */}
                  <TableCell sx={{ border: "1px solid black" }}>
                    <TextField
                      variant="standard"
                      fullWidth
                      value={row.min}
                      error={errors[i]?.min}
                      helperText={errors[i]?.min ? "Required" : ""}
                      onChange={(e) => handleChange(i, "min", e.target.value)}
                    />
                  </TableCell>

                  {/* Max */}
                  <TableCell sx={{ border: "1px solid black" }}>
                    <TextField
                      variant="standard"
                      fullWidth
                      value={row.max}
                      error={errors[i]?.max}
                      helperText={errors[i]?.max ? "Required" : ""}
                      onChange={(e) => handleChange(i, "max", e.target.value)}
                    />
                  </TableCell>

                  {/* Observed */}
                  {row.observed.map((val, j) => (
                    <TableCell key={j} sx={{ border: "1px solid black" }}>
                      <TextField
                        variant="standard"
                        fullWidth
                        value={val}
                        error={errors[i]?.observed?.[j]}
                        helperText={errors[i]?.observed?.[j] ? "Required" : ""}
                        onChange={(e) => handleChange(i, "observed", e.target.value, j)}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography sx={{ mt: 2, fontWeight: "bold" }}>
          General Tolerance: ± 0.3 mm
        </Typography>

        {/* Signature Section */}
        <Box mt={3} display="flex" justifyContent="space-between" gap={5}>
          <Box>
            <Typography>INSPECTED BY:</Typography>
            <Typography>Signature:</Typography>
            <SignatureCanvas
              ref={inspectorSigRef}
              penColor="black"
              backgroundColor="#f8f8f8"
              canvasProps={{
                width: 250,
                height: 100,
                style: { border: "1px solid #000", borderRadius: 4 },
              }}
            />
            <Typography>Date:</Typography>
            <Typography>Stamp:</Typography>
          </Box>

          <Box>
            <Typography>APPROVED BY:</Typography>
            <Typography>Signature:</Typography>
            <SignatureCanvas
              ref={approverSigRef}
              penColor="black"
              backgroundColor="#f8f8f8"
              canvasProps={{
                width: 250,
                height: 100,
                style: { border: "1px solid #000", borderRadius: 4 },
              }}
            />
            <Typography>Date:</Typography>
            <Typography>Stamp:</Typography>
          </Box>
        </Box>
      </Box>
    </Grid>
  );
}

export default DimensionalForm;
