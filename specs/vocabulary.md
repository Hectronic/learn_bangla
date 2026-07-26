# 🎴 Módulo de Vocabulario y Reconocimiento de Palabras por Zonas

Este módulo se ha diseñado para permitir un aprendizaje rápido de palabras y frases útiles organizadas por "Zonas de la vida real" (Supermercado, Bazar, Calle, Taxi/Transporte) y un sistema simplificado de reconocimiento de palabras a través de un juego interactivo.

---

## 1. Categorías de Vocabulario y Frases por "Zonas"

El diccionario de datos se expandirá para incluir no solo vocabulario básico, sino también frases cortas de supervivencia que se usan específicamente en diferentes ubicaciones físicas o "Zonas".

```typescript
interface VocabItem {
  category: 'saludos' | 'numeros' | 'supermercado' | 'bazar' | 'calle' | 'transporte' | 'restaurante' | 'hotel' | 'aeropuerto' | 'urgencias';
  bangla: string;         // Escritura original bengalí
  pronunciation: string;  // Pronunciación fonética sugerida
  spanish: string;        // Significado o frase equivalente en español
}
```

### Dataset Expandido por Zonas:

```javascript
const VOCAB_DATA = [
    // Saludos y Cortesía
    { category: "saludos", bangla: "আসসালামু আলাইকুম", pronunciation: "Assalamu Alaikum", spanish: "Hola / Saludo de paz" },
    { category: "saludos", bangla: "ধন্যবাদ", pronunciation: "Dhonnobad", spanish: "Gracias" },
    { category: "saludos", bangla: "স্বাগতম", pronunciation: "Shagotom", spanish: "Bienvenido" },
    { category: "saludos", bangla: "ভালো আছি", pronunciation: "Bhalo achi", spanish: "Estoy bien" },

    // Números básicos
    { category: "numeros", bangla: "এক", pronunciation: "Ek", spanish: "Uno (1)" },
    { category: "numeros", bangla: "দুই", pronunciation: "Dui", spanish: "Dos (2)" },
    { category: "numeros", bangla: "তিন", pronunciation: "Tin", spanish: "Tres (3)" },
    { category: "numeros", bangla: "পাঁচ", pronunciation: "Pach", spanish: "Cinco (5)" },
    { category: "numeros", bangla: "দশ", pronunciation: "Dosh", spanish: "Diez (10)" },
    { category: "numeros", bangla: "একশো", pronunciation: "Eksho", spanish: "Cien (100)" },

    // Zona: Súper (Supermercado moderno)
    { category: "supermercado", bangla: "টলি", pronunciation: "Toli", spanish: "Carrito de compra" },
    { category: "supermercado", bangla: "রসিদ", pronunciation: "Roshid", spanish: "Recibo / Factura" },
    { category: "supermercado", bangla: "প্যাকেট", pronunciation: "Paket", spanish: "Paquete / Bolsa" },
    { category: "supermercado", bangla: "ক্রেডিট কার্ড নেবেন?", pronunciation: "Credit card neben?", spanish: "¿Aceptan tarjeta de crédito?" },
    { category: "supermercado", bangla: "তেল কোথায় পাবো?", pronunciation: "Tel kothay pabo?", spanish: "¿Dónde puedo encontrar aceite?" },
    { category: "supermercado", bangla: "দুধের দাম কত?", pronunciation: "Dudher dam koto?", spanish: "¿Cuál es el precio de la leche?" },
    { category: "supermercado", bangla: "সবচেয়ে ভালো চাল", pronunciation: "Shobcheye bhalo chal", spanish: "El arroz de mejor calidad" },

    // Zona: Bazar (Mercado tradicional abierto)
    { category: "bazar", bangla: "বাজার", pronunciation: "Bazar", spanish: "Mercado / Bazar" },
    { category: "bazar", bangla: "তাজা মাছ", pronunciation: "Taja maachh", spanish: "Pescado fresco" },
    { category: "bazar", bangla: "দাম বেশি", pronunciation: "Dam beshi", spanish: "Es muy caro" },
    { category: "bazar", bangla: "কিছু কম রাখুন", pronunciation: "Kichhu kom rakhun", spanish: "Rebájame un poco (regateo)" },
    { category: "bazar", bangla: "এক কেজি দিন", pronunciation: "Ek keji din", spanish: "Déme un kilo" },
    { category: "bazar", bangla: "শাকসবজি", pronunciation: "Shak-shobji", spanish: "Verduras / Hortalizas" },
    { category: "bazar", bangla: "খাঁটি মধু", pronunciation: "Khati modhu", spanish: "Miel pura" },

    // Zona: En la Calle (Navegación y supervivencia peatonal)
    { category: "calle", bangla: "রাস্তা", pronunciation: "Rasta", spanish: "Calle / Camino" },
    { category: "calle", bangla: "পুলিশ স্টেশন কোথায়?", pronunciation: "Police station kothay?", spanish: "¿Dónde está la comisaría?" },
    { category: "calle", bangla: "ডানে যান", pronunciation: "Dane jan", spanish: "Vaya a la derecha" },
    { category: "calle", bangla: "বামে যান", pronunciation: "Bame jan", spanish: "Vaya a la izquierda" },
    { category: "calle", bangla: "সোজা যান", pronunciation: "Shoja jan", spanish: "Vaya recto" },
    { category: "calle", bangla: "আমি হারিয়ে গেছি", pronunciation: "Ami hariye gechi", spanish: "Me he perdido" },
    { category: "calle", bangla: "সাহায্য করুন!", pronunciation: "Sahajjo korun!", spanish: "¡Ayúdeme!" },

    // Zona: En el Taxi / Rickshaw (Transporte urbano)
    { category: "transporte", bangla: "থামুন", pronunciation: "Thamun", spanish: "Deténgase / Pare" },
    { category: "transporte", bangla: "এখানে নামবো", pronunciation: "Ekhane nambo", spanish: "Me bajo aquí" },
    { category: "transporte", bangla: "তাড়াতাড়ি চলুন", pronunciation: "Taratari cholun", spanish: "Vaya rápido, por favor" },
    { category: "transporte", bangla: "আস্তে চলুন", pronunciation: "Ashte cholun", spanish: "Vaya despacio" },
    { category: "transporte", bangla: "মিটার অন করুন", pronunciation: "Meter on korun", spanish: "Encienda el taxímetro" },
    { category: "transporte", bangla: "সোনারগাঁও হোটেল চলো", pronunciation: "Sonargaon Hotel cholo", spanish: "Vamos al Hotel Sonargaon" },
    { category: "transporte", bangla: "বাকি টাকা রাখুন", pronunciation: "Baki taka rakhun", spanish: "Quédese con el cambio" },

    // NUEVA Zona: En el Restaurante
    { category: "restaurante", bangla: "মেনু কার্ড দিন", pronunciation: "Menu card din", spanish: "Déme el menú" },
    { category: "restaurante", bangla: "খাবার", pronunciation: "Khabar", spanish: "Comida / Alimento" },
    { category: "restaurante", bangla: "ভাত", pronunciation: "Bhaat", spanish: "Arroz" },
    { category: "restaurante", bangla: "মসলাদার", pronunciation: "Moshladar", spanish: "Picante / Condimentado" },
    { category: "restaurante", bangla: "ঝাল ছাড়া", pronunciation: "Jhal chhara", spanish: "Sin picante" },
    { category: "restaurante", bangla: "বিল দিন", pronunciation: "Bill din", spanish: "La cuenta, por favor" },

    // NUEVA Zona: En el Hotel
    { category: "hotel", bangla: "হোটেল", pronunciation: "Hotel", spanish: "Hotel" },
    { category: "hotel", bangla: "চাবি", pronunciation: "Chabi", spanish: "Llave" },
    { category: "hotel", bangla: "এসি কাজ করছে না", pronunciation: "AC kaj korche na", spanish: "El aire acondicionado no funciona" },
    { category: "hotel", bangla: "ওয়াইফাই পাসওয়ার্ড কী?", pronunciation: "Wifi password ki?", spanish: "¿Contraseña del wifi?" },

    // NUEVA Zona: En el Aeropuerto
    { category: "aeropuerto", bangla: "পাসপোর্ট", pronunciation: "Passport", spanish: "Pasaporte" },
    { category: "aeropuerto", bangla: "লাগেজ / মালপত্র", pronunciation: "Lagej / Malpotro", spanish: "Equipaje / Maletas" },
    { category: "aeropuerto", bangla: "বোর্ডিং পাস", pronunciation: "Boarding pass", spanish: "Tarjeta de embarque" },

    // NUEVA Zona: Emergencias y Salud
    { category: "urgencias", bangla: "সাহায্য!", pronunciation: "Sahajjo!", spanish: "¡Ayuda! / ¡Socorro!" },
    { category: "urgencias", bangla: "হাসপাতাল", pronunciation: "Hashpatal", spanish: "Hospital" },
    { category: "urgencias", bangla: "আমি অসুস্থ", pronunciation: "Ami oshustho", spanish: "Estoy enfermo" }
];
```

