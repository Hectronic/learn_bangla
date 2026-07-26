# 🔤 Módulo del Alfabeto Bengalí

El alfabeto bengalí es un sistema silábico (*abugida*). Consta de 11 vocales (*Shoroborno*) y 39 consonantes básicas (*Byonjonborno*). Este módulo permite renderizar estas letras y filtrarlas de forma interactiva.

---

## 1. Estructura de Datos (Dataset)

Las letras se representarán en un arreglo de objetos en JavaScript con las siguientes claves requeridas:

```typescript
interface Letter {
  char: string;         // Carácter bengalí original
  name: string;         // Nombre de la letra o transcripción
  sound: string;        // Descripción corta del sonido fonético en español
  example: string;      // Palabra de ejemplo: "Ej: অনেক (onek - mucho)"
  category: 'vowel' | 'consonant'; // Categoría para filtrado
}
```

### Conjunto de Datos Propuesto (Mínimo requerido para calidad):

```javascript
const ALPHABET_DATA = [
    // Vocales (11)
    { char: "অ", name: "An (Corta)", sound: "Sonido: o / aw", example: "Ej: অনেক (onek - mucho)", category: "vowel" },
    { char: "আ", name: "Aa (Larga)", sound: "Sonido: aa", example: "Ej: আম (aam - mango)", category: "vowel" },
    { char: "ই", name: "I (Corta)", sound: "Sonido: i", example: "Ej: ইলিশ (ilish - pescado hilsa)", category: "vowel" },
    { char: "ঈ", name: "Ii (Larga)", sound: "Sonido: i", example: "Ej: ঈদ (iid - celebración Eid)", category: "vowel" },
    { char: "উ", name: "U (Corta)", sound: "Sonido: u", example: "Ej: উট (ut - camello)", category: "vowel" },
    { char: "ঊ", name: "Uu (Larga)", sound: "Sonido: u", example: "Ej: ঊনবিংশ (unobingsho - decimonoveno)", category: "vowel" },
    { char: "ঋ", name: "Rri", sound: "Sonido: ri", example: "Ej: ঋষি (rishi - sabio)", category: "vowel" },
    { char: "এ", name: "E", sound: "Sonido: e / ae", example: "Ej: এক (ek - uno)", category: "vowel" },
    { char: "ঐ", name: "Oi", sound: "Sonido: oy", example: "Ej: ঐক্য (oikko - unidad)", category: "vowel" },
    { char: "ও", name: "O", sound: "Sonido: o", example: "Ej: ওজন (ojon - peso)", category: "vowel" },
    { char: "ঔ", name: "Ou", sound: "Sonido: ow", example: "Ej: ঔষধ (oushodh - medicina)", category: "vowel" },

    // Consonantes principales (Selección representativa de las 39)
    { char: "ক", name: "Ko", sound: "Sonido: k (sordo)", example: "Ej: কলম (kolom - bolígrafo)", category: "consonant" },
    { char: "খ", name: "Kho", sound: "Sonido: k aspirada", example: "Ej: খাবার (khabar - comida)", category: "consonant" },
    { char: "গ", name: "Go", sound: "Sonido: g suave", example: "Ej: গান (gan - canción)", category: "consonant" },
    { char: "ঘ", name: "Gho", sound: "Sonido: g aspirada", example: "Ej: ঘর (ghor - casa)", category: "consonant" },
    { char: "ঙ", name: "Ngo", sound: "Sonido: ng nasal", example: "Ej: রঙ (rong - color)", category: "consonant" },
    { char: "চ", name: "Cho", sound: "Sonido: ch", example: "Ej: চোখ (chokh - ojo)", category: "consonant" },
    { char: "ছ", name: "Chho", sound: "Sonido: ch aspirada", example: "Ej: ছবি (chhobi - imagen)", category: "consonant" },
    { char: "জ", name: "Jo", sound: "Sonido: j inglesa / y", example: "Ej: জল (jol - agua)", category: "consonant" },
    { char: "ঝ", name: "Jho", sound: "Sonido: j aspirada", example: "Ej: ঝড় (jhor - tormenta)", category: "consonant" },
    { char: "ট", name: "To (Retrofleja)", sound: "Sonido: t (lengua arriba)", example: "Ej: টাকা (taka - moneda)", category: "consonant" },
    { char: "ঠ", name: "Tho (Ret.)", sound: "Sonido: t aspirada (lengua arriba)", example: "Ej: ঠিক (thik - correcto)", category: "consonant" },
    { char: "ড", name: "Do (Ret.)", sound: "Sonido: d (lengua arriba)", example: "Ej: ডাব (dab - coco verde)", category: "consonant" },
    { char: "ঢ", name: "Dho (Ret.)", sound: "Sonido: d aspirada", example: "Ej: ঢাকনা (dhakna - tapa)", category: "consonant" },
    { char: "ত", name: "To (Dental)", sound: "Sonido: t dental (como español)", example: "Ej: তুমি (tumi - tú)", category: "consonant" },
    { char: "থ", name: "Tho (Dental)", sound: "Sonido: th aspirada", example: "Ej: থালা (thola - plato)", category: "consonant" },
    { char: "দ", name: "Do (Dental)", sound: "Sonido: d dental (como español)", example: "Ej: দেশ (desh - país)", category: "consonant" },
    { char: "ধ", name: "Dho (Dental)", sound: "Sonido: d aspirada dental", example: "Ej: ধান (dhan - arrozal)", category: "consonant" },
    { char: "ন", name: "No", sound: "Sonido: n", example: "Ej: নাম (nam - nombre)", category: "consonant" },
    { char: "প", name: "Po", sound: "Sonido: p", example: "Ej: পাতা (pata - hoja)", category: "consonant" },
    { char: "ফ", name: "Pho / Fo", sound: "Sonido: ph / f", example: "Ej: ফুল (phul - flor)", category: "consonant" },
    { char: "ব", name: "Bo", sound: "Sonido: b", example: "Ej: বন্ধু (bondhu - amigo)", category: "consonant" },
    { char: "ভ", name: "Bho", sound: "Sonido: b aspirada / v", example: "Ej: ভাত (bhaat - arroz cocido)", category: "consonant" },
    { char: "ম", name: "Mo", sound: "Sonido: m", example: "Ej: মা (ma - madre)", category: "consonant" },
    { char: "র", name: "Ro", sound: "Sonido: r suave", example: "Ej: রাত (rat - noche)", category: "consonant" },
    { char: "ল", name: "Lo", sound: "Sonido: l", example: "Ej: লাল (lal - rojo)", category: "consonant" },
    { char: "শ", name: "Sho", sound: "Sonido: sh inglesa", example: "Ej: শাপলা (shapla - lirio de agua)", category: "consonant" }
];
```

