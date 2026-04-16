

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import CancelIcon from '@mui/icons-material/Cancel';
// import TaskIcon from '@mui/icons-material/Task';
// import {
//   Box,
//   Button,
//   Paper,
//   TableContainer,
//   Table,
//   TableBody,
//   TableCell,
//   TableRow,
//   TextField,
//   Typography,
//   FormGroup,
//   FormControlLabel,
//   Checkbox,
//   Stack,
// } from "@mui/material";


// function SubContractForm({ selectedRow, onClose }) {
//   const [formData, setFormData] = useState({
//     controlNo: "",
//     sample: "",
//     date: "",
//     partNo: "",
//     drgIssueLevel: "",
//     projectOrder: "",
//     description: "",
//     sanNo: "",
//     poNo: "",
//     vendor: "",
//     quantityReceived: "",
//     qtyInspected: "",
//     qtyAccepted: "",
//     qtyRejected: "",
//     specialProcess: "",
//   });
//   const [hoveredRow, setHoveredRow] = useState(null);
//   const [checks, setChecks] = useState({
//     vendorDim: "",
//     visual: "",
//     rawMat: "",
//     rawMatReport: "",
//   });

//   // Update formData when parent updates selectedRow
//   useEffect(() => {
//     if (selectedRow) {
      
//       // Fill text fields
//       setFormData({
//         controlNo: selectedRow.controlNo || "",
//         sample: selectedRow.sample || "",
//         date: selectedRow.date || "",
//         partNo: selectedRow.partNo || selectedRow.partNumber || "",
//         drgIssueLevel: selectedRow.drgIssueLevel || "",
//         projectOrder: selectedRow.projectOrder || "",
//         description: selectedRow.description || "",
//         sanNo: selectedRow.sanNo || "",
//         poNo: selectedRow.poNo || "",
//         vendor: selectedRow.vendor || "",
//         quantityReceived: selectedRow.quantityReceived || selectedRow.quantity || "",
//         qtyInspected: selectedRow.qtyInspected || "",
//         qtyAccepted: selectedRow.qtyAccepted || "",
//         qtyRejected: selectedRow.qtyRejected || "",
//         specialProcess: selectedRow.specialProcess || "",
//       });
  
//       // Fill checkbox sections
//       setChecks({
//         vendorDim: selectedRow.vendorDim || "",
//         visual: selectedRow.visual || "",
//         rawMat: selectedRow.rawMat || "",
//         rawMatReport: selectedRow.rawMatReport || "",
//       });
  
//     }
//   }, [selectedRow]);
  

//   const handleCheck = (name, value) => {
//     setChecks({ ...checks, [name]: value });
//   };

//   const renderCheckboxGroup = (name, options) => (
//     <FormGroup row sx={{ justifyContent: "space-evenly" }}>
//       {options.map((opt) => (
//         <FormControlLabel
//           key={opt}
//           control={
//             <Checkbox
//               checked={checks[name] === opt}
//               onChange={() => handleCheck(name, opt)}
//             />
//           }
//           label={opt}
//         />
//       ))}
//     </FormGroup>
//   );

//   const handleInputChange = (field, value) => {
//     setFormData({ ...formData, [field]: value });
//   };

//   // Save button handler
//   const handleSave = async () => {
//     try {
//       const payload = { ...formData, ...checks };
//       // Replace URL with your backend endpoint
//       const response = await axios.post("/api/saveSubContractForm", payload);
//       if (response.status === 200) {
//         alert("Data saved successfully!");
//       } else {
//         alert("Failed to save data.");
//       }
//     } catch (error) {
//       console.error(error);
//       alert("Error saving data. Check console for details.");
//     }
//   };

//   return (
//     <Paper sx={{ p: 2 }}>
//       {/* SAVE BUTTON */}


//       <Box p={2} sx={{ backgroundColor: "#fafafa" }}>
//         <Typography
//           variant="h6"
//           align="center"
//           sx={{ fontWeight: "bold", mb: 1, fontFamily: 'Times New Roman', color: '#0d47a1' }}
//         >
//           SUB CONTRACTOR INSPECTION - MCE DIVISION
//         </Typography>
//         <Typography
//           variant="h6"
//           align="center"
//           sx={{ fontWeight: "bold", mb: 2, fontFamily: 'Times New Roman', color: '#0d47a1' }}
//         >
//           INSPECTION REPORT
//         </Typography>

