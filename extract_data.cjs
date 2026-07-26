const fs = require('fs');
const path = require('path');

const scriptJs = fs.readFileSync('script.js', 'utf-8');
const courseData = JSON.parse(fs.readFileSync('data/course_data.json', 'utf-8'));
const conversationsData = JSON.parse(fs.readFileSync('data/conversations_data.json', 'utf-8'));

const allTexts = new Set();

// ALPHABET_DATA and VOCAB_DATA
// We can just extract any string that has bengali characters from the file!
// The bengali unicode range is \u0980-\u09FF
const bengaliRegex = /[\u0980-\u09FF]+/g;

// Instead of matching structures, just match ALL bengali strings in all files?
// Wait, we only want those that are passed to playBengaliAudio.
// Some bengali text might be just UI text.
// Let's do it safely: any bengali text that is part of a "bangla": "...", "char": "...", "digits": "...", "bengali": "..."
// Actually, let's just find ALL bengali text fields in the objects.
// If we generate audio for a few extra bengali strings, it's not a big deal.

function extractBengaliStrings(obj) {
    if (typeof obj === 'string') {
        if (bengaliRegex.test(obj)) {
            // filter out html tags if any? Some strings are just text.
            let clean = obj.replace(/<[^>]+>/g, '').trim();
            if (clean && clean.match(/[\u0980-\u09FF]/)) {
                allTexts.add(clean);
            }
        }
    } else if (Array.isArray(obj)) {
        obj.forEach(extractBengaliStrings);
    } else if (typeof obj === 'object' && obj !== null) {
        for (let key in obj) {
            // Keys that we know contain text to speak: 'bangla', 'char', 'bengali', 'audioText', 'digits', 'letter'
            if (['bangla', 'char', 'bengali', 'audioText', 'digits', 'letter'].includes(key)) {
                if (typeof obj[key] === 'string') {
                     let clean = obj[key].replace(/<[^>]+>/g, '').trim();
                     if (clean) allTexts.add(clean);
                }
            } else {
                extractBengaliStrings(obj[key]);
            }
        }
    }
}

// 1. JSON files
extractBengaliStrings(courseData);
extractBengaliStrings(conversationsData);

// 2. We can try to parse ALPHABET_DATA and VOCAB_DATA from script.js 
// by evaluating them. To do that safely, we remove DOM references.
const scriptLines = scriptJs.split('\n');
let insideAlphabet = false;
let alphabetStr = '';
let insideVocab = false;
let vocabStr = '';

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

// 3. Hardcoded in script.js (history section, etc)
const hardcodedMatches = scriptJs.matchAll(/playBengaliAudio\(\s*'([^']+)'/g);
for (const match of hardcodedMatches) {
    allTexts.add(match[1]);
}

const uniqueTexts = Array.from(allTexts).filter(t => t.trim() !== '');
fs.writeFileSync('texts_to_generate.json', JSON.stringify(uniqueTexts, null, 2));
console.log(`Extracted ${uniqueTexts.length} unique texts.`);
