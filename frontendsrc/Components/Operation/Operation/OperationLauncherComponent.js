import * as React from 'react';
import { Autocomplete, Button, CardContent, Grid, List, ListItem, ListItemButton, ListItemText, TablePagination } from '@mui/material';
import axios from 'axios';
import { useDispatch, useSelector } from "react-redux";

// const baseURLOpen = "http://192.168.0.20:8081/openoperation";
// const baseURLClose = "http://192.168.0.20:8081/closeoperation";
function OperationLauncherComponent(){
  const configDetails=useSelector(state=>state.MROTDataSavingReducer.configDetails)
  var API="/openoperation"
  var API2="/closeoperation"
  //var baseURLOpen = "http://192.168.0.20:8081"+API
 // var baseURLClose = "http://192.168.0.20:8081"+API2

  var baseURLOpen = "http://127.0.0.1:8081"+API
  var baseURLClose = "http://127.0.0.1:8081"+API2

  
  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        baseURLOpen=configDetails.project[0].ServerIP[0].NodeServerIP+API
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }

  if(configDetails!=undefined)
  {

    if(configDetails.project[0].ServerIP!=undefined ) 
    {
  
     
      if(configDetails.project[0].ServerIP[0].NodeServerIP!=undefined)
      {

        baseURLClose=configDetails.project[0].ServerIP[0].NodeServerIP+API2
        // console.log("PythonServerIP from ExperimentonSearch",PythonServerIP)
        // console.log("configDetails from ExperimentonSearch",configDetails.project[0].ServerIP[0])
      }
  

    }
  
  }

  const [activeButton, setActiveButton] = React.useState(null);
function handleOpen(){

  setActiveButton('open');
    axios.get(baseURLOpen).then((response) => {

     
  
        console.log(response.data)
  
      }).catch((err) => {
        
        console.log("Error")
      })

}

function handleClose(){

  setActiveButton('close');
    axios.get(baseURLClose).then((response) => {


        console.log(response.data)
  
      }).catch((err) => {
        
        console.log("Error")
      })

}
  

    return (
   
     <>
     <Grid container spacing="1" direction="row" alignItems="center" justifyContent="center" style={{paddingTop:'30rem',paddingLeft:'1rem'}}>
        <Grid >
            <Button style={{      color: activeButton === 'open' ? 'black' : 'black',
            backgroundColor: activeButton === 'open' ? '#beff7e' : 'white',fontWeight:"bolder"}} onClick={handleOpen}>Open Operation</Button>
        </Grid>
        <Grid style={{paddingLeft:'1rem'}}>  
            <Button style={{   color: activeButton === 'close' ? 'black' : 'black',
            backgroundColor: activeButton === 'close' ? '#beff7e' : 'white',paddingLeft:'1rem',fontWeight:"bolder"}} onClick={handleClose}>Close Operation</Button>
        </Grid>
        
      
     </Grid>
  

  
  
  
  
      </>
    );
  }
  
  export default OperationLauncherComponent;