---

## 1.5 Renderizado y Comportamiento de Flashcards 3D (Estudio)

Cuando el usuario está en el modo "Tarjetas de Memorización" (Estudio), las tarjetas se renderizan con un comportamiento interactivo mejorado:

### 1. Comportamiento de Giro y Audio Automático:
Al hacer clic en cualquier parte de la tarjeta `.vocab-card` (excepto en el botón de audio manual `🔊` para evitar llamadas redundantes):
- Se alternará la clase `.flipped` en la tarjeta para iniciar la transición CSS de giro en 3D.
- **Se activará automáticamente la reproducción de su audio local (Local Audio Playback)** para escuchar la palabra en bengalí. Esto mejora la fijación auditiva al momento de descubrir el significado.

### 2. Layout de la Cara Girada (Atrás / Back Face):
La cara trasera (`.card-face.back`) debe mostrar de manera completa el significado, la transliteración y la escritura bengalí para reforzar el reconocimiento visual del script mientras se asimila la traducción.

#### Estructura del HTML Inyectado de la Tarjeta:
```html
<div class="vocab-card-wrapper">
    <div class="vocab-card" onclick="toggleVocabCard(this, '${item.bangla}', event)">
        <div class="card-face front">
            <div class="vocab-bangla">
                ${item.bangla}
                <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${item.bangla}', event)">🔊</button>
            </div>
            <div class="tap-hint">Toca para voltear</div>
        </div>
        <div class="card-face back">
            <div class="vocab-bangla-back">${item.bangla}</div>
            <h4>${item.pronunciation}</h4>
            <p>${item.spanish}</p>
        </div>
    </div>
</div>
```

