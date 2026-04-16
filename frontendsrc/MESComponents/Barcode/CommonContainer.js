import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";
import GrQrorBarCodeGenetion from "./GrQrorBarCodeGenetion";
import InspectionPage from "./InspectionPage";

// Example "pages"
function UserOnePage() {
  return <Typography variant="h5">Welcome, User One!</Typography>;
}

function UserTwoPage() {
  return <Typography variant="h5">Welcome, User Two!</Typography>;
}

function CommonContainer(props) {
  const [user, setUser] = useState(null);

  const handleLogin = (userType) => {
    setUser(userType);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const renderPage = () => {
    if (user === "user1") return <GrQrorBarCodeGenetion />;
    if (user === "user2") return <InspectionPage />;
    return <Typography>Please log in to continue.</Typography>;
  };

  return (
    <>
      {/* Common AppBar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            My App
          </Typography>
          {user ? (
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <>
              <Button color="inherit" onClick={() => handleLogin("user1")}>
                Login as User 1
              </Button>
              <Button color="inherit" onClick={() => handleLogin("user2")}>
                Login as User 2
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>

      {/* Common Container */}
      <Container sx={{ mt: 4 }}>
        {renderPage()}
      </Container>
    </>
  );
}

export default CommonContainer;
