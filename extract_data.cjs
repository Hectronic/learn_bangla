const fs = require('fs');

const scriptContent = fs.readFileSync('script.js', 'utf8');

// Find the start of LECCIONES_DATA
const startMarker = "const LECCIONES_DATA = [";
const startIndex = scriptContent.indexOf(startMarker);

if (startIndex === -1) {
    console.error("No se encontró LECCIONES_DATA en script.js");
    process.exit(1);
}

// Find the end by looking for the next top-level variable declaration
const endMarker = "let userProgress = {";
const endIndex = scriptContent.indexOf(endMarker, startIndex);

if (endIndex === -1) {
    console.error("No se encontró el final de LECCIONES_DATA en script.js");
    process.exit(1);
}

// Extract the raw string of the array
// We find the last bracket before endMarker
const arrayStringRaw = scriptContent.substring(startIndex + startMarker.length - 1, endIndex).trim();
const lastSemicolon = arrayStringRaw.lastIndexOf(';');
let arrayString = arrayStringRaw.substring(0, lastSemicolon).trim();

// To safely parse it into JSON, we can evaluate it in a safe context
try {
    const data = eval(arrayString);
    fs.mkdirSync('data', { recursive: true });
    fs.writeFileSync('data/course_data.json', JSON.stringify(data, null, 2), 'utf8');
    console.log("¡LECCIONES_DATA extraído con éxito a data/course_data.json!");
} catch (e) {
    console.error("Error al evaluar el string:", e);
}