---

## 1.7 Buscador Inteligente de Vocabulario (Tiempo Real)

Para facilitar una búsqueda rápida e inteligente de palabras y frases por "zonas" o globales, se implementa una barra de búsqueda instantánea.

### 1. Requerimientos de Interfaz:
- Se añade un contenedor de búsqueda `#vocab-search-bar-container` arriba de los botones de categoría de vocabulario.
- Contiene un elemento `<input type="text" id="vocab-search-input">` con un marcador de posición descriptivo y un botón para borrar la búsqueda `✕` (`#btn-clear-search`).
- **Visibilidad Condicionada:** La barra de búsqueda sólo será visible cuando el usuario esté en el modo de **"Tarjetas de Memorización" (Estudio)**. Se ocultará de forma automática en el modo de **"Reconocimiento de Palabras" (Práctica)** para evitar confusión y trampas visuales durante el juego.

### 2. Comportamiento y Algoritmo de Búsqueda:
- Al escribir en el buscador (`oninput` de JS):
  - Si el input **no está vacío**:
    - Se muestra el botón `✕` para permitir limpiar rápidamente el texto.
    - Se realiza una búsqueda **global** (ignorando mayúsculas y minúsculas) que compara el texto buscado contra tres campos de cada palabra en `VOCAB_DATA`: `bangla`, `pronunciation` y `spanish`.
    - Se desactivan visualmente los estados activos de los botones de categoría/zona, indicando que el filtro actual es la búsqueda general.
    - Se limpia el contenedor `#vocab-container` y se inyectan únicamente las tarjetas que contengan coincidencia.
    - Si **no se encuentran resultados**, se muestra un mensaje hermoso y amigable que indique "No se encontraron resultados" junto con un emoji triste y un botón para restablecer.
  - Si el input **está vacío**:
    - Se oculta el botón `✕`.
    - Se restablece la vista, cargando de nuevo el filtrado normal de la categoría/zona que estaba previamente seleccionada.

