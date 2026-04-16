
// // import React, { useState, useEffect } from "react";
// // import axios from "axios";
// // import {
// //   Box,
// //   Button,
// //   Divider,
// //   Grid,
// //   Paper,
// //   Table,
// //   TableBody,
// //   TableCell,
// //   TableContainer,
// //   TableHead,
// //   TableRow,
// //   TextField,
// //   Typography,
// // } from "@mui/material";
// // import AddBoxIcon from '@mui/icons-material/AddBox';
// // import AddIcon from "@mui/icons-material/Add";
// // import DeleteIcon from "@mui/icons-material/Delete";
// // import VisibilityIcon from "@mui/icons-material/Visibility";
// // import SaveIcon from "@mui/icons-material/Save";
// // import BuildIcon from "@mui/icons-material/Build"; // Add Instrument
// // import AddCircleIcon from "@mui/icons-material/AddCircle";






// // function DimensionalForm({ sampleCount = 5, onSummaryChange }) {
// //   const TOLERANCE = 0.3;

// //   const [rows, setRows] = useState([
// //     {
// //       slno: 1,
// //       instrument: "",
// //       basicDimension: "",
// //       min: "",
// //       max: "",
// //       observed: Array(sampleCount).fill(""),
// //     },
// //   ]);

// //   const [basicDimensions, setBasicDimensions] = useState([]);
// //   const [inspectorSignature, setInspectorSignature] = useState(null);
// //   const [approverSignature, setApproverSignature] = useState(null);
// //   const [showResults, setShowResults] = useState(false);
// //   const [showInstrumentTable, setShowInstrumentTable] = useState(false);

// //   const [instrumentRows, setInstrumentRows] = useState([
// //     {
// //       slno: 1,
// //       instrumentType: "",
// //       uniqueId: "",
// //       accuracy: ""
// //     }
// //   ]);


// //   useEffect(() => {
// //     // Dummy data for dimensions
// //     setBasicDimensions([
// //       { instrumentName: "Vernier Caliper", dimension: 50.0 },
// //       { instrumentName: "Scale", dimension: 75.0 },
// //       { instrumentName: "Tape", dimension: 25.0 },
// //     ]);
// //   }, []);

// //   useEffect(() => {
// //     if (onSummaryChange) {
// //       onSummaryChange(getSummary());
// //     }
// //   }, [rows]); // triggers when rows update

// //   // Update observed array if sampleCount changes
// //   useEffect(() => {
// //     setRows((prev) =>
// //       prev.map((r) => ({
// //         ...r,
// //         observed: Array(sampleCount)
// //           .fill("")
// //           .map((_, i) => r.observed[i] || ""),
// //       }))
// //     );
// //   }, [sampleCount]);

// //   const handleChange = (index, field, value, obsIndex = null) => {
// //     const regex = /^\d*\.?\d{0,2}$/;
// //     setRows((prev) => {
// //       const newRows = [...prev];
// //       const row = { ...newRows[index] };

// //       if (field === "basicDimension") {
// //         if (value === "" || regex.test(value)) {
// //           row.basicDimension = value;
// //           if (value) {
// //             const numVal = parseFloat(value);
// //             row.min = (numVal - TOLERANCE).toFixed(2);
// //             row.max = (numVal + TOLERANCE).toFixed(2);
// //           } else {
// //             row.min = "";
// //             row.max = "";
// //           }
// //         }
// //       } else if (field === "observed" && obsIndex !== null) {
// //         if (value === "" || regex.test(value)) {
// //           const updatedObserved = [...row.observed];
// //           updatedObserved[obsIndex] = value;
// //           row.observed = updatedObserved;
// //         }
// //       } else {
// //         if (value === "" || regex.test(value)) {
// //           row[field] = value;
// //         }
// //       }

// //       newRows[index] = row;
// //       return newRows;
// //     });
// //   };

// //   const handleAddRow = () => {
// //     setRows((prev) => [
// //       ...prev,
// //       {
// //         slno: prev.length + 1,
// //         instrument: "",
// //         basicDimension: "",
// //         min: "",
// //         max: "",
// //         observed: Array(sampleCount).fill(""),
// //       },
// //     ]);
// //   };

// //   const handleDeleteRow = () => {
// //     setRows((prev) => {
// //       if (prev.length === 1) return prev; // prevent deleting last row
// //       return prev.slice(0, -1);
// //     });
// //   };

// //   const handleSignatureUpload = (event, type) => {
// //     const file = event.target.files[0];
// //     if (file) {
// //       const reader = new FileReader();
// //       reader.onloadend = () => {
// //         if (type === "inspector") setInspectorSignature(reader.result);
// //         else setApproverSignature(reader.result);
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   };

// //   const handleSave = async () => {
// //     try {
// //       const response = await axios.post("/api/dimensional-inspection", { rows });
// //       alert("Data saved successfully!");
// //       console.log(response.data);
// //     } catch (error) {
// //       console.error("Error saving data:", error);
// //       alert("Failed to save data.");
// //     }
// //   };

// //   // Compute inspection results for each sample
// //   const getInspectionResults = () => {
// //     const results = [];
// //     rows.forEach((row) => {
// //       const { slno, min, max, observed } = row;
// //       if (!min || !max) return;
// //       observed.forEach((val, idx) => {
// //         if (val === "") return;
// //         const numVal = parseFloat(val);
// //         const status =
// //           numVal >= parseFloat(min) && numVal <= parseFloat(max)
// //             ? "Accepted"
// //             : "Rejected";
// //         results.push({
// //           sample: `Row ${slno} - Sample ${idx + 1}`,
// //           value: numVal,
// //           status,
// //         });
// //       });
// //     });
// //     return results;
// //   };

// //   const getSummary = () => {
// //     const results = getInspectionResults();
// //     let accepted = 0;
// //     let rejected = 0;
// //     results.forEach((r) => {
// //       r.status === "Accepted" ? accepted++ : rejected++;
// //     });
// //     return { accepted, rejected };
// //   };

// //   const isRejectedValue = (val, min, max) => {
// //     if (val === "") return false;
// //     const numVal = parseFloat(val);
// //     return numVal < parseFloat(min) || numVal > parseFloat(max);
// //   };

// //   return (
// //     <Grid item xs={12}>
// //       <Divider sx={{ my: 1 }} />
// //       <Box p={2} sx={{ backgroundColor: "#fff" }}>
// //         <Typography
// //           variant="h6"
// //           align="center"
// //           sx={{ fontWeight: "bold", mb: 2, textDecoration: "underline" }}
// //         >
// //           DIMENSIONAL INSPECTION REPORT
// //         </Typography>



