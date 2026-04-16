import React, { useEffect, useState } from 'react';

import { Document, Page, pdfjs } from 'react-pdf';
import pdfFile from './PdfFiles/PredictiveMaintenance.pdf'

export default function CustomPdfReader() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {

    setNumPages(numPages);
    //console.log("PDF READER")
  }
  // <Document file="/home/pdm/Downloads/la5.pdf" onLoadSuccess={onDocumentLoadSuccess}></Document>

  React.useEffect(() => {
    pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  }, []);

  return (
    <div>
      <Document file={pdfFile} onLoadSuccess={onDocumentLoadSuccess}>
    
        <Page pageNumber={pageNumber} />
      </Document>
      <p>
        Page {pageNumber} of {numPages}
      </p>
    </div>
  );
}
