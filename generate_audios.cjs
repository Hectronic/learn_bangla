const fs = require('fs');
const https = require('https');
const path = require('path');
const crypto = require('crypto');

const AUDIO_DIR = path.join(__dirname, 'audios');
const MAP_FILE = path.join(__dirname, 'data', 'audio_map.json');

if (!fs.existsSync(AUDIO_DIR)) {
    fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

// 1. Extraer textos
const scriptJs = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf-8');
const courseData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'course_data.json'), 'utf-8'));
const conversationsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'conversations_data.json'), 'utf-8'));

const allTexts = new Set();

function extractBengaliStrings(obj) {
    if (Array.isArray(obj)) {
        obj.forEach(extractBengaliStrings);
    } else if (typeof obj === 'object' && obj !== null) {
        for (let key in obj) {
            if (['bangla', 'char', 'bengali', 'audioText', 'digits', 'letter', 'text'].includes(key)) {
                if (typeof obj[key] === 'string') {
                     let clean = obj[key].replace(/<[^>]+>/g, '').trim();
                     if (clean && !clean.includes('${') && /[\u0980-\u09FF]/.test(clean)) {
                         allTexts.add(clean);
                     }
                }
            } else {
                extractBengaliStrings(obj[key]);
            }
        }
    }
}

extractBengaliStrings(courseData);
extractBengaliStrings(conversationsData);

// Evaluate script.js constants safely
const scriptLines = scriptJs.split('\n');
let insideAlphabet = false, alphabetStr = '';
let insideVocab = false, vocabStr = '';

for (let line of scriptLines) {
    if (line.includes('const ALPHABET_DATA = [')) insideAlphabet = true;
    if (insideAlphabet) alphabetStr += line + '\n';
    if (insideAlphabet && line.includes('];')) insideAlphabet = false;

    if (line.includes('const VOCAB_DATA = [')) insideVocab = true;
    if (insideVocab) vocabStr += line + '\n';
    if (insideVocab && line.includes('];')) insideVocab = false;
}

try {
    const ALPHABET_DATA = eval(alphabetStr.replace('const ALPHABET_DATA = ', ''));
    extractBengaliStrings(ALPHABET_DATA);
} catch (e) {}

try {
    const VOCAB_DATA = eval(vocabStr.replace('const VOCAB_DATA = ', ''));
    extractBengaliStrings(VOCAB_DATA);
} catch (e) {}

const hardcodedMatches = scriptJs.matchAll(/playBengaliAudio\(\s*'([^']+)'/g);
for (const match of hardcodedMatches) {
    if (!match[1].includes('${')) allTexts.add(match[1]);
}

const uniqueTexts = Array.from(allTexts).filter(t => t.trim() !== '');
console.log(`Textos únicos extraídos: ${uniqueTexts.length}`);

// 2. Descargar y mapear
let audioMap = {};
if (fs.existsSync(MAP_FILE)) {
    audioMap = JSON.parse(fs.readFileSync(MAP_FILE, 'utf-8'));
}

function getHash(text) {
    return crypto.createHash('md5').update(text).digest('hex');
}

let downloaded = 0;
let errors = 0;

function downloadAudio(text) {
    return new Promise((resolve, reject) => {
        const hash = getHash(text);
        const filename = `${hash}.mp3`;
        const filepath = path.join(AUDIO_DIR, filename);
        
        audioMap[text] = filename;
        
        if (fs.existsSync(filepath)) {
            downloaded++;
            return resolve(); // Ya existe
        }
        
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=${encodeURIComponent(text)}`;
        
        https.get(url, (response) => {
            if (response.statusCode === 200) {
                const file = fs.createWriteStream(filepath);
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    downloaded++;
                    console.log(`[${downloaded}/${uniqueTexts.length}] Descargado: ${text}`);
                    resolve();
                });
            } else if (response.statusCode === 302 || response.statusCode === 301) {
                https.get(response.headers.location, (res2) => {
                     const file = fs.createWriteStream(filepath);
                     res2.pipe(file);
                     file.on('finish', () => {
                         file.close();
                         downloaded++;
                         console.log(`[${downloaded}/${uniqueTexts.length}] Descargado (redirect): ${text}`);
                         resolve();
                     });
                }).on('error', reject);
            } else {
                reject(new Error(`Status ${response.statusCode} para texto: ${text}`));
            }
        }).on('error', reject);
    });
}

async function start() {
    for (let i = 0; i < uniqueTexts.length; i++) {
        try {
            await downloadAudio(uniqueTexts[i]);
            await new Promise(r => setTimeout(r, 200)); 
        } catch (err) {
            console.error(`Error descargando audio para "${uniqueTexts[i]}":`, err.message);
            errors++;
        }
    }
    
    fs.writeFileSync(MAP_FILE, JSON.stringify(audioMap, null, 2));
    console.log(`\nProceso finalizado. Audios totales: ${downloaded}. Errores: ${errors}. Mapa actualizado en ${MAP_FILE}.`);
}

start();