// //         <Typography sx={{ mt: 2, fontWeight: "bold" }}>
// //           General Tolerance: ± {TOLERANCE} mm
// //         </Typography>

// //         {/* Main Table */}
// //         {/* <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
// //           <Table size="small">
// //             <TableHead>
// //               <TableRow>
// //                 <TableCell rowSpan={2} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
// //                   SL NO
// //                 </TableCell>
// //                 <TableCell rowSpan={2} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
// //                   Basic Dimension
// //                 </TableCell>
// //                 <TableCell colSpan={2} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
// //                   Acceptable Dimensions (mm)
// //                 </TableCell>
// //                 <TableCell colSpan={sampleCount} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
// //                   Observed Dimensions
// //                 </TableCell>
// //               </TableRow>
// //               <TableRow>
// //                 <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Min</TableCell>
// //                 <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Max</TableCell>
// //                 {Array.from({ length: sampleCount }, (_, i) => (
// //                   <TableCell key={i} sx={{ border: "1px solid black", textAlign: "center", fontWeight: 600 }}>
// //                     {i + 1}
// //                   </TableCell>
// //                 ))}
// //               </TableRow>
// //             </TableHead>

// //             <TableBody>
// //               {rows.map((row, i) => (
// //                 <TableRow key={i}>
// //                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{row.slno}</TableCell>
// //                   <TableCell sx={{ border: "1px solid black" }}>
// //                     <TextField
// //                       variant="standard"
// //                       fullWidth
// //                       select
// //                       value={row.basicDimension}
// //                       onChange={(e) => handleChange(i, "basicDimension", e.target.value)}
// //                       SelectProps={{ native: true }}
// //                     >
// //                       <option value="">Select Dimension</option>
// //                       {basicDimensions.map((d, idx) => (
// //                         <option key={idx} value={d.dimension}>
// //                           {d.dimension}
// //                         </option>
// //                       ))}
// //                     </TextField>
// //                   </TableCell>

// //                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{row.min}</TableCell>
// //                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{row.max}</TableCell>

// //                   {row.observed.map((val, j) => (
// //                     <TableCell
// //                       key={j}
// //                       sx={{
// //                         border: "1px solid black",
// //                         backgroundColor: isRejectedValue(val, row.min, row.max)
// //                           ? "#ffcccc"
// //                           : "#ffffff",
// //                       }}
// //                     >
// //                       <TextField
// //                         variant="standard"
// //                         fullWidth
// //                         value={val}
// //                         onChange={(e) => handleChange(i, "observed", e.target.value, j)}
// //                       />
// //                     </TableCell>
// //                   ))}
// //                 </TableRow>
// //               ))}
// //             </TableBody>
// //           </Table>
// //         </TableContainer> */}

// //         {/* Main Table with Add/Delete/View Row */}
// // <TableContainer component={Paper} sx={{ border: "1px solid black", mt: 2 }}>
// //   <Table size="small">
// //     <TableHead>
// //       <TableRow>
// //         <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold",fontFamily:'Times New Roman' }}>SL No</TableCell>
// //         <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold",fontFamily:'Times New Roman' }}>Basic Dimension</TableCell>
// //         <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold",fontFamily:'Times New Roman' }}>Min</TableCell>
// //         <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold",fontFamily:'Times New Roman' }}>Max</TableCell>
// //         {Array.from({ length: sampleCount }, (_, i) => (
// //           <TableCell key={i} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>{i + 1}</TableCell>
// //         ))}
// //         <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" ,fontFamily:'Times New Roman'}}>Actions</TableCell>
// //       </TableRow>
// //     </TableHead>

// //     <TableBody>
// //       {rows.map((row, i) => (
// //         <TableRow key={i}>
// //           <TableCell sx={{ border: "1px solid black", textAlign: "center",fontFamily:'Times New Roman' }}>{i + 1}</TableCell>
// //           <TableCell sx={{ border: "1px solid black",fontFamily:'Times New Roman' }}>
// //             <TextField
// //               select
// //               variant="standard"
// //               fullWidth
// //               value={row.basicDimension}
// //               onChange={(e) => handleChange(i, "basicDimension", e.target.value)}
// //               SelectProps={{ native: true }}
// //             >
// //               <option value="">Select Dimension</option>
// //               {basicDimensions.map((d, idx) => (
// //                 <option key={idx} value={d.dimension}>{d.dimension}</option>
// //               ))}
// //             </TextField>
// //           </TableCell>

// //           <TableCell sx={{ border: "1px solid black", textAlign: "center",fontFamily:'Times New Roman' }}>{row.min}</TableCell>
// //           <TableCell sx={{ border: "1px solid black", textAlign: "center",fontFamily:'Times New Roman' }}>{row.max}</TableCell>

// //           {row.observed.map((val, j) => (
// //             <TableCell
// //               key={j}
// //               sx={{
// //                 border: "1px solid black",
// //                 backgroundColor: isRejectedValue(val, row.min, row.max) ? "#ffcccc" : "#ffffff",
// //               }}
// //             >
// //               <TextField
// //                 variant="standard"
// //                 fullWidth
// //                 value={val}
// //                 onChange={(e) => handleChange(i, "observed", e.target.value, j)}
// //               />
// //             </TableCell>
// //           ))}

// //           {/* Actions for Add/Delete Row */}
// //           <TableCell sx={{ border: "1px solid black", textAlign: "center",fontFamily:'Times New Roman' }}>
// //             <AddCircleIcon
// //               sx={{ color: "green", cursor: "pointer", fontSize: 30}}
// //               onClick={() => {
// //                 const updated = [...rows];
// //                 updated.splice(i + 1, 0, {
// //                   slno: i + 2,
// //                   instrument: "",
// //                   basicDimension: "",
// //                   min: "",
// //                   max: "",
// //                   observed: Array(sampleCount).fill(""),
// //                 });
// //                 const normalized = updated.map((r, idx) => ({ ...r, slno: idx + 1 }));
// //                 setRows(normalized);
// //               }}
// //             />
// //             <DeleteIcon
// //               sx={{
// //                 color: "red",
// //                 cursor: rows.length > 1 ? "pointer" : "not-allowed",
// //                 opacity: rows.length > 1 ? 1 : 0.4,
// //                 fontSize: 30
// //               }}
// //               onClick={() => {
// //                 if (rows.length === 1) return;
// //                 const updated = rows.filter((_, idx) => idx !== i);
// //                 const normalized = updated.map((r, idx) => ({ ...r, slno: idx + 1 }));
// //                 setRows(normalized);
// //               }}
// //             />
// //             <VisibilityIcon
// //               sx={{ color: "blue", cursor: "pointer", fontSize: 30, ml: 1 }}
// //               onClick={() => setShowResults(prev => !prev)}
// //             />
// //           </TableCell>
// //         </TableRow>
// //       ))}
// //     </TableBody>
// //   </Table>
// // </TableContainer>




