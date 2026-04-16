import React, { useEffect, useState } from "react";
import { Grid, Box, Button } from "@mui/material";
import CustomHeader from "../../CommonComponents/Header/CustomHeader";
import "./MoreInfoPage.css";

import MarketingApp from "../../marketingComponents/MarketingApp";

import App from "./MarketingDashboardSrc/App";

export default function MoreInfoPage(props) {
  const [content, setContent] = useState(props.header);
  const [width, setWidth] = useState(window.innerWidth);
  const breakpoint = 600;

  // Handle window resize
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // When props.treeData changes, reset content
  useEffect(() => {
    setContent(props.header);
  }, [props.treeData]);

  // When props.treeData changes, reset content
  useEffect(() => {
    setContent(props.header);
  }, [props.treeData]);

  // ✅ Get user from localStorage or create default
  let user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      className="MoreInfoPage"
      style={{
        backgroundColor: "rgba(243, 244, 239, 0.72)",
        minHeight: "100vh",
      }}
    >
      {/* ✅ Keep only the CustomHeader */}
      <CustomHeader
        header={props.header}
        width={width}
        breakpoint={breakpoint}
        data={props.treeData}
        path={props.path}
      />

      {/* ✅ Main content area (single container) */}
      <Grid
        container
        justifyContent="center"
        alignItems="flex-start"
        style={{
          // paddingTop: "20px",
          minHeight: "50rem",
          overflowY: "auto",
        }}
      >
        <Grid item xs={12} md={12} lg={12}>
          {/* 🧱 Custom container area — you can replace this later */}
          <Box
            sx={{
              backgroundColor: "white",
              // padding: "2rem",
              borderRadius: "8px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            {user.sbu === "SOFTWARE" &&
              user.subdivision === "MARKETING" &&
              user.userRole === "Operator" && <MarketingApp />}
            {user.sbu === "SOFTWARE" &&
              user.subdivision === "MARKETING" &&
              user.userRole === "Administrator" && <App />}
          </Box>
        </Grid>
      </Grid>
    </div>
  );
}