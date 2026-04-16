import { Divider } from '@mui/material';
import React, { Component } from 'react'
import CustomHeader from '../Headerbk/CustomHeaderbk';

import OperatorProfile from './OperatorProfile';


export default function ExamQuizHeader(props) {
   
    return (
      <>
        <CustomHeader path={props.path} header={"MCQ"} />
  
        
        <OperatorProfile
         type={props.type}
        />
        <Divider />
      </>
    );
  
}




export  function ExamQuizHeaderSub(props) {
   
  return (
    <>
    

      <OperatorProfile type={props.type}
       
      />
      <Divider />
    </>
  );

}