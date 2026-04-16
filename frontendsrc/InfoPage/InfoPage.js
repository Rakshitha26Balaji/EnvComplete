import { AppBar, Divider, Toolbar, Typography } from "@mui/material";
import { Box, Container } from "@mui/system";
import React, { Component } from "react";
import "../CommonComponents/FireForm/fireform.css";
import { InfoPageData } from "./InfoPageData";

export default function InfoPage() {
  return (
    <div>
      

      <Container>
        {/* <fieldset id="fieldsetFull">
          <legend id="legendCoverFull">Project Name Settings</legend> */}
        {InfoPageData.map((item) => (
          <>
            {item.id == 1 && (
              <>
                <fieldset id="fieldsetFull">
                  <legend id="legendCoverFull">Project Name Settings</legend>
                  {item.settings.map((steps) => (
                    <>
                      <label style={{ fontWeight: "bold" }}>
                        {steps.id}:
                        <Divider />
                        {steps.step}
                      </label>
                      <Divider />
                      <Divider />
                      <br></br>
                      <div style={{ height: "45vh", width: "100%" }}>
                        <img
                          height="100%"
                          width="100%"
                          src={`${process.env.PUBLIC_URL}${steps.image}`}
                        />
                      </div>
                      <br></br>
                    </>
                  ))}
                </fieldset>
              </>
            )}

            <br></br>
            <Divider />

            {item.id == 2 && (
              <>
                <fieldset id="fieldsetFull">
                  <legend id="legendCoverFull">
                    Project Parameter Name Settings
                  </legend>

                  <legend id="legendCoverFull">
                    Project GUI/MMI Name Configuration Settings Details
                  </legend>
                  {item.settings.map((steps) => (
                    <>
                      <label style={{ fontWeight: "bold" }}>
                        {steps.id}:
                        <Divider />
                        {steps.step}
                        <Divider />
                        <Divider />
                      </label>
                      <br></br>
                      <div style={{ height: "45vh", width: "100%" }}>
                        <img
                          height="100%"
                          width="100%"
                          src={`${process.env.PUBLIC_URL}${steps.image}`}
                        />
                      </div>
                      <br></br>
                    </>
                  ))}
                </fieldset>
              </>
            )}

            {item.id == 3 && (
              <>
                <fieldset id="fieldsetFull">
                  <legend id="legendCoverFull">
                    Project Parameter Name Settings
                  </legend>

                  <legend id="legendCoverFull">
                    Folder Name Configuration Settings Details for keeping
                    data(pdf/docs/mp4 )
                  </legend>
                  {item.settings.map((steps) => (
                    <>
                      <label style={{ fontWeight: "bold" }}>
                        {steps.id}:
                        <Divider />
                        {steps.step}
                        <Divider />
                        <Divider />
                      </label>
                      <br></br>
                      <div style={{ height: "45vh", width: "100%" }}>
                        <img
                          height="100%"
                          width="100%"
                          src={`${process.env.PUBLIC_URL}${steps.image}`}
                        />
                      </div>
                      <br></br>
                    </>
                  ))}
                </fieldset>
              </>
            )}
          </>
        ))}
        {/* </fieldset> */}
      </Container>
    </div>
  );
}
