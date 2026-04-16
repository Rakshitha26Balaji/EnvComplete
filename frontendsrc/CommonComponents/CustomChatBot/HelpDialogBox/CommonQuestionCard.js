import * as React from "react";
import { styled } from "@mui/material/styles";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";

import {
  borderRadius,
  Box,
  Container,
  fontSize,
  fontWeight,
  textAlign,
} from "@mui/system";
import { Button, Card, Divider, Grid } from "@mui/material";
import "./CommonQuestionCard.css";
import { TreeViewCompForBot } from "./CommandPage";
import { MainPageFaQsData } from "./MainPageFaQsData";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem" }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(255, 255, 255, .05)"
      : "rgba(0, 0, 0, .03)",
  flexDirection: "row-reverse",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

export default function CustomizedAccordions(props) {
 

  let arr = new Array(props.data.length);
  let modified = arr.fill(0);

  const [count, setCount] = React.useState(modified);

  
  const handleClick = (index) => {
    let larr = [...count];

    larr[index]++;

    if (larr[index] == 1) {
      for (let i = 0; i < larr.length; i++) {
        if (i == index) {
          continue;
        } else {
          larr[i] = 0;
        }
      }
      setCount(larr);
    } else {
      larr[index] = 0;

      setCount(larr);
    }
    //console.log("Array created", larr);
  };

  return (
    <div>
    
      <Container>
        
        {/* <h1 style={{ color: "white", textAlign: "center" }}>566666666</h1> */}
        <Grid container spacing={2} style={{paddingTop:'25px'}}>
         
          {props.data.map((item, index) => {
            let key = "label" + item.id;

            return (
              <>
              <Grid item xs={6}>
                <Grid container spacing={2}>
                <Grid item xs={2} md={2} sm={2} lg={2} xl={2}>
                  <Button
                    size="small"
                    id={item.id}
                    className="btn_color"
                    type="button"
                    style={{
                      borderRadius: "px",
                      color: "white",
                      fontWeight: "bolder",
                      fontSize: "15px",
                    }}
                    onClick={(e) => {
                      handleClick(e.target.id);
                    }}
                  >
                    {count[item.id] == 1 ? "-" : "+"}
                  </Button>
                </Grid>
                <Grid
                  item
                  xs={10}
                  md={10}
                  sm={10}
                  lg={10}
                  xl={10}
               
                  // color="#1675e0"
                  fontSize='20px'
                >
                  <label style={{ textAlign:"left",paddingLeft:'25px'}} > {item.ques}</label>
                </Grid>
                <Grid item xs={12}md={12}
                  sm={12}
                  lg={12}
                  xl={12} textAlign="left">
                  <Container id={item.id}>
                    {count[item.id] == 1 ? (
                      <Accordion>
                        <AccordionDetails style={{border:'2px solid #1675e0'}}>
                          <Typography textOverflow="ellipsis" overflow="auto" >
                            {/* {item.ans} */}
                            <TreeViewCompForBot data={item.commands} name={item.ques}/>
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    ) : null}
                  </Container>
                </Grid>
                </Grid>
                </Grid>
              </>
            );
          })}
        </Grid>
      </Container>
    </div>
  );
}
