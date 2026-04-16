import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Grid, Box, Typography, Button } from "@mui/material";
import CustomHeader from "../../CommonComponents/Headerbk/CustomHeader";
import "./MoreInfoPage.css";
// import IndenterForm from "../../MESComponents/InspectionTeam/IndenterForm";
// import SubContractInspection from "../../MESComponents/InspectionTeam/SubContractInspection/SubContractInspectionPage";



import HomeIcon from "@mui/icons-material/Home"
// import MaterialInspectionPage from "../../MESComponents/InspectionTeam/MaterialInspection/MaterialInspectionPage";
import MarketingApp from "../../marketingComponents/MarketingApp";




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

  // if (user) {
  //   user = {
  //     userid: "B001",
  //     username: "Lynx",
  //     userrole: "Admin",
  //   };
  //   localStorage.setItem("user", JSON.stringify(user));
  // }

  //console.log("user", JSON.parse(localStorage.getItem("user")));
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




            {user.sbu === "COMPONENTS" && user.subdivision === "ASSEMBLY" && user.userRole === "Administrator" && (


             <MarketingApp></MarketingApp>
            //  <ProductionGanttChart></ProductionGanttChart>

          
              
              
            )
            }
            


        









          </Box>
        </Grid>
      </Grid>
    </div>
  );
}



function AuthorizationMessage() {
  const navigate = useNavigate();

  return (


    <>
      <center style={{ marginTop: '30rem' }}>
        <h1>YOU ARE NOT  AUTHORIZED TO ACCESS THIS PAGE</h1>
        <Button
          style={{
            backgroundColor: "tomato",
            color: "white",
            textTransform: 'none',
            width: "5rem"
          }}
          onClick={() => {

            navigate("/Main");
          }}

        >
          <HomeIcon ></HomeIcon>

        </Button>
      </center>
    </>
  )

}