---

## 1.8 Enlace de Ejemplo a Conversaciones (Navegación Interactiva)

Para conectar el vocabulario teórico con diálogos prácticos de la vida real, se implementa una conexión inteligente entre tarjetas de vocabulario y el simulador de conversaciones.

### 1. Comportamiento y Algoritmo de Enlace:
- Al renderizar cada tarjeta de vocabulario (`createVocabCardElement(item)`), el motor analiza de manera reactiva si la palabra bengalí actual (`item.bangla`) se utiliza en alguna de las conversaciones de `CONVERSATIONS_DATA`.
- **Detección de Coincidencias:** Una conversación se considera coincidente si la palabra bengalí aparece como subcadena de cualquiera de las frases del diálogo o de las opciones interactivas ramificadas (`choices`).
- **Renderizado Condicional:** 
  - Si **se encuentra al menos una conversación coincidente**, se renderiza un enlace en la parte inferior de la cara trasera de la tarjeta (`.card-face.back`):
    `<a href="#" class="vocab-conv-link" onclick="viewConversationsForWord('${item.bangla}', event)">💬 Ver en conversaciones</a>`
  - Si **no se encuentran coincidencias**, el enlace no se renderiza para evitar interacciones rotas.

### 2. Navegación al Hacer Clic (`viewConversationsForWord`):
- Cuando el usuario hace clic en el enlace "💬 Ver en conversaciones":
  1. Se detiene la propagación del evento (`event.stopPropagation()`) para evitar que la tarjeta realice el efecto de giro en 3D de vuelta al frente.
  2. Se ejecuta una búsqueda global para identificar todas las conversaciones de `CONVERSATIONS_DATA` que contienen la palabra.
  3. Si existen coincidencias, se toma la **primera conversación encontrada**.
  4. Se calcula el índice de dicha conversación en el arreglo global.
  5. Se cambia dinámicamente de pestaña navegando a la sección de conversaciones (`switchTab('conversaciones')`).
  6. Se inicia la conversación correspondiente llamando a `selectConversation(targetIndex)`. Esto lleva al usuario directamente a la pantalla de introducción del chat específico, listo para presionar el botón "Comenzar Conversación".

---

## 2. Lógica de Reconocimiento de Palabras (Práctica Dinámica Avanzada)

Para aprender de la forma más rápida y didáctica, los usuarios podrán alternar entre la vista de **Estudio de Tarjetas** y el **Juego de Reconocimiento**, el cual ahora cuenta con múltiples tipos de ejercicios interactivos, reproducción de audio local (Local Audio Playback) con autoplay, y control de transliteración.

### Tipos de Ejercicios Soportados:
1. **Bengalí a Español (`bn-es`):** Se muestra la palabra en bengalí y el usuario debe elegir la traducción correcta al español de entre 3 o 4 opciones. El sonido de la palabra se reproduce automáticamente (autoplay).
2. **Español a Bengalí (`es-bn`):** Se muestra la palabra en español y el usuario debe elegir la palabra correspondiente en caracteres bengalíes de entre 3 o 4 opciones. El sonido de la palabra correcta bengalí se reproduce al cargar para asociar audio y script.
3. **Escucha a Español (`audio-es`):** Se muestra un botón de altavoz gigante `🔊 Escuchar` (ocultando temporalmente el bengalí escrito hasta responder) y el usuario debe elegir la traducción correcta al español de entre 3 o 4 opciones. El audio se reproduce automáticamente (autoplay) al cargar la pregunta.

### Control de Transliteración (Alfabeto Latino):
Para permitir un aprendizaje adaptable, se inyecta un interruptor (checkbox / toggle switch) estético arriba del panel del juego:
- **`[ ] Mostrar transliteración (Latino)`**:
  - Si está activado: Muestra la pista fonética (transliteración al alfabeto latino, ej: "Taja maachh") debajo de la palabra.
  - Si está desactivado: Oculta por completo la pista fonética para desafiar al usuario a leer caracteres bengalíes o reconocer la palabra únicamente de oído.
