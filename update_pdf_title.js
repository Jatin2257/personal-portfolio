const fs = require('fs');
const { PDFDocument } = require('pdf-lib');

async function updatePdfTitle() {
    try {
        const pdfBytes = fs.readFileSync('Jatin_Ahir_Resume_2.pdf');
        const pdfDoc = await PDFDocument.load(pdfBytes);
        
        pdfDoc.setTitle('Jatin Ahir Resume');
        pdfDoc.setAuthor('Jatin Ahir');
        
        const pdfBytesUpdated = await pdfDoc.save();
        fs.writeFileSync('Jatin_Ahir_Resume_2.pdf', pdfBytesUpdated);
        console.log('PDF title updated successfully!');
    } catch (error) {
        console.error('Error updating PDF:', error);
    }
}

updatePdfTitle();
