import React, { useEffect, useState } from "react";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  Box,

  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Table,
  IconButton,
  Tooltip,
  Chip,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  CircularProgress,
  Checkbox,
  Menu,
} from "@mui/material";

import {
  SearchRounded,
  NorthRounded,
  SouthRounded,
  RestartAltRounded,
  EditRounded,
  DeleteRounded,
  CloseRounded,
} from "@mui/icons-material";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import * as XLSX from "xlsx";
import axios from "axios";
import * as FileSaver from "file-saver";


function ViewLeadsData(props) {
    console.log("props viewDomesticData", props.ViewData);
  
    // Store data in local state for updates
    const [tableData, setTableData] = useState(props.ViewData.data || []);
  
    // Extract ServerIp from props
    const ServerIp = props.ServerIp || "";
  
    //Count rows
    useEffect(() => {
      if (props.ViewData.data) {
        setTableData(props.ViewData.data);
      }
    }, [props.ViewData.data]);
  
    // Sync with parent data when it changes
    useEffect(() => {
      if (props.ViewData.data) {
        setTableData(props.ViewData.data);
      }
    }, [props.ViewData.data]);
  
    // const data = props.ViewData?.data || [];
  
    //for Total Rows Count
    const totalRows = tableData?.length || 0;
  
    //States for search
    const [searchTerm, setSearchTerm] = useState("");
    const [tenderTypeFilter, setTenderTypeFilter] = useState("all");
    const [resultFilter, setResultFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
  
    const [openClosedFilter, setOpenClosedFilter] = useState("all");
  
    const [sortBy, setSortBy] = useState("dateCreated");
    const [sortDirection, setSortDirection] = useState("desc");
  
    // for Dialog
    const [selectedRow, setSelectedRow] = useState(null);
  
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editingRow, setEditingRow] = useState(null);
  
    const [dialogOpenedFrom, setDialogOpenedFrom] = useState("rowClick"); // "rowClick" or "editIcon"
  
    const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
    const [idDeleteOpen, setIdDeleteOpen] = useState(null);
  
    const [isEditMode, setIsEditMode] = useState(false);
    const [confirmSaveOpen, setConfirmSaveOpen] = useState(false);
    const [tempEditingRow, setTempEditingRow] = useState(null);
  
    // READ-ONLY VIEW DIALOG STATE
    const [viewDialogOpen, setViewDialogOpen] = useState(false);
    const [viewRow, setViewRow] = useState(null);
  
    // COLUMN SELECTION STATE
    const [columnMenuAnchor, setColumnMenuAnchor] = useState(null);
    const columnMenuOpen = Boolean(columnMenuAnchor);
  
    // DEFINE ALL AVAILABLE COLUMNS
    const leadColumns = [
      { id: "tenderName", label: "Tender Name" },
      { id: "tenderReferenceNo", label: "Tender Ref No" },
      { id: "customerName", label: "Customer Name" },
      { id: "customerAddress", label: "Customer Address" },
      { id: "tenderType", label: "Tender Type" },
      { id: "documentType", label: "Document Type" },
      { id: "leadOwner", label: "Lead Owner" },
      { id: "defenceOrNonDefence", label: "Defence/Non Defence" },
      { id: "businessDomain", label: "Business Domain" },
      { id: "valueOfEMD", label: "Value of EMD" },
      { id: "estimatedValueInCrWithoutGST", label: "Estimate (Cr, w/o GST)" },
      { id: "submittedValueInCrWithoutGST", label: "Submitted (Cr, w/o GST)" },
      { id: "tenderDated", label: "Tender Dated" },
      { id: "lastDateOfSub", label: "Last Date of Submission" },
      { id: "soleOrConsortium", label: "Sole / Consortium" },
      { id: "prebidMeetingDateTime", label: "Pre-bid Date & Time" },
      { id: "competitorsInfo", label: "Competitors Info" },
      { id: "wonLostParticipated", label: "Result Status" },
      { id: "openClosed", label: "Open / Closed" },
      { id: "orderWonValueInCrWithoutGST", label: "Order Won (Cr, w/o GST)" },
      { id: "presentStatus", label: "Present Status" },
      { id: "reasonForLossingOpp", label: "Reason / Decision Note" },
      { id: "corrigendumsDateFile", label: "Corrigendum Info" },
      // { id: "dateCreated", label: "Created Date" },
    ];
  
    // COLUMN VISIBILITY STATE
    const [visibleColumns, setVisibleColumns] = useState(
      leadColumns.reduce((acc, col) => {
        acc[col.id] = true;
        return acc;
      }, {})
    );
  
    // Handlers
    const handleSearchChange = (e) => setSearchTerm(e.target.value);
  
    const handleTenderTypeFilterChange = (e) =>
      setTenderTypeFilter(e.target.value);
    const handleStatusFilterChange = (e) => setStatusFilter(e.target.value);
  
    const handleResultFilterChange = (e) => setResultFilter(e.target.value);
  
    const handleOpenClosedFilterChange = (e) =>
      setOpenClosedFilter(e.target.value);
  
    const handleSortByChange = (e) => setSortBy(e.target.value);
  
    // DELETE ROW
    const handleDeleteRow = async (id) => {
      // if (!window.confirm("Are you sure you want to delete this entry?")) return;
  
      console.log("Deleting row with ID:", id);
      const deleteData = {
        id: id,
      };
      console.log(
        "api for delete in domestic lead : ",
        `${ServerIp}/getDomesticLead`
      );
      // TODO: delete logic here
      try {
        await axios.delete(`${ServerIp}/getDomesticLead`, {
          data: deleteData, // Send the data in the request body
          headers: {
            "Content-Type": "application/json", // VERY IMPORTANT: Set the Content-Type
          },
        });
        // Show success notification
        setTableData(
          tableData.filter((item) => item.id !== id) // Create a new array excluding the item with the given id
        );
        setConfirmDeleteOpen(false);
        alert("✅ Deleted successfully!");
      } catch (error) {
        console.error("Error saving changes:", error);
        alert("❌ Failed to Delete. Please try again.");
      }
    };
  
    // COLUMN SELECTION HANDLERS
    const handleColumnMenuOpen = (event) => {
      setColumnMenuAnchor(event.currentTarget);
    };
  
    const handleColumnMenuClose = () => {
      setColumnMenuAnchor(null);
    };
  
    const handleColumnToggle = (columnId) => {
      setVisibleColumns((prev) => ({
        ...prev,
        [columnId]: !prev[columnId],
      }));
    };
  
    const toggleSortDirection = () =>
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
  
    const handleResetFilters = () => {
      setSearchTerm("");
      setTenderTypeFilter("all");
      setResultFilter("all");
      setOpenClosedFilter("all");
      setSortBy("dateCreated");
      setSortDirection("desc");
    };
  
    // DOWNLOAD ALL DATA AS EXCEL
    const handleDownloadAllData = () => {
      console.log("data given to handler : ", props.ViewData.data);
      if (!props.ViewData?.data || props.ViewData.data.length === 0) {
        alert("No data available to download");
        return;
      }
  
      // Convert JSON → worksheet
      const worksheet = XLSX.utils.json_to_sheet(props.ViewData.data);
      console.log(" worksheet : ", worksheet);
  
      // Create workbook
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "BudgetaryQuotations");
      console.log(" workbook : ", workbook);
  
      // Download file
      // XLSX.writeFile(workbook, "MyData.xlsx", FileSaver.saveAs);
      XLSX.writeFile(workbook, "MyData.xlsx", FileSaver.saveAs);
  
      // `Budgetary_Quotation_Data_${new Date().toISOString().slice(0, 10)}.xlsx`  // Original dynamic filename
      console.log(" work new book : ", workbook);
    };
  
    // OPEN DIALOG FROM ROW CLICK (VIEW MODE ONLY)
    const handleRowClick = (row) => {
      setTempEditingRow({ ...row }); // Store original data
      setEditingRow({ ...row }); // Set for viewing
      setIsEditMode(false); // Start in VIEW mode
      setDialogOpenedFrom("rowClick"); // Mark as opened from row click
      setEditDialogOpen(true);
    };
  
    // OPEN DIALOG FROM EDIT ICON (READY TO EDIT)
    const handleEditClick = (row) => {
      setTempEditingRow({ ...row }); // Store original data
      setEditingRow({ ...row }); // Set for editing
      setIsEditMode(false); // Start in VIEW mode but with edit option
      setDialogOpenedFrom("editIcon"); // Mark as opened from edit icon
      setEditDialogOpen(true);
    };
  
    const handleEditFieldChange = (field, value) => {
      setEditingRow((prev) => ({ ...prev, [field]: value }));
    };
  
    // CANCEL / CLOSE DIALOG
    const handleEditCancel = () => {
      setEditDialogOpen(false);
      setEditingRow(null);
      setTempEditingRow(null);
      setIsEditMode(false);
      setDialogOpenedFrom("rowClick");
    };
  
    // ENTER EDIT MODE
    const handleEnterEditMode = () => {
      setIsEditMode(true);
    };
  
    const handleEditSave = () => {
      // setTempEditingRow({ ...editingRow });
      setConfirmSaveOpen(true);
      console.log("Saving updated row:", editingRow);
    };
  
    // CONFIRM AND SAVE TO BACKEND
    const handleConfirmSave = async () => {
      try {
        console.log("Confirmed - Updating row:", editingRow);
  
        // Call real update API
        const updatePayload = {
          id: editingRow.id, // Include ID for update
          ...editingRow, // Rest of data to edit
        };
  
        // Replace with your actual API endpoint
        // const API_ENDPOINT = `/getBudgetaryQuotation/${updatePayload?.id}`;
  
        const response = await axios.put(
          `${ServerIp}/getDomesticLead`,
          updatePayload
        );
  
        console.log("res from server : ", response);
  
        if (response.data.success || response.status === 200) {
          console.log("Backend Response:", response.data);
  
          // Update the local table data with the new values
          const updatedTableData = tableData.map((row) =>
            row.id === editingRow.id ? editingRow : row
          );
          setTableData(updatedTableData);
  
          // Notify parent component about update if callback provided
          if (props.onDataUpdate) {
            props.onDataUpdate(updatedTableData);
          }
  
          // Show success notification
          alert("✅ Changes saved successfully!");
          setConfirmSaveOpen(false);
          setEditDialogOpen(false);
          setIsEditMode(false);
          setEditingRow(null);
          setTempEditingRow(null);
        }
      } catch (error) {
        console.error("Error saving changes:", error);
        alert("❌ Failed to save changes. Please try again.");
      }
    };
  
    const handleCancelEdit = () => {
      setIsEditMode(false);
      setEditingRow({ ...tempEditingRow });
    };
  
    // Delete VALUES - SHOW CONFIRMATION DIALOG
    const handleDeleteClick = (id) => {
      console.log("Saving updated row:", editingRow);
      setIdDeleteOpen(id);
      setConfirmDeleteOpen(true); // Open confirmation dialog
    };
  
    // DOUBLE CLICK → OPEN READ-ONLY VIEW
    const handleRowDoubleClick = (row) => {
      setViewRow(row);
      setViewDialogOpen(true);
    };
  
    // ===== TABLE STYLES =====
    const headerCellStyle = {
      fontWeight: 800,
      fontSize: 13,
      color: "#ecfeff",
      background: "linear-gradient(90deg, #001F54, #034078)",
      // "linear-gradient(90deg, #0a47e0ff 0%, #1453b7ff 50%, #81a6daff 100%)",
      borderBottom: "none",
      whiteSpace: "nowrap",
    };
  
    const bodyCellStyle = {
      fontSize: 13,
      color: "#111827",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
      overflow: "hidden",
    };
  
    const ellipsisCell = {
      ...bodyCellStyle,
      maxWidth: 180,
    };
  
    const actionHeaderStyle = {
      ...headerCellStyle,
      textAlign: "center",
    };
  
    // Filter + sort logic
    const filteredSortedData =
      tableData &&
      tableData
        .filter((row) => {
          const q = searchTerm.toLowerCase();
          const matchesSearch =
            !q ||
            row.tenderName?.toLowerCase().includes(q) ||
            row.customerName?.toLowerCase().includes(q) ||
            row.tenderReferenceNo?.toLowerCase().includes(q) ||
            row.leadOwner?.toLowerCase().includes(q) ||
            row.customerAddress?.toLowerCase().includes(q);
  
          const matchesTenderType =
            tenderTypeFilter === "all" ||
            row.tenderType?.toLowerCase() === tenderTypeFilter.toLowerCase();
  
          const matchesResult =
            resultFilter === "all" ||
            row.wonLostParticipated?.toLowerCase() === resultFilter.toLowerCase();
  
          const matchesOpenClosed =
            openClosedFilter === "all" ||
            row.openClosed?.toLowerCase() === openClosedFilter.toLowerCase();
  
          return (
            matchesSearch &&
            matchesTenderType &&
            matchesResult &&
            matchesOpenClosed
          );
        })
        .sort((a, b) => {
          let aVal;
          let bVal;
  
          switch (sortBy) {
            case "tenderDated":
              aVal = a.tenderDated || "";
              bVal = b.tenderDated || "";
              break;
            case "lastDateOfSub":
              aVal = a.lastDateOfSub || "";
              bVal = b.lastDateOfSub || "";
              break;
            case "estimatedValueInCrWithoutGST":
              aVal = parseFloat(a.estimatedValueInCrWithoutGST) || 0;
              bVal = parseFloat(b.estimatedValueInCrWithoutGST) || 0;
              break;
            case "submittedValueInCrWithoutGST":
              aVal = parseFloat(a.submittedValueInCrWithoutGST) || 0;
              bVal = parseFloat(b.submittedValueInCrWithoutGST) || 0;
              break;
            case "dateCreated":
            default:
              aVal = a.dateCreated || "";
              bVal = b.dateCreated || "";
              break;
          }
  
          if (typeof aVal === "string") aVal = aVal.toLowerCase();
          if (typeof bVal === "string") bVal = bVal.toLowerCase();
  
          if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
          if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
          return 0;
        });
  
    return (
      <>
  
        {/* TABLE */}
        <Box
          sx={{
            width: "100%",
            maxWidth: "1800px",
            mx: "auto",
            mt: 2,
          }}
        >
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 4,
              boxShadow: 8,
              overflowX: "auto",
              overflowY: "auto",
              maxHeight: "47vh",
              minWidth: "100%",
            }}
          >
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  
                  {/* ACTION COLUMN */}
                  <TableCell
                    align="center"
                    sx={{
                      ...headerCellStyle,
                      minWidth: 140,
                    }}
                  >
                    Actions
                  </TableCell>
  
                  {/* ✅ SERIAL NUMBER COLUMN */}
                  <TableCell
                    align="center"
                    sx={{
                      ...headerCellStyle,
                      minWidth: 60,
                    }}
                  >
                    Sl No
                  </TableCell>
  
  
                  {/* DYNAMIC COLUMNS */}
                  {leadColumns.map((col) =>
                    visibleColumns[col.id] ? (
                      <TableCell key={col.id} sx={headerCellStyle}>
                        {col.label}
                      </TableCell>
                    ) : null
                  )}
                </TableRow>
              </TableHead>
  
              <TableBody>
                {filteredSortedData && filteredSortedData.length > 0 ? (
                  filteredSortedData.map((row, index) => (
                    <TableRow
                      key={row.id}
                      hover
                      selected={selectedRow?.id === row.id}
                      onClick={() => handleRowClick(row)}
                      sx={{
                        cursor: "pointer",
                        transition: "all 0.18s ease-out",
                        "&:hover": {
                          backgroundColor: "rgba(59,130,246,0.06)",
                          boxShadow: 1,
                          transform: "translateY(-1px)",
                        },
                      }}
                      // onDoubleClick={() => handleRowDoubleClick(row)}
                    >
  
                      {/* ACTIONS */}
                      <TableCell align="center">
                        <Stack
                          direction="row"
                          spacing={2}
                          justifyContent="center"
                          alignItems="center"
                        >
                          <Tooltip title="Edit">
                                  <IconButton
                                    size="small"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEditClick(row);
                                    }}
                                    sx={{
                                      borderRadius: 2,
                                      minWidth: 0,
                                      backgroundColor: "rgba(59,130,246,0.12)",
                                      "&:hover": {
                                        backgroundColor: "rgba(59,130,246,0.25)",
                                      },
                                      maxWidth: 40,
                                    }}
                                  >
                                    <EditRounded fontSize="small" />
                                  </IconButton>
                                </Tooltip>
  
                                <Tooltip title="Delete">
                                  <IconButton
                                    size="small"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteClick(row.id);
                                    }}
                                    sx={{
                                      borderRadius: 2,
                                      backgroundColor: "rgba(239,68,68,0.12)",
                                      "&:hover": {
                                        backgroundColor: "rgba(239,68,68,0.25)",
                                      },
                                      maxWidth: 40,
                                    }}
                                  >
                                    <DeleteRounded fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                        </Stack>
                      </TableCell>
  
                      {/* ✅ SERIAL NUMBER VALUE */}
                      <TableCell align="center" sx={{ fontWeight: 600 }}>
                        {index + 1}
                      </TableCell>
  
                      {/* OTHER COLUMNS */}
                      {leadColumns.map((col) => {
                        if (!visibleColumns[col.id]) return null;
  
                        return <TableCell key={col.id}>{row[col.id]}</TableCell>;
                      })}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={
                        leadColumns.filter((c) => visibleColumns[c.id]).length + 2
                      }
                      align="center"
                    >
                      No data found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
  
        {/* EDIT DIALOG - VIEW MODE & EDIT MODE - PROFESSIONAL BLUE THEME */}
        <Dialog
          open={editDialogOpen}
          onClose={handleEditCancel}
          maxWidth="lg"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              overflow: "hidden",
              background: "#ffffff",
              boxShadow:
                "0 25px 50px rgba(0,0,0,0.15), 0 10px 30px rgba(30,64,95,0.2)",
              maxHeight: "80vh",
            },
          }}
        >
          {/* HEADER */}
          <DialogTitle
            sx={{
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              pr: 2,
              background: isEditMode
                ? "linear-gradient(135deg,#778DA9 20%, #9CCEF0 100%,#6FAFD8 60%)" // GREYBLUE (Edit)
                : "linear-gradient(135deg, #1e3a5f 0%, #2d5a8c 100%)", // BLUE (View)
              color: "#ffffff",
              borderBottom: isEditMode
                ? "3px solid #33415C"
                : "3px solid #60a5fa",
              py: 2.5,
              transition: "all 0.3s ease", // smooth color change
            }}
          >
            {/* title and heading */}
            <Box display="flex" alignItems="center" gap={4}>
              <Box
                sx={{
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                📋
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "#ffffff" }}
                >
                  {"Domestic Lead Details"}
                </Typography>
                {/* <Typography variant="caption" sx={{ color: "#bfdbfe", mt: 0.5 }}>
                  Reference: {editingRow?.tenderReferenceNo || "N/A"}
                </Typography> */}
              </Box>
            </Box>
  
            <Box display="flex" alignItems="center" gap={2}>
              <Chip
                label={isEditMode ? "EDIT MODE" : "VIEW MODE"}
                size="small"
                sx={{
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  background: isEditMode ? "#33415C" : "#60a5fa",
                  color: isEditMode ? "#ffffff" : "#ffffff",
                  ml: 3,
                }}
              />
              {/* This is for close the dialog box "x" */}
              <IconButton
                onClick={handleEditCancel}
                sx={{
                  color: "#ffffff",
                  maxWidth: 40,
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                }}
              >
                <CloseRounded />
              </IconButton>
            </Box>
          </DialogTitle>
  
          {/* CONTENT - TABULAR MATRIX FORMAT */}
          <DialogContent
            sx={{
              background: "#f8fafc",
              p: 0,
              maxHeight: "calc(90vh - 130px)",
              overflowY: "auto",
              overflowX: "hidden",
              "&::-webkit-scrollbar": {
                width: "8px",
              },
              "&::-webkit-scrollbar-track": {
                background: "#e2e8f0",
              },
              "&::-webkit-scrollbar-thumb": {
                background: "#94a3b8",
                borderRadius: "4px",
              },
              "@media (max-height: 800px)": {
                maxHeight: "calc(85vh - 130px)",
              },
            }}
          >
            <Box sx={{ p: 1.5 }}>
              {/* TENDER INFORMATION SECTION */}
              <Box sx={{ mb: 3 }}>
                {/* <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#1e3a5f",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.95rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Box sx={{ width: 4, height: 20, background: "#1e40af", borderRadius: 1 }} />
                  Tender Information
                </Typography> */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                    },
                    gap: 1.5,
                  }}
                >
                  {[{ label: "Tender Name", key: "tenderName" }].map((field) => (
                    <Box
                      key={field.key}
                      sx={{
                        background: "#ffffff",
                        border: "1px solid #e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        "&:hover": {
                          borderColor: "#60a5fa",
                          boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          fontSize: "0.7rem",
                        }}
                      >
                        {field.label}
                      </Typography>
                      {isEditMode ? (
                        <TextField
                          value={editingRow?.[field.key] || ""}
                          onChange={(e) =>
                            handleEditFieldChange(field.key, e.target.value)
                          }
                          fullWidth
                          size="small"
                          type={field.isDate ? "date" : "text"}
                          InputLabelProps={
                            field.isDate ? { shrink: true } : undefined
                          }
                          sx={{
                            mt: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1.5,
                              background: "#ffffff",
                              "& fieldset": {
                                borderColor: "#60a5fa",
                              },
                              "&:hover fieldset": {
                                borderColor: "#1e40af",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#1e40af",
                                borderWidth: 2,
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              color: "#1e293b",
                              fontWeight: 600,
                            },
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            mt: 1,
                            color: "#1e293b",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                          }}
                        >
                          {editingRow?.[field.key] || "-"}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
  
              {/* CUSTOMER INFORMATION SECTION */}
              <Box sx={{ mb: 3 }}>
                {/* <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#1e3a5f",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.95rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Box sx={{ width: 4, height: 20, background: "#1e40af", borderRadius: 1 }} />
                  Customer Information
                </Typography> */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(4, 1fr)",
                    },
                    gap: 1.5,
                  }}
                >
                  {[
                    { label: "Tender Reference No", key: "tenderReferenceNo" },
                    { label: "Document Type", key: "documentType" },
                    { label: "Tender Dated", key: "tenderDated", isDate: true },
                    { label: "Customer Name", key: "customerName" },
                    { label: "Lead Owner", key: "leadOwner" },
                    { label: "Defence/Non Defence", key: "defenceOrNonDefence" },
                    { label: "Business Domain", key: "businessDomain" },
                  ].map((field) => (
                    <Box
                      key={field.key}
                      sx={{
                        background: "#ffffff",
                        border: "1px solid #e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        "&:hover": {
                          borderColor: "#60a5fa",
                          boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          fontSize: "0.7rem",
                        }}
                      >
                        {field.label}
                      </Typography>
                      {/* EDIT MODE */}
                      {isEditMode ? (
                        <TextField
                          value={editingRow?.[field.key] || ""}
                          onChange={(e) =>
                            handleEditFieldChange(field.key, e.target.value)
                          }
                          fullWidth
                          size="small"
                          type={field.isDate ? "datetime-local" : "text"}
                          /* 🔒 Reference Number Disabled in Edit Mode */
                          disabled={field.key === "tenderReferenceNo"}
                          InputLabelProps={
                            field.isDate ? { shrink: true } : undefined
                          }
                          sx={{
                            mt: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1.5,
  
                              /* Grey background when disabled */
                              background:
                                field.key === "tenderReferenceNo"
                                  ? "#f1f5f9"
                                  : "#ffffff",
  
                              "& fieldset": {
                                borderColor: "#60a5fa",
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              fontWeight: 600,
  
                              /* Muted text when disabled */
                              color:
                                field.key === "tenderReferenceNo"
                                  ? "#64748b"
                                  : "#1e293b",
                            },
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            mt: 1,
                            color: "#1e293b",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                          }}
                        >
                          {editingRow?.[field.key] || "-"}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
  
                {/* Customer Address - Full Width */}
                <Box
                  sx={{
                    background: "#ffffff",
                    border: "1px solid #e0e7ff",
                    borderRadius: 2,
                    p: 2,
                    mt: 2,
                    "&:hover": {
                      borderColor: "#60a5fa",
                      boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  {/* <Typography
                    variant="caption"
                    sx={{
                      color: "#64748b",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      fontSize: "0.7rem",
                    }}
                  >
                    Customer Address
                  </Typography> */}
                  {isEditMode ? (
                    <TextField
                      value={editingRow?.customerAddress || ""}
                      onChange={(e) =>
                        handleEditFieldChange("customerAddress", e.target.value)
                      }
                      fullWidth
                      size="small"
                      multiline
                      minRows={2}
                      sx={{
                        mt: 1,
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 1.5,
                          background: "#ffffff",
                          "& fieldset": {
                            borderColor: "#60a5fa",
                          },
                          "&:hover fieldset": {
                            borderColor: "#1e40af",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#1e40af",
                            borderWidth: 2,
                          },
                        },
                        "& .MuiOutlinedInput-input": {
                          color: "#1e293b",
                          fontWeight: 600,
                        },
                      }}
                    />
                  ) : (
                    <Typography
                      sx={{
                        mt: 1,
                        color: "#1e293b",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        whiteSpace: "pre-wrap",
                      }}
                    >
                      {editingRow?.customerAddress || "-"}
                    </Typography>
                  )}
                </Box>
              </Box>
  
              {/* FINANCIAL DETAILS SECTION */}
              <Box sx={{ mb: 3 }}>
                {/* <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#1e3a5f",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.95rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Box sx={{ width: 4, height: 20, background: "#1e40af", borderRadius: 1 }} />
                  Financial Details
                </Typography> */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(4, 1fr)",
                    },
                    gap: 1.5,
                  }}
                >
                  {[
                    { label: "Value of EMD", key: "valueOfEMD" },
                    {
                      label: "Estimated Value (Cr, w/o GST)",
                      key: "estimatedValueInCrWithoutGST",
                    },
                    {
                      label: "Submitted Value (Cr, w/o GST)",
                      key: "submittedValueInCrWithoutGST",
                    },
                    {
                      label: "Order Won Value (Cr, w/o GST)",
                      key: "orderWonValueInCrWithoutGST",
                    },
                  ].map((field) => (
                    <Box
                      key={field.key}
                      sx={{
                        background: "#ffffff",
                        border: "1px solid #e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        "&:hover": {
                          borderColor: "#60a5fa",
                          boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          fontSize: "0.7rem",
                        }}
                      >
                        {field.label}
                      </Typography>
                      {isEditMode ? (
                        <TextField
                          value={editingRow?.[field.key] || ""}
                          onChange={(e) =>
                            handleEditFieldChange(field.key, e.target.value)
                          }
                          fullWidth
                          size="small"
                          sx={{
                            mt: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1.5,
                              background: "#ffffff",
                              "& fieldset": {
                                borderColor: "#60a5fa",
                              },
                              "&:hover fieldset": {
                                borderColor: "#1e40af",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#1e40af",
                                borderWidth: 2,
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              color: "#1e293b",
                              fontWeight: 600,
                            },
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            mt: 1,
                            color: "#1e293b",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                          }}
                        >
                          {editingRow?.[field.key] || "-"}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
  
              {/* TIMELINE SECTION */}
              <Box sx={{ mb: 3 }}>
                {/* <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#1e3a5f",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.95rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Box sx={{ width: 4, height: 20, background: "#1e40af", borderRadius: 1 }} />
                  Timeline
                </Typography> */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                    },
                    gap: 1.5,
                  }}
                >
                  {[
                    {
                      label: "Last Date of Submission",
                      key: "lastDateOfSub",
                      isDate: true,
                    },
                    { label: "Sole / Consortium", key: "soleOrConsortium" },
                    {
                      label: "Pre-Bid Meeting Date & Time",
                      key: "prebidMeetingDateTime",
                    },
                  ].map((field) => (
                    <Box
                      key={field.key}
                      sx={{
                        background: "#ffffff",
                        border: "1px solid #e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        "&:hover": {
                          borderColor: "#60a5fa",
                          boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          fontSize: "0.7rem",
                        }}
                      >
                        {field.label}
                      </Typography>
                      {isEditMode ? (
                        <TextField
                          value={editingRow?.[field.key] || ""}
                          onChange={(e) =>
                            handleEditFieldChange(field.key, e.target.value)
                          }
                          fullWidth
                          size="small"
                          type={field.isDate ? "datetime-local" : "text"}
                          InputLabelProps={
                            field.isDate ? { shrink: true } : undefined
                          }
                          sx={{
                            mt: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1.5,
                              background: "#ffffff",
                              "& fieldset": {
                                borderColor: "#60a5fa",
                              },
                              "&:hover fieldset": {
                                borderColor: "#1e40af",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#1e40af",
                                borderWidth: 2,
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              color: "#1e293b",
                              fontWeight: 600,
                            },
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            mt: 1,
                            color: "#1e293b",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                          }}
                        >
                          {editingRow?.[field.key] || "-"}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
  
              {/* STATUS & RESULTS SECTION */}
              <Box sx={{ mb: 3 }}>
                {/* <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#1e3a5f",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.95rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Box sx={{ width: 4, height: 20, background: "#1e40af", borderRadius: 1 }} />
                  Status & Results
                </Typography> */}
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                    },
                    gap: 1.5,
                  }}
                >
                  {[
                    {
                      label: "Won / Lost / Participated",
                      key: "wonLostParticipated",
                    },
                    { label: "Open / Closed", key: "openClosed" },
                    { label: "Present Status", key: "presentStatus" },
                  ].map((field) => (
                    <Box
                      key={field.key}
                      sx={{
                        background: "#ffffff",
                        border: "1px solid #e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        "&:hover": {
                          borderColor: "#60a5fa",
                          boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          fontSize: "0.7rem",
                        }}
                      >
                        {field.label}
                      </Typography>
                      {isEditMode ? (
                        <TextField
                          value={editingRow?.[field.key] || ""}
                          onChange={(e) =>
                            handleEditFieldChange(field.key, e.target.value)
                          }
                          fullWidth
                          size="small"
                          sx={{
                            mt: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1.5,
                              background: "#ffffff",
                              "& fieldset": {
                                borderColor: "#60a5fa",
                              },
                              "&:hover fieldset": {
                                borderColor: "#1e40af",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#1e40af",
                                borderWidth: 2,
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              color: "#1e293b",
                              fontWeight: 600,
                            },
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            mt: 1,
                            color: "#1e293b",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                          }}
                        >
                          {editingRow?.[field.key] || "-"}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
  
              {/* ADDITIONAL INFORMATION SECTION */}
              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 800,
                    color: "#1e3a5f",
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.95rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Box
                    sx={{
                      width: 4,
                      height: 20,
                      background: "#1e40af",
                      borderRadius: 1,
                    }}
                  />
                  Additional Information
                </Typography>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                    },
                    gap: 1.5,
                  }}
                >
                  {[
                    { label: "Competitors Info", key: "competitorsInfo" },
                    {
                      label: "Reason for Losing/Participating",
                      key: "reasonForLossingOpp",
                    },
                    {
                      label: "Corrigendums Date / File",
                      key: "corrigendumsDateFile",
                    },
                  ].map((field) => (
                    <Box
                      key={field.key}
                      sx={{
                        background: "#ffffff",
                        border: "1px solid #e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        "&:hover": {
                          borderColor: "#60a5fa",
                          boxShadow: "0 4px 12px rgba(96,165,250,0.1)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#64748b",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          fontSize: "0.7rem",
                        }}
                      >
                        {field.label}
                      </Typography>
                      {isEditMode ? (
                        <TextField
                          value={editingRow?.[field.key] || ""}
                          onChange={(e) =>
                            handleEditFieldChange(field.key, e.target.value)
                          }
                          fullWidth
                          size="small"
                          multiline
                          minRows={2}
                          sx={{
                            mt: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 1.5,
                              background: "#ffffff",
                              "& fieldset": {
                                borderColor: "#60a5fa",
                              },
                              "&:hover fieldset": {
                                borderColor: "#1e40af",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#1e40af",
                                borderWidth: 2,
                              },
                            },
                            "& .MuiOutlinedInput-input": {
                              color: "#1e293b",
                              fontWeight: 600,
                            },
                          }}
                        />
                      ) : (
                        <Typography
                          sx={{
                            mt: 1,
                            color: "#1e293b",
                            fontWeight: 600,
                            fontSize: "0.95rem",
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          {editingRow?.[field.key] || "-"}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </DialogContent>
  
          {/* DIALOG ACTIONS */}
          <DialogActions
            sx={{
              background: "#f8fafc",
              borderTop: "1px solid #e0e7ff",
              p: 2.5,
              gap: 1.5,
            }}
          >
            {!isEditMode ? (
              <>
                {/* <Button
                  onClick={handleEditCancel}
                  sx={{
                    color: "#64748b",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    fontSize: "0.85rem",
                    maxWidth:180,
                    letterSpacing: "0.5px",
                    backgroundColor: "#e2e8ff",
                    "&:hover": {
                      backgroundColor: "#e2e8f0",
                    },
                  }}
                >
                  Close
                </Button> */}
                {dialogOpenedFrom === "editIcon" && (
                  <Button
                    onClick={handleEnterEditMode}
                    variant="contained"
                    sx={{
                      background:
                        "linear-gradient(135deg, #1e40af 0%, #1e3a5f 100%)",
                      color: "#ffffff",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      fontSize: "0.85rem",
                      maxWidth: 180,
                      letterSpacing: "0.5px",
                      px: 3,
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #1e3a5f 0%, #162e4a 100%)",
                        boxShadow: "0 8px 24px rgba(30,64,95,0.3)",
                      },
                      "&:active": {
                        transform: "scale(0.98)",
                      },
                    }}
                  >
                    ✏️ Edit Details
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button
                  onClick={handleCancelEdit}
                  sx={{
                    color: "#ffffff",
                    background:
                      "linear-gradient(135deg, #999999 0%, #777777 100%)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    fontSize: "0.85rem",
                    maxWidth: 160,
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #555555 0%, #333333 100%)",
                      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
                    },
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleEditSave}
                  variant="contained"
                  sx={{
                    background:
                      "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    color: "#ffffff",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    maxWidth: 200,
                    fontSize: "0.85rem",
                    letterSpacing: "0.5px",
                    px: 3,
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #059669 0%, #047857 100%)",
                      boxShadow: "0 8px 24px rgba(16,185,129,0.3)",
                    },
                    "&:active": {
                      transform: "scale(0.98)",
                    },
                  }}
                >
                  💾 Save Changes
                </Button>
              </>
            )}
          </DialogActions>
        </Dialog>
  
        {/* CONFIRMATION DIALOG */}
        <Dialog
          open={confirmSaveOpen}
          onClose={() => setConfirmSaveOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: "#ffffff",
              boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              color: "#1e3a5f",
              background: "#f8fafc",
              display: "flex",
              alignItems: "center",
              gap: 2,
              borderBottom: "2px solid #fbbf24",
            }}
          >
            <Box sx={{ fontSize: 28 }}>⚠️</Box>
            <Box>
              <Typography sx={{ fontWeight: 800, color: "#1e3a5f" }}>
                Confirm Update
              </Typography>
              <Typography variant="caption" sx={{ color: "#64748b" }}>
                Please review before saving
              </Typography>
            </Box>
          </DialogTitle>
          <DialogContent sx={{ py: 3 }}>
            <Typography sx={{ color: "#475569", lineHeight: 1.6 }}>
              You are about to update this tender record with the following
              changes. This action will be synced to the database immediately.
            </Typography>
            <Box
              sx={{
                mt: 2.5,
                p: 2,
                background: "#f0f9ff",
                border: "1px solid #bfdbfe",
                borderRadius: 2,
                color: "#1e3a5f",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              📌 Make sure all fields are correct before confirming.
            </Box>
          </DialogContent>
          <DialogActions
            sx={{
              background: "#f8fafc",
              borderTop: "1px solid #e0e7ff",
              p: 2,
              gap: 1,
            }}
          >
            <Button
              onClick={() => setConfirmSaveOpen(false)}
              sx={{
                color: "#ffffff",
                background: "linear-gradient(135deg, #999999 0%, #777777 100%)",
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: "0.85rem",
                maxWidth: 160,
                "&:hover": {
                  background: "linear-gradient(135deg, #555555 0%, #333333 100%)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmSave}
              variant="contained"
              sx={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                color: "#ffffff",
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: "0.85rem",
                maxWidth: 220,
                px: 3,
                "&:hover": {
                  background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
                  boxShadow: "0 8px 24px rgba(16,185,129,0.35)",
                },
              }}
            >
              ✓ Yes, Save Changes
            </Button>
          </DialogActions>
        </Dialog>
  
        {/* DELETE CONFIRMATION DIALOG */}
        <Dialog
          open={confirmDeleteOpen}
          onClose={() => setConfirmDeleteOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: "#ffffff",
              boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              color: "#1e3a5f",
              background: "#f8fafc",
              display: "flex",
              alignItems: "center",
              gap: 2,
              borderBottom: "2px solid #fbbf24",
            }}
          >
            <Box sx={{ fontSize: 28 }}>⚠️</Box>
            <Box>
              <Typography sx={{ fontWeight: 800, color: "#1e3a5f" }}>
                Confirm Update
              </Typography>
              {/* <Typography variant="caption" sx={{ color: "#64748b" }}>
                Please review before saving
              </Typography> */}
            </Box>
          </DialogTitle>
          <DialogContent sx={{ py: 3 }}>
            <Typography sx={{ color: "#475569", lineHeight: 1.6 }}>
              You are about to delete this tender record. This action will be
              synced to the database immediately.
            </Typography>
            {/* <Box
              sx={{
                mt: 2.5,
                p: 2,
                background: "#f0f9ff",
                border: "1px solid #bfdbfe",
                borderRadius: 2,
                color: "#1e3a5f",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
            >
              📌 Make sure all fields are correct before confirming.
            </Box> */}
          </DialogContent>
          <DialogActions
            sx={{
              background: "#f8fafc",
              borderTop: "1px solid #e0e7ff",
              p: 2,
              gap: 1,
            }}
          >
            <Button
              onClick={() => setConfirmDeleteOpen(false)}
              sx={{
                color: "#ffffff",
                background: "linear-gradient(135deg, #999999 0%, #777777 100%)",
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: "0.85rem",
                maxWidth: 160,
                "&:hover": {
                  background: "linear-gradient(135deg, #555555 0%, #333333 100%)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleDeleteRow(idDeleteOpen)}
              variant="contained"
              sx={{
                background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                color: "#ffffff",
                fontWeight: 700,
                textTransform: "uppercase",
                fontSize: "0.85rem",
                maxWidth: 160,
                px: 3,
                "&:hover": {
                  background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                  boxShadow: "0 8px 24px rgba(239,68,68,0.3)",
                },
              }}
            >
              ✓ Yes, Delete
            </Button>
          </DialogActions>
        </Dialog>
      </>
    );
  }
  

const LeadsTable = () => {
  return (
    <div>LeadsTable</div>
  )
}

export default LeadsTable;