import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Fade,
  Divider,
} from "@mui/material";
import { Camera, Table as TableIcon, Image, QrCode } from "lucide-react";
import QRReaderComponent from "./QRCodeScanner";
import QRImageReader from "./QRImageReader";
import AddItemForm from "./AddItemForm";
import BarcodeComponent from "./BarcodeComponent";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import { Avatar, Card, Grid, Link, Menu, MenuItem, Tooltip } from "@mui/material";
import { useTracking } from "react-tracking";
import { useDispatch, useSelector } from "react-redux";
import IconButton from "@mui/material/IconButton";
import { useNavigate } from "react-router-dom";
import { logout } from "../../Redux/Actions/authUser";
var ServerIP = 'http://127.0.0.1:8081/auth/'



const settings = ['Logout'];
export default function MainComponent(props) {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedView, setSelectedView] = useState("table");
  const [items, setItems] = useState([]);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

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
  // Fetch data from backend
  useEffect(() => {
    if (selectedView === "table") {
      fetch("http://localhost:8000/items") // 🔁 your API endpoint
        .then((res) => res.json())
        .then((data) => setItems(data))
        .catch((err) => console.error("Error fetching data:", err));
    }
  }, [selectedView]);

  const handleItemAdded = (newItem) => {
    setItems((prev) => [...prev, newItem]);
    setSelectedView("table");
  };

  const renderComponent = () => {
    switch (selectedView) {
      case "add":
        return <AddItemForm onItemAdded={handleItemAdded} />;
      case "camera":
        return <QRReaderComponent />;
      case "table":
        return <BarcodeComponent items={items} />;
      case "image":
        return <QRImageReader />;
      default:
        return null;
    }
  };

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
              INDUSTRY 4.0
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
        </AppBar>
      </Box>



      <Box
        sx={{
          minHeight: "100vh",
          p: 5,
          background: `
          linear-gradient(135deg, #ff9a9e 0%, #fad0c4 25%, #a1c4fd 50%, #c2e9fb 75%, #fbc2eb 100%)
        `,
          backgroundSize: "400% 400%",
          animation: "gradientMove 15s ease infinite",
          "@keyframes gradientMove": {
            "0%": { backgroundPosition: "0% 50%" },
            "50%": { backgroundPosition: "100% 50%" },
            "100%": { backgroundPosition: "0% 50%" },
          },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            color: "#0e0b0bff",
            mb: 4,
            textShadow: "2px 4px 8px rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <QrCode size={42} />
          QR Code Management Dashboard
        </Typography>

        {/* Buttons */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "nowrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 3,
            mb: 5,
            overflowX: "auto",
            width: "100%",
            px: 2,
          }}
        >
          <Button
            variant="contained"
            onClick={() => setSelectedView("camera")}
            startIcon={<Camera />}
            sx={{
              minWidth: 180,
              flexShrink: 0,
              background:
                selectedView === "camera"
                  ? "linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)"
                  : "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
              color: "#131212ff",
              fontWeight: "bold",
            }}
          >
            Camera Reader
          </Button>

          <Button
            variant="contained"
            onClick={() => setSelectedView("table")}
            startIcon={<TableIcon />}
            sx={{
              minWidth: 180,
              flexShrink: 0,
              background:
                selectedView === "table"
                  ? "linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
                  : "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
              color: "#0e0d0dff",
              fontWeight: "bold",
            }}
          >
            Item Details
          </Button>

          <Button
            variant="contained"
            onClick={() => setSelectedView("image")}
            startIcon={<Image />}
            sx={{
              minWidth: 180,
              flexShrink: 0,
              background:
                selectedView === "image"
                  ? "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)"
                  : "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)",
              color: "#080808ff",
              fontWeight: "bold",
            }}
          >
            Image Upload Reader
          </Button>
        </Box>

        <Fade in timeout={600}>
          <Paper
            elevation={10}
            sx={{
              width: selectedView === "table" ? "95%" : "90%",
              maxWidth: selectedView === "table" ? 1800 : 1200,
              minHeight: selectedView === "table" ? 650 : 400,
              p: 4,
              borderRadius: 4,
              textAlign: "center",
              background: "rgba(255, 255, 255, 0.9)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
              transition: "all 0.4s ease",
            }}
          >
            <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
              {selectedView === "table"
                ? "📋 Item Details Table"
                : selectedView === "camera"
                  ? "📷 Scan QR Using Camera"
                  : "🖼️ Scan QR from Image"}
            </Typography>
            <Divider sx={{ mb: 3 }} />
            {renderComponent()}
          </Paper>
        </Fade>
      </Box>
    </>

  );
}
