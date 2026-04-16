import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  Tabs,
  Tab,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Grid,
  Tooltip,
  Avatar,
  Menu, MenuItem
} from "@mui/material";
import { QRCodeSVG } from "qrcode.react";
import Barcode from "react-barcode";
import {
  Clock,
  CheckCircle2,
  Printer,
  QrCode,
  Barcode as BarcodeIcon,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useTracking } from "react-tracking";
import { useNavigate } from "react-router-dom";
import { logout } from "../../Redux/Actions/authUser";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import axios from "axios";

const settings = ['Logout'];
var ServerIP = 'http://127.0.0.1:8081/auth/'

// ---------- Dummy Data ----------
const dummyData = [
  {
    belpartnumber: "451513820147",
    mpn: "XIHEECNASF-12.000000MHZ",
    "batch/lotno": "118,250900019-001",
    datecode: "2534",
    quantity: "65000",
    belpono: "BEPO/EP/4100162120",
    vendorname: "DTDS TECHNOLOGY",
    "oem/make": "TAITIEN",
    manufacturingplace: "CHINA",
    grno: "4567",
    grdate: "26/10/2025",
    receiptno: "567",
  },
  {
    belpartnumber: "451513820147",
    mpn: "ABCTEMP-16.000000MHZ",
    "batch/lotno": "220,240200011-002",
    datecode: "2512",
    quantity: "12000",
    belpono: "BEPO/EP/4100161001",
    vendorname: "DTDS TECHNOLOGY",
    "oem/make": "EPSON",
    manufacturingplace: "JAPAN",
    grno: "15500",
    grdate: "28/10/2025",
    receiptno: "457",
  },
  {
    belpartnumber: "451513820147",
    mpn: "ABCTEMP-16.000000MHZ",
    "batch/lotno": "220,240200011-002",
    datecode: "7542",
    quantity: "12000",
    belpono: "BEPO/EP/4100161001",
    vendorname: "DTDS TECHNOLOGY",
    "oem/make": "EPSON",
    manufacturingplace: "JAPAN",
    grno: "15500",
    grdate: "28/10/2025",
    receiptno: "457",
  },
  {
    belpartnumber: "451513",
    mpn: "ABCTEMP-16.000000MHZ",
    "batch/lotno": "220,240200011-002",
    datecode: "7542",
    quantity: "12000",
    belpono: "BEPO/EP/4100161001",
    vendorname: "DTDS TECHNOLOGY",
    "oem/make": "EPSON",
    manufacturingplace: "JAPAN",
    grno: "15500",
    grdate: "28/10/2025",
    receiptno: "457",
  },
  {
    belpartnumber: "451513820147",
    mpn: "ABCTEMP-16.000000MHZ",
    "batch/lotno": "220,240200011-002",
    datecode: "7542",
    quantity: "12000",
    belpono: "BEPO/EP/4100161001",
    vendorname: "AT TECHNOLOGY",
    "oem/make": "EPSON",
    manufacturingplace: "JAPAN",
    grno: "15500",
    grdate: "28/10/2025",
    receiptno: "457",
  },
  {
    belpartnumber: "96325841",
    mpn: "rghTEMP-16.000000MHZ",
    "batch/lotno": "220,240200011-003",
    datecode: "8569",
    quantity: "19000",
    belpono: "BEPO/EP/410015260",
    vendorname: "BENGALURU",
    "oem/make": "BENGALURU",
    manufacturingplace: "INDIA",
    grno: "19000",
    grdate: "30/10/2025",
    receiptno: "8652",
  },
  {
    belpartnumber:  "43245655",
    mpn: "rghTEMP-15.000000MHZ",
    "batch/lotno":  "220,240200011-001",
    datecode:"900",
    quantity: "25000",
    belpono: "BEPO/EP/410015260",
    vendorname: "PATNA",
    "oem/make": "PATNA",
    manufacturingplace: "INDIA",
    grno: "36000",
    grdate: "24/10/2025",
    receiptno: "8562",
  },
];