- **Persistencia de preferencia:** La elección del usuario se almacena de inmediato en `userProgress` / `localStorage` para recordar su modo preferido en futuras sesiones.

### HTML de la sección de Práctica (Inyección de Estructura Actualizada):
```html
<div class="practice-container">
    <div class="practice-header">
        <div class="score-display">Puntuación: <span id="practice-score">0</span> / <span id="practice-total">0</span></div>
        <button class="btn btn-outline btn-sm" onclick="restartPractice()">Reiniciar Puntos</button>
    </div>

    <!-- Filtros de Configuración de Práctica -->
    <div class="practice-config-bar">
        <label class="toggle-container">
            <input type="checkbox" id="toggle-transliteration" checked onchange="toggleTransliterationPreference()">
            <span class="toggle-slider"></span>
            <span class="toggle-label">Mostrar transliteración (Latino)</span>
        </label>
    </div>
    
    <div class="practice-quiz-card">
        <!-- Indicador de tipo de ejercicio (ej: "Traduce al español" o "Escucha y traduce") -->
        <div class="quiz-exercise-type-badge" id="quiz-exercise-type">Traduce al español</div>

        <!-- Pregunta: Palabra, Frase o Altavoz Gigante -->
        <div class="quiz-question-container">
            <div class="quiz-question-bengali" id="quiz-question-word">তাজা মাছ</div>
            <button class="audio-btn-large" id="quiz-autoplay-btn" onclick="playCurrentQuizAudio()">🔊</button>
        </div>
        
        <!-- Pista de pronunciación (conmutable) -->
        <div class="quiz-hint-pronunciation" id="quiz-question-hint">Pista: Taja maachh</div>
        
        <!-- Opciones de Respuesta (3 o 4 opciones) -->
        <div class="quiz-options-list" id="quiz-options-container">
            <!-- Botones inyectados dinámicamente -->
        </div>
    </div>
    
    <button class="btn btn-primary" id="btn-next-quiz" onclick="loadNextQuizWord()" style="display: none; margin: 1.5rem auto 0 auto;">Siguiente palabra ➜</button>
</div>
```