---

## 2. Lógica de Renderizado y Filtrado

### Comportamiento Requerido:
1.  **Función `filterAlphabet(categoryType)`:**
    - Al hacer clic en los botones del submenú del alfabeto (ej. *Vocales* o *Consonantes*), se debe aplicar la clase `active` al botón pulsado y quitársela a los demás.
    - Se filtrará el array `ALPHABET_DATA` quedándose únicamente con los objetos que tengan la propiedad `category` correspondiente a `vowel` o `consonant`.
    - Se limpiará el contenedor `#alphabet-container` y se generará una tarjeta por cada elemento filtrado.

2.  **Generación de la Tarjeta:**
    - Por cada letra, se creará un elemento con la estructura DOM requerida por `style.css` (véase sección 1).
    - Para maximizar la compatibilidad, la inyección del DOM se puede hacer usando plantillas de cadena literales de manera segura.

### Código de Renderizado Detallado:
```javascript
function filterAlphabet(category) {
    // 1. Actualizar los botones subnav
    const subnavBtns = document.querySelectorAll('#alfabeto .subnav-btn');
    subnavBtns.forEach(btn => {
        btn.classList.remove('active');
        if (category === 'vowels' && btn.getAttribute('onclick').includes('vowels')) {
            btn.classList.add('active');
        } else if (category === 'consonants' && btn.getAttribute('onclick').includes('consonants')) {
            btn.classList.add('active');
        }
    });

    const container = document.getElementById('alphabet-container');
    if (!container) return;
    container.innerHTML = '';

    // Mapeo de categoría interna
    const targetCat = category === 'vowels' ? 'vowel' : 'consonant';

    // 2. Filtrar
    const filtered = ALPHABET_DATA.filter(item => item.category === targetCat);

    // 3. Renderizar con botón de reproducción de audio local (Local Audio Playback) y enlace de práctica
    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'alphabet-card';
        card.innerHTML = `
            <div class="letter-main">
                ${item.char}
                <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${item.char}', event)">🔊</button>
            </div>
            <div class="letter-name">${item.name}</div>
            <div class="letter-sound">${item.sound}</div>
            <div class="letter-example">${item.example}</div>
            <a href="#" class="letter-vocab-link" onclick="practiceLetterWords('${item.char}', event)">🔎 Practicar letra</a>
        `;
        container.appendChild(card);
    });
}
```

---

## 3. Práctica de Letra Individual y Destaque de Sonido (Otra Pantalla)

Para lograr un aprendizaje interactivo de nivel premium, se habilita una segunda pantalla dedicada (`#alphabet-practice-screen`) dentro de la sección de alfabeto que se activa al hacer clic en `"🔎 Practicar letra"`:

### 1. Cabecera Detallada de Letra:
- Se muestra la letra elegida en un tamaño gigante (`5.5rem`), acompañada de su nombre fonético completo, su descripción acústica/sonido, y un botón de audio de gran tamaño para reproducir su pronunciación aislada.

### 2. Cuadrícula de Palabras con Sonido Destacado:
- Se buscan de manera reactiva todas las palabras del vocabulario (`VOCAB_DATA`) que contienen dicha letra.
- Cada palabra se muestra en tarjetas estáticas unificadas de triple dato (`.practice-word-card`):
  1.  **Bengalí Destacado (`highlightBengaliLetter`):** Se destaca en amarillo la letra estudiada en su posición exacta en la palabra (con su correspondiente vocal diacrítica o *Kar* si es una consonante, o uniendo la consonante correspondiente si es una vocal diacrítica).
  2.  **Sonido Pronunciado Destacado (`highlightPhoneticSound`):** Mediante un mapeo fonético asíncrono, se busca el sonido equivalente del carácter bengalí en la pronunciación latina (ej. el sonido `"ka"` de `"Taka"` para la consonante `ক`, o `"Ta"` y `"ka"` para la vocal `আ` / `া`), y se destaca con la clase CSS `.highlight-sound` (borde verde de acento).
  3.  **Significado en Español:** Para conectar el sonido y la escritura con el significado útil en situaciones de la vida real.