// //         <Box mb={2} display="flex" justifyContent="flex-end" gap={3} sx={{ mt: 2 }}>

// //           {/* <Button variant="contained" style={{ width: "10rem", backgroundColor: 'aliceblue', color: 'black' }}
// //             startIcon={<AddIcon />} onClick={handleAddRow}>
// //             Row
// //           </Button>

// //           <Button variant="contained" style={{ width: "10rem", backgroundColor: 'aliceblue', color: 'black' }}
// //             startIcon={<DeleteIcon />} onClick={handleDeleteRow}>
// //             Row
// //           </Button>

// //           <Button variant="contained" style={{ width: "10rem", backgroundColor: 'aliceblue', color: 'black' }}
// //             startIcon={<VisibilityIcon />} onClick={() => setShowResults(prev => !prev)}>
// //             {showResults ? "Close Result" : "View Result"}
// //           </Button> */}

// //           <Button variant="contained" style={{ width: "10rem", backgroundColor: 'aliceblue', color: 'black' }}
// //             startIcon={<SaveIcon />} onClick={handleSave}>
// //             Save
// //           </Button>

// //           <Button variant="contained" style={{ width: "12rem", backgroundColor: 'aliceblue', color: 'black' }}
// //             startIcon={<BuildIcon />} onClick={() => setShowInstrumentTable(prev => !prev)}>
// //             Instrument
// //           </Button>

// //         </Box>

// //         {showInstrumentTable && (
// //           <Box mt={4}>
// //             <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
// //               Instrument Registration
// //             </Typography>

// //             <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
// //               <Table size="small">
// //                 <TableHead>
// //                   <TableRow>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>SL No</TableCell>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Instrument Type</TableCell>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Unique ID</TableCell>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Measurement Accuracy</TableCell>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Actions</TableCell>
// //                   </TableRow>
// //                 </TableHead>

// //                 <TableBody>
// //                   {instrumentRows.map((row, index) => (
// //                     <TableRow key={index}>
// //                       {/* SL No */}
// //                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
// //                         {index + 1}
// //                       </TableCell>

// //                       {/* Instrument Type */}
// //                       <TableCell sx={{ border: "1px solid black" }}>
// //                         <TextField
// //                           select
// //                           variant="standard"
// //                           fullWidth
// //                           value={row.instrumentType}
// //                           onChange={(e) => {
// //                             const updated = [...instrumentRows];
// //                             updated[index].instrumentType = e.target.value;
// //                             setInstrumentRows(updated);
// //                           }}
// //                           SelectProps={{ native: true }}
// //                         >
// //                           <option value="">Select</option>
// //                           <option value="Vernier Caliper">Vernier Caliper</option>
// //                           <option value="Scale">Scale</option>
// //                           <option value="Tape">Tape</option>
// //                         </TextField>
// //                       </TableCell>

// //                       {/* Unique ID */}
// //                       <TableCell sx={{ border: "1px solid black" }}>
// //                         <TextField
// //                           variant="standard"
// //                           fullWidth
// //                           value={row.uniqueId}
// //                           onChange={(e) => {
// //                             const updated = [...instrumentRows];
// //                             updated[index].uniqueId = e.target.value;
// //                             setInstrumentRows(updated);
// //                           }}
// //                         />
// //                       </TableCell>

// //                       {/* Accuracy */}
// //                       <TableCell sx={{ border: "1px solid black" }}>
// //                         <TextField
// //                           variant="standard"
// //                           fullWidth
// //                           value={row.accuracy}
// //                           onChange={(e) => {
// //                             const updated = [...instrumentRows];
// //                             updated[index].accuracy = e.target.value;
// //                             setInstrumentRows(updated);
// //                           }}
// //                         />
// //                       </TableCell>

// //                       {/* Actions */}
// //                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
// //                         {/* Add Row Icon */}
// //                         <AddCircleIcon
// //                           sx={{
// //                             color: "green",
// //                             cursor: "pointer",
// //                             fontSize: 28,
// //                             mr: 1
// //                           }}
// //                           onClick={() => {
// //                             const updated = [...instrumentRows];
// //                             updated.splice(index + 1, 0, {
// //                               slno: index + 2,
// //                               instrumentType: "",
// //                               uniqueId: "",
// //                               accuracy: ""
// //                             });

// //                             // Recalculate SL No
// //                             const normalized = updated.map((r, i) => ({
// //                               ...r,
// //                               slno: i + 1,
// //                             }));

// //                             setInstrumentRows(normalized);
// //                           }}
// //                         />

// //                         {/* Delete Row Icon */}
// //                         <DeleteIcon
// //                           sx={{
// //                             color: "red",
// //                             cursor: instrumentRows.length > 1 ? "pointer" : "not-allowed",
// //                             opacity: instrumentRows.length > 1 ? 1 : 0.4,
// //                             fontSize: 26
// //                           }}
// //                           onClick={() => {
// //                             if (instrumentRows.length === 1) return;

// //                             const updated = instrumentRows.filter((_, i) => i !== index);

// //                             const normalized = updated.map((r, i) => ({
// //                               ...r,
// //                               slno: i + 1
// //                             }));

// //                             setInstrumentRows(normalized);
// //                           }}
// //                         />
// //                       </TableCell>
// //                     </TableRow>
// //                   ))}
// //                 </TableBody>
// //               </Table>
// //             </TableContainer>
// //           </Box>
// //         )}




// //         {/* Results Table */}
// //         {showResults && (
// //           <Box mt={4}>
// //             <Typography variant="h6" sx={{ fontWeight: "bold", textDecoration: "underline", mb: 1 }}>
// //               Inspection Results
// //             </Typography>
// //             <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
// //               <Table size="small">
// //                 <TableHead>
// //                   <TableRow>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Sample</TableCell>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Observed Value</TableCell>
// //                     <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>Result</TableCell>
// //                   </TableRow>
// //                 </TableHead>
// //                 <TableBody>
// //                   {getInspectionResults().map((res, idx) => (
// //                     <TableRow key={idx}>
// //                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{res.sample}</TableCell>
// //                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{res.value}</TableCell>
// //                       <TableCell
// //                         sx={{
// //                           border: "1px solid black",
// //                           textAlign: "center",
// //                           color: res.status === "Rejected" ? "red" : "green",
// //                           fontWeight: "bold",
// //                         }}
// //                       >
// //                         {res.status}
// //                       </TableCell>
// //                     </TableRow>
// //                   ))}
// //                   {/* Summary row */}
// //                   <TableRow>
// //                     <TableCell
// //                       colSpan={3}
// //                       sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold", backgroundColor: "#f0f0f0" }}
// //                     >
// //                       Total Accepted: {getSummary().accepted} | Total Rejected: {getSummary().rejected}
// //                     </TableCell>
// //                   </TableRow>
// //                 </TableBody>
// //               </Table>
// //             </TableContainer>
// //           </Box>
// //         )}
// //       </Box>
// //     </Grid>
// //   );
// // }