### Algoritmo JS para generación de preguntas y tipos de ejercicios:
```javascript
let practiceScore = 0;
let practiceTotal = 0;
let currentCorrectItem = null;
let currentExerciseType = 'bn-es'; // 'bn-es' | 'es-bn' | 'audio-es'
let showTransliteration = true;

function toggleTransliterationPreference() {
    const checkbox = document.getElementById('toggle-transliteration');
    if (checkbox) {
        showTransliteration = checkbox.checked;
        userProgress.showTransliteration = showTransliteration;
        saveProgress();
        
        // Actualizar visibilidad en tiempo real en la pantalla
        updateTransliterationVisibility();
    }
}

function updateTransliterationVisibility() {
    const qHint = document.getElementById('quiz-question-hint');
    if (qHint) {
        if (showTransliteration && currentExerciseType !== 'es-bn') {
            qHint.style.display = 'block';
        } else {
            qHint.style.display = 'none';
        }
    }
}

function loadNextQuizWord() {
    // Ocultar botón Siguiente hasta responder
    document.getElementById('btn-next-quiz').style.display = 'none';
    
    // Obtener un elemento aleatorio del conjunto actual de vocabulario
    const activeCategory = currentVocabCategory; // ej: 'supermercado' o 'bazar'
    let candidates = VOCAB_DATA.filter(item => item.category === activeCategory);
    
    if (candidates.length === 0) {
        candidates = [...VOCAB_DATA];
    }
    
    // Elegir la palabra correcta
    const correctItem = candidates[Math.floor(Math.random() * candidates.length)];
    currentCorrectItem = correctItem;
    
    // Decidir aleatoriamente el tipo de ejercicio
    const types = ['bn-es', 'es-bn', 'audio-es'];
    currentExerciseType = types[Math.floor(Math.random() * types.length)];

    // Generar distractores incorrectos
    const distractors = VOCAB_DATA
        .filter(item => item.bangla !== correctItem.bangla && item.category === activeCategory)
        .sort(() => 0.5 - Math.random());
    
    // Si no hay suficientes distractores en la categoría, completar con el resto de vocabulario
    if (distractors.length < 3) {
        const extraDistractors = VOCAB_DATA
            .filter(item => item.bangla !== correctItem.bangla && item.category !== activeCategory)
            .sort(() => 0.5 - Math.random());
        distractors.push(...extraDistractors);
    }
    
    const elementsToTake = distractors.slice(0, 3); // Garantiza 3 incorrectas + 1 correcta = 4 opciones
    const options = [correctItem, ...elementsToTake].sort(() => 0.5 - Math.random());
    
    const qTypeBadge = document.getElementById('quiz-exercise-type');
    const qWord = document.getElementById('quiz-question-word');
    const qHint = document.getElementById('quiz-question-hint');
    const optionsContainer = document.getElementById('quiz-options-container');
    const playBtn = document.getElementById('quiz-autoplay-btn');

    // Configurar interfaz según el tipo de ejercicio
    if (currentExerciseType === 'bn-es') {
        qTypeBadge.textContent = "Traduce al español";
        qWord.textContent = correctItem.bangla;
        qWord.style.display = "block";
        if (playBtn) playBtn.style.display = "inline-block";
        qHint.textContent = `Pista: "${correctItem.pronunciation}"`;
        
        // Autoplay del sonido
        playBengaliAudio(correctItem.bangla);
    } 
    else if (currentExerciseType === 'es-bn') {
        qTypeBadge.textContent = "Selecciona la traducción bengalí";
        qWord.textContent = correctItem.spanish;
        qWord.style.display = "block";
        if (playBtn) playBtn.style.display = "inline-block"; // Permite escuchar de todos modos
        qHint.textContent = ""; // Sin pista de transliteración directa para no revelar el bengalí
        
        // Autoplay de la pronunciación para asociar con la opción correcta
        playBengaliAudio(correctItem.bangla);
    } 
    else if (currentExerciseType === 'audio-es') {
        qTypeBadge.textContent = "Escucha y traduce al español";
        qWord.textContent = "🔊 Escuchando...";
        qWord.style.display = "block";
        if (playBtn) playBtn.style.display = "inline-block";
        qHint.textContent = `Pista fonética: "${correctItem.pronunciation}"`;
        
        // Autoplay obligado
        playBengaliAudio(correctItem.bangla);
    }

    // Aplicar la visibilidad de transliteración configurada
    updateTransliterationVisibility();
    
    // Renderizar las opciones
    optionsContainer.innerHTML = '';
    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        
        if (currentExerciseType === 'es-bn') {
            // El usuario debe elegir la palabra en bengalí
            btn.innerHTML = `<span class="option-bangla-text">${option.bangla}</span>`;
        } else {
            // El usuario debe elegir el significado en español
            btn.textContent = option.spanish;
        }
        
        btn.onclick = () => checkQuizAnswer(btn, option.bangla === correctItem.bangla);
        optionsContainer.appendChild(btn);
    });
}

function checkQuizAnswer(selectedBtn, isCorrect) {
    const buttons = document.querySelectorAll('.quiz-option-btn');
    buttons.forEach(btn => btn.disabled = true);
    
    practiceTotal++;
    
    // Si era auditivo, revelamos el bengalí original de la pregunta al responder
    if (currentExerciseType === 'audio-es') {
        const qWord = document.getElementById('quiz-question-word');
        if (qWord) qWord.textContent = currentCorrectItem.bangla;
    }
    
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        practiceScore++;
    } else {
        selectedBtn.classList.add('incorrect');
        // Mostrar la opción correcta
        buttons.forEach(btn => {
            if (currentExerciseType === 'es-bn') {
                if (btn.querySelector('.option-bangla-text')?.textContent === currentCorrectItem.bangla) {
                    btn.classList.add('correct');
                }
            } else {
                if (btn.textContent === currentCorrectItem.spanish) {
                    btn.classList.add('correct');
                }
            }
        });
    }
    
    // Actualizar marcadores
    const scoreEl = document.getElementById('practice-score');
    const totalEl = document.getElementById('practice-total');
    if (scoreEl) scoreEl.textContent = practiceScore;
    if (totalEl) totalEl.textContent = practiceTotal;
    
    // Mostrar botón Siguiente
    document.getElementById('btn-next-quiz').style.display = 'block';
}

function playCurrentQuizAudio() {
    if (currentCorrectItem) {
        playBengaliAudio(currentCorrectItem.bangla);
    }
}
```