// ---------- Field Labels ----------
const FIELD_LABELS = {
  belpartnumber: "BEL_Part_Number",
  mpn: "MPN",
  "batch/lotno": "Batch_Lot_No",
  datecode: "Date_Code",
  quantity: "Quantity",
  belpono: "BEL_PO_No",
  vendorname: "Vendor_Name",
  "oem/make": "OEM_Make",
  manufacturingplace: "Manufacture",
  grno: "GR_No",
  grdate: "GR_Date",
  receiptno: "Receipt_No",
};

export default function GrTable() {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [tab, setTab] = useState(0);
  const [pendingRows, setPendingRows] = useState([]);
  const [successRows, setSuccessRows] = useState([]);
  const [showQR, setShowQR] = useState(null);
  const [showBarcode, setShowBarcode] = useState(null);
  const [reprintPartNo, setReprintPartNo] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  //const [dummyData, setdummyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [fieldErrors, setFieldErrors] = useState({}); // { idx: { grNo: true, grDate: false, ... } }



  /////////////////////////////////////////////////////////////////////

  const { user: currentUser } = useSelector((state) => state.AuthUserReducer);
  const { trackEvent } = useTracking();

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = (event) => {
    let id = event.currentTarget.attributes.itemid.nodeValue;
    // console.log("Logout",event.currentTarget.attributes.itemid.nodeValue);
    switch (id) {
      // case "0":alert("navigate to Profile page")

      case "0": navigate("/")
        trackEvent({ event: "log-out" });
        if (currentUser != null) {

          dispatch(logout(currentUser.id, ServerIP))
        }

        break;


    }

    setAnchorElUser(null);
  };
  const onClickTrack = () => {
    trackEvent({ event: "users-click" });
  };


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://192.168.0.149:8000/details"); // ✅ your backend
        const rawData = response.data;

        // ✅ Transform backend field names into your table’s expected structure
        const formattedData = rawData.map((item) => ({
          partNumber: item.BEL_Part_Number,
          mpn: item.MPN,
          batchNo: item.Batch_Lot_No,
          dateCode: item.DateCode,
          quantity: item.Quantity,
          poNo: item.BEL_PO_No,
          oemMake: item.OEM_Make,
          manufacture: item.Manufacturing_Place,
          grNo: item.GR_No || "",
          grDate: item.GR_Date ? item.GR_Date.split("T")[0] : "",
          receiptNo: item.Reference_No || "",
        }));

        //setdummyData(formattedData);
      } catch (error) {
        console.error("Error fetching data:", error);
        //setdummyData(dummyData1);
        setError("Failed to load data from backend");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const pending = dummyData.filter(
      (r) => !r.grNo || !r.grDate || !r.receiptNo
    );
    const success = dummyData.filter(
      (r) => r.grNo && r.grDate && r.receiptNo
    );
    setPendingRows(pending);
    setSuccessRows(success);
  }, [dummyData]);




  const handleEdit = (idx, field, value) => { const updated = pendingRows.map((r, i) => i === idx ? { ...r, [field]: value } : r); setPendingRows(updated); };




  const isFilled = (r) => r.grNo && r.grDate && r.receiptNo;


  const TAB_COLORS = ["#e53935", "#43a047", "#1e88e5"];
  const TAB_ICONS = [Clock, CheckCircle2, Printer];

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" style={{ backgroundColor: "#091f53" }}>
          <Toolbar>
         


            <Typography
              variant="h4"
              component="div"
              sx={{ flexGrow: 1 }}
              style={{ color: "#fff", fontWeight: "bold", textAlign: 'center' }}
              onClick={onClickTrack}                //Tracking code
            >
              INDUSTRY 4.0 - BEL/MILCOM
            </Typography>
            {/* <div style={{ paddingRight: '10px' }}>
          <Button startIcon={<SearchIcon />} fullWidth variant="outlined" style={{ color: 'white' }} onClick={() => navigate("/AdvancedSearch")}>Advanced Search</Button>
        </div> */}
            <Box sx={{ flexGrow: 0 }} >

              {currentUser != null && (

                <Tooltip title={currentUser.id + " \n" + currentUser.username}>
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt="Lynx" src="/Icons/" />
                  </IconButton>

                </Tooltip>
              )}

              {currentUser == null && (

                <Tooltip title={"B001" + " \n" + "Lynx"}>
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt="Lynx" src="/Icons/" />
                  </IconButton>

                </Tooltip>
              )}


              <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={() => { setAnchorElUser(null) }}
              >
                {settings.map((setting, ind) => (
                  <>

                    <MenuItem key={setting} onClick={handleCloseUserMenu} itemID={ind}>
                      <Typography textAlign="center" >{setting}</Typography>

                    </MenuItem>
                  </>
                ))}
              </Menu>
            </Box>

          </Toolbar>
          <h2
              
                 style={{ color: "orange", fontWeight: "bold", textAlign: 'center' ,backgroundColor:'aliceblue',justifyContent:'center'}}
          >
            Welcome to IG Store
          </h2>
        </AppBar>
      </Box>

      <Box
        sx={{
          p: 4,
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e3f2fd 0%, #fce4ec 100%)",
        }}
      >
        <Card
          elevation={10}
          sx={{
            p: 3,
            borderRadius: 4,
            backdropFilter: "blur(10px)",
            background: "rgba(255,255,255,0.9)",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            transition: "0.4s ease",
          }}
        >
          {/* Tabs */}
          <Tabs
            value={tab}
            onChange={(_, val) => setTab(val)}
            centered
            sx={{
              "& .MuiTabs-indicator": { backgroundColor: TAB_COLORS[tab] },
              "& .Mui-selected": { color: TAB_COLORS[tab] + "!important" },
              "& .MuiTab-root": {
                fontWeight: "bold",
                textTransform: "none",
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: 16,
              },
            }}
          >
            {["Pending", "Success", "Reprint"].map((label, index) => {
              const Icon = TAB_ICONS[index];
              return (
                <Tab
                  key={label}
                  icon={<Icon size={18} />}
                  iconPosition="start"
                  label={label}
                />
              );
            })}
          </Tabs>

          {/* ---------- PENDING ---------- */}
          {tab === 0 && (
            <>
              <Typography
                variant="h6"
                align="center"
                sx={{
                  mt: 3,
                  mb: 2,
                  color: "#d32f2f",
                  fontWeight: "bold",
                }}
              >
                Pending GR Entries
              </Typography>

              <Grid container justifyContent="center" spacing={2}>
                {pendingRows.map((row, idx) => (
                  <Grid item xs={12} md={6} lg={5} key={idx}>
                    <Card
                      onClick={() => setSelectedCard(idx)}
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        cursor: "pointer",
                        boxShadow:
                          selectedCard === idx
                            ? "0 0 15px rgba(229,57,53,0.7)"
                            : "0 4px 12px rgba(0,0,0,0.1)",
                        transition: "0.3s",
                        background:
                          selectedCard === idx
                            ? "linear-gradient(135deg, #ffebee, #ffcdd2)"
                            : "#ffffff",
                        "&:hover": {
                          transform: "scale(1.02)",
                          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                        },
                      }}
                    >
                      {Object.keys(FIELD_LABELS).map((field) => (
                        <Box key={field} sx={{ mb: 1 }}>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: "bold", color: "#444" }}
                          >
                            {FIELD_LABELS[field]}
                          </Typography>
                          {/* <TextField
                            size="small"
                            fullWidth
                            value={row[field]}
                            onChange={(e) =>
                              ["grNo", "grDate", "receiptNo"].includes(field)
                                ? handleEdit(idx, field, e.target.value)
                                : null
                            }
                            InputProps={{
                              readOnly: !["grNo", "grDate", "receiptNo"].includes(
                                field
                              ),
                            }}
                          /> */}
                          <TextField
                            size="small"
                            fullWidth
                            value={row[field]}
                            onChange={(e) => ["grno", "grdate", "receiptno"].includes(field) ? handleEdit(idx, field, e.target.value) : null}
                            InputProps={{
                              readOnly: !["grno", "grdate", "receiptno"].includes(field),
                            }}
                            error={fieldErrors[idx]?.[field] || false}
                            helperText={fieldErrors[idx]?.[field] ? `Please fill ${FIELD_LABELS[field]}` : ""}
                          />

                        </Box>
                      ))}
                      {/* <Button
                        fullWidth
                        variant="contained"
                        startIcon={<QrCode size={18} />}
                        sx={{
                          mt: 1,
                          borderRadius: 2,
                          backgroundColor: "#e53935",
                          "&:hover": { backgroundColor: "#c62828" },
                        }}
                        disabled={!isFilled(row)}
                        onClick={() => setShowQR(row)}
                      >
                        Generate QR
                      </Button> */}

                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<QrCode size={18} />}
                        sx={{
                          mt: 1,
                          borderRadius: 2,
                          backgroundColor: "#e53935",
                          "&:hover": { backgroundColor: "#c62828" },
                        }}
                        onClick={() => {
                          const errors = {};
                          ["grno", "grdate", "receiptno"].forEach((field) => {
                            if (!row[field]) {
                              errors[field] = true;
                            }
                          });
                          if (Object.keys(errors).length > 0) {
                            setFieldErrors((prev) => ({ ...prev, [idx]: errors }));
                            return; // prevent QR generation
                          }
                          setShowQR(row); // QR generation if no errors
                        }}
                      >
                        Generate QR
                      </Button>

                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          )}

          {/* ---------- SUCCESS ---------- */}
          {tab === 1 && (
            <>
              <Typography
                variant="h6"
                align="center"
                sx={{
                  mt: 3,
                  mb: 2,
                  color: "#2e7d32",
                  fontWeight: "bold",
                }}
              >
                Successful GR Entries
              </Typography>

              <Grid container justifyContent="center" spacing={2}>
                {successRows.map((row, idx) => (
                  <Grid item xs={12} md={6} lg={5} key={idx}>
                    <Card
                      onClick={() => setSelectedCard(idx + 100)}
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        cursor: "pointer",
                        boxShadow:
                          selectedCard === idx + 100
                            ? "0 0 15px rgba(67,160,71,0.7)"
                            : "0 4px 12px rgba(0,0,0,0.1)",
                        transition: "0.3s",
                        background:
                          selectedCard === idx + 100
                            ? "linear-gradient(135deg, #e8f5e9, #c8e6c9)"
                            : "#ffffff",
                        "&:hover": {
                          transform: "scale(1.02)",
                          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                        },
                      }}
                    >
                      {Object.keys(FIELD_LABELS).map((field) => (
                        <Box key={field} sx={{ mb: 1 }}>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: "bold", color: "#444" }}
                          >
                            {FIELD_LABELS[field]}
                          </Typography>
                          <TextField
                            size="small"
                            fullWidth
                            value={row[field]}
                            InputProps={{ readOnly: true }}
                          />
                        </Box>
                      ))}
                      <Button
                        fullWidth
                        variant="contained"
                        color="success"
                        startIcon={<QrCode size={18} />}
                        sx={{ mt: 1, borderRadius: 2 }}
                        onClick={() => setShowQR(row)}
                      >
                        View QR
                      </Button>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </>
          )}

          {/* ---------- REPRINT ---------- */}
          {/* {tab === 2 && (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              gap={2}
              mt={4}
            >
              <TextField
                label="Enter Receipt No"
                value={reprintPartNo}
                onChange={(e) => setReprintPartNo(e.target.value)}
              />
              <Button
                variant="contained"
                startIcon={<QrCode size={18} />}
                sx={{
                  backgroundColor: "#1e88e5",
                  borderRadius: 3,
                }}
                disabled={!reprintPartNo}
                onClick={() => setShowQR({ partNumber: reprintPartNo })}
              >
                Generate QR
              </Button>
              <Button
                variant="contained"
                startIcon={<BarcodeIcon size={18} />}
                sx={{
                  backgroundColor: "#3949ab",
                  borderRadius: 3,
                }}
                disabled={!reprintPartNo}
                onClick={() => setShowBarcode(reprintPartNo)}
              >
                Generate Barcode
              </Button>
            </Box>
          )} */}
          {/* ---------- REPRINT ---------- */}
          {tab === 2 && (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              gap={2}
              mt={4}
            >
              <TextField
                select
                label="Select Receipt No"
                value={reprintPartNo}
                onChange={(e) => setReprintPartNo(e.target.value)}
                sx={{ minWidth: 200 }}
              >
                {dummyData
                  .filter((row) => row.receiptNo) // only show rows with receiptNo
                  .map((row, idx) => (
                    <MenuItem key={idx} value={row.receiptNo}>
                      {row.receiptNo}
                    </MenuItem>
                  ))}
              </TextField>

              <Button
                variant="contained"
                startIcon={<QrCode size={18} />}
                sx={{
                  backgroundColor: "#1e88e5",
                  borderRadius: 3,
                }}
                disabled={!reprintPartNo}
                onClick={() => {
                  const selectedRow = dummyData.find(
                    (row) => row.receiptNo === reprintPartNo
                  );
                  setShowQR(selectedRow || { partNumber: reprintPartNo });
                }}
              >
                Generate QR
              </Button>

              <Button
                variant="contained"
                startIcon={<BarcodeIcon size={18} />}
                sx={{
                  backgroundColor: "#3949ab",
                  borderRadius: 3,
                }}
                disabled={!reprintPartNo}
                onClick={() => setShowBarcode(reprintPartNo)}
              >
                Generate Barcode
              </Button>
            </Box>
          )}

        </Card>

        {/* ---------- QR DIALOG ---------- */}
        <Dialog
          open={!!showQR}
          onClose={() => setShowQR(null)}
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: "linear-gradient(135deg, #e3f2fd, #bbdefb)",
              boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              color: "#0d47a1",
              position: "relative",
            }}
          >
            QR Code
            <IconButton
              onClick={() => setShowQR(null)}
              sx={{
                position: "absolute",
                right: 8,
                top: 8,
                color: "white",
                backgroundColor: "#e53935",
                "&:hover": { backgroundColor: "#c62828" },
                width: 32,
                height: 32,
              }}
            >
              <X size={18} />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ textAlign: "center", p: 3 }}>
            {showQR && (
              <>
                <Box
                  sx={{
                    display: "inline-block",
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "white",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  }}
                >
                  {/* //<QRCodeSVG value={Object.entries(showQR)} size={200} /> */}
                  <QRCodeSVG
  value={Object.entries(showQR)
    .map(([key, val]) => `${key} : ${val}`)
    .join('\n')}
  size={200}
/>

                </Box>
                <Typography variant="body2" sx={{ mt: 2, color: "#0d47a1" }}>
                  Scan this QR to view details
                </Typography>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* ---------- BARCODE DIALOG ---------- */}
        <Dialog
          open={!!showBarcode}
          onClose={() => setShowBarcode(null)}
          PaperProps={{
            sx: {
              borderRadius: 3,
              background: "linear-gradient(135deg, #ede7f6, #d1c4e9)",
              boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
            },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: "bold",
              textAlign: "center",
              color: "#4a148c",
              position: "relative",
            }}
          >
            Barcode
            <IconButton
              onClick={() => setShowBarcode(null)}
              sx={{
                position: "absolute",
                right: 8,
                top: 8,
                color: "white",
                backgroundColor: "#e53935",
                "&:hover": { backgroundColor: "#c62828" },
                width: 32,
                height: 32,
              }}
            >
              <X size={18} />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ textAlign: "center", p: 3 }}>
            {showBarcode && (
              <>
                <Box
                  sx={{
                    display: "inline-block",
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "white",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                  }}
                >
                  <Barcode value={showBarcode} width={2} height={80} displayValue />
                </Box>
                <Typography variant="body2" sx={{ mt: 2, color: "#4a148c" }}>
                  Scan this barcode for part tracking
                </Typography>
              </>
            )}
          </DialogContent>
        </Dialog>
      </Box>
    </>
  );
}





