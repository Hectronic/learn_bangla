const fs = require('fs');
const https = require('https');
const path = require('path');

const texts = JSON.parse(fs.readFileSync('texts_to_generate.json', 'utf-8'));
const audioDir = path.join(__dirname, 'audios');

if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir);
}

const audioMap = {};
let downloaded = 0;

function downloadAudio(text, index) {
    return new Promise((resolve, reject) => {
        const filename = `${index}.mp3`;
        const filepath = path.join(audioDir, filename);
        
        // Save mapping
        audioMap[text] = filename;
        
        if (fs.existsSync(filepath)) {
            downloaded++;
            return resolve(); // Already downloaded
        }
        
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=${encodeURIComponent(text)}`;
        
        https.get(url, (response) => {
            if (response.statusCode === 200) {
                const file = fs.createWriteStream(filepath);
                response.pipe(file);
                file.on('finish', () => {
                    file.close();
                    downloaded++;
                    console.log(`Downloaded ${downloaded}/${texts.length}: ${filename} for text: ${text}`);
                    resolve();
                });
            } else if (response.statusCode === 302 || response.statusCode === 301) {
                // handle redirect if any
                https.get(response.headers.location, (res2) => {
                     const file = fs.createWriteStream(filepath);
                     res2.pipe(file);
                     file.on('finish', () => {
                         file.close();
                         downloaded++;
                         console.log(`Downloaded ${downloaded}/${texts.length}: ${filename} for text: ${text} (redirect)`);
                         resolve();
                     });
                }).on('error', reject);
            } else {
                reject(new Error(`Failed to download audio for ${text}. Status code: ${response.statusCode}`));
            }
        }).on('error', reject);
    });
}

async function start() {
    for (let i = 0; i < texts.length; i++) {
        try {
            await downloadAudio(texts[i], i);
            // wait a bit to avoid rate limiting
            await new Promise(r => setTimeout(r, 200)); 
        } catch (err) {
            console.error(`Error on index ${i} (${texts[i]}):`, err);
        }
    }
    
    fs.writeFileSync(path.join(__dirname, 'data', 'audio_map.json'), JSON.stringify(audioMap, null, 2));
    console.log('All downloads finished. data/audio_map.json generated.');
}

start();
