import { Button, buttonBaseClasses, Grid, Tooltip } from '@mui/material';
import React from 'react';
import { useCallback, useState } from 'react';
import { Handle, Position } from 'reactflow';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Dialog from '@mui/material/Dialog';
import { TPC_Data } from '../DataConfig/TPC_Data';

import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import { TPC_NODE_COLOR } from '../ColorConfig/NodeColor';
import ReactFlow, {
  addEdge, applyEdgeChanges, applyNodeChanges, ReactFlowProvider, Controls, useNodesState,
  useEdgesState
} from 'reactflow';


const handleStyle = { left: 10 };

function Rectangle({ data ,props}) {
  const [ImageData, SetImageData] = useState([]);
  const [ImageData2, SetImageData2] = useState([]);
  const [buttonID, SetbuttonID] = useState("1");
  const [ID, SetID] = React.useState(0);
  const [Dopen, setDOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [title, setTitle] = React.useState(0);
  const open = Boolean(anchorEl);
 
  const onChange = useCallback((evt) => {

    //console.log(evt.target);


  },);


  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
    SetbuttonID(event.target.id);

    // 👇️ filter with 1 condition

    const filteredData =  TPC_Data .filter(item => {

      return (item.imageID === buttonID);


    });


    SetImageData(filteredData)
    //console.log(buttonID, filteredData)


    // const filteredData2 =  CMU_Data .filter(item => {

    //     return (item.imageID === buttonID);
  
  
    //   });
  
  
    //   SetImageData2(filteredData)
    //   //console.log(buttonID, filteredData)

  };
  React.useEffect(() => {

    const filteredData = TPC_Data .filter(item => {

      return (item.imageID === buttonID);


    });

    SetImageData(filteredData)

    //console.log(buttonID);


    // const filteredData2 =  CMU_Data .filter(item => {

    //     return (item.imageID === buttonID);
  
  
    //   });
  
    //   SetImageData2(filteredData)

      //console.log(buttonID);

  }, [buttonID])
 

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClickOpen = () => {
    setDOpen(true);
  };

  const handleCloseDialog = () => {
    setDOpen(false);
  };

  function Title() {
    setTitle(1);
    setDOpen(true);
    setAnchorEl(null);
  }
  function Description() {
    setTitle(2)
    setDOpen(true);
    setAnchorEl(null);

  }



  return (
    <>


      <Grid item sm={12} md={12} xl={12} lg={12}>

        <Handle type="target" position={Position.Top} />
        <div >
       

          {
              TPC_NODE_COLOR  .map((icon) => {

              if (icon.id === data.value)

                return (
                  <>
                  <Grid container direction="column" justifyContent="center" alignItems="center">
                   
                  <Button id={data.value} name="text" onClick={handleClick}  
                    style={{ color:icon.color, backgroundColor: icon.bgcolor,height:40 ,marginTop:'5px',width:200,fontSize:"12px",fontWeight:"bolder",position:icon.position,borderRadius:'0px' }}>
                    {data.text}
                    
                  </Button>
                  <Button id={data.value} name="text" onClick={handleClick} 
                    style={{ color:icon.color, backgroundColor: icon.bgcolor,height:10 ,width:200,fontSize:"11px",fontWeight:"bolder",position:icon.position,borderRadius:'0px '}}>
                    {data.product_id}
                    
                  </Button>
                  <Button id={data.value} name="text" onClick={handleClick}  
                    style={{ color:icon.color, backgroundColor: icon.bgcolor,height:10 ,width:200,fontSize:"11px",fontWeight:"bolder",position:icon.position,borderRadius:'0px'}}>
                    {data.proof_no}
                    
                  </Button>
                  <Button id={data.value} name="text" onClick={handleClick} 
                    style={{ color:icon.color, backgroundColor:"red",height:10 ,width:200,fontSize:"10px",fontWeight:"bolder",position:icon.position,borderRadius:'0px'}}>
                   
                    
                  </Button>
                 
                 </Grid>
                 </>
                )
            })


          }

         

        </div>

        <Handle type="source" position={Position.Bottom} id="b" />
        <div>

          <Menu
            anchorEl={anchorEl}
            open={open}

          >
            <MenuItem onClick={Title} disableRipple>

              Title
            </MenuItem>
            <MenuItem onClick={Description} disableRipple>

              Description
            </MenuItem>
            <MenuItem onClick={handleClose} disableRipple>

              Exit
            </MenuItem>
          </Menu>



          <Dialog
            fullScreen
            open={Dopen}
            onClose={handleCloseDialog}

          >
            {title == 1 && (

              <>

                < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", height: "80px", display: "flex" }}>
                  <div>

                  </div>
                  <div>
                    <h4 style={{ color: 'white', backgroundColor: '#536e99' }}>Welcome to Title Page

                    </h4>

                  </div>
                  <div style={{ textAlign: "right" }}>
                    <Button onClick={handleCloseDialog} style={{ color: "white" }}>X</Button>
                  </div>

                </div>


              </>

            )}

            {title == 2 && (

              <>

                < div style={{ alignItems: "center", backgroundColor: "#536e99", justifyContent: "space-between", height: "80px", display: "flex" }}>
                  <div>
                  </div>
                  <div>
                    <h4 style={{ color: 'white', backgroundColor: '#536e99' }}>Welcome to Description Page

                    </h4>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <Button onClick={handleCloseDialog} style={{ color: "white" }}>X</Button>
                  </div>
                </div>
              </>

            )}



            <DialogContent>
              <DialogContentText style={{ color: 'black', backgroundColor: 'lightgrey', textAlign: "center" }}>

                
                {title == 1 && ImageData.map((icon) => {
                  return (
                    <h1>{icon.data[0].content[0].title}</h1>

                  )
                })
                }
                {title == 2 && ImageData.map((icon) => {
                  return (
                    <h1>{icon.data[0].content[0].description}</h1>

                  )
                })
                }


              </DialogContentText>
              <DialogContentText style={{ color: 'black', backgroundColor: 'lightgrey', textAlign: "center" }}>

                {
                  ImageData.map((icon) => {
                    return (
                      <img src={icon.data[0].content[0].image} style={{ height: "80vh", width: "80vw" }} />

                    )
                  })


                }
              </DialogContentText>
            </DialogContent>

          </Dialog>
        </div>


      </Grid>
    </>
  );
}

export default Rectangle;