// // export default DimensionalForm;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Box,
//   Button,
//   Divider,
//   Grid,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
// } from "@mui/material";
// import AddCircleIcon from "@mui/icons-material/AddCircle";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import SaveIcon from "@mui/icons-material/Save";
// import BuildIcon from "@mui/icons-material/Build";

// function DimensionalForm({ sampleCount = 5, onSummaryChange }) {
//   const TOLERANCE = 0.3;

//   const [rows, setRows] = useState([
//     {
//       slno: 1,
//       instrumentUsed: "", // ⭐ NEW
//       basicDimension: "", // ⭐ UPDATED (manual)
//       min: "",
//       max: "",
//       observed: Array(sampleCount).fill(""),
//     },
//   ]);

//   const [instrumentOptions, setInstrumentOptions] = useState([]); // ⭐ NEW
//   const [showResults, setShowResults] = useState(false);
//   const [showInstrumentTable, setShowInstrumentTable] = useState(false);

//   const [instrumentRows, setInstrumentRows] = useState([
//     {
//       slno: 1,
//       instrumentType: "",
//       uniqueId: "",
//       accuracy: "",
//     },
//   ]);

//   // ⭐ Fetch instruments from DB
//   useEffect(() => {
//     const fetchInstruments = async () => {
//       try {
//         const response = await axios.get("/api/instruments"); // your backend API
//         setInstrumentOptions(response.data); // must be array of { name: "" }
//       } catch (error) {
//         console.error("Error fetching instruments:", error);
//       }
//     };

//     fetchInstruments();
//   }, []);

//   useEffect(() => {
//     if (onSummaryChange) {
//       onSummaryChange(getSummary());
//     }
//   }, [rows]);

//   useEffect(() => {
//     setRows((prev) =>
//       prev.map((r) => ({
//         ...r,
//         observed: Array(sampleCount)
//           .fill("")
//           .map((_, i) => r.observed[i] || ""),
//       }))
//     );
//   }, [sampleCount]);

//   const handleChange = (index, field, value, obsIndex = null) => {
//     const numericRegex = /^\d*\.?\d{0,2}$/;

//     setRows((prev) => {
//       const updated = [...prev];
//       const row = { ...updated[index] };

//       if (field === "basicDimension") {
//         if (value === "" || numericRegex.test(value)) {
//           row.basicDimension = value;
//           if (value) {
//             const num = parseFloat(value);
//             row.min = (num - TOLERANCE).toFixed(2);
//             row.max = (num + TOLERANCE).toFixed(2);
//           } else {
//             row.min = "";
//             row.max = "";
//           }
//         }
//       } else if (field === "observed" && obsIndex !== null) {
//         if (value === "" || numericRegex.test(value)) {
//           const updatedObserved = [...row.observed];
//           updatedObserved[obsIndex] = value;
//           row.observed = updatedObserved;
//         }
//       } else {
//         row[field] = value;
//       }

//       updated[index] = row;
//       return updated;
//     });
//   };

//   const addRow = (i) => {
//     const updated = [...rows];
//     updated.splice(i + 1, 0, {
//       slno: i + 2,
//       instrumentUsed: "",
//       basicDimension: "",
//       min: "",
//       max: "",
//       observed: Array(sampleCount).fill(""),
//     });

//     const normalized = updated.map((r, idx) => ({ ...r, slno: idx + 1 }));
//     setRows(normalized);
//   };

//   const deleteRow = (i) => {
//     if (rows.length === 1) return;

//     const updated = rows.filter((_, idx) => idx !== i);
//     const normalized = updated.map((r, idx) => ({ ...r, slno: idx + 1 }));
//     setRows(normalized);
//   };

//   const handleSave = async () => {
//     try {
//       await axios.post("/api/dimensional-inspection", { rows });
//       alert("Data saved successfully!");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to save data.");
//     }
//   };

//   const getInspectionResults = () => {
//     const results = [];
//     rows.forEach((row) => {
//       const { slno, min, max, observed } = row;

//       if (!min || !max) return;

//       observed.forEach((val, idx) => {
//         if (val === "") return;
//         const num = parseFloat(val);
//         const status = num >= parseFloat(min) && num <= parseFloat(max) ? "Accepted" : "Rejected";

//         results.push({
//           sample: `Row ${slno} - Sample ${idx + 1}`,
//           value: num,
//           status,
//         });
//       });
//     });
//     return results;
//   };

//   const getSummary = () => {
//     const results = getInspectionResults();
//     let accepted = 0;
//     let rejected = 0;

//     results.forEach((r) => (r.status === "Accepted" ? accepted++ : rejected++));
//     return { accepted, rejected };
//   };

//   const isRejected = (val, min, max) => {
//     if (!val) return false;
//     const num = parseFloat(val);
//     return num < parseFloat(min) || num > parseFloat(max);
//   };

//   return (
//     <Grid item xs={12}>
//       <Divider sx={{ my: 2 }} />
//       <Box p={2}>
//         <Typography variant="h6" align="center" sx={{ fontWeight: "bold", textDecoration: "underline" }}>
//           DIMENSIONAL INSPECTION REPORT
//         </Typography>

//         <Typography sx={{ mt: 2, fontWeight: "bold" }}>
//           General Tolerance: ± {TOLERANCE} mm
//         </Typography>

//         {/* ⭐ MAIN TABLE */}
//         <TableContainer component={Paper} sx={{ border: "1px solid black", mt: 2 }}>
//           <Table size="small">
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   SL No
//                 </TableCell>

//                 {/* ⭐ NEW COLUMN */}
//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   Instrument Used
//                 </TableCell>

//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   Basic Dimension (mm)
//                 </TableCell>

//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>Min</TableCell>
//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>Max</TableCell>

//                 {Array.from({ length: sampleCount }).map((_, i) => (
//                   <TableCell key={i} sx={{ border: "1px solid black", textAlign: "center" }}>
//                     {i + 1}
//                   </TableCell>
//                 ))}

