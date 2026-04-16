import { Breadcrumbs, Link } from '@mui/material';
import React, { Component } from 'react'
import { useNavigate ,useLocation} from 'react-router-dom';

export default function CustomBreadCrumbs(props) {
  const navigate=useNavigate();
  let location=useLocation();
  //console.log('location',location)
    return (
      <div >
          <Breadcrumbs>
<Link underline='hover'>Home</Link>
<Link underline='hover'>main</Link>
          </Breadcrumbs>
      </div>
    );
  
}
