const fs = require('fs');

const scriptContent = fs.readFileSync('script.js', 'utf8');

// Find the start of CONVERSATIONS_DATA
const startMarker = "const CONVERSATIONS_DATA = [";
const startIndex = scriptContent.indexOf(startMarker);

if (startIndex === -1) {
    console.error("No se encontró CONVERSATIONS_DATA en script.js");
    process.exit(1);
}

// Find the end by looking for the next top-level variable declaration
const endMarker = "let currentConversationIndex = 0;";
const endIndex = scriptContent.indexOf(endMarker, startIndex);

if (endIndex === -1) {
    console.error("No se encontró el final de CONVERSATIONS_DATA en script.js");
    process.exit(1);
}

// Extract the raw string of the array
const arrayStringRaw = scriptContent.substring(startIndex + startMarker.length - 1, endIndex).trim();
const lastSemicolon = arrayStringRaw.lastIndexOf(';');
let arrayString = arrayStringRaw.substring(0, lastSemicolon).trim();

try {
    const data = eval(arrayString);
    
    // Inject unlock conditions
    const mapping = {
        "comprar_agua": "leccion_05",
        "saludos": "leccion_01",
        "rickshaw": "leccion_esp_transporte",
        "restaurante": "leccion_06",
        "direcciones": "leccion_07"
    };

    data.forEach(chat => {
        if (mapping[chat.id]) {
            chat.unlockLessonId = mapping[chat.id];
        }
    });

    fs.mkdirSync('data', { recursive: true });
    fs.writeFileSync('data/conversations_data.json', JSON.stringify(data, null, 2), 'utf8');
    console.log("¡CONVERSATIONS_DATA extraído con éxito a data/conversations_data.json!");
} catch (e) {
    console.error("Error al evaluar el string:", e);
}
