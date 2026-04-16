import { Dialog, DialogContent, Grid, Paper } from '@mui/material'
import { Container } from '@mui/system'
import React, { Component } from 'react'
import CustomChatBot from '../CustomChatBot/CustomChatBot'
import './CustomFooter.css'
export default function CustomFooter(){
  
    return (
      <>
      
      {/* <Dialog open={true}>
     
        <DialogContent>
          <CustomChatBot/>
        </DialogContent>
     
      </Dialog> */}
      {/* <CustomChatBot/> */}
      <div className='style1'>
          <footer color="blue"  >
         
                  {/* <div  style={{backgroundColor:'#4997db',height:'5vh'}}> */}
                 <Container fluid>

                

                    <div style={{color:'#fff',fontWeight:'bolder',fontSize:'1.2vmin',}}>
                      &copy; {new Date().getFullYear()} Copyright{" "}</div>
                      <div style={{color:'#fff',fontWeight:'bolder',fontSize:'1.0vmax'}}>
                           Designed & Developed by:Bharat Electronics Software Technology Center</div>
         
                          
                 
                    </Container>
                   
    



      </footer>
      </div>
      </>
    )
  
}

