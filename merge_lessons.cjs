const fs = require('fs');
const path = require('path');

const scriptPath = path.join(__dirname, 'script.js');
const newLessonsPath = path.join(__dirname, 'new_lessons.js');

let scriptContent = fs.readFileSync(scriptPath, 'utf8');
const newLessonsContent = fs.readFileSync(newLessonsPath, 'utf8');

// Find the boundaries
const startKey = 'const LECCIONES_DATA = [';
const endKey = '// Estado global persistente en LocalStorage';

const startIndex = scriptContent.indexOf(startKey);
if (startIndex === -1) {
    console.error("Error: Could not find const LECCIONES_DATA starting boundary in script.js");
    process.exit(1);
}

const endIndex = scriptContent.indexOf(endKey, startIndex);
if (endIndex === -1) {
    console.error("Error: Could not find ending boundary in script.js");
    process.exit(1);
}

// Stitch them together
const mergedContent = 
    scriptContent.substring(0, startIndex) + 
    newLessonsContent.trim() + 
    '\n\n' + 
    scriptContent.substring(endIndex);

fs.writeFileSync(scriptPath, mergedContent, 'utf8');
console.log("Successfully merged LECCIONES_DATA into script.js!");