---

## 3. Estilos Requeridos en `style.css`

Para soportar visualmente el juego de reconocimiento avanzado, el toggle switch y las opciones, se deben verificar o añadir estas clases a `style.css`:

```css
.practice-container {
    max-width: 600px;
    margin: 0 auto;
}
.practice-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}
.score-display {
    font-weight: 600;
    font-size: 1.1rem;
    color: var(--primary-color);
}
.practice-config-bar {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 1.5rem;
    padding: 0.5rem;
    background-color: var(--bg-light);
    border-radius: var(--radius-md);
    border: 1px solid var(--border-color);
}

/* Toggle Switch Estético */
.toggle-container {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--text-main);
    gap: 0.5rem;
    user-select: none;
}
.toggle-container input {
    display: none;
}
.toggle-slider {
    width: 2.5rem;
    height: 1.25rem;
    background-color: #cbd5e1;
    border-radius: 9999px;
    position: relative;
    transition: background-color var(--transition-fast);
}
.toggle-slider::before {
    content: "";
    position: absolute;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background-color: white;
    top: 0.125rem;
    left: 0.125rem;
    transition: transform var(--transition-fast);
}
.toggle-container input:checked + .toggle-slider {
    background-color: var(--primary-color);
}
.toggle-container input:checked + .toggle-slider::before {
    transform: translateX(1.25rem);
}

.practice-quiz-card {
    background: white;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    padding: 2.5rem 2rem;
    text-align: center;
    box-shadow: var(--shadow-md);
    position: relative;
}
.quiz-exercise-type-badge {
    display: inline-block;
    background-color: var(--primary-light);
    color: var(--primary-color);
    font-size: 0.8rem;
    font-weight: 600;
    text-transform: uppercase;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    margin-bottom: 1.5rem;
    letter-spacing: 0.05em;
}
.quiz-question-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 0.5rem;
}
.quiz-question-bengali {
    font-family: 'Hind Siliguri', sans-serif;
    font-size: 2.5rem;
    font-weight: bold;
    color: var(--text-main);
    line-height: 1.2;
}
.audio-btn-large {
    background: var(--primary-light);
    border: none;
    color: var(--primary-color);
    font-size: 1.5rem;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform var(--transition-fast), background-color var(--transition-fast);
    box-shadow: var(--shadow-sm);
}
.audio-btn-large:hover {
    transform: scale(1.1);
    background-color: #006A4E20;
}
.quiz-hint-pronunciation {
    font-size: 1.1rem;
    font-style: italic;
    color: var(--text-muted);
    margin-bottom: 2rem;
    min-height: 1.5rem;
}
.quiz-options-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}
.quiz-option-btn {
    background-color: #f8fafc;
    border: 1px solid var(--border-color);
    padding: 1rem;
    border-radius: var(--radius-md);
    cursor: pointer;
    font-weight: 500;
    font-size: 1rem;
    color: var(--text-main);
    transition: var(--transition-fast);
    text-align: left;
}
.quiz-option-btn:hover:not(:disabled) {
    border-color: var(--primary-color);
    background-color: var(--primary-light);
    color: var(--primary-color);
}
.quiz-option-btn.correct {
    background-color: #e6f4ea !important;
    border-color: #34a853 !important;
    color: #137333 !important;
}
.quiz-option-btn.incorrect {
    background-color: #fce8e6 !important;
    border-color: #ea4335 !important;
    color: #c5221f !important;
}
.option-bangla-text {
    font-family: 'Hind Siliguri', sans-serif;
    font-size: 1.1rem;
    font-weight: bold;
}
```
*Este diseño es extremadamente visual, limpio e intuitivo, logrando cumplir de forma óptima el deseo del usuario de aprender vocabulario de manera sumamente sencilla y estructurado por Zonas.*