//         <TableContainer sx={{ border: "1px solid black" }}>
//           <Table size="small">
//             <TableBody>
//               {/* ROW 1 */}
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>CONTROL NO:</TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.controlNo}
//                     onChange={(e) => handleInputChange("controlNo", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>SAMPLE:</TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.sample}
//                     onChange={(e) => handleInputChange("sample", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>DATE:</TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     type="date"
//                     value={formData.date}
//                     onChange={(e) => handleInputChange("date", e.target.value)}
//                   />
//                 </TableCell>
//               </TableRow>

//               {/* ROW 2 */}
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>PART NO:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.partNo}
//                     onChange={(e) => handleInputChange("partNo", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>DRG ISSUE LEVEL:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.drgIssueLevel}
//                     onChange={(e) => handleInputChange("drgIssueLevel", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>PROJECT / SALE ORDER:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.projectOrder}
//                     onChange={(e) => handleInputChange("projectOrder", e.target.value)}
//                   />
//                 </TableCell>
//               </TableRow>

//               {/* ROW 3 */}
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>DESCRIPTION:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.description}
//                     onChange={(e) => handleInputChange("description", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>VENDOR DIMENSION REPORT:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
//                   {renderCheckboxGroup("vendorDim", ["Received", "Not Received"])}
//                 </TableCell>
//               </TableRow>

//               {/* ROW 4 */}
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>SAN NO:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.sanNo}
//                     onChange={(e) => handleInputChange("sanNo", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>VISUAL INSPECTION 100%:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
//                   {renderCheckboxGroup("visual", ["OK", "Not OK"])}
//                 </TableCell>
//               </TableRow>

//               {/* ROW 5 */}
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>PO NO:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.poNo}
//                     onChange={(e) => handleInputChange("poNo", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>RAW MATERIAL SUPPLIED:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
//                   {renderCheckboxGroup("rawMat", ["BE", "Vendor"])}
//                 </TableCell>
//               </TableRow>

//               {/* ROW 6 */}
//               <TableRow>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>VENDOR:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }}>
//                   <TextField
//                     variant="standard"
//                     fullWidth
//                     value={formData.vendor}
//                     onChange={(e) => handleInputChange("vendor", e.target.value)}
//                   />
//                 </TableCell>
//                 <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>RAW MATERIAL TEST REPORT:</TableCell>
//                 <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
//                   {renderCheckboxGroup("rawMatReport", ["Received", "Not Received"])}
//                 </TableCell>
//               </TableRow>

//             </TableBody>

//           </Table>
//         </TableContainer>
//         <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
//           <Button

//             onClick={handleSave}
//             style={{ width: "2rem", color: 'green' }}
//           >
//             <TaskIcon></TaskIcon>
//           </Button>

//           <Button

//             onClick={onClose}          // 👈 call parent-provided close handler
//             style={{ width: "2rem", color: 'red' }}
//           >
//             <CancelIcon></CancelIcon>
//           </Button>
//         </Stack>

//       </Box>
//     </Paper>
//   );
// }

// export default SubContractForm;
import React, { useEffect, useState } from "react";
import axios from "axios";
import CancelIcon from '@mui/icons-material/Cancel';
import TaskIcon from '@mui/icons-material/Task';
import {
  Box,
  Button,
  Paper,
  TableContainer,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Stack,
} from "@mui/material";

