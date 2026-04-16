import React, { useState } from "react";

import pdfFile from './PredictiveMaintenance.pdf'
import './style.css'
import { Document, Page, pdfjs } from 'react-pdf';


export default function PdfViewer2(props) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1); //setting 1 to show fisrt page

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  function changePage(offset) {
    setPageNumber(prevPageNumber => prevPageNumber + offset);
  }

  function previousPage() {
    changePage(-1);
  }

  function nextPage() {
    changePage(1);
  }

  React.useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  }, []);

//   const { pdf } = pdfFile;
function importAll(r){
  let images={};
  // console.log('r',r)
  r.keys().map((item,index)=>{
      images[item.replaceAll('./','')]=r(item)
     
  })
  return images;
  }
  // const pdfFiles=importAll(require.context('/public/INS_AJAY/PdfFiles',false,/\.(pdf)$/));

  return (
    <>
      <Document
        // file={pdfFiles['PredictiveMaintenance.pdf']}
        file={props.file}
        // options={{ workerSrc: "/pdf.worker.js" }}
        onLoadSuccess={onDocumentLoadSuccess}
      >
        <Page pageNumber={pageNumber} />
      </Document>
      <div style={{textAlign:'center'}}>
        <p>
          Page {pageNumber || (numPages ? 1 : "--")} of {numPages || "--"}
        </p>
        <button type="button"  className='pdfButton' disabled={pageNumber <= 1} onClick={previousPage}>
          Previous
        </button>
        <button
          type="button"
          className='pdfButton'
          disabled={pageNumber >= numPages}
          onClick={nextPage}
        >
          Next
        </button>
      </div>
    </>
  );
}
