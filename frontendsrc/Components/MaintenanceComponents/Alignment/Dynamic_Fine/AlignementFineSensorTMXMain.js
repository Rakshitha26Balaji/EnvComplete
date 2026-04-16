import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Autocomplete, Button, CardContent, Grid, List, ListItem, ListItemButton, ListItemText, TablePagination, TextField, Container, InputAdornment } from '@mui/material';
import SearchIcon from "@mui/icons-material/Search"
import React, { useEffect, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import MyLocationIcon from '@mui/icons-material/MyLocation';
import HandymanIcon from '@mui/icons-material/Handyman';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import TrackChangesIcon from '@mui/icons-material/TrackChanges';

import ReactPlayer from 'react-player'
import ImageIcon from '@mui/icons-material/Image';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

import BarChartIcon from '@mui/icons-material/BarChart';

import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';

import axios from 'axios';
import AdsClickIcon from '@mui/icons-material/AdsClick';

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useForm } from "react-hook-form";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import AlignmentFineSensorParameter from './SensorAlignement/AlignmentFineSensorParameter';
import AlignmentFineWrtTMXParameter from './WrtTmxAlignment/AlignmentFineWrtTMXParameter';
import { useSelector } from 'react-redux';


function TabPanel(props) {
    const { children, value, index, ...other } = props;


    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`full-width-tabpanel-${index}`}
            aria-labelledby={`full-width-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `full-width-tab-${index}`,
        'aria-controls': `full-width-tabpanel-${index}`,
    };
}




export default function AlignementFineSensorTMXMain(props) {


    const [value, setValue] = useState(0)
    const [path, setpath] = useState("LYNX/INS_TABAR/")
    const [ShipName, SetShipName] = useState("INS-TABAR")
    const handleChange = (event, newValue) => {
        setValue(newValue);

    };

    const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
    var API='/getfinesensorinfo';
    var API2='/getfinewrttmxinfo';
    // var FetchandPostUrl = "http://192.168.0.20:8081"+API
    // var FetchandPostUrlTMX = "http://192.168.0.20:8081"+API2
    var FetchandPostUrl = "http://127.0.0.1:8081"+API
    var FetchandPostUrlTMX = "http://127.0.0.1:8081"+API2


    if(configDetails!=undefined)
    {
  
      if(configDetails.project[0].ServerIP!=undefined ) 
      {
    
       
        if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
        {
          FetchandPostUrl=configDetails.project[0].ServerIP[0].NodeServerIP+API
          FetchandPostUrlTMX=configDetails.project[0].ServerIP[0].NodeServerIP+API2
     
        }
    
      }
    
    }


    useEffect(() => {
        axios
            .get(`/config.json`)
            .then(function (response) {
                let data = response.data.project[0].current_project;
               
                setpath(data);
                SetShipName(data.split('/')[1].replace('_', '-'))

            })
            .catch(function (error) {
                // handle error
                setpath("LYNX/INS_TABAR/"); //Default value
                SetShipName("INS-TABAR")
             
            })
            .finally(function () {
               
            });
    }, []);


    return (
        <>






            <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                aria-label="scrollable auto tabs example"
                indicatorColor='secondary'
                textColor='secondary'
                style={{ alignItems: "center" }}
            >


                <Tab icon={<InsertChartIcon />} label="SENSOR LOS TEST VALUE"{...a11yProps(2)} />
                <Tab icon={<MyLocationIcon />} label="FINE ALIGNMENT PARAMETER WRT TMX"{...a11yProps(3)} />

            </Tabs>


            <TabPanel value={value} index={0}>
                {true && <AlignmentFineSensorParameter ShipName={ShipName} FetchandPostUrl={FetchandPostUrl}></AlignmentFineSensorParameter>}
            </TabPanel >

            <TabPanel value={value} index={1}>
                {true && <AlignmentFineWrtTMXParameter ShipName={ShipName} FetchandPostUrl={FetchandPostUrlTMX}></AlignmentFineWrtTMXParameter>}
            </TabPanel >

        </>
    )
};