function SubContractForm({ selectedRow, onClose }) {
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
    referenceNo:""
  });

  const [checks, setChecks] = useState({
    vendorDim: "",
    visual: "",
    rawMat: "",
    rawMatReport: "",
  });

  // Map API response keys to formData keys
  useEffect(() => {
    if (selectedRow) {
      const row = selectedRow;

      setFormData({
        controlNo: row.Control_No || "",
        sample: row.Sample || "",
        date: row.Date ? row.Date.split("T")[0] : "", // format YYYY-MM-DD
        partNo: row.Part_No || "",
        drgIssueLevel: row.Drg_Issue_Level || "",
        projectOrder: row.Sale_Order || "",
        description: row.Description || "",
        sanNo: row.SAN_NO || "",
        poNo: row.PO_NO || "",
        vendor: row.Vendor_Name || "",
        quantityReceived: row.Quantity || "",
        qtyInspected: "",
        qtyAccepted: "",
        qtyRejected: "",
        specialProcess: "",
        referenceNo:row.Reference_No||"",
      });

      // Fill checkboxes if available
      setChecks({
        vendorDim: row.Vendor_Dim || "",
        visual: row.Visual || "",
        rawMat: row.Raw_Mat || "",
        rawMatReport: row.Raw_Mat_Report || "",
      });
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

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // const handleSave = async () => {
  //   try {
  //     const payload = { ...formData, ...checks };
  //     const response = await axios.post("/api/saveSubContractForm", payload);
  //     if (response.status === 200) {
  //       alert("Data saved successfully!");
  //     } else {
  //       alert("Failed to save data.");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     alert("Error saving data. Check console for details.");
  //   }
  // };


  // const handleSave = async () => {
    
  //   try {
  //     // Merge form data and checkbox states
  //     const payload = { ...formData, ...checks };
  
  //     // Send POST request
  //     const response = await axios.post("http://192.168.0.149:8000/subcontractinspectionreport", payload);
  
  //     if (response.status === 200) {
  //       alert("Data saved successfully!");
  //       onClose(); // optionally close the form after save
  //     } else {
  //       alert("Failed to save data. Server returned status: " + response.status);
  //     }
  //   } catch (error) {
  //     console.error("Error saving data:", error);
  //     alert("Error saving data. Check console for details.");
  //   }
  // };


  // const handleSave = (row) => {
  //   // Prepare updated data with timestamp and optional reference
  //   const updatedRow = {
  //     ...row,
  //     timestamp: new Date().toISOString(),
  //     referenceNo: `REF-${row.controlNo || Date.now()}`,
  //   };
  
  //   // Map formData + checks to backend fields
  //   const data = {
  //     //Timestamp: updatedRow.timestamp,
  //     Control_No: formData.controlNo,
  //     Date: formData.date,
  //     Description: formData.description,
  //     Drg_Issue_Level: formData.drgIssueLevel,
  //     PO_NO: formData.poNo,
  //     Part_No: formData.partNo,
  //     Quantity: formData.quantityReceived,
  //     Raw_Material_Supplied:checks.rawMat,
  //     Raw_Material_Test_Report:checks.rawMatReport,
  //     Reference_No:formData.refernceno,
  //     SAN_NO: formData.sanNo,
  //     Sale_Order: formData.projectOrder,
  //     Sample: formData.sample,
  //     Vendor_Dim: checks.vendorDim,
  //     Vendor_Name: formData.vendor,
  //     Visual: checks.visual,

  //     //Qty_Inspected: formData.qtyInspected,
  //    // Qty_Accepted: formData.qtyAccepted,
  //     //Qty_Rejected: formData.qtyRejected,
  //     //Special_Process: formData.specialProcess,


  //    // Raw_Mat: checks.rawMat,
  //    // Raw_Mat_Report: checks.rawMatReport,
  //    // Reference_No: updatedRow.referenceNo,

  //   };
  
  //   const baseURL = "http://192.168.0.149:8000/subcontractinspectionreport";
  
  //   axios
  //     .post(baseURL, data)
  //     .then((response) => {
  //       console.log("✅ Save successful:", response.data);
  
  //       // Optional: close form or reset after save
  //       onClose();
  
  //       alert(`✅ Subcontract form saved successfully for Part: ${formData.partNo}`);
  //     })
  //     .catch((error) => {
  //       console.error("❌ Save failed:", error);
  //       alert("Save failed, please try again.");
  //     });
  // };
  

  // const handleSave = () => {

  //   const currentDate = new Date();
  //   const isoDate = currentDate.toISOString().replace('Z', '') + '119'; // app
  //   const data = {
  //     Control_No: parseInt(formData.controlNo, 10) || 0, // convert to int
  //     Date: formData.isoDate,
  //     Description: formData.description,
  //     Drg_Issue_Level: parseInt(formData.drgIssueLevel, 10) || 0, 
  //     PO_NO: formData.poNo,
  //     Part_No: formData.partNo,
  //     Quantity: formData.quantityReceived,
  //     Raw_Material_Supplied: checks.rawMat,
  //     Raw_Material_Test_Report: checks.rawMatReport,
  //     Reference_No: formData.refernceno,
  //     SAN_NO: parseInt(formData.sanNo, 10) || 0,
  //     Sale_Order: formData.projectOrder,
  //     Sample: formData.sample,
  //     Vendor_Dim: checks.vendorDim,
  //     Vendor_Name: formData.vendor,
  //     Visual: checks.visual,
  //   };
  
  //   axios
  //     .put("http://192.168.0.149:8000/subcontractinspectionreport", data, {
  //       headers: { "Content-Type": "application/json" },
  //     })
  //     .then((response) => {
  //       console.log("✅ Save successful:", response.data);
  //       onClose();
  //       alert(`✅ Subcontract form saved successfully for Part: ${formData.partNo}`);
  //     })
  //     .catch((error) => {
  //       console.error("❌ Save failed:", error.response || error);
  //       alert("Save failed, please try again.");
  //     });
  // };
  // const handleSave = () => {
  //   // formData.date comes from the date picker (YYYY-MM-DD)
  //   const selectedDate = formData.date; // e.g., "2025-11-17"
  
  //   // Get current time
  //   const now = new Date();
  
  //   // Build full datetime string
  //   // Format: "YYYY-MM-DDTHH:MM:SS.mmmuuu"
  //  // const fullDateTime = `${selectedDate}T${now.toTimeString().split(" ")[0]}.${now.getMilliseconds()}119`;
    
  //   const data = {
  //     Control_No: parseInt(formData.controlNo, 10) || 0,
  //     Date: formData.date, // send in desired format
  //     Description: formData.description || "",
  //     Drg_Issue_Level: parseInt(formData.drgIssueLevel, 10) || 0,
  //     PO_NO: formData.poNo || "",
  //     Part_No: formData.partNo || "",
  //     Quantity: formData.quantityReceived || "",
  //     Raw_Material_Supplied: checks.rawMat || "",
  //     Raw_Material_Test_Report: checks.rawMatReport || "",
  //     Reference_No: formData.referenceNo || `REF-${Date.now()}`,
  //     SAN_NO: parseInt(formData.sanNo, 10) || 0,
  //     Sale_Order: formData.projectOrder || "",
  //     Sample: formData.sample || "",
  //     Vendor_Dimension_Report: checks.vendorDim || "",
  //     Vendor_Name: formData.vendor || "",
  //     Visual_Inspection: checks.visual || "",
  //   };
  
  //   console.log("datadata",data)
  //   console.log("Sending payload:", JSON.stringify(data, null, 2));

    
  //   const baseURL = "http://192.168.0.149:8000/subcontractinspectionreport";
  
  //   axios.put(baseURL, data)
  //     .then((response) => {
  //       console.log("✅ Save successful:", response.data);
  //       onClose();
  //       alert(`✅ Subcontract form saved successfully for Part: ${formData.partNo}`);
  //     })
  //     .catch((error) => {
  //       console.error("❌ Save failed:", error);
  //       alert("Save failed, please try again.");
  //     });
  // };
  
  

  const handleSave = () => {
    const data = {
      Control_No: parseInt(formData.controlNo, 10) || 0,
      Description: formData.description || "",
      Drg_Issue_Level: parseInt(formData.drgIssueLevel, 10) || 0,
      PO_NO: formData.poNo || "",
      Part_No: formData.partNo || "",
      Quantity: formData.quantityReceived || "",
      Raw_Material_Supplied: checks.rawMat || "",
      Raw_Material_Test_Report: checks.rawMatReport || "",
      SAN_NO: parseInt(formData.sanNo, 10) || 0,
      Sale_Order: formData.projectOrder || "",
      Sample: formData.sample || "",
      Vendor_Dimension_Report: checks.vendorDim || "",
      Vendor_Name: formData.vendor || "",
      Visual_Inspection: checks.visual || "",
      Date: formData.date, // YYYY-MM-DD
    };
  
    const params = {
      Ref_No: formData.referenceNo || `REF-${Date.now()}`,

    };
  
    console.log("Payload Body:", data);
    console.log("Params:", params);
  
    const baseURL = "http://192.168.0.149:8000/subcontractinspectionreport";
  
    axios
      .put(baseURL, data, { params })
      .then((response) => {
        console.log("✅ Save successful:", response.data);
     
        alert(`✅ Subcontract form saved successfully for Part: ${formData.partNo}`);
      })
      .catch((error) => {
        console.error("❌ Save failed:", error);
        alert("Save failed, please try again.");
      });
  };
  
  const payload = {
    ...formData,
    quantityReceived: Number(formData.quantityReceived),
    drgIssueLevel: Number(formData.drgIssueLevel),
    sanNo: Number(formData.sanNo),
    ...checks
  };
  
  
  return (
    <Paper sx={{ p: 2 }}>
      <Box p={2} sx={{ backgroundColor: "#fafafa" }}>
        <Typography
          variant="h6"
          align="center"
          sx={{ fontWeight: "bold", mb: 1, fontFamily: 'Times New Roman', color: '#0d47a1' }}
        >
          SUB CONTRACTOR INSPECTION - MCE DIVISION
        </Typography>
        <Typography
          variant="h6"
          align="center"
          sx={{ fontWeight: "bold", mb: 2, fontFamily: 'Times New Roman', color: '#0d47a1' }}
        >
          INSPECTION REPORT
        </Typography>

        <TableContainer sx={{ border: "1px solid black" }}>
          <Table size="small">
            <TableBody>
              {/* ROW 1 */}
              <TableRow>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>CONTROL NO:</TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.controlNo}
                    onChange={(e) => handleInputChange("controlNo", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>SAMPLE:</TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.sample}
                    onChange={(e) => handleInputChange("sample", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>DATE:</TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                  />
                </TableCell>
              </TableRow>

              {/* ROW 2 */}
              <TableRow>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>PART NO:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.partNo}
                    onChange={(e) => handleInputChange("partNo", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>DRG ISSUE LEVEL:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.drgIssueLevel}
                    onChange={(e) => handleInputChange("drgIssueLevel", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>PROJECT / SALE ORDER:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.projectOrder}
                    onChange={(e) => handleInputChange("projectOrder", e.target.value)}
                  />
                </TableCell>
              </TableRow>

              {/* ROW 3 */}
              <TableRow>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>DESCRIPTION:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>VENDOR DIMENSION REPORT:</TableCell>
                <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                  {renderCheckboxGroup("vendorDim", ["Received", "Not Received"])}
                </TableCell>
              </TableRow>

              {/* ROW 4 */}
              <TableRow>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>SAN NO:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.sanNo}
                    onChange={(e) => handleInputChange("sanNo", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>VISUAL INSPECTION 100%:</TableCell>
                <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                  {renderCheckboxGroup("visual", ["OK", "Not OK"])}
                </TableCell>
              </TableRow>

              {/* ROW 5 */}
              <TableRow>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>PO NO:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.poNo}
                    onChange={(e) => handleInputChange("poNo", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>RAW MATERIAL SUPPLIED:</TableCell>
                <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                  {renderCheckboxGroup("rawMat", ["BE", "Vendor"])}
                </TableCell>
              </TableRow>

              {/* ROW 6 */}
              <TableRow>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>VENDOR:</TableCell>
                <TableCell sx={{ border: "1px solid black" }}>
                  <TextField
                    variant="standard"
                    fullWidth
                    value={formData.vendor}
                    onChange={(e) => handleInputChange("vendor", e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: "1px solid black", width: "16.6%", fontFamily: 'Times New Roman', fontWeight: 'bold' }}>RAW MATERIAL TEST REPORT:</TableCell>
                <TableCell sx={{ border: "1px solid black" }} colSpan={3}>
                  {renderCheckboxGroup("rawMatReport", ["Received", "Not Received"])}
                </TableCell>
              </TableRow>

            </TableBody>
          </Table>
        </TableContainer>

        <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
          <Button onClick={handleSave} style={{ width: "2rem", color: 'green' }}>
            <TaskIcon />
          </Button>

          <Button onClick={onClose} style={{ width: "2rem", color: 'red' }}>
            <CancelIcon />
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
}

export default SubContractForm;
