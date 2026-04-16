import React, { Component, useEffect, useState } from 'react'

export default function ImportImages(props){
    // '/public/INS_AJAY/Schemantic'
const [images,setimages]=useState({});

    function importAll(r){
        let images={};
        //console.log('r',r)
        r.keys().map((item,index)=>{
            images[item.replaceAll('./','')]=r(item)
           
        })
        return images;
        }


        // const path=props.path;
        //console.log("Path received in Import Image",props.path)
        if(props.path.length==0){
            //console.log("Do nothing as empty String received");
            
        }
        else{
         const images=importAll(require.context(`/public/INS_AJAY/Schemantic`,false,/\.(png|jpe?g|svg)$/));
         setimages(images)
        }
     
    return (
      <div>
          {Object.keys(images).map((keyVal)=>{
              return(
                  <img src={images[keyVal]}/>
              )
          })}
             {/* {console.log("Images",images)} */}
      </div>
    )
  
}