//                 <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
//                   Actions
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {rows.map((row, i) => (
//                 <TableRow key={i}>
//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{i + 1}</TableCell>

//                   {/* ⭐ NEW DROPDOWN FROM DATABASE */}
//                   <TableCell sx={{ border: "1px solid black" }}>
//                     <TextField
//                       // select
//                       variant="standard"
//                       fullWidth
//                       value={row.instrumentUsed}
//                       onChange={(e) => handleChange(i, "instrumentUsed", e.target.value)}
//                       // SelectProps={{ native: true }}
//                     />
//                       {/* <option value="">Select Instrument</option>
//                       {instrumentOptions.map((inst, idx) => (
//                         <option key={idx} value={inst.name}>
//                           {inst.name}
//                         </option>
//                       ))} */}
//                     {/* </TextField> */}
//                   </TableCell>

//                   {/* ⭐ BASIC DIMENSION AS MANUAL INPUT */}
//                   <TableCell sx={{ border: "1px solid black" }}>
//                     <TextField
//                       variant="standard"
//                       fullWidth
//                       value={row.basicDimension}
//                       onChange={(e) => handleChange(i, "basicDimension", e.target.value)}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{row.min}</TableCell>
//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{row.max}</TableCell>

//                   {row.observed.map((val, j) => (
//                     <TableCell
//                       key={j}
//                       sx={{
//                         border: "1px solid black",
//                         backgroundColor: isRejected(val, row.min, row.max) ? "#ffcccc" : "white",
//                       }}
//                     >
//                       <TextField
//                         variant="standard"
//                         fullWidth
//                         value={val}
//                         onChange={(e) => handleChange(i, "observed", e.target.value, j)}
//                       />
//                     </TableCell>
//                   ))}

//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                     <AddCircleIcon
//                       sx={{ color: "green", cursor: "pointer", fontSize: 28 }}
//                       onClick={() => addRow(i)}
//                     />
//                     <DeleteIcon
//                       sx={{
//                         color: "red",
//                         cursor: rows.length > 1 ? "pointer" : "not-allowed",
//                         opacity: rows.length > 1 ? 1 : 0.4,
//                         fontSize: 28,
//                       }}
//                       onClick={() => deleteRow(i)}
//                     />
//                     <VisibilityIcon
//                       sx={{ color: "blue", cursor: "pointer", fontSize: 28, ml: 1 }}
//                       onClick={() => setShowResults((p) => !p)}
//                     />
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* Buttons */}
//         <Box mt={3} display="flex" gap={2}>
//           <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>
//             Save
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<BuildIcon />}
//             onClick={() => setShowInstrumentTable((prev) => !prev)}
//           >
//             Instrument
//           </Button>
//         </Box>

//         {/* ⭐ RESULTS TABLE */}
//         {showResults && (
//           <Box mt={4}>
//             <Typography variant="h6" sx={{ fontWeight: "bold", textDecoration: "underline" }}>
//               Inspection Results
//             </Typography>

//             <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
//               <Table size="small">
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Sample</TableCell>
//                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Observed</TableCell>
//                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Result</TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {getInspectionResults().map((res, idx) => (
//                     <TableRow key={idx}>
//                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{res.sample}</TableCell>
//                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>{res.value}</TableCell>
//                       <TableCell
//                         sx={{
//                           border: "1px solid black",
//                           textAlign: "center",
//                           color: res.status === "Rejected" ? "red" : "green",
//                           fontWeight: "bold",
//                         }}
//                       >
//                         {res.status}
//                       </TableCell>
//                     </TableRow>
//                   ))}

//                   <TableRow>
//                     <TableCell colSpan={3} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
//                       Total Accepted: {getSummary().accepted} |
//                       Total Rejected: {getSummary().rejected}
//                     </TableCell>
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Box>
//         )}
//       </Box>
//     </Grid>
//   );
// }

// export default DimensionalForm;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Box,
//   Button,
//   Divider,
//   Grid,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
// } from "@mui/material";
// import AddCircleIcon from "@mui/icons-material/AddCircle";
// import DeleteIcon from "@mui/icons-material/Delete";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import SaveIcon from "@mui/icons-material/Save";
// import BuildIcon from "@mui/icons-material/Build";

// function DimensionalForm({ selectedRow,sampleCount = 5, onSummaryChange }) {
  
//   // ⭐ Will be fetched from DB instead of hardcoded
//   const [generalTolerance, setGeneralTolerance] = useState(null);

//   const [formData, setFormData] = useState({
//     Basic_Dimension: "",
//     id: "",
//     Measuring_Instr_Id: "",
//     Tolerance: "",
//     Min: "",
//     Max: "",
//     Reference_No: "",
//     Sample_1: "",
//     Sample_2: "",
//     Sample_3: "",
//     Sample_4: "",
//     Sample_5: "",
//     Sample_6: "",
//     Sample_7: "",
//     Sample_8: "",
//     Sample_9:"",
//     Sample_10: "",
//     Sample_11: "",
//     Sample_12: "",
//     Sample_13: "",
//     Sample_14:"",
//     Sample_15:"",

//   });

//   useEffect(() => {
//     if (selectedRow) {
//       const row = selectedRow;

//       setFormData({
//         Basic_Dimension:row.Basic_Dimension|| "",
//         id: "",
//         Measuring_Instr_Id: "",
//         Tolerance: "",
//         Min: "",
//         Max: "",
//         Reference_No: "",
//         Sample_1: "",
//         Sample_2: "",
//         Sample_3: "",
//         Sample_4: "",
//         Sample_5: "",
//         Sample_6: "",
//         Sample_7: "",
//         Sample_8: "",
//         Sample_9:"",
//         Sample_10: "",
//         Sample_11: "",
//         Sample_12: "",
//         Sample_13: "",
//         Sample_14:"",
//         Sample_15:"",
//       });

  
//     }
//   }, [selectedRow]);

//   const [rows, setRows] = useState([
//     {
//       slno: 1,
//       instrumentUsed: "",
//       basicDimension: "",
//       min: "",
//       max: "",
//       observed: Array(sampleCount).fill(""),
//     },
//   ]);

//   const [instrumentOptions, setInstrumentOptions] = useState([]);
//   const [showResults, setShowResults] = useState(false);
//   const [showInstrumentTable, setShowInstrumentTable] = useState(false);
//   const [InstrumentDetails, setInstrumentDetails] = useState(false);



//   // ⭐ Fetch General Tolerance from DB
//   useEffect(() => {
//     const fetchTolerance = async () => {
//       try {
//         const res = await axios.get("/api/general-tolerance");
//         // Expected response: { generalTolerance: 0.3 }
//         setGeneralTolerance(res.data.generalTolerance);
//       } catch (error) {
//         console.error("Failed to fetch tolerance:", error);
//       }
//     };
//     fetchTolerance();
//   }, []);

//   // ⭐ Fetch Instruments from DB
//   useEffect(() => {
//     const fetchInstruments = async () => {
//       try {
//         const res = await axios.get("http://192.168.0.149:8000/Instrumentdetails");
//         setInstrumentOptions(res.data);
//       } catch (error) {
//         console.error("Failed to fetch instruments:", error);
//       }
//     };
//     fetchInstruments();
//   }, []);

//   // Summary update
//   useEffect(() => {
//     if (onSummaryChange) onSummaryChange(getSummary());
//   }, [rows]);

//   useEffect(() => {
//     setRows((prev) =>
//       prev.map((r) => ({
//         ...r,
//         observed: Array(sampleCount)
//           .fill("")
//           .map((_, i) => r.observed[i] || ""),
//       }))
//     );
//   }, [sampleCount]);

//   const handleChange = (index, field, value, obsIndex = null) => {
//     const numericRegex = /^\d*\.?\d{0,2}$/;

//     setRows((prev) => {
//       const updated = [...prev];
//       const row = { ...updated[index] };

//       if (field === "basicDimension") {
//         if (value === "" || numericRegex.test(value)) {
//           row.basicDimension = value;

//           if (value && generalTolerance != null) {
//             const num = parseFloat(value);
//             row.min = (num - generalTolerance).toFixed(2);
//             row.max = (num + generalTolerance).toFixed(2);
//           } else {
//             row.min = "";
//             row.max = "";
//           }
//         }
//       } else if (field === "observed" && obsIndex !== null) {
//         if (value === "" || numericRegex.test(value)) {
//           const newObs = [...row.observed];
//           newObs[obsIndex] = value;
//           row.observed = newObs;
//         }
//       } else {
//         row[field] = value;
//       }

//       updated[index] = row;
//       return updated;
//     });
//   };

//   const addRow = (i) => {
//     const updated = [...rows];
//     updated.splice(i + 1, 0, {
//       slno: i + 2,
//       instrumentUsed: "",
//       basicDimension: "",
//       min: "",
//       max: "",
//       observed: Array(sampleCount).fill(""),
//     });

//     const normalized = updated.map((r, idx) => ({ ...r, slno: idx + 1 }));
//     setRows(normalized);
//   };

//   const deleteRow = (i) => {
//     if (rows.length === 1) return;

//     const updated = rows.filter((_, idx) => idx !== i);
//     const normalized = updated.map((r, idx) => ({ ...r, slno: idx + 1 }));
//     setRows(normalized);
//   };

//   const handleSave = async () => {
//     try {
//       await axios.post("/api/dimensional-inspection", { rows });
//       alert("Data saved successfully!");
//     } catch (error) {
//       alert("Failed to save data.");
//       console.error(error);
//     }
//   };

//   const getInspectionResults = () => {
//     const results = [];
//     rows.forEach((row) => {
//       const { slno, min, max, observed } = row;

//       if (!min || !max) return;

//       observed.forEach((val, idx) => {
//         if (val === "") return;

//         const num = parseFloat(val);
//         const status = num >= parseFloat(min) && num <= parseFloat(max)
//           ? "Accepted"
//           : "Rejected";

//         results.push({
//           sample: `Row ${slno} - Sample ${idx + 1}`,
//           value: num,
//           status,
//         });
//       });
//     });

//     return results;
//   };

//   const getSummary = () => {
//     const res = getInspectionResults();
//     return {
//       accepted: res.filter((r) => r.status === "Accepted").length,
//       rejected: res.filter((r) => r.status === "Rejected").length,
//     };
//   };

//   const isRejected = (val, min, max) => {
//     if (!val) return false;
//     const num = parseFloat(val);
//     return num < parseFloat(min) || num > parseFloat(max);
//   };

//   return (
//     <Grid item xs={12}>
//       <Divider sx={{ my: 2 }} />

//       <Box p={2}>
//         <Typography
//           variant="h6"
//           align="center"
//           sx={{ fontWeight: "bold", textDecoration: "underline" }}
//         >
//           DIMENSIONAL INSPECTION REPORT
//         </Typography>

//         <Typography sx={{ mt: 2, fontWeight: "bold" }}>
//           General Tolerance:{" "}
//           {generalTolerance != null ? `± ${generalTolerance} mm` : "Loading..."}
//         </Typography>

//         {/* MAIN TABLE */}
//         <TableContainer component={Paper} sx={{ border: "1px solid black", mt: 2 }}>
//           <Table size="small">
//             <TableHead>
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   SL No
//                 </TableCell>

//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   Instrument Used
//                 </TableCell>

//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   Basic Dimension (mm)
//                 </TableCell>

//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   Min
//                 </TableCell>

//                 <TableCell sx={{ border: "1px solid black", fontWeight: "bold", textAlign: "center" }}>
//                   Max
//                 </TableCell>

//                 {Array.from({ length: sampleCount }).map((_, i) => (
//                   <TableCell key={i} sx={{ border: "1px solid black", textAlign: "center" }}>
//                     {i + 1}
//                   </TableCell>
//                 ))}

//                 <TableCell sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
//                   Actions
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {rows.map((row, i) => (
//                 <TableRow key={i}>
//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                     {row.slno}
//                   </TableCell>

//                   {/* Instrument Used (from DB) */}
//                   <TableCell sx={{ border: "1px solid black" }}>
//                     <TextField
//                       select
//                       variant="standard"
//                       fullWidth
//                       value={row.instrumentUsed}
//                       onChange={(e) => handleChange(i, "instrumentUsed", e.target.value)}
//                       SelectProps={{ native: true }}
//                     >
//                       <option value="">Select Instrument</option>
//                       {instrumentOptions.map((inst, idx) => (
//                         <option key={idx} value={inst.Type}>
//                           {inst.Type}
//                         </option>
//                       ))}
//                     </TextField>
//                   </TableCell>

//                   {/* Basic Dimension */}
//                   <TableCell sx={{ border: "1px solid black" }}>
//                     <TextField
//                       variant="standard"
//                       fullWidth
//                       value={row.basicDimension}
//                       onChange={(e) => handleChange(i, "basicDimension", e.target.value)}
//                     />
//                   </TableCell>

//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                     {row.min}
//                   </TableCell>

//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                     {row.max}
//                   </TableCell>

//                   {row.observed.map((val, j) => (
//                     <TableCell
//                       key={j}
//                       sx={{
//                         border: "1px solid black",
//                         backgroundColor: isRejected(val, row.min, row.max) ? "#ffcccc" : "white",
//                       }}
//                     >
//                       <TextField
//                         variant="standard"
//                         fullWidth
//                         value={val}
//                         onChange={(e) => handleChange(i, "observed", e.target.value, j)}
//                       />
//                     </TableCell>
//                   ))}

//                   <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                     <AddCircleIcon
//                       sx={{ color: "green", cursor: "pointer", fontSize: 28 }}
//                       onClick={() => addRow(i)}
//                     />
//                     <DeleteIcon
//                       sx={{
//                         color: "red",
//                         cursor: rows.length > 1 ? "pointer" : "not-allowed",
//                         opacity: rows.length > 1 ? 1 : 0.4,
//                         fontSize: 28,
//                       }}
//                       onClick={() => deleteRow(i)}
//                     />
//                     <VisibilityIcon
//                       sx={{ color: "blue", cursor: "pointer", fontSize: 28, ml: 1 }}
//                       onClick={() => setShowResults((p) => !p)}
//                     />
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* Buttons */}
//         <Box mt={3} display="flex" gap={2}>
//           <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>
//             Save
//           </Button>

//           <Button variant="contained" startIcon={<BuildIcon />} onClick={() => setShowInstrumentTable(!showInstrumentTable)}>
//             Instrument
//           </Button>
//         </Box>

//         {/* Results Table */}
//         {showResults && (
//           <Box mt={4}>
//             <Typography variant="h6" sx={{ fontWeight: "bold", textDecoration: "underline" }}>
//               Inspection Results
//             </Typography>

//             <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
//               <Table size="small">
//                 <TableHead>
//                   <TableRow>
//                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Sample</TableCell>
//                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Observed</TableCell>
//                     <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>Result</TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {getInspectionResults().map((res, idx) => (
//                     <TableRow key={idx}>
//                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                         {res.sample}
//                       </TableCell>
//                       <TableCell sx={{ border: "1px solid black", textAlign: "center" }}>
//                         {res.value}
//                       </TableCell>
//                       <TableCell
//                         sx={{
//                           border: "1px solid black",
//                           textAlign: "center",
//                           color: res.status === "Rejected" ? "red" : "green",
//                           fontWeight: "bold",
//                         }}
//                       >
//                         {res.status}
//                       </TableCell>
//                     </TableRow>
//                   ))}

//                   <TableRow>
//                     <TableCell colSpan={3} sx={{ border: "1px solid black", textAlign: "center", fontWeight: "bold" }}>
//                       Total Accepted: {getSummary().accepted} | Total Rejected:{" "}
//                       {getSummary().rejected}
//                     </TableCell>
//                   </TableRow>
//                 </TableBody>
//               </Table>
//             </TableContainer>
//           </Box>
//         )}
//       </Box>
//     </Grid>
//   );
// }

// export default DimensionalForm;
import React, { useState, useEffect } from "react";
import axios from "axios";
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

import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import SaveIcon from "@mui/icons-material/Save";
import BuildIcon from "@mui/icons-material/Build";

function DimensionalForm({ selectedRow = [], sampleCount = 15, onSummaryChange }) {
  const [generalTolerance, setGeneralTolerance] = useState(null);
  const [rows, setRows] = useState([]);
  const [instrumentOptions, setInstrumentOptions] = useState([]);
  const [showResults, setShowResults] = useState(false);

  // ⭐ Fetch General Tolerance
  useEffect(() => {
    axios
      .get("http://192.168.0.149:8000/general-tolerance")
      .then((res) => setGeneralTolerance(res.data.Tolerance))
      .catch((err) => console.error("Failed to load tolerance", err));
  }, []);

  // ⭐ Fetch Instruments
  useEffect(() => {
    axios
      .get("http://192.168.0.149:8000/Instrumentdetails")
      .then((res) => setInstrumentOptions(res.data))
      .catch((err) => console.error("Instrument fetch error", err));
  }, []);

  // ⭐ Load Dimension Rows From API (selectedRow)
  useEffect(() => {
    if (Array.isArray(selectedRow) && selectedRow.length > 0) {
      const formattedRows = selectedRow.map((item, index) => ({
        slno: index + 1,
        instrumentUsed: item.Measuring_Instr_Id || "",
        basicDimension: item.Basic_Dimension || "",
        min: item.Min || "",
        max: item.Max || "",
        observed: [
          item.Sample_1 || "",
          item.Sample_2 || "",
          item.Sample_3 || "",
          item.Sample_4 || "",
          item.Sample_5 || "",
          item.Sample_6 || "",
          item.Sample_7 || "",
          item.Sample_8 || "",
          item.Sample_9 || "",
          item.Sample_10 || "",
          item.Sample_11 || "",
          item.Sample_12 || "",
          item.Sample_13 || "",
          item.Sample_14 || "",
          item.Sample_15 || "",
        ],
        refNo: item.Reference_No,
        id: item.id,
      }));

      setRows(formattedRows);
    }
  }, [selectedRow]);

  // ⭐ Maintain Summary
  useEffect(() => {
    if (onSummaryChange) onSummaryChange(getSummary());
  }, [rows]);

  // ⭐ Updates rows when sample count changes
  useEffect(() => {
    setRows((prev) =>
      prev.map((r) => ({
        ...r,
        observed: Array(sampleCount)
          .fill("")
          .map((_, i) => r.observed[i] || ""),
      }))
    );
  }, [sampleCount]);

  const handleChange = (index, field, value, obsIndex = null) => {
    const regex = /^\d*\.?\d{0,2}$/;

    setRows((prev) => {
      const newRows = [...prev];
      const row = { ...newRows[index] };

      if (field === "instrumentUsed") {
        // Instrument dropdown stores ID, NOT name
        row.instrumentUsed = value;
      } else if (field === "basicDimension") {
        if (value === "" || regex.test(value)) {
          row.basicDimension = value;

          if (value && generalTolerance != null) {
            const base = parseFloat(value);
            row.min = (base - generalTolerance).toFixed(2);
            row.max = (base + generalTolerance).toFixed(2);
          }
        }
      } else if (field === "observed" && obsIndex != null) {
        if (value === "" || regex.test(value)) {
          row.observed[obsIndex] = value;
        }
      }

      newRows[index] = row;
      return newRows;
    });
  };

  const addRow = (i) => {
    const updated = [...rows];
    updated.splice(i + 1, 0, {
      slno: rows.length + 1,
      instrumentUsed: "",
      basicDimension: "",
      min: "",
      max: "",
      observed: Array(sampleCount).fill(""),
    });

    updated.forEach((r, idx) => (r.slno = idx + 1));
    setRows(updated);
  };

  const deleteRow = (i) => {
    if (rows.length === 1) return;

    const updated = rows.filter((_, index) => index !== i);
    updated.forEach((r, idx) => (r.slno = idx + 1));
    setRows(updated);
  };

  // ⭐ SAVE DATA
  const handleSave = async () => {
    const payload = rows.map((r) => ({
      id: r.id || 0,
      Basic_Dimension: r.basicDimension,
      Measuring_Instr_Id: r.instrumentUsed, // Backend store ID
      Tolerance: generalTolerance,
      Min: r.min,
      Max: r.max,
      Reference_No: r.refNo || selectedRow[0]?.Reference_No,
      Sample_1: r.observed[0],
      Sample_2: r.observed[1],
      Sample_3: r.observed[2],
      Sample_4: r.observed[3],
      Sample_5: r.observed[4],
      Sample_6: r.observed[5],
      Sample_7: r.observed[6],
      Sample_8: r.observed[7],
      Sample_9: r.observed[8],
      Sample_10: r.observed[9],
      Sample_11: r.observed[10],
      Sample_12: r.observed[11],
      Sample_13: r.observed[12],
      Sample_14: r.observed[13],
      Sample_15: r.observed[14],
    }));

    console.log("Saving Dimensions:", payload);

    try {
      await axios.post("http://192.168.0.149:8000/savedimensiondata", payload);
      alert("Dimension Data Saved Successfully");
    } catch (error) {
      console.error("Save Error", error);
      alert("Failed to save dimension data.");
    }
  };

  const getInspectionResults = () => {
    const results = [];

    rows.forEach((row) => {
      row.observed.forEach((val, i) => {
        if (!val) return;

        const num = parseFloat(val);
        const status = num >= parseFloat(row.min) && num <= parseFloat(row.max) ? "Accepted" : "Rejected";

        results.push({
          sample: `Row ${row.slno} - Sample ${i + 1}`,
          value: num,
          status,
        });
      });
    });

    return results;
  };

  const getSummary = () => {
    const result = getInspectionResults();
    return {
      accepted: result.filter((r) => r.status === "Accepted").length,
      rejected: result.filter((r) => r.status === "Rejected").length,
    };
  };

  const isRejected = (val, min, max) => {
    if (!val) return false;
    const n = parseFloat(val);
    return n < parseFloat(min) || n > parseFloat(max);
  };

  return (
    <Grid item xs={12}>
      <Divider sx={{ my: 1 }} />

      <Box p={2}>
        <Typography align="center" variant="h6" sx={{ fontWeight: "bold", textDecoration: "underline" }}>
          DIMENSIONAL INSPECTION REPORT
        </Typography>

        <Typography sx={{ fontWeight: "bold", mt: 1 }}>
          General Tolerance: {generalTolerance !== null ? `± ${generalTolerance} mm` : "Loading..."}
        </Typography>

        {/* MAIN TABLE */}
        <TableContainer component={Paper} sx={{ border: "1px solid black", mt: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ border: "1px solid black" }}>SL</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>Instrument Used</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>Basic Dimension</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>Min</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>Max</TableCell>

                {Array(sampleCount)
                  .fill(0)
                  .map((_, i) => (
                    <TableCell key={i} sx={{ border: "1px solid black", textAlign: "center" }}>
                      {i + 1}
                    </TableCell>
                  ))}

                <TableCell sx={{ border: "1px solid black" }}>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={i}>
                  <TableCell sx={{ border: "1px solid black" }}>{row.slno}</TableCell>

                  {/* ⭐ Instrument Dropdown (shows name but stores ID) */}
                  <TableCell sx={{ border: "1px solid black" }}>
                    <TextField
                      select
                      variant="standard"
                      fullWidth
                      value={row.instrumentUsed}
                      onChange={(e) => handleChange(i, "instrumentUsed", e.target.value)}
                      SelectProps={{ native: true }}
                    >
                      <option value="">Select</option>
                      {instrumentOptions.map((inst) => (
                        <option key={inst.id} value={inst.id}>
                          {inst.Type}
                        </option>
                      ))}
                    </TextField>
                  </TableCell>

                  <TableCell sx={{ border: "1px solid black" }}>
                    <TextField
                      variant="standard"
                      fullWidth
                      value={row.basicDimension}
                      onChange={(e) => handleChange(i, "basicDimension", e.target.value)}
                    />
                  </TableCell>

                  <TableCell sx={{ border: "1px solid black" }}>{row.min}</TableCell>
                  <TableCell sx={{ border: "1px solid black" }}>{row.max}</TableCell>

                  {row.observed.map((val, j) => (
                    <TableCell
                      key={j}
                      sx={{
                        border: "1px solid black",
                        backgroundColor: isRejected(val, row.min, row.max) ? "#ffcccc" : "white",
                      }}
                    >
                      <TextField
                        variant="standard"
                        fullWidth
                        value={val}
                        onChange={(e) => handleChange(i, "observed", e.target.value, j)}
                      />
                    </TableCell>
                  ))}

                  <TableCell sx={{ border: "1px solid black" }}>
                    <AddCircleIcon sx={{ color: "green", cursor: "pointer" }} onClick={() => addRow(i)} />
                    <DeleteIcon
                      sx={{
                        color: "red",
                        cursor: rows.length > 1 ? "pointer" : "not-allowed",
                        opacity: rows.length > 1 ? 1 : 0.5,
                      }}
                      onClick={() => deleteRow(i)}
                    />
                    <VisibilityIcon
                      sx={{ color: "blue", cursor: "pointer", ml: 1 }}
                      onClick={() => setShowResults(!showResults)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* SAVE BUTTON */}
        <Box mt={2}>
          <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>
            Save
          </Button>
        </Box>

        {/* RESULTS TABLE */}
        {showResults && (
          <Box mt={4}>
            <Typography variant="h6" sx={{ fontWeight: "bold", textDecoration: "underline" }}>
              Inspection Results
            </Typography>

            <TableContainer component={Paper} sx={{ border: "1px solid black" }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Sample</TableCell>
                    <TableCell>Observed</TableCell>
                    <TableCell>Result</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {getInspectionResults().map((res, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{res.sample}</TableCell>
                      <TableCell>{res.value}</TableCell>
                      <TableCell
                        sx={{
                          color: res.status === "Rejected" ? "red" : "green",
                          fontWeight: "bold",
                        }}
                      >
                        {res.status}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>
    </Grid>
  );
}

export default DimensionalForm;
