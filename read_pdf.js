const fs = require('fs');
const pdfParse = require('pdf-parse');

const dataBuffer = fs.readFileSync('Jatin_Ahir_Resume_2.pdf');
pdfParse(dataBuffer).then(function(data) {
    console.log("TEXT START");
    console.log(data.text);
    console.log("TEXT END");
}).catch(console.error);
