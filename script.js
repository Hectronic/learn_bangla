/* ==========================================================================
   Amar Bangla - Single Page Application Core Engine 🇧🇩
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. DATASETS (ALFABETO, VOCABULARIO Y DIÁLOGOS)
   -------------------------------------------------------------------------- */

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

    // Consonantes básicas más representativas
    { char: "ক", name: "Ko", sound: "Sonido: k", example: "Ej: কলম (kolom - bolígrafo)", category: "consonant" },
    { char: "খ", name: "Kho", sound: "Sonido: k aspirada", example: "Ej: খাবার (khabar - comida)", category: "consonant" },
    { char: "গ", name: "Go", sound: "Sonido: g suave", example: "Ej: গান (gan - canción)", category: "consonant" },
    { char: "ঘ", name: "Gho", sound: "Sonido: g aspirada", example: "Ej: ঘর (ghor - casa)", category: "consonant" },
    { char: "ঙ", name: "Ngo", sound: "Sonido: ng nasal", example: "Ej: রঙ (rong - color)", category: "consonant" },
    { char: "চ", name: "Cho", sound: "Sonido: ch", example: "Ej: চোখ (chokh - ojo)", category: "consonant" },
    { char: "ছ", name: "Chho", sound: "Sonido: ch aspirada", example: "Ej: ছবি (chhobi - imagen)", category: "consonant" },
    { char: "জ", name: "Jo", sound: "Sonido: j / y", example: "Ej: জল (jol - agua)", category: "consonant" },
    { char: "ঝ", name: "Jho", sound: "Sonido: j aspirada", example: "Ej: ঝড় (jhor - tormenta)", category: "consonant" },
    { char: "ট", name: "To (Retrofleja)", sound: "Sonido: t (lengua arriba)", example: "Ej: টাকা (taka - moneda)", category: "consonant" },
    { char: "ঠ", name: "Tho (Ret.)", sound: "Sonido: t aspirada (lengua arriba)", example: "Ej: ঠিক (thik - correcto)", category: "consonant" },
    { char: "ড", name: "Do (Ret.)", sound: "Sonido: d (lengua arriba)", example: "Ej: ডাব (dab - coco verde)", category: "consonant" },
    { char: "ঢ", name: "Dho (Ret.)", sound: "Sonido: d aspirada", example: "Ej: ঢাকনা (dhakna - tapa)", category: "consonant" },
    { char: "ত", name: "To (Dental)", sound: "Sonido: t dental (como español)", example: "Ej: তুমি (tumi - tú)", category: "consonant" },
    { char: "থ", name: "Tho (Dental)", sound: "Sonido: th aspirada", example: "Ej: থালা (thola - plato)", category: "consonant" },
    { char: "দ", name: "Do (Dental)", sound: "Sonido: d dental (como español)", example: "Ej: देश (desh - país)", category: "consonant" },
    { char: "ধ", name: "Dho (Dental)", sound: "Sonido: d aspirada dental", example: "Ej: ধান (dhan - arrozal)", category: "consonant" },
    { char: "ন", name: "No", sound: "Sonido: n", example: "Ej: নাম (nam - nombre)", category: "consonant" },
    { char: "প", name: "Po", sound: "Sonido: p", example: "Ej: পাতা (pata - hoja)", category: "consonant" },
    { char: "ফ", name: "Pho / Fo", sound: "Sonido: ph / f", example: "Ej: ফুল (phul - flor)", category: "consonant" },
    { char: "ব", name: "Bo", sound: "Sonido: b", example: "Ej: বন্ধু (bondhu - amigo)", category: "consonant" },
    { char: "ভ", name: "Bho", sound: "Sonido: b aspirada / v", example: "Ej: ভাত (bhaat - arroz)", category: "consonant" },
    { char: "ম", name: "Mo", sound: "Sonido: m", example: "Ej: মা (ma - madre)", category: "consonant" },
    { char: "র", name: "Ro", sound: "Sonido: r suave", example: "Ej: রাত (rat - noche)", category: "consonant" },
    { char: "ল", name: "Lo", sound: "Sonido: l", example: "Ej: লাল (lal - rojo)", category: "consonant" },
    { char: "শ", name: "Sho", sound: "Sonido: sh inglesa", example: "Ej: শাপলা (shapla - lirio de agua)", category: "consonant" }
];

const VOCAB_DATA = [
    // Saludos y Cortesía
    { category: "saludos", bangla: "আসসালামু আলাইকুম", pronunciation: "Assalamu Alaikum", spanish: "Hola / Saludo de paz" },
    { category: "saludos", bangla: "নমস্কার", pronunciation: "Nomoshkar", spanish: "Hola (comunidad hindú)" },
    { category: "saludos", bangla: "শুভ সকাল", pronunciation: "Shuvo shokal", spanish: "Buenos días" },
    { category: "saludos", bangla: "शुभ রাত্রি", pronunciation: "Shuvo ratri", spanish: "Buenas noches" },
    { category: "saludos", bangla: "ধন্যবাদ", pronunciation: "Dhonnobad", spanish: "Gracias" },
    { category: "saludos", bangla: "স্বাগতম", pronunciation: "Shagotom", spanish: "Bienvenido" },
    { category: "saludos", bangla: "বিদায়", pronunciation: "Biday", spanish: "Adiós" },
    { category: "saludos", bangla: "কেমন আছেন?", pronunciation: "Kemon achen?", spanish: "¿Cómo está usted?" },
    { category: "saludos", bangla: "ভালো আছি", pronunciation: "Bhalo achi", spanish: "Estoy bien" },

    // Números
    { category: "numeros", bangla: "এক", pronunciation: "Ek", spanish: "Uno (1)" },
    { category: "numeros", bangla: "দুই", pronunciation: "Dui", spanish: "Dos (2)" },
    { category: "numeros", bangla: "তিন", pronunciation: "Tin", spanish: "Tres (3)" },
    { category: "numeros", bangla: "চার", pronunciation: "Char", spanish: "Cuatro (4)" },
    { category: "numeros", bangla: "পাঁচ", pronunciation: "Pach", spanish: "Cinco (5)" },
    { category: "numeros", bangla: "ছয়", pronunciation: "Chhoy", spanish: "Seis (6)" },
    { category: "numeros", bangla: "সাত", pronunciation: "Shat", spanish: "Siete (7)" },
    { category: "numeros", bangla: "আট", pronunciation: "At", spanish: "Ocho (8)" },
    { category: "numeros", bangla: "নয়", pronunciation: "Noy", spanish: "Nueve (9)" },
    { category: "numeros", bangla: "দশ", pronunciation: "Dosh", spanish: "Diez (10)" },
    { category: "numeros", bangla: "একশো", pronunciation: "Eksho", spanish: "Cien (100)" },

    // Zona: Súper (Supermercado)
    { category: "supermercado", bangla: "সুপারমার্কেট", pronunciation: "Supermarket", spanish: "Supermercado" },
    { category: "supermercado", bangla: "টলি", pronunciation: "Toli", spanish: "Carrito de compra" },
    { category: "supermercado", bangla: "রসিদ", pronunciation: "Roshid", spanish: "Recibo / Factura" },
    { category: "supermercado", bangla: "প্যাকেট", pronunciation: "Paket", spanish: "Paquete / Bolsa" },
    { category: "supermercado", bangla: "ক্রেডিট কার্ড নেবেন?", pronunciation: "Credit card neben?", spanish: "¿Aceptan tarjeta de crédito?" },
    { category: "supermercado", bangla: "তেল কোথায় পাবো?", pronunciation: "Tel kothay pabo?", spanish: "¿Dónde puedo encontrar aceite?" },
    { category: "supermercado", bangla: "দুধের দাম কত?", pronunciation: "Dudher dam koto?", spanish: "¿Cuál es el precio de la leche?" },
    { category: "supermercado", bangla: "সবচেয়ে ভালো চাল", pronunciation: "Shobcheye bhalo chal", spanish: "El arroz de mejor calidad" },
    { category: "supermercado", bangla: "পানি / জল", pronunciation: "Pani / Jol", spanish: "Agua" },

    // Zona: Bazar (Mercado tradicional)
    { category: "bazar", bangla: "বাজার", pronunciation: "Bazar", spanish: "Mercado / Bazar" },
    { category: "bazar", bangla: "তাজা মাছ", pronunciation: "Taja maachh", spanish: "Pescado fresco" },
    { category: "bazar", bangla: "দাম বেশি", pronunciation: "Dam beshi", spanish: "Es muy caro" },
    { category: "bazar", bangla: "কিছু কম রাখুন", pronunciation: "Kichhu kom rakhun", spanish: "Rebájame un poco (regateo)" },
    { category: "bazar", bangla: "এক কেজি দিন", pronunciation: "Ek keji din", spanish: "Déme un kilo" },
    { category: "bazar", bangla: "শাকসবজি", pronunciation: "Shak-shobji", spanish: "Verduras / Hortalizas" },
    { category: "bazar", bangla: "খাঁটি মধু", pronunciation: "Khati modhu", spanish: "Miel pura" },

    // Zona: En la Calle
    { category: "calle", bangla: "রাস্তা", pronunciation: "Rasta", spanish: "Calle / Camino" },
    { category: "calle", bangla: "পুলিশ স্টেশন কোথায়?", pronunciation: "Police station kothay?", spanish: "¿Dónde está la comisaría?" },
    { category: "calle", bangla: "ডানে যান", pronunciation: "Dane jan", spanish: "Vaya a la derecha" },
    { category: "calle", bangla: "বামে যান", pronunciation: "Bame jan", spanish: "Vaya a la izquierda" },
    { category: "calle", bangla: "সোজা যান", pronunciation: "Shoja jan", spanish: "Vaya recto" },
    { category: "calle", bangla: "আমি হারিয়ে গেছি", pronunciation: "Ami hariye gechi", spanish: "Me he perdido" },
    { category: "calle", bangla: "সাহায্য করুন!", pronunciation: "Sahajjo korun!", spanish: "¡Ayúdeme!" },

    // Zona: Taxi / Rickshaw (Transporte)
    { category: "transporte", bangla: "ট্যাক্সি / রিকশা", pronunciation: "Taxi / Riksha", spanish: "Taxi / Rickshaw" },
    { category: "transporte", bangla: "থামুন", pronunciation: "Thamun", spanish: "Deténgase / Pare" },
    { category: "transporte", bangla: "এখানে নামবো", pronunciation: "Ekhane nambo", spanish: "Me bajo aquí" },
    { category: "transporte", bangla: "তাড়াতাড়ি চলুন", pronunciation: "Taratari cholun", spanish: "Vaya rápido, por favor" },
    { category: "transporte", bangla: "আস্তে চলুন", pronunciation: "Ashte cholun", spanish: "Vaya despacio" },
    { category: "transporte", bangla: "মিটার অন করুন", pronunciation: "Meter on korun", spanish: "Encienda el taxímetro" },
    { category: "transporte", bangla: "সোনারগাঁও হোটেল চলো", pronunciation: "Sonargaon Hotel cholo", spanish: "Vamos al Hotel Sonargaon" },
    { category: "transporte", bangla: "বাকি টাকা রাখুন", pronunciation: "Baki taka rakhun", spanish: "Quédese con el cambio" },

    // NUEVA Zona: En el Restaurante
    { category: "restaurante", bangla: "মেনু কার্ড দিন", pronunciation: "Menu card din", spanish: "Déme el menú" },
    { category: "restaurante", bangla: "খাবার", pronunciation: "Khabar", spanish: "Comida" },
    { category: "restaurante", bangla: "ভাত", pronunciation: "Bhaat", spanish: "Arroz" },
    { category: "restaurante", bangla: "মসলাদার", pronunciation: "Moshladar", spanish: "Picante / Condimentado" },
    { category: "restaurante", bangla: "ঝাল ছাড়া", pronunciation: "Jhal chhara", spanish: "Sin picante" },
    { category: "restaurante", bangla: "বিল দিন", pronunciation: "Bill din", spanish: "La cuenta, por favor" },
    { category: "restaurante", bangla: "মাছ ভাজি", pronunciation: "Maachh bhaji", spanish: "Pescado frito" },
    { category: "restaurante", bangla: "গরম চা", pronunciation: "Gorom cha", spanish: "Té caliente" },
    { category: "restaurante", bangla: "আমি নিরামিষাশী", pronunciation: "Ami niramishashi", spanish: "Soy vegetariano" },

    // NUEVA Zona: En el Hotel
    { category: "hotel", bangla: "হোটেল", pronunciation: "Hotel", spanish: "Hotel" },
    { category: "hotel", bangla: "রুম বুকিং", pronunciation: "Room booking", spanish: "Reserva de habitación" },
    { category: "hotel", bangla: "চাবি", pronunciation: "Chabi", spanish: "Llave" },
    { category: "hotel", bangla: "এসি কাজ করছে না", pronunciation: "AC kaj korche na", spanish: "El aire acondicionado no funciona" },
    { category: "hotel", bangla: "গরম पानी আছে?", pronunciation: "Gorom pani ache?", spanish: "¿Hay agua caliente?" },
    { category: "hotel", bangla: "ওয়াইফাই পাসওয়ার্ড কী?", pronunciation: "Wifi password ki?", spanish: "¿Contraseña del wifi?" },
    { category: "hotel", bangla: "চেক আউট কখন?", pronunciation: "Check out kokhon?", spanish: "¿Cuándo es el check-out?" },

    // NUEVA Zona: En el Aeropuerto
    { category: "aeropuerto", bangla: "পাসপোর্ট", pronunciation: "Passport", spanish: "Pasaporte" },
    { category: "aeropuerto", bangla: "ভিসা", pronunciation: "Visa", spanish: "Visado" },
    { category: "aeropuerto", bangla: "লাগেজ / মালপত্র", pronunciation: "Lagej / Malpotro", spanish: "Equipaje / Maletas" },
    { category: "aeropuerto", bangla: "বোর্ডিং পাস", pronunciation: "Boarding pass", spanish: "Tarjeta de embarque" },
    { category: "aeropuerto", bangla: "উড়োজাহাজ / বিমান", pronunciation: "Urojahaj / Biman", spanish: "Avión" },
    { category: "aeropuerto", bangla: "নিরাপত্তা তল্লাশি", pronunciation: "Nirapotta tollashi", spanish: "Control de seguridad" },

    // NUEVA Zona: Emergencias y Salud
    { category: "urgencias", bangla: "সাহায্য!", pronunciation: "Sahajjo!", spanish: "¡Ayuda! / ¡Socorro!" },
    { category: "urgencias", bangla: "ডাক্তার", pronunciation: "Daktar", spanish: "Médico / Doctor" },
    { category: "urgencias", bangla: "হাসপাতাল", pronunciation: "Hashpatal", spanish: "Hospital" },
    { category: "urgencias", bangla: "ব্যথা", pronunciation: "Betha", spanish: "Dolor" },
    { category: "urgencias", bangla: "আমার ওষুধ দরকার", pronunciation: "Amar oushodh dorkar", spanish: "Necesito medicina" },
    { category: "urgencias", bangla: "অ্যাম্বুলেন্স ডাকুন!", pronunciation: "Ambulance dakun!", spanish: "¡Llamen a una ambulancia!" },
    { category: "urgencias", bangla: "আমি অসুস্থ", pronunciation: "Ami oshustho", spanish: "Estoy enfermo" }
];

let CONVERSATIONS_DATA = [];

const TRIVIA_DATA = [
    {
        q: "¿Sabías por qué el 21 de febrero es el Día Internacional de la Lengua Materna?",
        a: "En este día del año 1952, estudiantes de la Universidad de Dhaka se manifestaron y dieron sus vidas para exigir que el Bangla fuera reconocido como idioma oficial. Por este heroísmo único, la UNESCO declaró el 21 de febrero como el Día Internacional de la Lengua Materna."
    },
    {
        q: "¿Qué flor es el símbolo nacional de Bangladesh?",
        a: "La flor nacional es el Shapla (Lirio de agua blanco, শাপলা). Crece de forma silvestre en los abundantes canales, ríos y arrozales que cubren la geografía del país."
    },
    {
        q: "¿Cuál es el animal nacional de Bangladesh y dónde habita?",
        a: "Es el majestuoso Tigre de Bengala Real (Royal Bengal Tiger). Habita en los Sundarbans (Sunderbáns), el bosque de manglares ininterrumpido más grande del planeta, compartido con la India."
    },
    {
        q: "¿Qué fruta es considerada la fruta nacional de Bangladesh?",
        a: "Es el Jackfruit o Yaca (Kathal, কাঁঠাল). Es una fruta gigante, muy nutritiva, dulce y de textura fibrosa que se cultiva abundantemente en los climas tropicales del país."
    },
    {
        q: "¿Qué importancia tienen los ríos en Bangladesh?",
        a: "Bangladesh es conocida como la 'Tierra de los Ríos'. Cuenta con más de 700 ríos que fluyen por todo su territorio (como el Padma, el Meghna y el Jamuna), moldeando su cultura, gastronomía e increíbles llanuras aluviales fértiles."
    }
];


/* --------------------------------------------------------------------------
   2. ESTADO GLOBAL DE LA SPA
   -------------------------------------------------------------------------- */

let currentConversationIndex = 0;
let currentStep = 0;
let chatHistory = [];
let isAutoplayActive = false;
let wasAutoplayActive = false;
let autoplayTimeout = null;
let currentVocabMode = "study"; // 'study' (tarjetas) o 'practice' (juego)
let currentVocabCategory = "saludos"; // Filtro actual para tarjetas y práctica
let currentAlphabetHighlightLetter = null;

// Variables de estado del catálogo unificado de conversaciones
let convSearchQuery = '';
let convCurrentPage = 1;
const convPageSize = 12;

// Variables de puntuación del juego de práctica
let practiceScore = 0;
let practiceTotal = 0;
let currentCorrectItem = null;
let currentExerciseType = 'bn-es'; // 'bn-es' | 'es-bn' | 'audio-es'
let showTransliteration = true;

// Variable de estado de la sección Historia
let selectedHistoryEraId = null;


/* --------------------------------------------------------------------------
   3. ENRUTAMIENTO Y MENÚ MÓVIL
   -------------------------------------------------------------------------- */

function switchTab(tabId) {
    const targetSection = document.getElementById(tabId);
    if (!targetSection) return;

    // Detener cualquier reproducción automática del simulador al cambiar de pestaña
    stopAutoplay();
    clearQuizAutoplay();

    // Actualizar secciones de contenido
    document.querySelectorAll('.tab-content').forEach(section => {
        section.classList.remove('active');
    });
    targetSection.classList.add('active');

    // Actualizar enlaces del header y marcar dropdowns activos
    document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
        dropdown.classList.remove('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-tab') === tabId || link.getAttribute('href') === `#${tabId}`) {
            link.classList.add('active');
            
            // Si el enlace está dentro de un dropdown, marcar el dropdown padre como activo
            const parentDropdown = link.closest('.nav-dropdown');
            if (parentDropdown) {
                parentDropdown.classList.add('active');
            }
        }
    });

    // Actualizar hash de la URL
    if (window.location.hash !== `#${tabId}`) {
        window.location.hash = tabId;
    }

    // Ajustes automáticos al cambiar de sección
    if (tabId === 'alfabeto') {
        showAlphabetMenu();
        filterAlphabet('vowels');
    } else if (tabId === 'conversaciones') {
        showConversationsMenu();
    } else if (tabId === 'vocabulario') {
        // Cargar por defecto modo estudio con el filtro actual
        switchVocabMode(currentVocabMode);
    } else if (tabId === 'aprendizaje') {
        initializeLearningModule();
    } else if (tabId === 'historia') {
        renderHistoryTimeline();
        if (!selectedHistoryEraId) {
            selectHistoryEra('antiguo');
        } else {
            selectHistoryEra(selectedHistoryEraId);
        }
    }

    // Scroll suave al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Actualizar visibilidad del botón flotante global de lección actual
    updateFloatingLessonButtonVisibility();
}

function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
        switchTab(hash);
    } else {
        switchTab('inicio');
    }
}

function initializeNavigation() {
    // Escuchar cambios de Hash en la URL
    window.addEventListener('hashchange', handleHashChange);

    // Click en los nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.getAttribute('data-tab') || link.getAttribute('href').replace('#', '');
            switchTab(tabId);

            // Cerrar todos los dropdowns al cambiar de pestaña
            document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
                dropdown.classList.remove('open');
            });
        });
    });

    // Control de los dropdowns (Estudio y Práctica) por clic
    document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // Previene que el clic en el botón cierre el dropdown inmediatamente por el listener de document

            const parentDropdown = trigger.closest('.nav-dropdown');
            if (!parentDropdown) return;

            // Cerrar otros dropdowns para que no colisionen
            document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
                if (dropdown !== parentDropdown) {
                    dropdown.classList.remove('open');
                }
            });

            // Alternar estado de apertura del actual
            parentDropdown.classList.toggle('open');
        });
    });

    // Cerrar dropdowns si se hace clic en cualquier lugar fuera de la barra de navegación
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.main-nav')) {
            document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
                dropdown.classList.remove('open');
            });
        }
    });

    // Mobile Nav Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            navToggle.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace en móvil
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
                navToggle.classList.remove('active');
                
                // Asegurar que también se cierran todos los dropdowns
                document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
                    dropdown.classList.remove('open');
                });
            });
        });
    }

    // Carga inicial según URL
    handleHashChange();
}


/* --------------------------------------------------------------------------
   4. SECCIÓN: INICIO (TRIVIAS)
   -------------------------------------------------------------------------- */

let currentTriviaIndex = 0;

function setupTrivia() {
    // Elegir una trivia aleatoria al iniciar
    currentTriviaIndex = Math.floor(Math.random() * TRIVIA_DATA.length);
    const questionEl = document.getElementById('trivia-question');
    const answerContainer = document.getElementById('trivia-answer-container');
    const btnReveal = document.getElementById('btn-reveal-trivia');

    if (questionEl && answerContainer && btnReveal) {
        questionEl.innerHTML = TRIVIA_DATA[currentTriviaIndex].q;
        answerContainer.style.display = 'none';
        answerContainer.innerHTML = `<p><strong>Respuesta:</strong> ${TRIVIA_DATA[currentTriviaIndex].a}</p>`;
        btnReveal.textContent = "Descubrir la respuesta";
        btnReveal.style.display = 'inline-block';
    }
}

function revealTrivia() {
    const answerContainer = document.getElementById('trivia-answer-container');
    const btnReveal = document.getElementById('btn-reveal-trivia');
    if (answerContainer && btnReveal) {
        answerContainer.style.display = 'block';
        btnReveal.style.display = 'none';
    }
}


/* --------------------------------------------------------------------------
   5. SECCIÓN: ALFABETO (RENDERIZADO Y FILTRADO)
   -------------------------------------------------------------------------- */

function showAlphabetMenu() {
    const menuScreen = document.getElementById('alphabet-menu-screen');
    const practiceScreen = document.getElementById('alphabet-practice-screen');
    if (menuScreen) menuScreen.style.display = 'block';
    if (practiceScreen) practiceScreen.style.display = 'none';
}

function highlightPhoneticSound(pronunciation, letter, banglaWord) {
    if (!pronunciation || !letter) return pronunciation;

    const phoneticMap = {
        "অ": ["o", "aw"],
        "আ": ["aa", "a"],
        "ই": ["i"],
        "ঈ": ["ii", "i"],
        "উ": ["u"],
        "ঊ": ["uu", "u"],
        "ঋ": ["ri"],
        "এ": ["ae", "e"],
        "ঐ": ["oy", "oi"],
        "ও": ["o"],
        "ঔ": ["ow", "ou"],
        "ক": ["k", "c", "q"],
        "খ": ["kh"],
        "গ": ["g"],
        "ঘ": ["gh"],
        "ঙ": ["ng"],
        "চ": ["ch"],
        "ছ": ["chh"],
        "জ": ["j", "y"],
        "ঝ": ["jh"],
        "ট": ["t"],
        "ঠ": ["th"],
        "ড": ["d"],
        "ঢ": ["dh"],
        "ত": ["t"],
        "th": ["th"],
        "থ": ["th"],
        "দ": ["d"],
        "ধ": ["dh"],
        "ন": ["n"],
        "প": ["p"],
        "ফ": ["ph", "f"],
        "ব": ["b"],
        "ভ": ["bh", "v"],
        "m": ["m"],
        "ম": ["m"],
        "র": ["r"],
        "ল": ["l"],
        "শ": ["sh", "s"]
    };

    const targets = phoneticMap[letter] || [];
    if (targets.length === 0) return pronunciation;

    // Ordenar targets por longitud descendente para que reemplace primero diágrafos (ej. 'kh', 'th', 'sh')
    const sortedTargets = [...targets].sort((a, b) => b.length - a.length);

    let result = pronunciation;
    
    for (const target of sortedTargets) {
        const regex = new RegExp(target, 'gi');
        if (regex.test(result)) {
            return result.replace(regex, match => `<span class="highlight-sound">${match}</span>`);
        }
    }

    return result;
}

function practiceLetterWords(letter, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    const menuScreen = document.getElementById('alphabet-menu-screen');
    const practiceScreen = document.getElementById('alphabet-practice-screen');
    if (menuScreen) menuScreen.style.display = 'none';
    if (practiceScreen) practiceScreen.style.display = 'block';

    const letterItem = ALPHABET_DATA.find(item => item.char === letter);
    if (!letterItem) return;

    // Actualizar encabezados
    const charEl = document.getElementById('practice-letter-big-char');
    const nameEl = document.getElementById('practice-letter-name');
    const soundEl = document.getElementById('practice-letter-sound');

    if (charEl) {
        charEl.innerHTML = `${letterItem.char} <button class="audio-btn" style="font-size: 2rem;" title="Escuchar" onclick="playBengaliAudio('${letterItem.char}', event)">🔊</button>`;
    }
    if (nameEl) nameEl.textContent = `Letra: ${letterItem.name}`;
    if (soundEl) soundEl.textContent = `${letterItem.sound}`;

    // Renderizar grilla de palabras prácticas
    const wordsGrid = document.getElementById('alphabet-practice-words-grid');
    if (!wordsGrid) return;
    wordsGrid.innerHTML = '';

    const filteredWords = VOCAB_DATA.filter(item => {
        return doesWordContainLetter(item.bangla, letter);
    });

    if (filteredWords.length === 0) {
        wordsGrid.innerHTML = `
            <div class="no-results-card" style="grid-column: 1 / -1; text-align: center; padding: 2rem; background: white; border: 1px solid var(--border-color); border-radius: var(--radius-lg);">
                <p style="font-size: 1.1rem; color: var(--text-muted);">No encontramos palabras de ejemplo en el vocabulario que contengan la letra '<strong>${letter}</strong>'.</p>
            </div>
        `;
        return;
    }

    filteredWords.forEach(item => {
        const highlightedBangla = highlightBengaliLetter(item.bangla, letter);
        const highlightedPronunciation = highlightPhoneticSound(item.pronunciation, letter, item.bangla);

        const card = document.createElement('div');
        card.className = 'practice-word-card';
        
        card.innerHTML = `
            <div class="practice-word-bangla">
                ${highlightedBangla}
                <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${item.bangla}', event)">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="speaker-icon-svg" style="width: 14px; height: 14px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                </button>
            </div>
            <div class="practice-word-pronunciation">
                ${highlightedPronunciation}
            </div>
            <div class="practice-word-spanish">
                ${item.spanish}
            </div>
        `;
        wordsGrid.appendChild(card);
    });
}

function filterAlphabet(category) {
    const subnavBtns = document.querySelectorAll('#alfabeto .subnav-btn');
    subnavBtns.forEach(btn => {
        btn.classList.remove('active');
        // Validar qué botón activar comparando el texto o el parámetro
        if (category === 'vowels' && btn.getAttribute('onclick').includes('vowels')) {
            btn.classList.add('active');
        } else if (category === 'consonants' && btn.getAttribute('onclick').includes('consonants')) {
            btn.classList.add('active');
        }
    });

    const container = document.getElementById('alphabet-container');
    if (!container) return;
    container.innerHTML = '';

    const targetCat = category === 'vowels' ? 'vowel' : 'consonant';
    const filtered = ALPHABET_DATA.filter(item => item.category === targetCat);

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'alphabet-card';
        card.innerHTML = `
            <div class="letter-main">
                ${item.char}
                <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${item.char}', event)">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="speaker-icon-svg" style="width: 14px; height: 14px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
                </button>
            </div>
            <div class="letter-name">${item.name}</div>
            <div class="letter-sound">${item.sound}</div>
            <div class="letter-example">${item.example}</div>
            <a href="#" class="letter-vocab-link" onclick="practiceLetterWords('${item.char}', event)">🔎 Practicar letra</a>
        `;
        container.appendChild(card);
    });
}


/* --------------------------------------------------------------------------
   6. SECCIÓN: CONVERSACIONES (SIMULADOR DE CHAT)
   -------------------------------------------------------------------------- */

function getConversationIcon(conv) {
    let icon = "💬";
    if (conv.id.includes('agua') || conv.id.includes('restaurante')) icon = "🍽️";
    else if (conv.id.includes('rickshaw') || conv.id.includes('transporte')) icon = "🛺";
    else if (conv.id.includes('bazar') || conv.id.includes('mercado') || conv.id.includes('regateo')) icon = "🛒";
    else if (conv.id.includes('direcciones') || conv.id.includes('perdido')) icon = "🗺️";
    else if (conv.id.includes('saludos') || conv.id.includes('amigo')) icon = "👋";
    else if (conv.id.includes('farmacia') || conv.id.includes('emergencia')) icon = "🚨";
    else if (conv.id.includes('clima')) icon = "⛈️";
    else if (conv.id.includes('hotel')) icon = "🏨";
    else if (conv.id.includes('dinero') || conv.id.includes('cambiar_dinero')) icon = "💵";
    else if (conv.id.includes('aeropuerto')) icon = "✈️";
    else if (conv.id.includes('te_callejero')) icon = "☕";
    else if (conv.id.includes('compra_despensa')) icon = "🥛";
    else if (conv.id.includes('tarjeta_sim')) icon = "📱";
    return icon;
}

function renderInteractiveConversations() {
    const interactiveGrid = document.getElementById('interactive-dialogues-grid');
    if (!interactiveGrid) return;
    interactiveGrid.innerHTML = '';

    CONVERSATIONS_DATA.forEach((conv, idx) => {
        if (!conv.isInteractive) return;

        // Evaluar estado de bloqueo progresivo
        const reqLesson = conv.unlockLessonId;
        let isUnlocked = true;
        
        if (reqLesson) {
            if (!userProgress.completedLessons.includes(reqLesson)) {
                const currentLesson = LECCIONES_DATA.find(l => !userProgress.completedLessons.includes(l.id));
                if (!currentLesson || currentLesson.id !== reqLesson) {
                    isUnlocked = false; 
                }
            }
        }
        
        // No mostramos los interactivos en destacados si están bloqueados
        if (!isUnlocked) return;

        const card = document.createElement('div');
        card.className = 'dialogue-topic-card interactive-highlight-card';
        card.onclick = () => launchDialogue(idx);

        const icon = getConversationIcon(conv);

        card.innerHTML = `
            <div class="topic-icon">${icon}</div>
            <h4>${conv.title}</h4>
            <span class="topic-badge interactive">Interactivo</span>
        `;
        interactiveGrid.appendChild(card);
    });
}

function renderAllConversationsCatalog() {
    const container = document.getElementById('all-dialogues-grid');
    if (!container) return;
    container.innerHTML = '';

    // Filtrar diálogos según la búsqueda actual
    const query = convSearchQuery.trim().toLowerCase();
    const filtered = CONVERSATIONS_DATA.filter(conv => {
        return conv.title.toLowerCase().includes(query);
    });

    const totalResults = filtered.length;

    // Mostrar mensaje si no hay resultados
    if (totalResults === 0) {
        container.innerHTML = `
            <div class="no-results-card" style="grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; background: white; border: 1px solid var(--border-color); border-radius: var(--radius-lg);">
                <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 1rem;">No se encontraron conversaciones para "<strong>${convSearchQuery}</strong>"</p>
                <button class="btn btn-outline btn-sm" onclick="clearConversationsSearch()">Restablecer búsqueda</button>
            </div>
        `;
        const pagContainer = document.getElementById('conversations-pagination-container');
        if (pagContainer) pagContainer.innerHTML = '';
        return;
    }

    // Paginación: calcular el total de páginas
    const totalPages = Math.ceil(totalResults / convPageSize);
    
    // Asegurar que la página actual no se desborde si se filtran resultados
    if (convCurrentPage > totalPages) {
        convCurrentPage = Math.max(1, totalPages);
    }

    // Obtener los elementos de la página actual
    const startIndex = (convCurrentPage - 1) * convPageSize;
    const endIndex = startIndex + convPageSize;
    const pageItems = filtered.slice(startIndex, endIndex);

    // Renderizar tarjetas de la página
    pageItems.forEach((conv) => {
        // Encontrar el índice original de este elemento en el dataset global
        const originalIndex = CONVERSATIONS_DATA.findIndex(c => c.id === conv.id);
        
        const card = document.createElement('div');
        
        // Evaluar estado de bloqueo progresivo
        const reqLesson = conv.unlockLessonId;
        let isUnlocked = true;
        
        if (reqLesson) {
            // Si requiere una lección, comprobamos si está en completadas
            if (!userProgress.completedLessons.includes(reqLesson)) {
                // Si no está completada, verificamos si al menos es la lección actual (desbloqueada)
                const currentLesson = LECCIONES_DATA.find(l => !userProgress.completedLessons.includes(l.id));
                if (!currentLesson || currentLesson.id !== reqLesson) {
                    isUnlocked = false; // Está bloqueada
                }
            }
        }
        
        const icon = getConversationIcon(conv);
        
        if (isUnlocked) {
            card.className = 'dialogue-topic-card';
            if (conv.isInteractive) {
                card.className = 'dialogue-topic-card interactive-highlight-card';
            }
            card.onclick = () => launchDialogue(originalIndex);

            const badgeClass = conv.isInteractive ? 'interactive' : 'static';
            const badgeText = conv.isInteractive ? 'Interactivo' : 'Estándar';

            card.innerHTML = `
                <div class="topic-icon">${icon}</div>
                <h4>${conv.title}</h4>
                <span class="topic-badge ${badgeClass}">${badgeText}</span>
            `;
        } else {
            // Tarjeta bloqueada
            card.className = 'dialogue-topic-card locked-dialogue-card';
            card.onclick = null;
            
            // Encontrar el nombre de la lección para mostrarlo
            const reqLessonObj = LECCIONES_DATA.find(l => l.id === reqLesson);
            let reqLessonName = reqLessonObj ? reqLessonObj.titulo.split(":")[0] : 'una lección futura';
            if (reqLessonObj && reqLessonObj.numero === 0) reqLessonName = "Lección 0";

            card.innerHTML = `
                <div class="topic-icon" style="filter: grayscale(1); opacity: 0.7;">🔒</div>
                <h4 style="color: var(--text-muted);">${conv.title}</h4>
                <span class="topic-badge" style="background: rgba(0,0,0,0.05); color: var(--text-muted);">Desbloquea en ${reqLessonName}</span>
            `;
        }
        
        container.appendChild(card);
    });

    // Renderizar botones de paginación
    renderConversationsPagination(totalPages);
}

function renderConversationsPagination(totalPages) {
    const paginationContainer = document.getElementById('conversations-pagination-container');
    if (!paginationContainer) return;
    paginationContainer.innerHTML = '';

    if (totalPages <= 1) return; // No pintar paginación si cabe en una página

    // Botón Anterior
    const prevBtn = document.createElement('button');
    prevBtn.className = `btn btn-sm ${convCurrentPage === 1 ? 'disabled' : 'btn-outline'}`;
    prevBtn.disabled = convCurrentPage === 1;
    prevBtn.textContent = 'Anterior ⬅️';
    prevBtn.style.padding = "0.5rem 1rem";
    prevBtn.onclick = () => {
        if (convCurrentPage > 1) {
            convCurrentPage--;
            renderAllConversationsCatalog();
        }
    };
    paginationContainer.appendChild(prevBtn);

    // Números de Página
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `btn btn-sm ${convCurrentPage === i ? 'btn-primary' : 'btn-outline'}`;
        pageBtn.style.minWidth = "2.2rem";
        pageBtn.style.padding = "0.5rem";
        pageBtn.textContent = i;
        pageBtn.onclick = () => {
            convCurrentPage = i;
            renderAllConversationsCatalog();
        };
        paginationContainer.appendChild(pageBtn);
    }

    // Botón Siguiente
    const nextBtn = document.createElement('button');
    nextBtn.className = `btn btn-sm ${convCurrentPage === totalPages ? 'disabled' : 'btn-outline'}`;
    nextBtn.disabled = convCurrentPage === totalPages;
    nextBtn.textContent = 'Siguiente ➡️';
    nextBtn.style.padding = "0.5rem 1rem";
    nextBtn.onclick = () => {
        if (convCurrentPage < totalPages) {
            convCurrentPage++;
            renderAllConversationsCatalog();
        }
    };
    paginationContainer.appendChild(nextBtn);
}

function clearConversationsSearch() {
    const input = document.getElementById('conv-search-input');
    const clearBtn = document.getElementById('conv-search-clear');
    if (input) input.value = '';
    if (clearBtn) clearBtn.style.display = 'none';
    convSearchQuery = '';
    convCurrentPage = 1;
    renderAllConversationsCatalog();
}

function initializeConversations() {
    renderInteractiveConversations();
    renderAllConversationsCatalog();

    // Configurar buscador local de conversaciones
    const convSearchInput = document.getElementById('conv-search-input');
    const convSearchClear = document.getElementById('conv-search-clear');

    if (convSearchInput) {
        convSearchInput.addEventListener('input', () => {
            convSearchQuery = convSearchInput.value;
            convCurrentPage = 1; // Volver a la primera página al buscar
            if (convSearchClear) {
                convSearchClear.style.display = convSearchQuery ? 'inline' : 'none';
            }
            renderAllConversationsCatalog();
        });
    }

    if (convSearchClear) {
        convSearchClear.addEventListener('click', () => {
            clearConversationsSearch();
        });
    }

    // Configurar controladores de visibilidad
    const toggleSpanish = document.getElementById('toggle-spanish');
    const togglePronunciation = document.getElementById('toggle-pronunciation');
    const chatContainer = document.getElementById('chat-container');

    if (toggleSpanish && chatContainer) {
        toggleSpanish.addEventListener('change', () => {
            if (toggleSpanish.checked) {
                chatContainer.classList.remove('hide-spanish');
            } else {
                chatContainer.classList.add('hide-spanish');
            }
        });
    }

    if (togglePronunciation && chatContainer) {
        togglePronunciation.addEventListener('change', () => {
            if (togglePronunciation.checked) {
                chatContainer.classList.remove('hide-pronunciation');
            } else {
                chatContainer.classList.add('hide-pronunciation');
            }
        });
    }
}

function launchDialogueById(id) {
    const index = CONVERSATIONS_DATA.findIndex(c => c.id === id);
    if (index !== -1) {
        launchDialogue(index);
    }
}

function launchDialogue(index) {
    currentConversationIndex = index;
    
    // Cambiar pantallas
    const menuScreen = document.getElementById('conversations-menu-screen');
    const chatScreen = document.getElementById('conversations-chat-screen');
    const header = document.getElementById('conversaciones-header');

    if (menuScreen) menuScreen.style.display = 'none';
    if (chatScreen) chatScreen.style.display = 'block';
    if (header) header.style.display = 'none'; // Ocultar encabezado para ganar espacio vertical

    const activeConv = CONVERSATIONS_DATA[index];
    const titleEl = document.getElementById('active-conv-title');
    if (titleEl) {
        titleEl.textContent = activeConv.title;
    }

    showDialogueIntro(activeConv);
}

function showDialogueIntro(activeConv) {
    stopAutoplay();
    currentStep = 0;
    chatHistory = [];

    const container = document.getElementById('chat-container');
    if (!container) return;

    // Deshabilitar todos los controles inferiores hasta que comience de verdad
    setChatControlsDisabledState(true);

    // Contextualizar descripción de forma simpática
    let description = "Practica la comprensión lectora y auditiva de forma lineal y aprende oraciones de supervivencia de uso común.";
    if (activeConv.id.includes('regateo')) {
        description = "Te encuentras en un concurrido bazar tradicional en Dhaka negociando el precio de un kilo de jugosos mangos de Rajshahi con un vendedor local. ¡Usa tus mejores tácticas de regateo!";
    } else if (activeConv.id.includes('restaurante')) {
        description = "Has entrado a un restaurante bengalí tradicional (dokan) a almorzar. El camarero se acerca de inmediato para darte la bienvenida y tomar tu pedido. ¡Escoge tu plato preferido!";
    } else if (activeConv.id.includes('perdido')) {
        description = "Te has desorientado cerca de la Universidad de Dhaka mientras buscabas el monumento nacional de la lengua (Shaheed Minar). Te detienes a pedir indicaciones paso a paso a un estudiante local.";
    } else if (activeConv.id.includes('agua')) {
        description = "Quieres comprar una botella de agua mineral fría en un pequeño comercio local de la calle. Practica cómo pedir el producto y realizar la transacción monetaria en Takas.";
    } else if (activeConv.id.includes('rickshaw')) {
        description = "Quieres tomar un viaje tradicional en Rickshaw por las calles de Dhaka hacia la rotonda de Shahbag. Practica la negociación típica de la tarifa del pasaje con el conductor (mama).";
    }

    container.innerHTML = `
        <div class="chat-intro-card">
            <h2>${activeConv.title}</h2>
            <p>${description}</p>
            <button class="btn btn-primary btn-start-play" id="btn-start-dialogue-play" onclick="startDialogueAfterIntro()">▶️ Comenzar Conversación</button>
        </div>
    `;
}

function setChatControlsDisabledState(disabled) {
    const btnPrev = document.getElementById('btn-prev-bubble');
    const btnAutoplay = document.getElementById('btn-autoplay-chat');
    const btnNextStep = document.getElementById('btn-next-step');
    const btnReset = document.getElementById('btn-reset-chat');

    if (btnPrev) btnPrev.disabled = disabled;
    if (btnAutoplay) btnAutoplay.disabled = disabled;
    if (btnNextStep) btnNextStep.disabled = disabled;
    if (btnReset) btnReset.disabled = disabled;

    const opacity = disabled ? '0.5' : '1';
    if (btnPrev) btnPrev.style.opacity = opacity;
    if (btnAutoplay) btnAutoplay.style.opacity = opacity;
    if (btnNextStep) btnNextStep.style.opacity = opacity;
    if (btnReset) btnReset.style.opacity = opacity;
}

function startDialogueAfterIntro() {
    const container = document.getElementById('chat-container');
    if (container) container.innerHTML = '';

    // Rehabilitar controles de reproducción
    setChatControlsDisabledState(false);
    updatePrevBtnState(); // Se autodeshabilita en el paso 0 de forma inteligente

    // Lanzar el primer mensaje (Paso 0)
    nextBubble();

    // Activar automáticamente el modo Autoplay (reproducción automática)
    startAutoplay();
}

function showConversationsMenu() {
    stopAutoplay();
    
    const menuScreen = document.getElementById('conversations-menu-screen');
    const chatScreen = document.getElementById('conversations-chat-screen');
    const header = document.getElementById('conversaciones-header');
    
    if (menuScreen) menuScreen.style.display = 'block';
    if (chatScreen) chatScreen.style.display = 'none';
    if (header) header.style.display = 'block'; // Mostrar encabezado nuevamente al volver al menú
}

function selectConversation(index) {
    launchDialogue(index);
}

function resetChat() {
    const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
    if (activeConv) {
        showDialogueIntro(activeConv);
    }
}

function nextBubble() {
    removeTypingIndicator();
    const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
    if (!activeConv) return;

    if (currentStep >= activeConv.dialogue.length) {
        // Se alcanzó el final de la conversación
        stopAutoplay();
        const btnNext = document.getElementById('btn-next-step');
        if (btnNext) {
            btnNext.disabled = true;
            btnNext.classList.add('disabled');
            btnNext.style.opacity = '0.5';
        }
        return;
    }

    const bubbleData = activeConv.dialogue[currentStep];
    const container = document.getElementById('chat-container');
    if (!container) return;

    // RENDERIZAR MENSAJE PRINCIPAL DEL INTERLOCUTOR O PREGUNTA
    const wrapper = document.createElement('div');
    wrapper.className = `chat-bubble-wrapper ${bubbleData.sender}`;
    wrapper.innerHTML = `
        <div class="interlocutor-name">${bubbleData.speaker}</div>
        <div class="chat-bubble">
            <p class="bubble-bangla">
                ${bubbleData.bangla}
                <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${bubbleData.bangla}', event)">🔊</button>
            </p>
            <p class="bubble-pronunciation">${bubbleData.pronunciation}</p>
            <p class="bubble-espanol">${bubbleData.spanish}</p>
        </div>
    `;
    container.appendChild(wrapper);

    // Reproducción de audio automática al renderizar (UX premium) con callback que programa el siguiente paso al terminar
    playBengaliAudio(bubbleData.bangla, null, () => {
        if (!isAutoplayActive) return;

        const choicesContainer = document.getElementById('chat-choices-container');
        if (choicesContainer) {
            stopAutoplay();
        } else {
            scheduleNextAutoplayMessage();
        }
    });

    // Desplazamiento automático suave hacia el fondo del chat
    container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
    });

    // COMPROBAR SI CONTIENE OPCIONES RAMIFICADAS (INTERACTIVO)
    if (bubbleData.choices) {
        // Registrar en el historial como prompt de opciones
        chatHistory.push({ type: 'choices-prompt', stepIndex: currentStep, choices: bubbleData.choices });
        updatePrevBtnState();

        // Pausar autoplay para esperar la decisión del usuario, recordando si estaba activo
        wasAutoplayActive = isAutoplayActive;
        stopAutoplay();

        const btnNext = document.getElementById('btn-next-step');
        if (btnNext) {
            btnNext.disabled = true;
            btnNext.classList.add('disabled');
            btnNext.style.opacity = '0.5';
        }

        // Crear el contenedor de las opciones
        const choicesDiv = document.createElement('div');
        choicesDiv.id = 'chat-choices-container';

        bubbleData.choices.forEach((choice) => {
            const btn = document.createElement('button');
            btn.className = 'choice-chip-btn';
            btn.textContent = choice.text;
            btn.onclick = () => selectDialogueChoice(choice, choicesDiv);
            choicesDiv.appendChild(btn);
        });

        container.appendChild(choicesDiv);
        container.scrollTo({
            top: container.scrollHeight,
            behavior: 'smooth'
        });
        return;
    }

    // Registrar en el historial de forma normal
    chatHistory.push({ type: 'step', stepIndex: currentStep });
    updatePrevBtnState();

    // Avanzar contador para el flujo estático estándar
    currentStep++;

    // Deshabilitar botón si acabamos de inyectar el último mensaje o parar autoplay
    if (currentStep >= activeConv.dialogue.length) {
        stopAutoplay();
        const btnNext = document.getElementById('btn-next-step');
        if (btnNext) {
            btnNext.classList.add('disabled');
            btnNext.style.opacity = '0.5';
        }
    }
}

function selectDialogueChoice(choice, choicesDiv) {
    const container = document.getElementById('chat-container');
    if (!container) return;

    // Registrar elección ramificada en la historia
    chatHistory.push({ type: 'choice-selection', choice: choice });

    // 1. Quitar panel de opciones
    choicesDiv.remove();

    // 2. Inyectar respuesta del usuario (Tú)
    const userWrapper = document.createElement('div');
    userWrapper.className = 'chat-bubble-wrapper you';
    userWrapper.innerHTML = `
        <div class="interlocutor-name">Tú</div>
        <div class="chat-bubble">
            <p class="bubble-bangla">
                ${choice.bangla}
                <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${choice.bangla}', event)">🔊</button>
            </p>
            <p class="bubble-pronunciation">${choice.pronunciation}</p>
            <p class="bubble-espanol">${choice.spanish}</p>
        </div>
    `;
    container.appendChild(userWrapper);
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });

    // Reproducir audio automáticamente para simular que lo estás diciendo
    playBengaliAudio(choice.bangla);

    // 3. Mostrar de inmediato el indicador de escritura del interlocutor para simular realismo en la pausa de respuesta
    showTypingIndicator(choice.nextResponse.speaker);

    // 4. Pequeña pausa natural más veloz (1000ms) para simular la respuesta del personaje local
    setTimeout(() => {
        removeTypingIndicator();
        const reply = choice.nextResponse;
        
        const otherWrapper = document.createElement('div');
        otherWrapper.className = `chat-bubble-wrapper ${reply.sender}`;
        otherWrapper.innerHTML = `
            <div class="interlocutor-name">${reply.speaker}</div>
            <div class="chat-bubble">
                <p class="bubble-bangla">
                    ${reply.bangla}
                    <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${reply.bangla}', event)">🔊</button>
                </p>
                <p class="bubble-pronunciation">${reply.pronunciation}</p>
                <p class="bubble-espanol">${reply.spanish}</p>
            </div>
        `;
        container.appendChild(otherWrapper);
        container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });

        // Reproducir la voz del interlocutor
        playBengaliAudio(reply.bangla);

        // Avanzar el paso actual (después del paso interactivo)
        currentStep++;
        updatePrevBtnState();

        // Rehabilitar botón de Siguiente Paso
        const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
        const btnNext = document.getElementById('btn-next-step');
        if (btnNext) {
            if (currentStep < activeConv.dialogue.length) {
                btnNext.disabled = false;
                btnNext.classList.remove('disabled');
                btnNext.style.opacity = '1';
            } else {
                btnNext.classList.add('disabled');
                btnNext.style.opacity = '0.5';
            }
        }

        // Auto-reanudar el Autoplay si estaba activo antes de la toma de decisiones
        if (wasAutoplayActive) {
            startAutoplay();
        }
    }, 1000);
}

function prevBubble() {
    stopAutoplay();

    if (chatHistory.length <= 1) {
        return; // No se puede retroceder más allá del primer mensaje
    }

    const container = document.getElementById('chat-container');
    if (!container) return;

    const lastEvent = chatHistory.pop();

    if (lastEvent.type === 'step') {
        currentStep = lastEvent.stepIndex;
        const lastBubble = container.lastElementChild;
        if (lastBubble) lastBubble.remove();
    } 
    else if (lastEvent.type === 'choices-prompt') {
        currentStep = lastEvent.stepIndex;
        
        // Quitar panel de opciones si estuviera inyectado
        const choicesContainer = document.getElementById('chat-choices-container');
        if (choicesContainer) choicesContainer.remove();

        const lastBubble = container.lastElementChild;
        if (lastBubble) lastBubble.remove();
    }
    else if (lastEvent.type === 'choice-selection') {
        // Remover el mensaje de respuesta del otro y de tú
        const replyBubble = container.lastElementChild;
        if (replyBubble) replyBubble.remove();

        const userBubble = container.lastElementChild;
        if (userBubble) userBubble.remove();

        // Retroceder paso
        currentStep--;

        // Recuperar y re-inyectar las opciones para que el usuario pueda volver a decidir
        const previousEvent = chatHistory[chatHistory.length - 1];
        if (previousEvent && previousEvent.type === 'choices-prompt') {
            const btnNext = document.getElementById('btn-next-step');
            if (btnNext) {
                btnNext.disabled = true;
                btnNext.classList.add('disabled');
                btnNext.style.opacity = '0.5';
            }

            const choicesDiv = document.createElement('div');
            choicesDiv.id = 'chat-choices-container';

            previousEvent.choices.forEach((choice) => {
                const btn = document.createElement('button');
                btn.className = 'choice-chip-btn';
                btn.textContent = choice.text;
                btn.onclick = () => selectDialogueChoice(choice, choicesDiv);
                choicesDiv.appendChild(btn);
            });

            container.appendChild(choicesDiv);
        }
    }

    // Reactivar Siguiente Paso si corresponde
    const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
    const btnNext = document.getElementById('btn-next-step');
    if (btnNext && currentStep < activeConv.dialogue.length) {
        const choicesContainer = document.getElementById('chat-choices-container');
        if (!choicesContainer) {
            btnNext.disabled = false;
            btnNext.classList.remove('disabled');
            btnNext.style.opacity = '1';
        }
    }

    updatePrevBtnState();

    container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
    });
}

function updatePrevBtnState() {
    const btnPrev = document.getElementById('btn-prev-bubble');
    if (btnPrev) {
        if (chatHistory.length <= 1) {
            btnPrev.disabled = true;
            btnPrev.classList.add('disabled');
            btnPrev.style.opacity = '0.5';
        } else {
            btnPrev.disabled = false;
            btnPrev.classList.remove('disabled');
            btnPrev.style.opacity = '1';
        }
    }
}

function toggleAutoplayChat() {
    if (isAutoplayActive) {
        stopAutoplay();
    } else {
        startAutoplay();
    }
}

function startAutoplay() {
    isAutoplayActive = true;
    const btnAutoplay = document.getElementById('btn-autoplay-chat');
    if (btnAutoplay) {
        btnAutoplay.innerHTML = "⏸️ Pausa";
        btnAutoplay.classList.add('active');
        btnAutoplay.style.backgroundColor = "var(--primary-light)";
        btnAutoplay.style.color = "var(--primary-color)";
    }

    const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
    if (currentStep >= activeConv.dialogue.length) {
        resetChat();
        return;
    }

    // SI SOLO ESTÁ EL PRIMER MENSAJE EN PANTALLA (Paso inicial 0 ya renderizado):
    // Reproducimos de inmediato su sonido para que el usuario lo escuche al dar Play
    if (currentStep === 1 && chatHistory.length === 1) {
        const firstMsg = activeConv.dialogue[0];
        playBengaliAudio(firstMsg.bangla);
    }

    const choicesContainer = document.getElementById('chat-choices-container');
    if (choicesContainer) {
        stopAutoplay();
        return;
    }

    scheduleNextAutoplayMessage();
}

function stopAutoplay() {
    isAutoplayActive = false;
    if (autoplayTimeout) {
        clearTimeout(autoplayTimeout);
        autoplayTimeout = null;
    }
    removeTypingIndicator();
    const btnAutoplay = document.getElementById('btn-autoplay-chat');
    if (btnAutoplay) {
        btnAutoplay.innerHTML = "▶️ Auto";
        btnAutoplay.classList.remove('active');
        btnAutoplay.style.backgroundColor = "";
        btnAutoplay.style.color = "";
    }
}

function showTypingIndicator(speaker) {
    const container = document.getElementById('chat-container');
    if (!container) return;

    removeTypingIndicator(); // Asegurar de limpiar cualquier indicador previo

    const wrapper = document.createElement('div');
    wrapper.className = `chat-bubble-wrapper other typing-indicator-wrapper`;
    wrapper.id = 'chat-typing-indicator';
    wrapper.innerHTML = `
        <div class="interlocutor-name">${speaker} está escribiendo...</div>
        <div class="chat-bubble typing-bubble">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        </div>
    `;
    container.appendChild(wrapper);

    container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
    });
}

function removeTypingIndicator() {
    const indicator = document.getElementById('chat-typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function scheduleNextAutoplayMessage() {
    if (!isAutoplayActive) return;

    if (autoplayTimeout) {
        clearTimeout(autoplayTimeout);
    }

    const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
    if (currentStep >= activeConv.dialogue.length) {
        stopAutoplay();
        return;
    }

    const nextMessage = activeConv.dialogue[currentStep];

    // Pausa fija de lectura y asimilación sumamente cómoda (3000ms de silencio/lectura)
    const delay = 3000;

    // Si el mensaje es del interlocutor (other), mostrar el indicador de escritura durante la pausa de lectura
    if (nextMessage.sender === 'other') {
        showTypingIndicator(nextMessage.speaker);
    }

    autoplayTimeout = setTimeout(() => {
        if (!isAutoplayActive) return;

        removeTypingIndicator();
        nextBubble();
    }, delay);
}


/* --------------------------------------------------------------------------
   7. SECCIÓN: VOCABULARIO (ESTUDIO Y PRÁCTICA)
   -------------------------------------------------------------------------- */

function switchVocabMode(mode) {
    currentVocabMode = mode;

    const btnStudy = document.getElementById('btn-vocab-study');
    const btnPractice = document.getElementById('btn-vocab-practice');
    const studyPanel = document.getElementById('vocab-study-panel');
    const practicePanel = document.getElementById('vocab-practice-panel');
    const searchBarContainer = document.getElementById('vocab-search-bar-container');

    // Siempre limpiar el buscador al cambiar de modo
    const searchInput = document.getElementById('vocab-search-input');
    if (searchInput) searchInput.value = "";
    const btnClear = document.getElementById('btn-clear-search');
    if (btnClear) btnClear.style.display = 'none';

    if (mode === "study") {
        btnStudy.classList.add('active');
        btnPractice.classList.remove('active');
        studyPanel.style.display = 'block';
        practicePanel.style.display = 'none';
        if (searchBarContainer) searchBarContainer.style.display = 'flex';
        
        // Renderizar las flashcards de la categoría actual
        filterVocab(currentVocabCategory);
    } else {
        btnStudy.classList.remove('active');
        btnPractice.classList.add('active');
        studyPanel.style.display = 'none';
        practicePanel.style.display = 'block';
        if (searchBarContainer) searchBarContainer.style.display = 'none';

        // Lanzar/cargar la práctica interactiva de la zona/categoría actual
        restartPractice();
    }
}

function findConversationsForWord(banglaWord) {
    if (!banglaWord) return [];
    
    // Separar por '/' para manejar entradas con sinónimos como "পানি / জল" o "ট্যাক্সি / রিকশা"
    const subWords = banglaWord.split('/').map(w => w.trim()).filter(w => w.length > 0);
    if (subWords.length === 0) return [];

    return CONVERSATIONS_DATA.filter(conv => {
        // Buscar en diálogo estándar
        const inDialogue = conv.dialogue.some(bubble => {
            if (!bubble.bangla) return false;
            return subWords.some(word => bubble.bangla.includes(word));
        });
        if (inDialogue) return true;

        // Buscar en opciones y réplicas interactivas
        const inChoices = conv.dialogue.some(bubble => {
            if (bubble.choices) {
                return bubble.choices.some(choice => {
                    const matchInChoice = choice.bangla && subWords.some(word => choice.bangla.includes(word));
                    const matchInNext = choice.nextResponse && choice.nextResponse.bangla && subWords.some(word => choice.nextResponse.bangla.includes(word));
                    return matchInChoice || matchInNext;
                });
            }
            return false;
        });
        return inChoices;
    });
}

function viewConversationsForWord(banglaWord, event) {
    if (event) {
        event.preventDefault();  // Evitar la navegación por defecto del enlace href="#"
        event.stopPropagation(); // Evitar que gire la tarjeta al hacer clic en el enlace
    }
    const matches = findConversationsForWord(banglaWord);
    if (matches.length > 0) {
        // Encontrar el índice de la primera conversación que coincide en el dataset global
        const targetConv = matches[0];
        const targetIndex = CONVERSATIONS_DATA.findIndex(conv => conv.id === targetConv.id);
        if (targetIndex !== -1) {
            switchTab('conversaciones');
            // Diferar la selección de la conversación para que se procese después del evento asíncrono 'hashchange'
            setTimeout(() => {
                launchDialogue(targetIndex);
            }, 0);
        }
    }
}

function createVocabCardElement(item) {
    const wrapper = document.createElement('div');
    wrapper.className = 'vocab-card-wrapper';

    // Determinar si hay conversaciones de ejemplo
    const matches = findConversationsForWord(item.bangla);
    const convLinkHTML = matches.length > 0 
        ? `<a href="#" class="vocab-conv-link" onclick="viewConversationsForWord('${item.bangla}', event)">💬 Ver en conversaciones</a>` 
        : '';

    let banglaFrontHTML = item.bangla;
    let banglaBackHTML = item.bangla;

    if (currentAlphabetHighlightLetter) {
        banglaFrontHTML = highlightBengaliLetter(item.bangla, currentAlphabetHighlightLetter);
        banglaBackHTML = highlightBengaliLetter(item.bangla, currentAlphabetHighlightLetter);
    }

    wrapper.innerHTML = `
        <div class="vocab-card" onclick="toggleVocabCard(this, '${item.bangla}', event)">
            <div class="card-face front">
                <div class="vocab-bangla">
                    ${banglaFrontHTML}
                    <button class="audio-btn" title="Escuchar pronunciación" onclick="playBengaliAudio('${item.bangla}', event)">🔊</button>
                </div>
                <div class="tap-hint">Toca para voltear</div>
            </div>
            <div class="card-face back">
                <div class="vocab-bangla-back">${banglaBackHTML}</div>
                <h4>${item.pronunciation}</h4>
                <p>${item.spanish}</p>
                ${convLinkHTML}
            </div>
        </div>
    `;
    return wrapper;
}

const VOWEL_SIGN_MAP = {
    "আ": "া",
    "ই": "ি",
    "ঈ": "ী",
    "উ": "ু",
    "ঊ": "ূ",
    "ঋ": "ৃ",
    "এ": "ে",
    "ঐ": "ৈ",
    "ও": "ো",
    "ঔ": "ৌ"
};

function doesWordContainLetter(banglaText, letter) {
    if (!banglaText || !letter) return false;
    if (banglaText.includes(letter)) return true;
    const vowelSign = VOWEL_SIGN_MAP[letter];
    if (vowelSign && banglaText.includes(vowelSign)) return true;
    return false;
}

function highlightBengaliLetter(banglaText, letter) {
    if (!banglaText || !letter) return banglaText;

    const vowelSign = VOWEL_SIGN_MAP[letter];
    const patternStr = vowelSign ? `${letter}|${vowelSign}` : letter;

    const regex = new RegExp(patternStr, 'g');
    return banglaText.replace(regex, match => `<span class="highlight-letter">${match}</span>`);
}

function viewVocabForLetter(letter, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    switchTab('vocabulario');
    switchVocabMode('study');
    // Diferar el filtrado por letra para que ocurra después de que el evento asíncrono 'hashchange' haya procesado
    setTimeout(() => {
        filterVocabByLetter(letter);
    }, 0);
}

function filterVocabByLetter(letter) {
    currentAlphabetHighlightLetter = letter; // Fijar la letra de destaque aquí, después de cualquier reset de switchTab o switchVocabMode
    const container = document.getElementById('vocab-container');
    if (!container) return;
    container.innerHTML = '';

    // Desactivar botones de categorías
    const catButtons = document.querySelectorAll('#vocab-categories-bar .cat-btn');
    catButtons.forEach(btn => btn.classList.remove('active'));

    const filtered = VOCAB_DATA.filter(item => {
        return doesWordContainLetter(item.bangla, letter);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="no-results-message" style="grid-column: 1 / -1;">
                <span class="sad-emoji">😢</span>
                <p>No encontramos palabras que contengan la letra "<strong>${letter}</strong>"</p>
                <button class="btn btn-outline btn-sm" onclick="clearVocabLetterFilter()">Restablecer filtro</button>
            </div>
        `;
        return;
    }

    filtered.forEach(item => {
        const wrapper = createVocabCardElement(item);
        container.appendChild(wrapper);
    });
}

function clearVocabLetterFilter() {
    currentAlphabetHighlightLetter = null;
    filterVocab('saludos');
}

function filterVocab(category) {
    currentAlphabetHighlightLetter = null; // Limpiar destaque de alfabeto al cambiar de categoría normal
    currentVocabCategory = category;

    // Actualizar la clase active en los botones de categoría
    const catButtons = document.querySelectorAll('#vocab-categories-bar .cat-btn');
    catButtons.forEach(btn => {
        btn.classList.remove('active');
        // Obtener onclick string para matchear con la categoría
        const onclickAttr = btn.getAttribute('onclick') || "";
        if (onclickAttr.includes(`'${category}'`)) {
            btn.classList.add('active');
        }
    });

    // Limpiar el campo de búsqueda cuando el usuario hace clic en una zona/categoría para filtrar normalmente
    const searchInput = document.getElementById('vocab-search-input');
    if (searchInput) searchInput.value = "";
    const btnClear = document.getElementById('btn-clear-search');
    if (btnClear) btnClear.style.display = 'none';

    if (currentVocabMode === "study") {
        const container = document.getElementById('vocab-container');
        if (!container) return;
        container.innerHTML = '';

        const filtered = VOCAB_DATA.filter(item => item.category === category);

        filtered.forEach(item => {
            const wrapper = createVocabCardElement(item);
            container.appendChild(wrapper);
        });
    } else {
        // En modo práctica, al cambiar de zona, reiniciamos la ronda de preguntas en esa zona
        restartPractice();
    }
}

function restartPractice() {
    practiceScore = 0;
    practiceTotal = 0;

    const scoreEl = document.getElementById('practice-score');
    const totalEl = document.getElementById('practice-total');
    if (scoreEl) scoreEl.textContent = "0";
    if (totalEl) totalEl.textContent = "0";

    loadNextQuizWord();
}

function toggleTransliterationPreference() {
    const checkbox = document.getElementById('toggle-transliteration');
    if (checkbox) {
        showTransliteration = checkbox.checked;
        if (typeof userProgress === 'object') {
            userProgress.showTransliteration = showTransliteration;
            saveProgress();
        }
        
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

function playCurrentQuizAudio() {
    if (currentCorrectItem) {
        playBengaliAudio(currentCorrectItem.bangla);
    }
}

function loadNextQuizWord() {
    // Ocultar botón "Siguiente"
    const btnNext = document.getElementById('btn-next-quiz');
    if (btnNext) btnNext.style.display = 'none';

    // Filtrar candidatos según la zona seleccionada
    let candidates = VOCAB_DATA.filter(item => item.category === currentVocabCategory);

    // Si la categoría tiene pocos datos (menos de 4), mezclamos con general para tener distractores suficientes
    if (candidates.length === 0) {
        candidates = [...VOCAB_DATA];
    }

    // Seleccionar palabra de pregunta
    const correctItem = candidates[Math.floor(Math.random() * candidates.length)];
    currentCorrectItem = correctItem;

    // Decidir aleatoriamente el tipo de ejercicio
    const types = ['bn-es', 'es-bn', 'audio-es'];
    currentExerciseType = types[Math.floor(Math.random() * types.length)];

    // Buscar distractores (distintos del correcto)
    let distractors = VOCAB_DATA.filter(item => item.bangla !== correctItem.bangla && item.category === currentVocabCategory);
    if (distractors.length < 3) {
        const extraDistractors = VOCAB_DATA
            .filter(item => item.bangla !== correctItem.bangla && item.category !== currentVocabCategory)
            .sort(() => 0.5 - Math.random());
        distractors.push(...extraDistractors);
    }
    
    distractors = distractors.sort(() => 0.5 - Math.random()).slice(0, 3); // Tomar hasta 3 incorrectas
    const optionsList = [correctItem, ...distractors].sort(() => 0.5 - Math.random());

    // Obtener referencias del DOM
    const qTypeBadge = document.getElementById('quiz-exercise-type');
    const qWord = document.getElementById('quiz-question-word');
    const qHint = document.getElementById('quiz-question-hint');
    const optionsContainer = document.getElementById('quiz-options-container');
    const playBtn = document.getElementById('quiz-autoplay-btn');

    // Configurar interfaz y reproducir audio según el tipo de ejercicio
    if (currentExerciseType === 'bn-es') {
        if (qTypeBadge) qTypeBadge.textContent = "Traduce al español";
        if (qWord) {
            qWord.textContent = correctItem.bangla;
            qWord.style.display = "block";
        }
        if (playBtn) playBtn.style.display = "inline-block";
        if (qHint) qHint.textContent = `Pista: "${correctItem.pronunciation}"`;
        
        // Autoplay del sonido
        playBengaliAudio(correctItem.bangla);
    } 
    else if (currentExerciseType === 'es-bn') {
        if (qTypeBadge) qTypeBadge.textContent = "Selecciona la traducción bengalí";
        if (qWord) {
            qWord.textContent = correctItem.spanish;
            qWord.style.display = "block";
        }
        if (playBtn) playBtn.style.display = "inline-block"; // Permite escuchar de todos modos
        if (qHint) qHint.textContent = ""; // Ocultar pista fonética en español a bengalí
        
        // Autoplay de la pronunciación para asociar con la opción correcta
        playBengaliAudio(correctItem.bangla);
    } 
    else if (currentExerciseType === 'audio-es') {
        if (qTypeBadge) qTypeBadge.textContent = "Escucha y traduce al español";
        if (qWord) {
            qWord.textContent = "🔊 Escuchando...";
            qWord.style.display = "block";
        }
        if (playBtn) playBtn.style.display = "inline-block";
        if (qHint) qHint.textContent = `Pista fonética: "${correctItem.pronunciation}"`;
        
        // Autoplay obligado
        playBengaliAudio(correctItem.bangla);
    }

    // Aplicar la visibilidad de transliteración configurada
    updateTransliterationVisibility();

    // Inyectar opciones de respuesta
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        optionsList.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            
            if (currentExerciseType === 'es-bn') {
                btn.innerHTML = `<span class="option-bangla-text">${option.bangla}</span>`;
            } else {
                btn.textContent = option.spanish;
            }
            
            btn.onclick = () => checkQuizAnswer(btn, option.bangla === correctItem.bangla);
            optionsContainer.appendChild(btn);
        });
    }
}

function checkQuizAnswer(selectedBtn, isCorrect) {
    // Deshabilitar todos los botones de opción para que no cambie la respuesta
    const buttons = document.querySelectorAll('.quiz-option-btn');
    buttons.forEach(btn => btn.disabled = true);

    practiceTotal++;

    // Si el ejercicio era auditivo, revelamos el bengalí original de la pregunta al responder
    if (currentExerciseType === 'audio-es') {
        const qWord = document.getElementById('quiz-question-word');
        if (qWord) qWord.textContent = currentCorrectItem.bangla;
    }

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        practiceScore++;
    } else {
        selectedBtn.classList.add('incorrect');
        // Marcar cuál era la correcta para retroalimentación
        buttons.forEach(btn => {
            if (currentExerciseType === 'es-bn') {
                const banglaText = btn.querySelector('.option-bangla-text')?.textContent;
                if (banglaText === currentCorrectItem.bangla) {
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

    // Mostrar botón de Siguiente palabra
    const btnNext = document.getElementById('btn-next-quiz');
    if (btnNext) btnNext.style.display = 'block';
}

function handleVocabSearch() {
    currentAlphabetHighlightLetter = null; // Limpiar destaque de alfabeto al buscar manualmente
    const searchInput = document.getElementById('vocab-search-input');
    const btnClear = document.getElementById('btn-clear-search');
    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();

    // Mostrar/ocultar el botón para borrar texto
    if (btnClear) {
        btnClear.style.display = query ? 'block' : 'none';
    }

    // Si el campo de búsqueda está vacío, volvemos a la categoría normal
    if (!query) {
        // Volver a activar visualmente el botón de la categoría actual
        const catButtons = document.querySelectorAll('#vocab-categories-bar .cat-btn');
        catButtons.forEach(btn => {
            const onclickAttr = btn.getAttribute('onclick') || "";
            if (onclickAttr.includes(`'${currentVocabCategory}'`)) {
                btn.classList.add('active');
            }
        });
        
        // Volver a pintar las flashcards normales
        const container = document.getElementById('vocab-container');
        if (!container) return;
        container.innerHTML = '';

        const filtered = VOCAB_DATA.filter(item => item.category === currentVocabCategory);

        filtered.forEach(item => {
            const wrapper = createVocabCardElement(item);
            container.appendChild(wrapper);
        });
        return;
    }

    // Desactivar todos los estados activos de categorías durante la búsqueda global
    const catButtons = document.querySelectorAll('#vocab-categories-bar .cat-btn');
    catButtons.forEach(btn => btn.classList.remove('active'));

    const container = document.getElementById('vocab-container');
    if (!container) return;
    container.innerHTML = '';

    // Buscar en todo el dataset de vocabulario (búsqueda inteligente global)
    const filtered = VOCAB_DATA.filter(item => {
        return item.bangla.toLowerCase().includes(query) ||
               item.pronunciation.toLowerCase().includes(query) ||
               item.spanish.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        // Inyectar vista de "Sin resultados"
        container.innerHTML = `
            <div class="no-results-message" style="grid-column: 1 / -1;">
                <span class="sad-emoji">😢</span>
                <p>No encontramos resultados para "<strong>${searchInput.value}</strong>"</p>
                <button class="btn btn-outline btn-sm" onclick="clearVocabSearch()">Restablecer búsqueda</button>
            </div>
        `;
        return;
    }

    // Renderizar tarjetas encontradas
    filtered.forEach(item => {
        const wrapper = createVocabCardElement(item);
        container.appendChild(wrapper);
    });
}

function clearVocabSearch() {
    const searchInput = document.getElementById('vocab-search-input');
    if (searchInput) {
        searchInput.value = '';
        handleVocabSearch();
    }
}

function nextDialogue() {
    stopAutoplay();
    const nextIndex = (currentConversationIndex + 1) % CONVERSATIONS_DATA.length;
    selectConversation(nextIndex);
}


/* --------------------------------------------------------------------------
   7.5 TEXT-TO-SPEECH (TTS) AUDIO SYNTHESIS ENGINE
   -------------------------------------------------------------------------- */

let currentAudio = null;

function playBengaliAudio(text, event, onEndedCallback) {
    if (event) {
        event.stopPropagation(); // Evitar que el clic voltee la tarjeta flashcard
    }
    
    // Detener cualquier audio anterior en reproducción para evitar superposiciones
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.src = "";
    }
    
    // URL oficial de Google Translate TTS (usando client=tw-ob para acceso libre y gratuito sin tokens)
    const url = "https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=" + encodeURIComponent(text);
    
    currentAudio = new Audio(url);
    if (onEndedCallback) {
        currentAudio.addEventListener('ended', onEndedCallback);
    }
    currentAudio.play().catch(err => {
        console.warn("No se pudo reproducir el audio de Google Translate TTS (verifique su conexión a internet):", err);
        // Fallback defensivo para que el autoplay no se quede bloqueado si falla el audio
        if (onEndedCallback) {
            setTimeout(onEndedCallback, 1500);
        }
    });
}

function toggleVocabCard(cardEl, banglaText, event) {
    // Si hicieron clic en el botón de altavoz manual dentro de la tarjeta, evitamos el volteo
    if (event && event.target.closest('.audio-btn')) {
        return;
    }
    
    const isFlipped = cardEl.classList.toggle('flipped');
    
    // Si se acaba de voltear hacia atrás (mostrando el significado), pronunciamos automáticamente
    if (isFlipped) {
        playBengaliAudio(banglaText);
    }
}


/* --------------------------------------------------------------------------
   7.7 MÓDULO: CAMINO DE APRENDIZAJE, CUESTIONARIOS Y GIMNASIOS (Premium)
   -------------------------------------------------------------------------- */

const NUMEROS_MAP = [
    { value: 0, bangla: "০", phonetic: "shunno" },
    { value: 1, bangla: "১", phonetic: "ek" },
    { value: 2, bangla: "২", phonetic: "dui" },
    { value: 3, bangla: "৩", phonetic: "tin" },
    { value: 4, bangla: "৪", phonetic: "char" },
    { value: 5, bangla: "৫", phonetic: "paach" },
    { value: 6, bangla: "৬", phonetic: "chhoy" },
    { value: 7, bangla: "৭", phonetic: "shat" },
    { value: 8, bangla: "৮", phonetic: "at" },
    { value: 9, bangla: "৯", phonetic: "noy" },
    { value: 10, bangla: "১০", phonetic: "dosh" },
    { value: 11, bangla: "১১", phonetic: "egaro" },
    { value: 12, bangla: "১২", phonetic: "baro" },
    { value: 13, bangla: "১৩", phonetic: "tero" },
    { value: 14, bangla: "১৪", phonetic: "choudo" },
    { value: 15, bangla: "১৫", phonetic: "ponero" },
    { value: 16, bangla: "১৬", phonetic: "sholo" },
    { value: 17, bangla: "১৭", phonetic: "shotoro" },
    { value: 18, bangla: "১৮", phonetic: "atharo" },
    { value: 19, bangla: "১৯", phonetic: "unish" },
    { value: 20, bangla: "২০", phonetic: "bish" },
    { value: 21, bangla: "২১", phonetic: "ekush" },
    { value: 22, bangla: "২২", phonetic: "baish" },
    { value: 23, bangla: "২৩", phonetic: "teish" },
    { value: 24, bangla: "২৪", phonetic: "chobbish" },
    { value: 25, bangla: "২৫", phonetic: "pochish" },
    { value: 26, bangla: "২৬", phonetic: "chhabbish" },
    { value: 27, bangla: "২৭", phonetic: "shatash" },
    { value: 28, bangla: "২৮", phonetic: "atash" },
    { value: 29, bangla: "২৯", phonetic: "unotirish" },
    { value: 30, bangla: "৩০", phonetic: "tirish" },
    { value: 31, bangla: "৩১", phonetic: "ektirish" },
    { value: 32, bangla: "৩২", phonetic: "botirish" },
    { value: 33, bangla: "৩৩", phonetic: "tetirish" },
    { value: 34, bangla: "৩৪", phonetic: "choutirish" },
    { value: 35, bangla: "৩৫", phonetic: "poytirish" },
    { value: 36, bangla: "৩৬", phonetic: "chhotirish" },
    { value: 37, bangla: "৩৭", phonetic: "shat-tirish" },
    { value: 38, bangla: "৩৮", phonetic: "attirish" },
    { value: 39, bangla: "৩৯", phonetic: "unochollish" },
    { value: 40, bangla: "৪০", phonetic: "chollish" },
    { value: 41, bangla: "৪১", phonetic: "ekchollish" },
    { value: 42, bangla: "৪২", phonetic: "biahchollish" },
    { value: 43, bangla: "৪৩", phonetic: "tetchollish" },
    { value: 44, bangla: "৪৪", phonetic: "chouchollish" },
    { value: 45, bangla: "৪৫", phonetic: "poychollish" },
    { value: 46, bangla: "৪৬", phonetic: "chhochollish" },
    { value: 47, bangla: "৪৭", phonetic: "shatchollish" },
    { value: 48, bangla: "৪৮", phonetic: "atchollish" },
    { value: 49, bangla: "৪৯", phonetic: "unoponchash" },
    { value: 50, bangla: "৫০", phonetic: "ponchash" },
    { value: 51, bangla: "৫১", phonetic: "ekanno" },
    { value: 52, bangla: "৫২", phonetic: "bahanno" },
    { value: 53, bangla: "৫৩", phonetic: "tippanno" },
    { value: 54, bangla: "৫৪", phonetic: "chouanno" },
    { value: 55, bangla: "৫৫", phonetic: "ponchanno" },
    { value: 56, bangla: "৫৬", phonetic: "chhappanno" },
    { value: 57, bangla: "৫৭", phonetic: "shatanno" },
    { value: 58, bangla: "৫৮", phonetic: "atanno" },
    { value: 59, bangla: "৫৯", phonetic: "unoshait" },
    { value: 60, bangla: "৬০", phonetic: "shait" },
    { value: 61, bangla: "৬১", phonetic: "ekshotti" },
    { value: 62, bangla: "৬২", phonetic: "bashotti" },
    { value: 63, bangla: "৬৩", phonetic: "teshotti" },
    { value: 64, bangla: "৬৪", phonetic: "choushotti" },
    { value: 65, bangla: "৬৫", phonetic: "poyshotti" },
    { value: 66, bangla: "৬৬", phonetic: "chheshotti" },
    { value: 67, bangla: "৬৭", phonetic: "shatshotti" },
    { value: 68, bangla: "৬৮", phonetic: "atshotti" },
    { value: 69, bangla: "৬৯", phonetic: "unoshottor" },
    { value: 70, bangla: "৭০", phonetic: "shottor" },
    { value: 71, bangla: "৭১", phonetic: "ekattor" },
    { value: 72, bangla: "৭২", phonetic: "bahattor" },
    { value: 73, bangla: "৭৩", phonetic: "tiattor" },
    { value: 74, bangla: "৭৪", phonetic: "chouattor" },
    { value: 75, bangla: "৭৫", phonetic: "pochattor" },
    { value: 76, bangla: "৭৬", phonetic: "chhiattor" },
    { value: 77, bangla: "৭৭", phonetic: "shatattor" },
    { value: 78, bangla: "৭৮", phonetic: "atattor" },
    { value: 79, bangla: "৭৯", phonetic: "unonash-shi" },
    { value: 80, bangla: "৮০", phonetic: "ashi" },
    { value: 81, bangla: "৮১", phonetic: "ekashi" },
    { value: 82, bangla: "৮২", phonetic: "birashi" },
    { value: 83, bangla: "৮৩", phonetic: "tiashi" },
    { value: 84, bangla: "৮৪", phonetic: "chourashi" },
    { value: 85, bangla: "৮৫", phonetic: "pochashi" },
    { value: 86, bangla: "৮৬", phonetic: "chhiashi" },
    { value: 87, bangla: "৮৭", phonetic: "shatashi" },
    { value: 88, bangla: "৮৮", phonetic: "atashi" },
    { value: 89, bangla: "৮৯", phonetic: "unonobboi" },
    { value: 90, bangla: "৯০", phonetic: "nobboi" },
    { value: 91, bangla: "৯১", phonetic: "ekanobboi" },
    { value: 92, bangla: "৯২", phonetic: "biranobboi" },
    { value: 93, bangla: "৯৩", phonetic: "tiranobboi" },
    { value: 94, bangla: "৯৪", phonetic: "chouranobboi" },
    { value: 95, bangla: "৯৫", phonetic: "pochanobboi" },
    { value: 96, bangla: "৯৬", phonetic: "chheanobboi" },
    { value: 97, bangla: "৯৭", phonetic: "shatanobboi" },
    { value: 98, bangla: "৯৮", phonetic: "atanobboi" },
    { value: 99, bangla: "৯৯", phonetic: "niranobboi" },
    { value: 100, bangla: "১০০", phonetic: "eksho" }
];

let LECCIONES_DATA = [];

let userProgress = {
    completedLessons: [],
    currentStreak: 0,
    lastActiveDate: "",
    scorePoints: 0,
    correctAnswers: 0,
    badges: [], // Insignias de hito
    completedGymLevels: []
};

// Configuración de los 24 niveles del juego numérico
const NUM_GAME_LEVELS = [
    // Bloque 1: El Bazar de Dhaka (Cifras 1-10)
    { id: 1, block: 1, blockName: "Bloque 1: El Bazar de Dhaka (Cifras 1-10)", name: "Primer Regateo", range: "1-5", mode: "opciones", target: 3, ttsRequired: false },
    { id: 2, block: 1, blockName: "Bloque 1: El Bazar de Dhaka (Cifras 1-10)", name: "Los Números del Té", range: "1-10", mode: "opciones", target: 4, ttsRequired: false },
    { id: 3, block: 1, blockName: "Bloque 1: El Bazar de Dhaka (Cifras 1-10)", name: "Oído en el Bazar", range: "1-10", mode: "opciones", target: 4, ttsRequired: true },
    { id: 4, block: 1, blockName: "Bloque 1: El Bazar de Dhaka (Cifras 1-10)", name: "Cajero Veloz", range: "1-10", mode: "escritura", target: 3, ttsRequired: false },
    
    // Bloque 2: Logística en la Calle (Cifras 1-20)
    { id: 5, block: 2, blockName: "Bloque 2: Logística en la Calle (Cifras 1-20)", name: "Tarifa de Rickshaw", range: "1-15", mode: "opciones", target: 4, ttsRequired: false },
    { id: 6, block: 2, blockName: "Bloque 2: Logística en la Calle (Cifras 1-20)", name: "El Regateo del CNG", range: "1-20", mode: "opciones", target: 5, ttsRequired: false },
    { id: 7, block: 2, blockName: "Bloque 2: Logística en la Calle (Cifras 1-20)", name: "Oído Callejero", range: "1-20", mode: "opciones", target: 4, ttsRequired: true },
    { id: 8, block: 2, blockName: "Bloque 2: Logística en la Calle (Cifras 1-20)", name: "Dirección Rápida", range: "1-20", mode: "escritura", target: 4, ttsRequired: false },
    
    // Bloque 3: Alimentos y Comer Fuera (Cifras 1-50)
    { id: 9, block: 3, blockName: "Bloque 3: Alimentos y Comer Fuera (Cifras 1-50)", name: "El Puesto de Fuchka", range: "10-30", mode: "opciones", target: 5, ttsRequired: false },
    { id: 10, block: 3, blockName: "Bloque 3: Alimentos y Comer Fuera (Cifras 1-50)", name: "Propina Justa", range: "1-50", mode: "opciones", target: 5, ttsRequired: false },
    { id: 11, block: 3, blockName: "Bloque 3: Alimentos y Comer Fuera (Cifras 1-50)", name: "Camarero Hablador", range: "1-50", mode: "opciones", target: 5, ttsRequired: true },
    { id: 12, block: 3, blockName: "Bloque 3: Alimentos y Comer Fuera (Cifras 1-50)", name: "Caja del Restaurante", range: "1-50", mode: "escritura", target: 4, ttsRequired: false },
    
    // Bloque 4: Alquileres y Grandes Gastos (Cifras 1-100)
    { id: 13, block: 4, blockName: "Bloque 4: Alquileres y Grandes Gastos (Cifras 1-100)", name: "Pago del Staff", range: "50-100", mode: "opciones", target: 5, ttsRequired: false },
    { id: 14, block: 4, blockName: "Bloque 4: Alquileres y Grandes Gastos (Cifras 1-100)", name: "Cambio de Moneda", range: "1-100", mode: "opciones", target: 5, ttsRequired: false },
    { id: 15, block: 4, blockName: "Bloque 4: Alquileres y Grandes Gastos (Cifras 1-100)", name: "Dictado de Precios", range: "1-100", mode: "opciones", target: 5, ttsRequired: true },
    { id: 16, block: 4, blockName: "Bloque 4: Alquileres y Grandes Gastos (Cifras 1-100)", name: "Factura de Luz", range: "1-100", mode: "escritura", target: 5, ttsRequired: false },
    
    // Bloque 5: Comercio de Bangladesh (Grandes Cifras, Lakh & Crore)
    { id: 17, block: 5, blockName: "Bloque 5: Comercio de Bangladesh (Lakh & Crore)", name: "El Gran Hajar (Miles)", range: "1,000-10,000", mode: "opciones", target: 5, ttsRequired: false },
    { id: 18, block: 5, blockName: "Bloque 5: Comercio de Bangladesh (Lakh & Crore)", name: "Introducción al Lakh", range: "10,000-1,00,000", mode: "opciones", target: 5, ttsRequired: false },
    { id: 19, block: 5, blockName: "Bloque 5: Comercio de Bangladesh (Lakh & Crore)", name: "Compras de Lujo", range: "50,000-1,00,000", mode: "opciones", target: 5, ttsRequired: true },
    { id: 20, block: 5, blockName: "Bloque 5: Comercio de Bangladesh (Lakh & Crore)", name: "Grandes Transacciones", range: "10,000-1,00,000", mode: "escritura", target: 5, ttsRequired: false },
    
    // Bloque 6: Desafíos Extremos (Dhaka Legend)
    { id: 21, block: 6, blockName: "Bloque 6: Desafíos Extremos (Dhaka Legend)", name: "Desafío de Velocidad", range: "1-100", mode: "opciones", target: 7, ttsRequired: false },
    { id: 22, block: 6, blockName: "Bloque 6: Desafíos Extremos (Dhaka Legend)", name: "Maestro de Escritura", range: "1-1,000", mode: "escritura", target: 6, ttsRequired: false },
    { id: 23, block: 6, blockName: "Bloque 6: Desafíos Extremos (Dhaka Legend)", name: "Dictado Avanzado", range: "1,000-1,00,000", mode: "opciones", target: 6, ttsRequired: true },
    { id: 24, block: 6, blockName: "Bloque 6: Desafíos Extremos (Dhaka Legend)", name: "Leyenda de Dhaka", range: "1-10,00,000", mode: "escritura", target: 7, ttsRequired: false }
];

let activeGymLevelConfig = null;

// Variables para control interactivo
let currentLessonInViewer = null;
let currentTheoryPage = 0;
let currentQuizLesson = null;
let currentQuizStep = 0;
let quizAnswersCorrect = 0;
let isMilestoneExamActive = false;
let isGlobalExamActive = false;
let currentMilestoneExamId = null;
let examQuestions = [];

// Variables para autoplay de quiz y sugerencia de lección
let quizAutoplayInterval = null;
let quizAutoplayTimeout = null;
let nextSuggestedLessonId = null;

// Variables de Sesión para Gimnasio de Números
let numGameStreak = 0;
let numGameCorrectCount = 0;
let numGameIncorrectCount = 0;
let numGameSessionErrors = [];
let currentNumGameQuestion = null;

// Variables de Sesión para Gimnasio de Letras
let letterGymScore = 0;
let currentLetterGymQuestion = null;


/* --------------------------------------------------------------------------
   MÉTODOS CORE DE PROGRESO Y GAMIFICACIÓN
   -------------------------------------------------------------------------- */

function initializeProgress() {
    const stored = localStorage.getItem("userProgress");
    if (stored) {
        try {
            userProgress = JSON.parse(stored);
            if (!userProgress.badges) userProgress.badges = [];
            if (!userProgress.completedGymLevels) userProgress.completedGymLevels = [];
            if (!userProgress.favoriteFichas) userProgress.favoriteFichas = [];
            if (!userProgress.bestScores) userProgress.bestScores = {};
        } catch (e) {
            console.error("Error al parsear el progreso del usuario:", e);
        }
    } else {
        userProgress = {
            completedLessons: [],
            currentStreak: 0,
            lastActiveDate: "",
            scorePoints: 0,
            correctAnswers: 0,
            badges: [],
            completedGymLevels: [],
            favoriteFichas: [],
            bestScores: {}
        };
    }

    if (userProgress.showTransliteration === undefined) {
        userProgress.showTransliteration = true;
    }
    showTransliteration = userProgress.showTransliteration;
    const checkTrans = document.getElementById("toggle-transliteration");
    if (checkTrans) {
        checkTrans.checked = showTransliteration;
    }
    
    updateStreak();
    saveProgress();
}

function saveProgress() {
    localStorage.setItem("userProgress", JSON.stringify(userProgress));
    
    // Actualizar elementos visuales del perfil del Hub
    const streakEl = document.getElementById("user-streak");
    const xpEl = document.getElementById("user-xp");
    const badgesEl = document.getElementById("user-badges");
    
    if (streakEl) streakEl.textContent = `${userProgress.currentStreak} días`;
    if (xpEl) xpEl.textContent = `${userProgress.scorePoints} XP`;
    
    if (badgesEl) {
        if (userProgress.badges.length === 0) {
            badgesEl.innerHTML = '<span class="badge-placeholder">Aún sin insignias. ¡Completa exámenes de hito!</span>';
        } else {
            badgesEl.innerHTML = "";
            userProgress.badges.forEach(b => {
                const badgeSpan = document.createElement("span");
                badgeSpan.className = "gold-badge-icon";
                if (b === "insignia_oro_unidad1") {
                    badgeSpan.innerHTML = `🏅 Insignia de Oro: Unidad 1`;
                } else if (b === "insignia_oro_unidad2") {
                    badgeSpan.innerHTML = `🏅 Insignia de Oro: Unidad 2`;
                } else if (b === "insignia_oro_global") {
                    badgeSpan.innerHTML = `🎓 Insignia de Oro Global`;
                    badgeSpan.style.borderColor = "#ffd700";
                    badgeSpan.style.background = "#fffbeb";
                    badgeSpan.style.color = "#b45309";
                } else {
                    badgeSpan.innerHTML = `🏅 ${b}`;
                }
                badgesEl.appendChild(badgeSpan);
            });
        }
    }
}

function updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    
    if (!userProgress.lastActiveDate) {
        userProgress.currentStreak = 1;
    } else {
        const lastDate = new Date(userProgress.lastActiveDate);
        const currentDate = new Date(today);
        const diffTime = Math.abs(currentDate - lastDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            // Un día de diferencia exacto -> Incrementar racha
            userProgress.currentStreak += 1;
        } else if (diffDays > 1) {
            // Pasó más de un día -> Reiniciar racha
            userProgress.currentStreak = 1;
        }
        // Si diffDays === 0 se mantiene igual (es el mismo día de actividad)
    }
    userProgress.lastActiveDate = today;
}

function playSynthSound(type) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (!ctx) return;

        if (type === 'victory') {
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
            const times = [0, 0.08, 0.16, 0.24];
            notes.forEach((freq, idx) => {
                const noteOsc = ctx.createOscillator();
                const noteGain = ctx.createGain();
                noteOsc.type = 'triangle';
                noteOsc.frequency.setValueAtTime(freq, ctx.currentTime + times[idx]);
                
                noteGain.gain.setValueAtTime(0.0, ctx.currentTime + times[idx]);
                noteGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + times[idx] + 0.02);
                noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + times[idx] + 0.4);
                
                noteOsc.connect(noteGain);
                noteGain.connect(ctx.destination);
                
                noteOsc.start(ctx.currentTime + times[idx]);
                noteOsc.stop(ctx.currentTime + times[idx] + 0.45);
            });
            return;
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        if (type === 'success') {
            osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
            osc.start();
            osc.stop(ctx.currentTime + 0.3);
        } else if (type === 'fail') {
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.25);
            gain.gain.setValueAtTime(0.12, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
            osc.start();
            osc.stop(ctx.currentTime + 0.25);
        }
    } catch (e) {
        console.warn("Sonido sintético Web Audio no disponible:", e);
    }
}

function triggerConfetti() {
    const container = document.querySelector(".results-summary");
    if (!container) return;

    const shapes = ['circle', 'square', 'triangle'];
    const colors = [
        '#F42A41', // Red
        '#006A4E', // Green
        '#3b82f6', // Blue
        '#eab308', // Yellow
        '#a855f7', // Purple
        '#ff7849', // Orange
        '#22c55e'  // Light green
    ];

    const particleCount = 60;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.className = "confetti-particle";

        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.floor(Math.random() * 8) + 8; // 8px to 16px
        const left = Math.random() * 100; // 0% to 100% of container width
        const delay = Math.random() * 2; // 0s to 2s
        const duration = Math.random() * 2 + 2; // 2s to 4s

        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;

        if (shape === 'circle') {
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = color;
            particle.style.borderRadius = "50%";
        } else if (shape === 'square') {
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = color;
        } else if (shape === 'triangle') {
            particle.style.width = "0";
            particle.style.height = "0";
            particle.style.borderLeft = `${size / 2}px solid transparent`;
            particle.style.borderRight = `${size / 2}px solid transparent`;
            particle.style.borderBottom = `${size}px solid ${color}`;
            particle.style.backgroundColor = "transparent";
        }

        container.appendChild(particle);

        // Remove element after animation completes to avoid memory leaks
        setTimeout(() => {
            particle.remove();
        }, (delay + duration) * 1000);
    }
}


/* --------------------------------------------------------------------------
   MÁQUINA DE ESTADOS Y CONTROL DE PANTALLAS
   -------------------------------------------------------------------------- */

function showAprendizajeHub() {
    clearQuizAutoplay();
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    const hubScreen = document.getElementById("aprendizaje-hub-screen");
    if (hubScreen) hubScreen.classList.remove("hidden");
    updateRoadmapDOM();
    updateFloatingLessonButtonVisibility();

    // Autoscroll automático suave para centrar la lección actual activa al entrar al Hub
    setTimeout(() => {
        scrollToActiveLesson();
    }, 150);
}

function scrollToActiveLesson() {
    // Buscar el nodo actual activo en el Roadmap (lección actual o examen de hito actual)
    const activeNode = document.querySelector(".roadmap-node.current");
    if (activeNode) {
        activeNode.scrollIntoView({ behavior: "smooth", block: "center" });
        
        // Agregar un efecto de parpadeo temporal al nodo para llamar la atención del usuario
        activeNode.classList.add("highlight-pulse");
        setTimeout(() => {
            activeNode.classList.remove("highlight-pulse");
        }, 1500);
    }
}

function initializeLearningModule() {
    initializeProgress();
    showAprendizajeHub();
}

function updateRoadmapDOM() {
    const treeContainer = document.getElementById("roadmap-tree");
    if (!treeContainer) return;
    
    treeContainer.innerHTML = "";
    
    // Almacenamos el estado desbloqueable. La primera lección siempre está disponible.
    let nextUnlocked = true;
    
    // Iteramos por las lecciones
    LECCIONES_DATA.forEach((lesson, index) => {
        // Separador para la Unidad 1
        if (index === 0) {
            const unitHeader = document.createElement("div");
            unitHeader.className = "roadmap-unit-header unit-1";
            unitHeader.innerHTML = `
                <div class="unit-badge">UNIDAD 1</div>
                <h3 class="unit-title">Fundamentos de Supervivencia 🇧🇩</h3>
                <p class="unit-subtitle">Aprende los pilares básicos, saludos, números, días de la semana y vocabulario del bazar.</p>
                <button class="btn btn-outline btn-sm btn-read-unit-book" onclick="openUnitAsBook(1)" style="margin-top: 0.75rem; border-color: var(--primary-color); color: var(--primary-color); font-weight: 600;">📖 Leer Unidad 1 como Libro</button>
            `;
            treeContainer.appendChild(unitHeader);
        }

        // Separador para la Unidad 2
        if (lesson.id === "leccion_06") {
            const unitHeader = document.createElement("div");
            unitHeader.className = "roadmap-unit-header unit-2";
            unitHeader.innerHTML = `
                <div class="unit-badge">UNIDAD 2</div>
                <h3 class="unit-title">Autonomía y Logística Urbana 🚗</h3>
                <p class="unit-subtitle">Domina los trayectos urbanos en rickshaw, la gastronomía local, verbos prácticos y cortesía social avanzada.</p>
                <button class="btn btn-outline btn-sm btn-read-unit-book" onclick="openUnitAsBook(2)" style="margin-top: 0.75rem; border-color: var(--primary-color); color: var(--primary-color); font-weight: 600;">📖 Leer Unidad 2 como Libro</button>
            `;
            treeContainer.appendChild(unitHeader);
        }

        const isCompleted = userProgress.completedLessons.includes(lesson.id);
        const isCurrent = nextUnlocked && !isCompleted;
        const isBlocked = !isCompleted && !isCurrent;
        
        // El siguiente nodo se bloquea si este no está completado
        if (!isCompleted) {
            nextUnlocked = false;
        }
        
        const stateClass = isCompleted ? "completed" : (isCurrent ? "current" : "blocked");
        
        const nodeDiv = document.createElement("div");
        nodeDiv.className = `roadmap-node ${stateClass}`;
        nodeDiv.setAttribute("data-lesson-id", lesson.id);
        
        const badgeWrapper = document.createElement("div");
        badgeWrapper.className = "node-badge-wrapper";
        
        const button = document.createElement("button");
        button.className = "node-circle";
        if (isBlocked) {
            button.innerHTML = "🔒";
            button.disabled = true;
        } else {
            button.innerHTML = `<span class="node-icon">${lesson.categoriaIcono}</span>`;
            button.addEventListener("click", () => openLesson(lesson.id));
        }
        
        const statusCheck = document.createElement("div");
        statusCheck.className = "node-status-check";
        statusCheck.textContent = "✓";
        button.appendChild(statusCheck);
        badgeWrapper.appendChild(button);
        
        let displayTitle = lesson.titulo.split(": ")[1] || lesson.titulo;
        // Simplificación de textos para hacer el mapa visual ultra compacto y limpio, evitando desbordes
        const titleShorteners = {
            "Introducción al Bengalí": "Introducción",
            "Pronombres Personales y Posesivos": "Pronombres y Posesivos",
            "Días de la Semana y Tiempo": "Días de la Semana",
            "Números Básicos y Dinero": "Números y Dinero",
            "Rickshaws, CNG y Transporte": "Transporte y Rickshaws",
            "En el Mercado y Regateo": "Mercado y Regateo",
            "Conversación Social y Cortesía Avanzada": "Conversación y Cortesía",
            "Contexto Histórico y de Liberación": "Historia y Liberación"
        };
        if (titleShorteners[displayTitle]) {
            displayTitle = titleShorteners[displayTitle];
        }

        const infoText = document.createElement("div");
        infoText.className = "node-info-text";
        infoText.innerHTML = `
            <span class="node-label">UNIDAD ${lesson.unidad} • LECCIÓN ${lesson.numero}</span>
            <h4 class="node-title">${displayTitle}</h4>
        `;
        
        nodeDiv.appendChild(badgeWrapper);
        nodeDiv.appendChild(infoText);
        treeContainer.appendChild(nodeDiv);
        
        // INYECTAR EXÁMENES DE HITO COMO NODOS ESPECIALES
        if (lesson.id === "leccion_05") {
            // Insertar hito Examen 1
            const ex1Completed = userProgress.badges.includes("insignia_oro_unidad1");
            // Se desbloquea si todas las lecciones del bloque 1 están completadas
            const allL1Completed = ["leccion_00", "leccion_01", "leccion_02", "leccion_03", "leccion_esp_dias", "leccion_04", "leccion_05"].every(id => userProgress.completedLessons.includes(id));
            const ex1Current = allL1Completed && !ex1Completed;
            const ex1Blocked = !ex1Completed && !ex1Current;
            const ex1State = ex1Completed ? "completed" : (ex1Current ? "current" : "blocked");
            
            const milestoneNode = document.createElement("div");
            milestoneNode.className = `roadmap-node milestone-node ${ex1State}`;
            milestoneNode.setAttribute("data-lesson-id", "examen_1");
            
            const exBadgeWrapper = document.createElement("div");
            exBadgeWrapper.className = "node-badge-wrapper";
            
            const exButton = document.createElement("button");
            exButton.className = "node-circle";
            if (ex1Blocked) {
                exButton.innerHTML = "🔒";
                exButton.disabled = true;
            } else {
                exButton.innerHTML = `<span class="node-icon">🏆</span>`;
                exButton.addEventListener("click", () => openMilestoneExam("examen_1"));
            }
            
            const exStatusCheck = document.createElement("div");
            exStatusCheck.className = "node-status-check";
            exStatusCheck.textContent = "✓";
            exButton.appendChild(exStatusCheck);
            exBadgeWrapper.appendChild(exButton);
            
            const exInfoText = document.createElement("div");
            exInfoText.className = "node-info-text";
            exInfoText.innerHTML = `
                <span class="node-label" style="color: #d97706; font-weight: 800;">HITO 🏆 EXAMEN FINAL</span>
                <h4 class="node-title">Examen de Hito 1: Fundamentos</h4>
            `;
            
            milestoneNode.appendChild(exBadgeWrapper);
            milestoneNode.appendChild(exInfoText);
            treeContainer.appendChild(milestoneNode);
        }
        
        if (lesson.id === "leccion_esp_historia") {
            // Insertar hito Examen 2
            const ex2Completed = userProgress.badges.includes("insignia_oro_unidad2");
            // Se desbloquea si todas las lecciones del bloque 2 están completadas
            const allL2Completed = ["leccion_06", "leccion_07", "leccion_esp_transporte", "leccion_08", "leccion_09", "leccion_10", "leccion_esp_historia"].every(id => userProgress.completedLessons.includes(id));
            const ex2Current = allL2Completed && !ex2Completed;
            const ex2Blocked = !ex2Completed && !ex2Current;
            const ex2State = ex2Completed ? "completed" : (ex2Current ? "current" : "blocked");
            
            const milestoneNode = document.createElement("div");
            milestoneNode.className = `roadmap-node milestone-node ${ex2State}`;
            milestoneNode.setAttribute("data-lesson-id", "examen_2");
            
            const exBadgeWrapper = document.createElement("div");
            exBadgeWrapper.className = "node-badge-wrapper";
            
            const exButton = document.createElement("button");
            exButton.className = "node-circle";
            if (ex2Blocked) {
                exButton.innerHTML = "🔒";
                exButton.disabled = true;
            } else {
                exButton.innerHTML = `<span class="node-icon">🏆</span>`;
                exButton.addEventListener("click", () => openMilestoneExam("examen_2"));
            }
            
            const exStatusCheck = document.createElement("div");
            exStatusCheck.className = "node-status-check";
            exStatusCheck.textContent = "✓";
            exButton.appendChild(exStatusCheck);
            exBadgeWrapper.appendChild(exButton);
            
            const exInfoText = document.createElement("div");
            exInfoText.className = "node-info-text";
            exInfoText.innerHTML = `
                <span class="node-label" style="color: #d97706; font-weight: 800;">HITO 🏆 EXAMEN FINAL</span>
                <h4 class="node-title">Examen de Hito 2: Vida Cotidiana</h4>
            `;
            
            milestoneNode.appendChild(exBadgeWrapper);
            milestoneNode.appendChild(exInfoText);
            treeContainer.appendChild(milestoneNode);
        }
    });

    // EXAMEN FINAL GLOBAL 🎓
    const allLessonsCompleted = LECCIONES_DATA.every(l => userProgress.completedLessons.includes(l.id));
    const globalExCompleted = userProgress.badges.includes("insignia_oro_global");
    
    let globalState = "blocked";
    if (globalExCompleted) {
        globalState = "completed";
    } else if (allLessonsCompleted) {
        globalState = "current";
    }
    
    const globalNode = document.createElement("div");
    globalNode.className = `roadmap-node milestone-node ${globalState}`;
    globalNode.setAttribute("data-lesson-id", "examen_global");
    
    const globalBadgeWrapper = document.createElement("div");
    globalBadgeWrapper.className = "node-badge-wrapper";
    
    const globalButton = document.createElement("button");
    globalButton.className = "node-circle milestone-badge-global";
    if (globalState === "blocked") {
        globalButton.innerHTML = "🔒";
        globalButton.disabled = true;
    } else {
        globalButton.innerHTML = `<span class="node-icon">🎓</span>`;
        globalButton.addEventListener("click", () => openGlobalFinalExam());
    }
    
    const globalStatusCheck = document.createElement("div");
    globalStatusCheck.className = "node-status-check";
    globalStatusCheck.textContent = "✓";
    globalButton.appendChild(globalStatusCheck);
    globalBadgeWrapper.appendChild(globalButton);
    
    const globalInfoText = document.createElement("div");
    globalInfoText.className = "node-info-text";
    globalInfoText.innerHTML = `
        <span class="node-label" style="color: #ffd700; font-weight: 800;">CURSO COMPLETO • EVALUACIÓN</span>
        <h4 class="node-title">EXAMEN FINAL GLOBAL 🎓</h4>
    `;
    
    globalNode.appendChild(globalBadgeWrapper);
    globalNode.appendChild(globalInfoText);
    treeContainer.appendChild(globalNode);
}


/* --------------------------------------------------------------------------
   VISOR DE LIBRO DE UNIDAD CONTINUO
   -------------------------------------------------------------------------- */

let bookScrollListener = null;
let lastActiveBookSectionId = null;

const LESSON_FEATURED_FICHAS = {
    "leccion_00": { id: "cortesia", title: "Cortesía y Convivencia 🤝" },
    "leccion_01": { id: "cortesia", title: "Saludos y Cortesía 🤝" },
    "leccion_02": { id: "pronombres", title: "Pronombres Personales 👤" },
    "leccion_03": { id: "interrogativos", title: "Partículas Interrogativas ❓" },
    "leccion_esp_dias": { id: "estaciones", title: "Días de la semana y Tiempo 🌦️" },
    "leccion_04": { id: "estaciones", title: "Tiempo y Clima 🌦️" },
    "leccion_05": { id: "numeros", title: "Números y Comercio 💵" },
    "leccion_06": { id: "alimentos", title: "Alimentos y Vocabulario de Cocina 🍱" },
    "leccion_07": { id: "chofer", title: "Comandos de Tránsito 🚗" },
    "leccion_esp_transporte": { id: "chofer", title: "Comandos de Rickshaw y CNG 🚗" },
    "leccion_08": { id: "numeros", title: "Precios y Regateo 💵" },
    "leccion_09": { id: "cortesia", title: "Cortesía y Convivencia 🤝" },
    "leccion_10": { id: "verbos", title: "Verbos de Supervivencia 🏃" },
    "leccion_esp_historia": { id: "cortesia", title: "Cortesía y Cultura 🤝" }
};

function startQuizFromBook(lessonId) {
    const lesson = LECCIONES_DATA.find(l => l.id === lessonId);
    if (!lesson) return;
    currentLessonInViewer = lesson;
    startLessonQuiz();
}

function openUnitAsBook(unitId) {
    clearQuizAutoplay();
    lastActiveBookSectionId = null;
    
    // Ocultar todas las pantallas de aprendizaje
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    
    const libroScreen = document.getElementById("aprendizaje-libro-screen");
    if (!libroScreen) return;
    libroScreen.classList.remove("hidden");
    
    // Actualizar etiquetas y títulos de cabecera según la unidad
    const titleEl = document.getElementById("libro-viewer-title");
    const subtitleEl = document.getElementById("libro-viewer-subtitle");
    
    if (unitId === 1) {
        titleEl.textContent = "Unidad 1: Fundamentos de Supervivencia 🇧🇩";
        subtitleEl.textContent = "Lectura continua de las lecciones de fundamentos, vocabulario y repaso.";
    } else {
        titleEl.textContent = "Unidad 2: Autonomía y Logística Urbana 🚗";
        subtitleEl.textContent = "Lectura continua de las lecciones de transporte, mercado, gastronomía y cultura.";
    }
    
    // Filtrar lecciones por unidad
    const lessons = LECCIONES_DATA.filter(l => l.unidad === unitId);
    
    const sidebarContainer = document.getElementById("libro-sidebar");
    if (sidebarContainer) {
        sidebarContainer.innerHTML = "";
        const titleDiv = document.createElement("div");
        titleDiv.className = "book-sidebar-title";
        titleDiv.textContent = "Lecciones";
        sidebarContainer.appendChild(titleDiv);
    }

    const contentContainer = document.getElementById("libro-scroll-content");
    contentContainer.innerHTML = "";
    
    lessons.forEach(lesson => {
        const lessonSec = document.createElement("section");
        lessonSec.className = "book-lesson-section";
        lessonSec.id = `book-section-${lesson.id}`;
        
        // Evaluar si esta lección está desbloqueada en la progresión del Roadmap
        let isLessonUnlocked = false;
        if (lesson.id === "leccion_00") {
            isLessonUnlocked = true;
        } else {
            const currentIndex = LECCIONES_DATA.findIndex(l => l.id === lesson.id);
            if (currentIndex > 0) {
                const prevLesson = LECCIONES_DATA[currentIndex - 1];
                if (userProgress.completedLessons.includes(prevLesson.id)) {
                    isLessonUnlocked = true;
                }
            }
        }
        
        // Cabecera de la lección en formato de libro
        const headerDiv = document.createElement("div");
        headerDiv.className = "book-lesson-header";
        headerDiv.innerHTML = `
            <div class="book-lesson-title">
                <span>${lesson.categoriaIcono}</span>
                <span>Lección ${lesson.numero}: ${lesson.titulo.split(": ")[1] || lesson.titulo}</span>
            </div>
            <div class="book-lesson-subtitle">${lesson.subtitulo}</div>
        `;
        lessonSec.appendChild(headerDiv);
        
        // Secciones de teoría continuas
        lesson.paginasTeoria.forEach((theoryPage, pageIdx) => {
            const pageDiv = document.createElement("div");
            pageDiv.className = "book-theory-page";
            pageDiv.innerHTML = `
                <h4>${theoryPage.tituloPagina || `Parte ${pageIdx + 1}`}</h4>
                <div class="book-theory-text">${theoryPage.contenidoHtml}</div>
            `;
            lessonSec.appendChild(pageDiv);
        });
        
        // Tabla de Vocabulario
        if (lesson.vocabulario && lesson.vocabulario.length > 0) {
            const vocabContainer = document.createElement("div");
            vocabContainer.className = "book-vocab-container";
            vocabContainer.innerHTML = `<h4>Vocabulario Clave</h4>`;
            
            const tableWrapper = document.createElement("div");
            tableWrapper.className = "book-vocab-table-wrapper";
            
            const table = document.createElement("table");
            table.className = "book-vocab-table";
            
            const thead = document.createElement("thead");
            thead.innerHTML = `
                <tr>
                    <th>Bengalí</th>
                    <th>Pronunciación</th>
                    <th>Español</th>
                    <th style="width: 50px; text-align: center;">Audio</th>
                </tr>
            `;
            table.appendChild(thead);
            
            const tbody = document.createElement("tbody");
            lesson.vocabulario.forEach(word => {
                const tr = document.createElement("tr");
                
                const tdBengali = document.createElement("td");
                tdBengali.className = "book-vocab-bengali";
                tdBengali.textContent = word.bangla;
                
                const tdPhonetic = document.createElement("td");
                tdPhonetic.className = "book-vocab-phonetic";
                tdPhonetic.textContent = word.fonetica;
                
                const tdSpanish = document.createElement("td");
                tdSpanish.className = "book-vocab-spanish";
                tdSpanish.textContent = word.espanol;
                
                const tdAudio = document.createElement("td");
                tdAudio.style.textAlign = "center";
                
                const audioBtn = document.createElement("button");
                audioBtn.className = "book-vocab-audio-btn";
                audioBtn.title = "Escuchar pronunciación";
                audioBtn.innerHTML = "🔊";
                audioBtn.addEventListener("click", (event) => {
                    playBengaliAudio(word.bangla, event);
                });
                
                tdAudio.appendChild(audioBtn);
                
                tr.appendChild(tdBengali);
                tr.appendChild(tdPhonetic);
                tr.appendChild(tdSpanish);
                tr.appendChild(tdAudio);
                
                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            tableWrapper.appendChild(table);
            vocabContainer.appendChild(tableWrapper);
            lessonSec.appendChild(vocabContainer);
        }

        // Ficha recomendada
        const featured = LESSON_FEATURED_FICHAS[lesson.id];
        if (featured) {
            const fichaBox = document.createElement("div");
            fichaBox.className = "book-featured-ficha-box";
            fichaBox.innerHTML = `
                <span class="ficha-hint-icon">📇</span>
                <span class="ficha-hint-text">Ficha recomendada: <strong>${featured.title}</strong></span>
                <button class="btn btn-outline btn-sm" onclick="openQuickCheatSheets('${featured.id}')" style="margin-left: auto;">
                    📖 Ver Ficha
                </button>
            `;
            lessonSec.appendChild(fichaBox);
        }

        // Simulador de chat recomendado
        const featuredChat = CONVERSATIONS_DATA.find(c => c.unlockLessonId === lesson.id);
        if (featuredChat) {
            const chatBox = document.createElement("div");
            chatBox.className = "book-chat-action-box";
            if (isLessonUnlocked) {
                chatBox.innerHTML = `
                    <span class="ficha-hint-icon">💬</span>
                    <span class="ficha-hint-text">Simulador de chat: <strong>${featuredChat.title}</strong></span>
                    <button class="btn btn-outline btn-sm" onclick="switchTab('conversaciones'); launchDialogueById('${featuredChat.id}')" style="margin-left: auto;">
                        Practicar
                    </button>
                `;
            } else {
                chatBox.className += " locked-dialogue-card"; // Atenuar caja
                chatBox.innerHTML = `
                    <span class="ficha-hint-icon">🔒</span>
                    <span class="ficha-hint-text" style="color: var(--text-muted);">Simulador de chat: <strong>${featuredChat.title}</strong> (Bloqueado)</span>
                    <button class="btn btn-secondary btn-sm" disabled style="margin-left: auto; cursor: not-allowed; opacity: 0.6;">
                        Bloqueado
                    </button>
                `;
            }
            lessonSec.appendChild(chatBox);
        }

        // Action box del quiz con high score logrado
        const quizActionBox = document.createElement("div");
        quizActionBox.className = "book-quiz-action-box";
        
        const isCompleted = userProgress.completedLessons.includes(lesson.id);
        const bestScore = userProgress.bestScores ? (userProgress.bestScores[lesson.id] || 0) : 0;
        const qCount = lesson.cuestionario ? lesson.cuestionario.length : 3;
        
        if (isLessonUnlocked) {
            let completionText = isCompleted 
                ? `✅ Completado • Mejor nota: <strong>${bestScore} / ${qCount}</strong>`
                : `⏳ Aún sin completar`;
                
            quizActionBox.innerHTML = `
                <div class="book-quiz-score-info">
                    <span>Cuestionario: ${qCount} Preguntas</span>
                    <span>${completionText}</span>
                </div>
                <button class="btn btn-primary btn-sm" onclick="startQuizFromBook('${lesson.id}')">
                    📝 Hacer Cuestionario
                </button>
            `;
        } else {
            quizActionBox.className += " locked-dialogue-card"; // Atenuar caja
            quizActionBox.innerHTML = `
                <div class="book-quiz-score-info" style="opacity: 0.7;">
                    <span style="color: var(--text-muted);">Cuestionario: ${qCount} Preguntas</span>
                    <span style="color: var(--accent-color); font-weight: 500;">🔒 Bloqueado (Completa la lección anterior)</span>
                </div>
                <button class="btn btn-secondary btn-sm" disabled style="cursor: not-allowed; opacity: 0.6;">
                    🔒 Bloqueado
                </button>
            `;
        }
        lessonSec.appendChild(quizActionBox);
        
        contentContainer.appendChild(lessonSec);

        // Sidebar link
        if (sidebarContainer) {
            const linkBtn = document.createElement("button");
            linkBtn.className = "book-sidebar-link";
            linkBtn.setAttribute("data-target", lesson.id);
            const shortTitle = lesson.titulo.split(": ")[1] || lesson.titulo;
            linkBtn.innerHTML = `<span class="sidebar-icon">${lesson.categoriaIcono}</span> <span class="sidebar-text">${shortTitle}</span>`;
            linkBtn.onclick = () => {
                const targetSec = document.getElementById(`book-section-${lesson.id}`);
                if (targetSec) {
                    targetSec.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            };
            sidebarContainer.appendChild(linkBtn);
        }
    });
    
    // Botón de pie de página para regresar al Hub del mapa
    const footerDiv = document.createElement("div");
    footerDiv.className = "book-footer-btn-container";
    
    const backBtn = document.createElement("button");
    backBtn.className = "btn btn-primary btn-lg";
    backBtn.innerHTML = "Volver al Mapa 🗺️";
    backBtn.addEventListener("click", () => {
        showAprendizajeHub();
    });
    footerDiv.appendChild(backBtn);
    contentContainer.appendChild(footerDiv);
    
    // Scroll Synchronization (Active Link Highlights) - Escucha de scroll a nivel de página (window) limpia y robusta
    if (bookScrollListener) {
        window.removeEventListener("scroll", bookScrollListener);
    }

    bookScrollListener = () => {
        const bookScreen = document.getElementById("aprendizaje-libro-screen");
        if (!bookScreen || bookScreen.classList.contains("hidden")) return;

        // Dynamic Sticky Header Compression (Desktop only)
        if (window.innerWidth > 768) {
            document.querySelectorAll('.book-lesson-header').forEach(header => {
                // top: 5rem is approx 80px. We check <= 81 to be safe
                if (header.getBoundingClientRect().top <= 81) {
                    header.classList.add('is-stuck');
                } else {
                    header.classList.remove('is-stuck');
                }
            });
        }

        let activeId = null;

        // Buscamos cuál sección está cruzando actualmente la cabecera visible de lectura
        // Usar direct getBoundingClientRect().top es sumamente confiable y libre de offsets absolutos
        lessons.forEach(lesson => {
            const targetSec = document.getElementById(`book-section-${lesson.id}`);
            if (targetSec) {
                const rect = targetSec.getBoundingClientRect();
                // Si la parte superior está a menos de 120px de la parte superior del viewport
                if (rect.top <= 120) {
                    activeId = lesson.id;
                }
            }
        });

        if (activeId && activeId !== lastActiveBookSectionId) {
            lastActiveBookSectionId = activeId;
            
            // 1. Resaltar enlace en la barra lateral
            if (sidebarContainer) {
                sidebarContainer.querySelectorAll(".book-sidebar-link").forEach(btn => {
                    if (btn.getAttribute("data-target") === activeId) {
                        btn.classList.add("active");
                    } else {
                        btn.classList.remove("active");
                    }
                });
                
                // Centrar de manera fluida y suave el botón activo
                const activeBtn = sidebarContainer.querySelector(`.book-sidebar-link.active`);
                if (activeBtn) {
                    if (window.innerWidth <= 768) {
                        // En móviles (barra horizontal), usar scrollIntoView es completamente seguro 
                        // ya que el desborde es puramente horizontal y jamás interfiere con el scroll vertical de la página
                        activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                    } else {
                        // En escritorios (barra vertical), solo desplazar si realmente hay desbordamiento vertical (overflow)
                        // y desplazarlo DIRECTAMENTE usando scrollTo en el propio contenedor para evitar conflictos con el scroll de página
                        if (sidebarContainer.scrollHeight > sidebarContainer.clientHeight) {
                            const containerHeight = sidebarContainer.clientHeight;
                            const btnTop = activeBtn.offsetTop;
                            const btnHeight = activeBtn.clientHeight;
                            
                            sidebarContainer.scrollTo({
                                top: btnTop - (containerHeight / 2) + (btnHeight / 2),
                                behavior: "smooth"
                            });
                        }
                    }
                }
            }
            
            // 2. Resaltar la sección actual en el cuerpo del libro (Focus Reading)
            lessons.forEach(lesson => {
                const targetSec = document.getElementById(`book-section-${lesson.id}`);
                if (targetSec) {
                    if (lesson.id === activeId) {
                        targetSec.classList.add("active-reading");
                    } else {
                        targetSec.classList.remove("active-reading");
                    }
                }
            });
        }
    };

    window.addEventListener("scroll", bookScrollListener);

    // Trigger una vez para resaltar el primer elemento inicialmente
    setTimeout(() => {
        if (lessons.length > 0) {
            // Resaltar primer enlace en sidebar
            if (sidebarContainer) {
                const firstLink = sidebarContainer.querySelector(".book-sidebar-link");
                if (firstLink) firstLink.classList.add("active");
            }
            // Resaltar primera sección en el cuerpo del libro
            const firstSec = document.getElementById(`book-section-${lessons[0].id}`);
            if (firstSec) firstSec.classList.add("active-reading");
            lastActiveBookSectionId = lessons[0].id;
        }
    }, 100);

    // Resetear scroll de la página al inicio de la lectura
    window.scrollTo({ top: 0, behavior: "instant" });
}

function openGlobalFinalExam() {
    clearQuizAutoplay();
    isGlobalExamActive = true;
    isMilestoneExamActive = false;
    currentQuizStep = 0;
    quizAnswersCorrect = 0;
    
    // Seleccionar 25 preguntas aleatorias del pool completo del curso
    examQuestions = [];
    const pool = LECCIONES_DATA.flatMap(l => l.cuestionario || []);
    
    // Mezcla aleatoria robusta
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    examQuestions = shuffled.slice(0, 25);
    
    // Cambiar pantallas
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    document.getElementById("aprendizaje-quiz-screen").classList.remove("hidden");
    
    document.getElementById("quiz-question-view").classList.remove("hidden");
    document.getElementById("quiz-results-view").classList.add("hidden");
    
    renderQuizQuestion();
    updateFloatingLessonButtonVisibility();
}


/* --------------------------------------------------------------------------
   VISOR DE LECCIONES INTERACTIVAS
   -------------------------------------------------------------------------- */

function openLesson(lessonId) {
    clearQuizAutoplay();
    const lesson = LECCIONES_DATA.find(l => l.id === lessonId);
    if (!lesson) return;
    
    // Ocultar hub y pantallas
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    
    const viewerScreen = document.getElementById("aprendizaje-viewer-screen");
    viewerScreen.classList.remove("hidden");
    
    // Inyectar titles
    document.getElementById("lesson-category-tag").textContent = `${lesson.categoriaIcono} Unidad ${lesson.unidad}`;
    document.getElementById("lesson-viewer-title").textContent = lesson.titulo;
    document.getElementById("lesson-viewer-subtitle").textContent = lesson.subtitulo;
    
    // Inyectar Teoría
    currentLessonInViewer = lesson;
    currentTheoryPage = 0;
    renderTheoryPage();
    
    // Actualizar texto del botón de inicio de cuestionario dinámicamente según la cantidad de preguntas real
    const startQuizBtn = document.getElementById("btn-start-quiz");
    if (startQuizBtn) {
        const qCount = lesson.cuestionario ? lesson.cuestionario.length : 5;
        startQuizBtn.textContent = `Comenzar Cuestionario (${qCount} Preguntas) 🎓`;
    }
    
    // Inyectar Vocabulario
    const vocabContainer = document.getElementById("lesson-vocab-content");
    vocabContainer.innerHTML = "";
    
    lesson.vocabulario.forEach(word => {
        const wrapper = document.createElement("div");
        wrapper.className = "lesson-vocab-card-wrapper";
        
        const card = document.createElement("div");
        card.className = "lesson-vocab-card";
        
        const front = document.createElement("div");
        front.className = "lesson-vocab-card-front";
        
        const info = document.createElement("div");
        info.className = "vocab-word-info";
        
        const bangla = document.createElement("span");
        bangla.className = "vocab-word-bangla";
        bangla.textContent = word.bangla;
        
        const fonetica = document.createElement("span");
        fonetica.className = "vocab-word-phonetic";
        fonetica.textContent = word.fonetica;
        
        info.appendChild(bangla);
        info.appendChild(fonetica);
        front.appendChild(info);
        
        const audioBtn = document.createElement("button");
        audioBtn.className = "audio-btn";
        audioBtn.innerHTML = "🔊";
        audioBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            playBengaliAudio(word.bangla, e);
        });
        front.appendChild(audioBtn);
        
        const back = document.createElement("div");
        back.className = "lesson-vocab-card-back";
        back.textContent = word.espanol;
        
        card.appendChild(front);
        card.appendChild(back);
        wrapper.appendChild(card);
        vocabContainer.appendChild(wrapper);
        
        // Listener de voltear
        card.addEventListener("click", (e) => {
            if (e.target.closest('.audio-btn')) return;
            const flipped = card.classList.toggle("flipped");
            if (flipped) {
                playBengaliAudio(word.bangla);
            }
        });
    });
    
    currentLessonInViewer = lesson;
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Actualizar visibilidad del botón flotante global
    updateFloatingLessonButtonVisibility();
}

function renderTheoryPage() {
    if (!currentLessonInViewer || !currentLessonInViewer.paginasTeoria) return;
    
    const pages = currentLessonInViewer.paginasTeoria;
    const page = pages[currentTheoryPage];
    if (!page) return;
    
    // Render body content
    const bodyEl = document.getElementById("lesson-theory-body");
    if (bodyEl) {
        bodyEl.innerHTML = `
            <h4 style="margin-top:0; color: var(--primary); font-size:1.15rem; margin-bottom: 0.75rem;">${page.tituloPagina}</h4>
            ${page.contenidoHtml}
        `;
    }
    
    // Update pagination controls
    const prevBtn = document.getElementById("btn-theory-prev");
    const nextBtn = document.getElementById("btn-theory-next");
    const indicator = document.getElementById("theory-page-indicator");
    
    if (indicator) {
        indicator.textContent = `Página ${currentTheoryPage + 1} de ${pages.length}`;
    }
    
    if (prevBtn) {
        prevBtn.disabled = (currentTheoryPage === 0);
    }
    
    if (nextBtn) {
        // If on the last page of the theory: change its text dynamically
        if (currentTheoryPage === pages.length - 1) {
            const qCount = currentLessonInViewer.cuestionario ? currentLessonInViewer.cuestionario.length : 5;
            nextBtn.textContent = `Comenzar Cuestionario (${qCount} preguntas) 🎓`;
            nextBtn.classList.remove("btn-outline");
            nextBtn.classList.add("btn-primary");
        } else {
            nextBtn.textContent = "Siguiente →";
            nextBtn.classList.add("btn-outline");
            nextBtn.classList.remove("btn-primary");
        }
    }
}

function prevTheoryPage() {
    if (currentTheoryPage > 0) {
        currentTheoryPage--;
        renderTheoryPage();
        const bodyEl = document.getElementById("lesson-theory-body");
        if (bodyEl) bodyEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function nextTheoryPage() {
    if (!currentLessonInViewer || !currentLessonInViewer.paginasTeoria) return;
    const pages = currentLessonInViewer.paginasTeoria;
    
    if (currentTheoryPage < pages.length - 1) {
        currentTheoryPage++;
        renderTheoryPage();
        const bodyEl = document.getElementById("lesson-theory-body");
        if (bodyEl) bodyEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
        startLessonQuiz();
    }
}

/* --------------------------------------------------------------------------
   TEMPORIZADORES DE AUTOPLAY Y UTILERÍAS DE MODAL DE ÉXITO
   -------------------------------------------------------------------------- */

function clearQuizAutoplay() {
    if (quizAutoplayInterval) {
        clearInterval(quizAutoplayInterval);
        quizAutoplayInterval = null;
    }
    if (quizAutoplayTimeout) {
        clearTimeout(quizAutoplayTimeout);
        quizAutoplayTimeout = null;
    }
}

function startQuizAutoplayTimer(nextBtn) {
    clearQuizAutoplay();
    
    let secondsLeft = 4;
    const baseText = nextBtn.textContent;
    
    updateNextButtonTextWithCountdown(nextBtn, baseText, secondsLeft);
    
    quizAutoplayInterval = setInterval(() => {
        secondsLeft--;
        if (secondsLeft > 0) {
            updateNextButtonTextWithCountdown(nextBtn, baseText, secondsLeft);
        } else {
            clearQuizAutoplay();
            nextBtn.click();
        }
    }, 1000);
}

function updateNextButtonTextWithCountdown(btn, baseText, seconds) {
    if (baseText.includes("Siguiente Pregunta")) {
        btn.textContent = `Siguiente Pregunta (${seconds}s) →`;
    } else if (baseText.includes("Ver Resultados") || baseText.includes("Mostrar Resultados")) {
        btn.textContent = `Ver Resultados (${seconds}s) 🎉`;
    } else {
        btn.textContent = `${baseText} (${seconds}s)`;
    }
}

function showLessonCompletionModal(completedId, xpGained, isExam) {
    const modal = document.getElementById("lesson-success-modal");
    if (!modal) return;
    
    modal.classList.remove("hidden");
    
    const titleEl = document.getElementById("success-modal-title");
    const descEl = document.getElementById("success-modal-desc");
    const nextBtn = document.getElementById("btn-success-modal-next");
    
    if (isExam) {
        titleEl.textContent = "¡Hito Alcanzado! 🏆";
        descEl.textContent = `Has aprobado con éxito el Examen de Hito. ¡Insignia digital de oro desbloqueada y sumas +${xpGained} XP!`;
    } else {
        titleEl.textContent = "¡Excelente Trabajo! 🎉";
        descEl.textContent = `Has completado con éxito la lección. ¡Sumas +${xpGained} XP!`;
    }
    
    nextSuggestedLessonId = null;
    let foundNext = false;
    
    for (let i = 0; i < LECCIONES_DATA.length; i++) {
        const lesson = LECCIONES_DATA[i];
        if (!userProgress.completedLessons.includes(lesson.id)) {
            nextSuggestedLessonId = lesson.id;
            foundNext = true;
            break;
        }
    }
    
    if (foundNext && nextSuggestedLessonId) {
        const nextLesson = LECCIONES_DATA.find(l => l.id === nextSuggestedLessonId);
        nextBtn.style.display = "block";
        nextBtn.textContent = `¡Siguiente Lección: ${nextLesson.titulo.split(": ")[1]}! 🚀`;
    } else {
        nextBtn.style.display = "none";
        descEl.textContent += " ¡Enhorabuena! Has completado con éxito todas las lecciones del curso. ¡Eres toda una leyenda de Amar Bangla! 🇧🇩";
    }
}

function closeSuccessModal() {
    const modal = document.getElementById("lesson-success-modal");
    if (modal) {
        modal.classList.add("hidden");
    }
    nextSuggestedLessonId = null;
}

function startNextSuggestedLesson() {
    if (nextSuggestedLessonId) {
        const lessonId = nextSuggestedLessonId;
        closeSuccessModal();
        openLesson(lessonId);
    }
}


/* --------------------------------------------------------------------------
   SIMULADOR DE CUESTIONARIOS (QUIZZES)
   -------------------------------------------------------------------------- */

function startLessonQuiz() {
    clearQuizAutoplay();
    if (!currentLessonInViewer) return;
    
    currentQuizLesson = currentLessonInViewer;
    currentQuizStep = 0;
    quizAnswersCorrect = 0;
    isMilestoneExamActive = false;
    isGlobalExamActive = false;
    
    // Cambiar pantallas
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    document.getElementById("aprendizaje-quiz-screen").classList.remove("hidden");
    
    document.getElementById("quiz-header-title").textContent = `Cuestionario: ${currentQuizLesson.titulo.split(": ")[1]}`;
    
    document.getElementById("quiz-question-view").classList.remove("hidden");
    document.getElementById("quiz-results-view").classList.add("hidden");
    
    renderQuizQuestion();
    
    // Actualizar visibilidad del botón flotante global
    updateFloatingLessonButtonVisibility();
}

function renderQuizQuestion() {
    clearQuizAutoplay();
    const questionContainer = document.getElementById("aprendizaje-quiz-options-container");
    questionContainer.innerHTML = "";
    
    const explanationBox = document.getElementById("quiz-explanation-box");
    explanationBox.classList.add("hidden");
    
    const actionContainer = document.getElementById("quiz-action-container");
    if (actionContainer) {
        actionContainer.innerHTML = "";
        actionContainer.classList.add("hidden");
    }
    
    let currentQuestion = null;
    let totalSteps = (isMilestoneExamActive || isGlobalExamActive) ? examQuestions.length : currentQuizLesson.cuestionario.length;
    
    if (isGlobalExamActive) {
        currentQuestion = examQuestions[currentQuizStep];
        document.getElementById("quiz-header-title").textContent = "Examen Final Global del Curso 🎓";
    } else if (isMilestoneExamActive) {
        currentQuestion = examQuestions[currentQuizStep];
        document.getElementById("quiz-header-title").textContent = `Examen Final: ${currentMilestoneExamId === "examen_1" ? "Fundamentos" : "Vida Cotidiana"}`;
    } else {
        currentQuestion = currentQuizLesson.cuestionario[currentQuizStep];
    }
    
    // Actualizar progreso
    const progressFill = document.getElementById("quiz-progress-bar-fill");
    const progressCounter = document.getElementById("quiz-progress-counter");
    
    const percent = (currentQuizStep / totalSteps) * 100;
    progressFill.style.width = `${percent}%`;
    progressCounter.textContent = `Pregunta ${currentQuizStep + 1} de ${totalSteps}`;
    
    document.getElementById("quiz-question-text").textContent = currentQuestion.pregunta;

    // Soporte para audio Text-to-Speech (TTS) en preguntas del cuestionario con autoplay
    let audioBtn = document.getElementById("quiz-question-audio-btn");
    if (audioBtn) audioBtn.remove();
    
    if (currentQuestion.audioText) {
        audioBtn = document.createElement("button");
        audioBtn.id = "quiz-question-audio-btn";
        audioBtn.className = "audio-btn-large";
        audioBtn.style.margin = "0.75rem auto 0 auto";
        audioBtn.innerHTML = "🔊";
        audioBtn.title = "Escuchar audio de la pregunta";
        audioBtn.onclick = () => playBengaliAudio(currentQuestion.audioText);
        
        const qBox = document.querySelector(".question-box");
        if (qBox) {
            qBox.appendChild(audioBtn);
        }
        
        // Autoplay del audio de la pregunta
        playBengaliAudio(currentQuestion.audioText);
    }
    
    currentQuestion.opciones.forEach((opcion, index) => {
        const btn = document.createElement("button");
        btn.className = "quiz-option-btn";
        btn.textContent = opcion;
        btn.addEventListener("click", () => handleQuizOptionClick(index, btn));
        questionContainer.appendChild(btn);
    });
}

function handleQuizOptionClick(selectedIndex, clickedBtn) {
    let currentQuestion = null;
    if (isMilestoneExamActive || isGlobalExamActive) {
        currentQuestion = examQuestions[currentQuizStep];
    } else {
        currentQuestion = currentQuizLesson.cuestionario[currentQuizStep];
    }
    
    const correctIndex = currentQuestion.respuestaCorrecta;
    const optionButtons = document.querySelectorAll(".quiz-option-btn");
    
    // Desactivar todos los botones para evitar clicks repetidos
    optionButtons.forEach(btn => btn.disabled = true);
    
    const explanationBox = document.getElementById("quiz-explanation-box");
    const explanationText = document.getElementById("quiz-explanation-text");
    
    explanationText.textContent = currentQuestion.explicacion;
    explanationBox.classList.remove("hidden");
    
    if (selectedIndex === correctIndex) {
        clickedBtn.classList.add("correct");
        quizAnswersCorrect++;
        userProgress.correctAnswers++;
        playSynthSound('success');
    } else {
        clickedBtn.classList.add("incorrect");
        // Marcar la correcta en verde
        optionButtons[correctIndex].classList.add("correct");
        playSynthSound('fail');
    }
    
    // Crear el único botón de navegación (Siguiente o Ver Resultados)
    const nextBtn = document.createElement("button");
    nextBtn.className = "btn btn-primary btn-autoplay";
    nextBtn.style.marginTop = "1.25rem";
    nextBtn.style.width = "100%";
    
    const totalSteps = (isMilestoneExamActive || isGlobalExamActive) ? examQuestions.length : currentQuizLesson.cuestionario.length;
    if (currentQuizStep < totalSteps - 1) {
        nextBtn.textContent = "Siguiente Pregunta →";
        nextBtn.onclick = () => {
            clearQuizAutoplay();
            currentQuizStep++;
            renderQuizQuestion();
        };
    } else {
        nextBtn.textContent = "Ver Resultados 🎉";
        nextBtn.onclick = () => {
            clearQuizAutoplay();
            showQuizResults();
        };
    }
    
    const actionContainer = document.getElementById("quiz-action-container");
    if (actionContainer) {
        actionContainer.innerHTML = "";
        actionContainer.appendChild(nextBtn);
        actionContainer.classList.remove("hidden");
    }

    // Ejecutar el temporizador de autoplay para que se autocliquee en 4 segundos con animación visual
    startQuizAutoplayTimer(nextBtn);
}

function showQuizResults() {
    document.getElementById("quiz-question-view").classList.add("hidden");
    document.getElementById("quiz-results-view").classList.remove("hidden");

    if (!userProgress.bestScores) {
        userProgress.bestScores = {};
    }
    const currentId = currentQuizLesson ? currentQuizLesson.id : null;
    if (currentId && !isMilestoneExamActive && !isGlobalExamActive) {
        userProgress.bestScores[currentId] = Math.max(userProgress.bestScores[currentId] || 0, quizAnswersCorrect);
    }
    
    const titleEl = document.getElementById("results-title");
    const scoreTextEl = document.getElementById("results-score-text");
    const xpGainEl = document.getElementById("results-xp-gain");
    const iconEl = document.getElementById("results-icon");
    const actionsContainer = document.getElementById("quiz-results-actions");
    
    if (actionsContainer) {
        actionsContainer.innerHTML = "";
    }
    
    const totalQuestions = (isMilestoneExamActive || isGlobalExamActive) ? examQuestions.length : currentQuizLesson.cuestionario.length;
    // Examen Global requiere 18/25 (72%, >=7.0/10)
    const passingScore = isGlobalExamActive ? 18 : (isMilestoneExamActive ? Math.ceil(totalQuestions * 0.8) : Math.ceil(totalQuestions * 0.6));
    
    if (isGlobalExamActive) {
        const finalGrade = ((quizAnswersCorrect / 25) * 10).toFixed(1);
        scoreTextEl.textContent = `Has respondido correctamente ${quizAnswersCorrect} de 25 preguntas. Nota final: ${finalGrade}/10`;
    } else {
        scoreTextEl.textContent = `Has respondido correctamente ${quizAnswersCorrect} de ${totalQuestions} preguntas.`;
    }
    
    if (quizAnswersCorrect >= passingScore) {
        iconEl.textContent = "🎉";
        if (isGlobalExamActive) {
            titleEl.textContent = "¡Examen Final Superado! 🎓";
        } else {
            titleEl.textContent = "¡Excelente Trabajo!";
        }
        
        let xpGained = isGlobalExamActive ? 100 : (isMilestoneExamActive ? 50 : 30);
        xpGainEl.textContent = `+${xpGained} XP`;
        xpGainEl.className = "results-xp-badge";
        xpGainEl.style.background = "";
        xpGainEl.style.color = "";
        
        // Sumar puntos de experiencia
        userProgress.scorePoints += xpGained;
        
        if (isGlobalExamActive) {
            if (!userProgress.badges.includes("insignia_oro_global")) {
                userProgress.badges.push("insignia_oro_global");
            }
        } else if (isMilestoneExamActive) {
            // Otorgar insignia
            const badgeId = currentMilestoneExamId === "examen_1" ? "insignia_oro_unidad1" : "insignia_oro_unidad2";
            if (!userProgress.badges.includes(badgeId)) {
                userProgress.badges.push(badgeId);
            }
        } else {
            // Marcar lección como completada
            if (!userProgress.completedLessons.includes(currentQuizLesson.id)) {
                userProgress.completedLessons.push(currentQuizLesson.id);
            }
        }
        
        // Play victory sound and trigger confetti
        playSynthSound('victory');
        triggerConfetti();

        // Check if there is a next sequential lesson relative to currentQuizLesson
        let nextLesson = null;
        if (!isMilestoneExamActive && !isGlobalExamActive && currentQuizLesson) {
            const currentIndex = LECCIONES_DATA.findIndex(l => l.id === currentQuizLesson.id);
            if (currentIndex !== -1 && currentIndex < LECCIONES_DATA.length - 1) {
                nextLesson = LECCIONES_DATA[currentIndex + 1];
            }
        }

        if (actionsContainer) {
            if (nextLesson) {
                const nextBtn = document.createElement("button");
                nextBtn.className = "btn btn-primary btn-lg";
                nextBtn.textContent = "¡Siguiente Lección! 🚀";
                nextBtn.onclick = () => {
                    saveProgress();
                    openLesson(nextLesson.id);
                };
                actionsContainer.appendChild(nextBtn);

                const mapBtn = document.createElement("button");
                mapBtn.className = "btn btn-outline btn-lg";
                mapBtn.textContent = "Volver al Mapa 🗺️";
                mapBtn.onclick = () => {
                    saveProgress();
                    showAprendizajeHub();
                };
                actionsContainer.appendChild(mapBtn);
            } else {
                const completionMsg = document.createElement("p");
                completionMsg.style.color = "var(--primary-color)";
                completionMsg.style.fontWeight = "bold";
                completionMsg.style.marginTop = "1rem";
                completionMsg.style.fontSize = "1.1rem";
                if (isGlobalExamActive) {
                    completionMsg.textContent = "🏆 ¡Felicidades! Has aprobado el Examen Final con una excelente calificación. ¡Eres una Leyenda de Amar Bangla! 🇧🇩";
                } else {
                    completionMsg.textContent = "🏆 ¡Felicidades! Has completado con éxito todo el curso de Amar Bangla. ¡Eres un experto!";
                }
                actionsContainer.appendChild(completionMsg);

                const mapBtn = document.createElement("button");
                mapBtn.className = "btn btn-primary btn-lg";
                mapBtn.textContent = "Volver al Mapa 🗺️";
                mapBtn.onclick = () => {
                    saveProgress();
                    showAprendizajeHub();
                };
                actionsContainer.appendChild(mapBtn);
            }
        }
    } else {
        iconEl.textContent = "😢";
        titleEl.textContent = isGlobalExamActive ? "Examen Final: ¡No te rindas!" : "¡No te rindas!";
        if (isGlobalExamActive) {
            xpGainEl.textContent = "+0 XP (Se requiere un 7.0/10 para aprobar)";
        } else {
            xpGainEl.textContent = "+0 XP (Se requiere un 80% para aprobar)";
        }
        xpGainEl.className = "results-xp-badge";
        xpGainEl.style.background = "#fee2e2";
        xpGainEl.style.color = "#991b1b";
        
        if (actionsContainer) {
            const retryBtn = document.createElement("button");
            retryBtn.className = "btn btn-primary btn-lg";
            retryBtn.textContent = "Volver a Intentar 🔄";
            retryBtn.onclick = () => {
                if (isGlobalExamActive) {
                    openGlobalFinalExam();
                } else if (isMilestoneExamActive) {
                    openMilestoneExam(currentMilestoneExamId);
                } else {
                    startLessonQuiz();
                }
            };
            actionsContainer.appendChild(retryBtn);

            const mapBtn = document.createElement("button");
            mapBtn.className = "btn btn-outline btn-lg";
            mapBtn.textContent = "Volver al Mapa 🗺️";
            mapBtn.onclick = () => {
                showAprendizajeHub();
            };
            actionsContainer.appendChild(mapBtn);
        }
    }
}


/* --------------------------------------------------------------------------
   MINI-EXÁMENES DE HITO (Milestone Exams)
   -------------------------------------------------------------------------- */

function openMilestoneExam(examId) {
    clearQuizAutoplay();
    currentMilestoneExamId = examId;
    isMilestoneExamActive = true;
    isGlobalExamActive = false;
    currentQuizStep = 0;
    quizAnswersCorrect = 0;
    
    // Seleccionar 10 preguntas aleatorias representativas
    examQuestions = [];
    let pool = [];
    
    if (examId === "examen_1") {
        // Lecciones 00 a 05
        pool = LECCIONES_DATA.filter(l => l.unidad === 1).flatMap(l => l.cuestionario);
    } else {
        // Lecciones 06 a 10 + Especiales
        pool = LECCIONES_DATA.filter(l => l.unidad === 2 || l.unidad === 3).flatMap(l => l.cuestionario);
    }
    
    // Mezclar y tomar 10 preguntas
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    examQuestions = shuffled.slice(0, 10);
    
    // Asegurar que la pantalla de quiz esté visible
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    document.getElementById("aprendizaje-quiz-screen").classList.remove("hidden");
    
    document.getElementById("quiz-question-view").classList.remove("hidden");
    document.getElementById("quiz-results-view").classList.add("hidden");
    
    renderQuizQuestion();
    
    // Actualizar visibilidad del botón flotante global
    updateFloatingLessonButtonVisibility();
}


/* --------------------------------------------------------------------------
   GIMNASIO DE NÚMEROS (CONVERSOR + JUEGO)
   -------------------------------------------------------------------------- */

function openGym(gymType) {
    clearQuizAutoplay();
    document.querySelectorAll(".aprendizaje-screen").forEach(screen => screen.classList.add("hidden"));
    
    if (gymType === "numeros") {
        document.getElementById("aprendizaje-numeros-screen").classList.remove("hidden");
        switchGymTab("conversor");
        
        // Reset del input del conversor
        const input = document.getElementById("num-converter-input");
        if (input) {
            input.value = "";
            updateNumberConversion(0);
        }
    } else if (gymType === "letras") {
        document.getElementById("aprendizaje-letras-screen").classList.remove("hidden");
        letterGymScore = 0;
        document.getElementById("letter-gym-score").textContent = "0 XP";
        nextLetterGymQuestion();
    }
    
    // Actualizar visibilidad del botón flotante global
    updateFloatingLessonButtonVisibility();
}

function switchGymTab(tabName) {
    document.querySelectorAll(".gym-tab").forEach(tab => tab.classList.remove("active"));
    document.querySelectorAll(".gym-content-view").forEach(content => content.classList.add("hidden"));
    
    if (tabName === "conversor") {
        document.getElementById("btn-gym-tab-conversor").classList.add("active");
        document.getElementById("gym-content-conversor").classList.remove("hidden");
    } else if (tabName === "juego") {
        document.getElementById("btn-gym-tab-juego").classList.add("active");
        document.getElementById("gym-content-juego").classList.remove("hidden");
        
        // Inicializar vista de setup
        document.getElementById("num-game-setup").classList.remove("hidden");
        document.getElementById("num-game-active").classList.add("hidden");
        
        // Renderizar niveles de juego
        renderGymLevels();
    }
}

// Algoritmo de traducción de números decimales a caracteres bengalíes
function getBengaliDigits(num) {
    const digitsMap = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num.toString().split('').map(d => digitsMap[parseInt(d)] || d).join('');
}

// Algoritmo recursivo para la pronunciación subcontinental (Lakhs, Crores)
function getBengaliPhonetic(num) {
    const parsedNum = parseInt(num);
    if (isNaN(parsedNum) || parsedNum < 0) return "";
    if (parsedNum === 0) return "shunno";
    
    if (parsedNum <= 100) {
        return NUMEROS_MAP[parsedNum]?.phonetic || "";
    }
    
    let parts = [];
    let temp = parsedNum;
    
    const crore = Math.floor(temp / 10000000);
    if (crore > 0) {
        parts.push(getBengaliPhonetic(crore) + " crore");
        temp %= 10000000;
    }
    
    const lakh = Math.floor(temp / 100000);
    if (lakh > 0) {
        parts.push(getBengaliPhonetic(lakh) + " lakh");
        temp %= 100000;
    }
    
    const hajar = Math.floor(temp / 1000);
    if (hajar > 0) {
        parts.push(getBengaliPhonetic(hajar) + " hajar");
        temp %= 1000;
    }
    
    const sho = Math.floor(temp / 100);
    if (sho > 0) {
        parts.push(getBengaliPhonetic(sho) + " sho");
        temp %= 100;
    }
    
    if (temp > 0) {
        parts.push(NUMEROS_MAP[temp]?.phonetic || "");
    }
    
    return parts.filter(p => p !== "").join(" ");
}

function updateNumberConversion(val) {
    const parsed = parseInt(val);
    const displayBengali = document.getElementById("num-converter-bengali");
    const displayPhonetic = document.getElementById("num-converter-phonetic");
    
    if (isNaN(parsed) || parsed < 0) {
        if (displayBengali) displayBengali.textContent = "০";
        if (displayPhonetic) displayPhonetic.textContent = "shunno";
        return;
    }
    
    const digits = getBengaliDigits(parsed);
    const phonetic = getBengaliPhonetic(parsed);
    
    if (displayBengali) displayBengali.textContent = digits;
    if (displayPhonetic) displayPhonetic.textContent = phonetic;
}

// Event listener dinámico en tiempo real para el input del conversor
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("num-converter-input");
    if (input) {
        input.addEventListener("input", (e) => {
            updateNumberConversion(e.target.value);
        });
    }
});

function playCurrentConvertedNumberAudio() {
    const displayBengali = document.getElementById("num-converter-bengali");
    if (displayBengali && displayBengali.textContent) {
        playBengaliAudio(displayBengali.textContent);
    }
}


/* LÓGICA DEL JUEGO DE PRÁCTICA NUMÉRICA */

function switchNumGameTab(tabName) {
    document.querySelectorAll(".gym-tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".gym-tab-content").forEach(content => content.classList.add("hidden"));
    
    if (tabName === "levels") {
        document.getElementById("tab-btn-levels").classList.add("active");
        document.getElementById("num-setup-content-levels").classList.remove("hidden");
        renderGymLevels();
    } else if (tabName === "custom") {
        document.getElementById("tab-btn-custom").classList.add("active");
        document.getElementById("num-setup-content-custom").classList.remove("hidden");
    }
}

function renderGymLevels() {
    const grid = document.getElementById("levels-grid");
    if (!grid) return;
    
    grid.innerHTML = "";
    
    const blocks = {};
    NUM_GAME_LEVELS.forEach(level => {
        if (!blocks[level.block]) {
            blocks[level.block] = {
                name: level.blockName,
                levels: []
            };
        }
        blocks[level.block].levels.push(level);
    });
    
    Object.keys(blocks).forEach(blockId => {
        const b = blocks[blockId];
        
        // Contenedor de sección de bloque
        const blockSection = document.createElement("div");
        blockSection.className = "gym-block-section";
        
        // Título del bloque
        const heading = document.createElement("h4");
        heading.className = "gym-block-heading";
        heading.textContent = b.name;
        blockSection.appendChild(heading);
        
        // Grilla para los niveles de este bloque
        const blockGrid = document.createElement("div");
        blockGrid.className = "levels-grid";
        
        b.levels.forEach(level => {
            const isCompleted = userProgress.completedGymLevels && userProgress.completedGymLevels.includes(level.id);
            const isUnlocked = level.id === 1 || (userProgress.completedGymLevels && userProgress.completedGymLevels.includes(level.id - 1));
            
            const card = document.createElement("div");
            card.className = "level-card";
            if (isCompleted) {
                card.classList.add("completed");
            } else if (isUnlocked) {
                card.classList.add("active");
            } else {
                card.classList.add("locked");
            }
            
            let statusIcon = "🔒";
            if (isCompleted) statusIcon = "✅";
            else if (isUnlocked) statusIcon = "▶️";
            
            card.innerHTML = `
                <div class="level-status-icon">${statusIcon}</div>
                <div class="level-number">Reto ${level.id}</div>
                <div class="level-name">${level.name}</div>
                <div class="level-meta">Rango: ${level.range}</div>
                <div class="level-meta">Tipo: ${level.mode === "opciones" ? "Opciones" : "Teclado"} ${level.ttsRequired ? "🔊" : ""}</div>
                <div class="level-target">Racha: ${level.target}</div>
            `;
            
            if (isUnlocked) {
                card.addEventListener("click", () => startGymLevel(level.id));
            }
            
            blockGrid.appendChild(card);
        });
        
        blockSection.appendChild(blockGrid);
        grid.appendChild(blockSection);
    });
}

function startGymLevel(levelId) {
    const level = NUM_GAME_LEVELS.find(l => l.id === levelId);
    if (!level) return;
    
    const isUnlocked = levelId === 1 || (userProgress.completedGymLevels && userProgress.completedGymLevels.includes(levelId - 1));
    if (!isUnlocked) return;
    
    activeGymLevelConfig = level;
    startNumGame();
}

function startNumGameCustom() {
    activeGymLevelConfig = null;
    startNumGame();
}

function getRandomNumberInRange(range) {
    if (range === "1-5") {
        return Math.floor(Math.random() * 5) + 1;
    } else if (range === "1-10") {
        return Math.floor(Math.random() * 10) + 1;
    } else if (range === "1-15") {
        return Math.floor(Math.random() * 15) + 1;
    } else if (range === "1-20") {
        return Math.floor(Math.random() * 20) + 1;
    } else if (range === "10-30") {
        return Math.floor(Math.random() * 21) + 10; // 10 to 30
    } else if (range === "1-50") {
        return Math.floor(Math.random() * 50) + 1;
    } else if (range === "50-100") {
        return Math.floor(Math.random() * 51) + 50; // 50 to 100
    } else if (range === "1-100") {
        return Math.floor(Math.random() * 100) + 1;
    } else if (range === "1-1,000") {
        return Math.floor(Math.random() * 1000) + 1;
    } else if (range === "1,000-10,000") {
        return Math.floor(Math.random() * 9001) + 1000;
    } else if (range === "10,000-1,00,000") {
        return Math.floor(Math.random() * 90001) + 10000;
    } else if (range === "50,000-1,00,000") {
        return Math.floor(Math.random() * 50001) + 50000;
    } else if (range === "1,000-1,00,000") {
        return Math.floor(Math.random() * 99001) + 1000;
    } else if (range === "1-10,00,000") {
        return Math.floor(Math.random() * 1000000) + 1;
    } else if (range === "million") {
        const multipliers = [100000, 200000, 500000, 1000000, 1200000, 5000000, 10000000, 15000000];
        return multipliers[Math.floor(Math.random() * multipliers.length)];
    }
    return Math.floor(Math.random() * 10) + 1;
}

function getDistractorsForNumber(targetValue, range) {
    let pool = [];
    if (range === "1-5") {
        pool = [1, 2, 3, 4, 5];
    } else if (range === "1-10") {
        pool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    } else if (range === "1-15") {
        for (let i = 1; i <= 15; i++) pool.push(i);
    } else if (range === "1-20" || range === "10-30") {
        for (let i = 1; i <= 30; i++) pool.push(i);
    } else if (range === "1-50") {
        for (let i = 1; i <= 50; i++) pool.push(i);
    } else if (range === "50-100" || range === "1-100") {
        for (let i = 1; i <= 100; i++) pool.push(i);
    } else if (range === "million") {
        pool = [50000, 100000, 200000, 500000, 1000000, 2000000, 5000000, 10000000, 20000000, 50000000];
    } else {
        const orderOfMagnitude = Math.pow(10, Math.floor(Math.log10(targetValue)));
        const divisor = orderOfMagnitude / 10 || 1;
        for (let i = 0; i < 15; i++) {
            let offset = (Math.floor(Math.random() * 11) - 5) * divisor;
            let val = Math.max(1, targetValue + offset);
            if (val !== targetValue && !pool.includes(val) && val > 0) {
                pool.push(val);
            }
        }
    }
    
    while (pool.filter(v => v !== targetValue).length < 3) {
        let val = targetValue + (Math.floor(Math.random() * 21) - 10);
        if (val > 0 && val !== targetValue && !pool.includes(val)) {
            pool.push(val);
        }
    }
    
    let distractors = pool.filter(v => v !== targetValue);
    distractors.sort(() => 0.5 - Math.random());
    return distractors.slice(0, 3);
}

function checkGymLevelProgress() {
    if (activeGymLevelConfig) {
        if (numGameStreak >= activeGymLevelConfig.target) {
            // Héctor gana el nivel
            const levelId = activeGymLevelConfig.id;
            
            if (!userProgress.completedGymLevels) {
                userProgress.completedGymLevels = [];
            }
            if (!userProgress.completedGymLevels.includes(levelId)) {
                userProgress.completedGymLevels.push(levelId);
            }
            
            // Bono de +15 XP
            userProgress.scorePoints += 15;
            
            saveProgress();
            showNumLevelSuccess(activeGymLevelConfig);
        }
    }
}

function showNumLevelSuccess(level) {
    document.getElementById("num-game-active").classList.add("hidden");
    
    const successPanel = document.getElementById("num-level-success");
    successPanel.classList.remove("hidden");
    
    const levelNameEl = document.getElementById("num-success-level-name");
    if (levelNameEl) {
        levelNameEl.textContent = `Nivel ${level.id}: ${level.name}`;
    }
    
    triggerConfetti();
}

function closeNumLevelSuccess() {
    document.getElementById("num-level-success").classList.add("hidden");
    document.getElementById("num-game-setup").classList.remove("hidden");
    renderGymLevels();
}

function triggerConfetti() {
    const container = document.body;
    const colors = ["#006A4E", "#F42A41", "#FFD700", "#3498db", "#9b59b6", "#e74c3c"];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti-piece";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-5vh";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 10 + 5 + "px";
        confetti.style.height = Math.random() * 15 + 10 + "px";
        confetti.style.opacity = Math.random();
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        const duration = Math.random() * 2 + 2; // 2-4s
        confetti.style.animation = `fallConfetti ${duration}s linear forwards`;
        
        container.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

function startNumGame() {
    let range = document.getElementById("num-game-range").value;
    let mode = document.getElementById("num-game-mode").value;
    
    if (activeGymLevelConfig) {
        range = activeGymLevelConfig.range;
        mode = activeGymLevelConfig.mode;
    }
    
    numGameStreak = 0;
    numGameCorrectCount = 0;
    numGameIncorrectCount = 0;
    numGameSessionErrors = [];
    
    document.getElementById("num-game-setup").classList.add("hidden");
    document.getElementById("num-game-active").classList.remove("hidden");
    document.getElementById("num-game-errors-panel").classList.add("hidden");
    
    updateNumGameStats();
    nextNumGameQuestion();
}

function updateNumGameStats() {
    document.getElementById("num-game-streak").textContent = numGameStreak;
    document.getElementById("num-game-correct").textContent = numGameCorrectCount;
    document.getElementById("num-game-incorrect").textContent = numGameIncorrectCount;
}

function nextNumGameQuestion() {
    let range = document.getElementById("num-game-range").value;
    let mode = document.getElementById("num-game-mode").value;
    
    if (activeGymLevelConfig) {
        range = activeGymLevelConfig.range;
        mode = activeGymLevelConfig.mode;
    }
    
    // Ocultar feedback
    const feedbackBox = document.getElementById("num-game-feedback");
    feedbackBox.classList.add("hidden");
    feedbackBox.className = "num-feedback-box";
    
    // Generar número objetivo
    let targetValue = getRandomNumberInRange(range);
    
    const digits = getBengaliDigits(targetValue);
    const phonetic = getBengaliPhonetic(targetValue);
    
    currentNumGameQuestion = {
        value: targetValue,
        digits: digits,
        phonetic: phonetic
    };
    
    // Mostrar la pregunta
    const questionText = document.getElementById("num-game-question-text");
    questionText.textContent = digits;
    
    const optionsContainer = document.getElementById("num-game-options-container");
    const inputContainer = document.getElementById("num-game-input-container");
    
    optionsContainer.innerHTML = "";
    
    if (mode === "opciones") {
        optionsContainer.classList.remove("hidden");
        inputContainer.classList.add("hidden");
        
        let distractors = getDistractorsForNumber(targetValue, range);
        let finalOptions = [targetValue, ...distractors];
        finalOptions.sort(() => 0.5 - Math.random());
        
        finalOptions.forEach(opt => {
            const btn = document.createElement("button");
            btn.className = "quiz-option-btn";
            if (opt >= 1000) {
                btn.textContent = `${opt.toLocaleString()} (${getBengaliPhonetic(opt)})`;
            } else {
                btn.textContent = `${opt} (${getBengaliPhonetic(opt)})`;
            }
            btn.addEventListener("click", () => checkNumGameOptionAnswer(opt, btn));
            optionsContainer.appendChild(btn);
        });
    } else if (mode === "escritura") {
        optionsContainer.classList.add("hidden");
        inputContainer.classList.remove("hidden");
        
        const directInput = document.getElementById("num-game-direct-input");
        directInput.value = "";
        directInput.disabled = false;
        directInput.focus();
    }
    
    // Reproducir audio TTS si es obligatorio en este nivel
    if (activeGymLevelConfig && activeGymLevelConfig.ttsRequired) {
        setTimeout(() => {
            playNumGameQuestionAudio();
        }, 100);
    }
}

function playNumGameQuestionAudio() {
    if (currentNumGameQuestion && currentNumGameQuestion.digits) {
        playBengaliAudio(currentNumGameQuestion.digits);
    }
}

function checkNumGameOptionAnswer(selectedOpt, btn) {
    const correctOpt = currentNumGameQuestion.value;
    const optionButtons = document.querySelectorAll("#num-game-options-container .quiz-option-btn");
    
    optionButtons.forEach(b => b.disabled = true);
    
    const feedbackBox = document.getElementById("num-game-feedback");
    const feedbackText = document.getElementById("num-game-feedback-text");
    
    feedbackBox.classList.remove("hidden");
    
    if (selectedOpt === correctOpt) {
        btn.classList.add("correct");
        numGameStreak++;
        numGameCorrectCount++;
        feedbackBox.className = "num-feedback-box success";
        feedbackText.innerHTML = `<strong>¡Excelente!</strong> El número es correcto.`;
        playSynthSound('success');
        
        checkGymLevelProgress();
    } else {
        btn.classList.add("incorrect");
        numGameStreak = 0;
        numGameIncorrectCount++;
        feedbackBox.className = "num-feedback-box fail";
        feedbackText.innerHTML = `<strong>Incorrecto.</strong> El número correcto era <strong>${correctOpt}</strong> (${currentNumGameQuestion.phonetic}).`;
        playSynthSound('fail');
        
        // Registrar error
        logNumGameError(currentNumGameQuestion.value, selectedOpt);
        
        // Buscar la opción correcta y pintarla de verde
        optionButtons.forEach(b => {
            if (b.textContent.includes(correctOpt.toLocaleString())) {
                b.classList.add("correct");
            }
        });
    }
    
    updateNumGameStats();
}

function submitNumGameDirectAnswer() {
    const directInput = document.getElementById("num-game-direct-input");
    const selectedOpt = parseInt(directInput.value);
    const correctOpt = currentNumGameQuestion.value;
    
    directInput.disabled = true;
    
    const feedbackBox = document.getElementById("num-game-feedback");
    const feedbackText = document.getElementById("num-game-feedback-text");
    
    feedbackBox.classList.remove("hidden");
    
    if (selectedOpt === correctOpt) {
        numGameStreak++;
        numGameCorrectCount++;
        feedbackBox.className = "num-feedback-box success";
        feedbackText.innerHTML = `<strong>¡Excelente!</strong> Has acertado la cifra occidental.`;
        playSynthSound('success');
        
        checkGymLevelProgress();
    } else {
        numGameStreak = 0;
        numGameIncorrectCount++;
        feedbackBox.className = "num-feedback-box fail";
        feedbackText.innerHTML = `<strong>Incorrecto.</strong> Tu respuesta: <em>${isNaN(selectedOpt) ? "vacío" : selectedOpt}</em>. El número correcto era <strong>${correctOpt}</strong> (${currentNumGameQuestion.phonetic}).`;
        playSynthSound('fail');
        
        // Registrar error
        logNumGameError(currentNumGameQuestion.value, selectedOpt);
    }
    
    updateNumGameStats();
}

function logNumGameError(correct, typed) {
    const digits = getBengaliDigits(correct);
    const phonetic = getBengaliPhonetic(correct);
    
    numGameSessionErrors.push({
        correct: correct,
        digits: digits,
        phonetic: phonetic,
        typed: isNaN(typed) ? "ninguno" : typed
    });
    
    // Actualizar tabla visual de repaso
    const panel = document.getElementById("num-game-errors-panel");
    const tbody = document.getElementById("num-session-errors");
    
    panel.classList.remove("hidden");
    tbody.innerHTML = "";
    
    numGameSessionErrors.forEach(err => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${err.correct}</td>
            <td class="bengali-script" style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color);">${err.digits}</td>
            <td><em>${err.phonetic}</em></td>
            <td><span class="erroneo">${err.typed}</span></td>
            <td><span class="correcto">${err.correct}</span></td>
        `;
        tbody.appendChild(row);
    });
}


/* --------------------------------------------------------------------------
   GIMNASIO DE LETRAS (ALFABETO INTERACTIVO)
   -------------------------------------------------------------------------- */

function nextLetterGymQuestion() {
    const feedbackBox = document.getElementById("letter-gym-feedback");
    feedbackBox.classList.add("hidden");
    
    // Seleccionar una letra aleatoria del ALPHABET_DATA cargado
    const pool = ALPHABET_DATA;
    const letter = pool[Math.floor(Math.random() * pool.length)];
    
    currentLetterGymQuestion = letter;
    
    const displayChar = document.getElementById("letter-gym-char");
    displayChar.textContent = letter.letter;
    
    // Construir opciones
    const optionsContainer = document.getElementById("letter-gym-options-container");
    optionsContainer.innerHTML = "";
    
    const correctAnswer = letter.pronunciation;
    
    // Filtrar distractores
    let distractors = pool.map(item => item.pronunciation).filter(p => p !== correctAnswer);
    // Eliminar duplicados
    distractors = [...new Set(distractors)];
    distractors.sort(() => 0.5 - Math.random());
    
    let finalOptions = [correctAnswer, ...distractors.slice(0, 3)];
    finalOptions.sort(() => 0.5 - Math.random());
    
    finalOptions.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "quiz-option-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => checkLetterGymAnswer(opt, btn));
        optionsContainer.appendChild(btn);
    });
}

function playLetterGymAudio() {
    if (currentLetterGymQuestion && currentLetterGymQuestion.letter) {
        // Buscamos si la letra tiene un audio exacto o usamos el TTS
        playBengaliAudio(currentLetterGymQuestion.letter);
    }
}

function checkLetterGymAnswer(selectedOpt, btn) {
    const correctOpt = currentLetterGymQuestion.pronunciation;
    const optionButtons = document.querySelectorAll("#letter-gym-options-container .quiz-option-btn");
    
    optionButtons.forEach(b => b.disabled = true);
    
    const feedbackBox = document.getElementById("letter-gym-feedback");
    const feedbackText = document.getElementById("letter-gym-feedback-text");
    
    feedbackBox.classList.remove("hidden");
    
    if (selectedOpt === correctOpt) {
        btn.classList.add("correct");
        feedbackBox.className = "num-feedback-box success";
        feedbackText.innerHTML = `<strong>¡Correcto!</strong> La letra se pronuncia <strong>${correctOpt}</strong>.`;
        playSynthSound('success');
        
        // Sumar puntos en el gimnasio de letras
        letterGymScore += 10;
        userProgress.scorePoints += 10;
        document.getElementById("letter-gym-score").textContent = `${letterGymScore} XP`;
        saveProgress();
    } else {
        btn.classList.add("incorrect");
        feedbackBox.className = "num-feedback-box fail";
        feedbackText.innerHTML = `<strong>Incorrecto.</strong> Se pronuncia <strong>${correctOpt}</strong>.`;
        playSynthSound('fail');
        
        // Marcar la correcta
        optionButtons.forEach(b => {
            if (b.textContent === correctOpt) {
                b.classList.add("correct");
            }
        });
    }
}


/* ==========================================================================
   FICHAS DE CONSULTA RÁPIDA & BOTÓN FLOTANTE GLOBAL
   ========================================================================== */

const FICHAS_DATA = [
    {
        id: "pronombres",
        titulo: "Pronombres y Cortesía",
        icono: "👤",
        descripcion: "Los niveles de formalidad y la correspondencia de personas en el bengalí de supervivencia.",
        filas: [
            { id: "pronombres_0", bangla: "আমি", fonetica: "ami", espanol: "Yo" },
            { id: "pronombres_1", bangla: "আমার", fonetica: "amar", espanol: "Mi / Mío" },
            { id: "pronombres_2", bangla: "তুমি", fonetica: "tumi", espanol: "Tú (Informal)" },
            { id: "pronombres_3", bangla: "তোমার", fonetica: "tomar", espanol: "Tu / Tuyo (Informal)" },
            { id: "pronombres_4", bangla: "আপনি", fonetica: "apni", espanol: "Usted (Formal / Conductor)" },
            { id: "pronombres_5", bangla: "আপনার", fonetica: "apnar", espanol: "Su / Suyo (Formal)" },
            { id: "pronombres_6", bangla: "সে", fonetica: "she", espanol: "Él / Ella (Informal)" },
            { id: "pronombres_7", bangla: "তাঁর", fonetica: "tar", espanol: "Su / De él / De ella (Informal)" },
            { id: "pronombres_8", bangla: "তিনি", fonetica: "tini", espanol: "Él / Ella (Formal)" },
            { id: "pronombres_9", bangla: "তার", fonetica: "tar", espanol: "Su / De él / De ella (Formal)" },
            { id: "pronombres_10", bangla: "আমরা", fonetica: "amra", espanol: "Nosotros" },
            { id: "pronombres_11", bangla: "আপনারা", fonetica: "apnara", espanol: "Ustedes" }
        ]
    },
    {
        id: "interrogativos",
        titulo: "Partículas Interrogativas",
        icono: "❓",
        descripcion: "Las 6 Preguntas de Oro fundamentales para formular interrogaciones en cualquier situación.",
        filas: [
            { id: "interrogativos_0", bangla: "কি?", fonetica: "ki?", espanol: "¿Qué?" },
            { id: "interrogativos_1", bangla: "কে?", fonetica: "ke?", espanol: "¿Quién?" },
            { id: "interrogativos_2", bangla: "কোথায়?", fonetica: "kothay?", espanol: "¿Dónde?" },
            { id: "interrogativos_3", bangla: "কেন?", fonetica: "keno?", espanol: "¿Por qué?" },
            { id: "interrogativos_4", bangla: "কখন?", fonetica: "kokhon?", espanol: "¿Cuándo?" },
            { id: "interrogativos_5", bangla: "কিভাবে?", fonetica: "kibhabe?", espanol: "¿Cómo?" }
        ]
    },
    {
        id: "verbos",
        titulo: "Verbos de Supervivencia",
        icono: "🏃",
        descripcion: "Verbos indispensables para formular necesidades y peticiones básicas en Dhaka.",
        filas: [
            { id: "verbos_0", bangla: "লাগবে", fonetica: "lagbe", espanol: "Se necesita / Hace falta" },
            { id: "verbos_1", bangla: "লাগবে না", fonetica: "lagbe na", espanol: "No se necesita / No hace falta" },
            { id: "verbos_2", bangla: "চাই", fonetica: "chai", espanol: "Quiero / Deseo" },
            { id: "verbos_3", bangla: "থাকা", fonetica: "thaka", espanol: "Estar / Haber / Permanecer" },
            { id: "verbos_4", bangla: "যাওয়া", fonetica: "jawa", espanol: "Ir" },
            { id: "verbos_5", bangla: "খাওয়া", fonetica: "khawa", espanol: "Comer / Beber" }
        ]
    },
    {
        id: "chofer",
        titulo: "Comandos de Tránsito",
        icono: "🚗",
        descripcion: "Indicaciones rápidas y claras para guiar a conductores de Rickshaw o CNG.",
        filas: [
            { id: "chofer_0", bangla: "এখানে থামেন", fonetica: "ekhane thamen", espanol: "Pare aquí" },
            { id: "chofer_1", bangla: "সোজা যান", fonetica: "shoja jan", espanol: "Vaya recto" },
            { id: "chofer_2", bangla: "বামে যান", fonetica: "bame jan", espanol: "Vaya a la izquierda" },
            { id: "chofer_3", bangla: "ডানে যান", fonetica: "dane jan", espanol: "Vaya a la derecha" },
            { id: "chofer_4", bangla: "একটুখানি থামেন", fonetica: "ektukhani thamen", espanol: "Pare un momentito" }
        ]
    },
    {
        id: "numeros",
        titulo: "Números y Comercio",
        icono: "💵",
        descripcion: "Vocabulario clave para preguntar precios, regatear y manejar dinero.",
        filas: [
            { id: "numeros_0", bangla: "কত?", fonetica: "koto?", espanol: "¿Cuánto?" },
            { id: "numeros_1", bangla: "দাম কত?", fonetica: "dam koto?", espanol: "¿Cuánto cuesta?" },
            { id: "numeros_2", bangla: "এক হাজার", fonetica: "ek hajar", espanol: "Mil (1.000)" },
            { id: "numeros_3", bangla: "এক লাখ", fonetica: "ek lakh", espanol: "Cien mil (100.000)" },
            { id: "numeros_4", bangla: "এক কোটি", fonetica: "ek kroti", espanol: "Diez millones (10.000.000)" }
        ]
    },
    {
        id: "alimentos",
        titulo: "Alimentos Básicos",
        icono: "🍱",
        descripcion: "Alimentos, platos y bebidas comunes para sobrevivir en los restaurantes y bazares.",
        filas: [
            { id: "alimentos_0", bangla: "পানি", fonetica: "pani", espanol: "Agua" },
            { id: "alimentos_1", bangla: "ভাত", fonetica: "bhat", espanol: "Arroz" },
            { id: "alimentos_2", bangla: "মুরগি", fonetica: "murgi", espanol: "Pollo" },
            { id: "alimentos_3", bangla: "রুটি", fonetica: "ruti", espanol: "Pan" },
            { id: "alimentos_4", bangla: "চা", fonetica: "cha", espanol: "Té" },
            { id: "alimentos_5", bangla: "দুধ", fonetica: "dudh", espanol: "Leche" },
            { id: "alimentos_6", bangla: "মাছ", fonetica: "mach", espanol: "Pescado" },
            { id: "alimentos_7", bangla: "সবজি", fonetica: "shobji", espanol: "Verduras" }
        ]
    },
    {
        id: "estaciones",
        titulo: "Estaciones y Clima",
        icono: "🌦️",
        descripcion: "Vocabulario del clima, fenómenos meteorológicos y geografía del delta.",
        filas: [
            { id: "estaciones_0", bangla: "বর্ষা", fonetica: "borsha", espanol: "Monzón" },
            { id: "estaciones_1", bangla: "গরম", fonetica: "gormo", espanol: "Calor" },
            { id: "estaciones_2", bangla: "শীত", fonetica: "shit", espanol: "Frío" },
            { id: "estaciones_3", bangla: "বৃষ্টি", fonetica: "bristi", espanol: "Lluvia" },
            { id: "estaciones_4", bangla: "বাতাস", fonetica: "batash", espanol: "Viento" },
            { id: "estaciones_5", bangla: "নদী", fonetica: "nodi", espanol: "Río" }
        ]
    },
    {
        id: "cortesia",
        titulo: "Cortesía y Convivencia",
        icono: "🤝",
        descripcion: "Fórmulas de saludo, agradecimiento y amabilidad cotidiana en Bangladesh.",
        filas: [
            { id: "cortesia_0", bangla: "আসসালামু আলাইকুম / নমস্কার", fonetica: "assalamu alaikum / nomoshkar", espanol: "Hola (Muslim / Hindu)" },
            { id: "cortesia_1", bangla: "खोদা হাফেজ", fonetica: "khoda hafez", espanol: "Adiós" },
            { id: "cortesia_2", bangla: "ধন্যবাদ", fonetica: "dhonnobad", espanol: "Gracias" },
            { id: "cortesia_3", bangla: "দয়া করে", fonetica: "doya kore", espanol: "Por favor" },
            { id: "cortesia_4", bangla: "দুঃখিত", fonetica: "dukhito", espanol: "Lo siento" },
            { id: "cortesia_5", bangla: "ঠিক আছে", fonetica: "thik achhe", espanol: "De acuerdo" },
            { id: "cortesia_6", bangla: "হ্যাঁ", fonetica: "hã (ha)", espanol: "Sí" },
            { id: "cortesia_7", bangla: "না", fonetica: "na", espanol: "No" }
        ]
    }
];

let currentFichaTabId = "pronombres";

function openQuickCheatSheets(fichaId) {
    const modal = document.getElementById("fichas-rapidas-modal");
    if (!modal) return;
    
    modal.classList.remove("hidden");
    
    // Decidir tab por defecto
    if (!fichaId) {
        if (userProgress.favoriteFichas && userProgress.favoriteFichas.length > 0) {
            fichaId = "favoritos";
        } else {
            fichaId = "pronombres";
        }
    }
    
    currentFichaTabId = fichaId;
    
    // Limpiar buscador al abrir o cambiar de pestaña
    const searchInput = document.getElementById("fichas-search-input");
    if (searchInput) {
        searchInput.value = "";
    }
    
    // Renderizar pestañas laterales (Sidebar)
    const sidebar = document.getElementById("fichas-sidebar-tabs");
    if (sidebar) {
        sidebar.innerHTML = "";
        
        // Pestaña Virtual de Favoritos Primero
        const favBtn = document.createElement("button");
        favBtn.className = `ficha-tab-btn ${fichaId === "favoritos" ? "active" : ""}`;
        favBtn.innerHTML = `<span class="ficha-tab-icon">⭐</span> <span class="ficha-tab-text">Mis Favoritos</span>`;
        favBtn.onclick = () => {
            if (searchInput) searchInput.value = "";
            openQuickCheatSheets("favoritos");
        };
        sidebar.appendChild(favBtn);
        
        // Las 8 pestañas normales
        FICHAS_DATA.forEach(ficha => {
            const btn = document.createElement("button");
            btn.className = `ficha-tab-btn ${ficha.id === fichaId ? "active" : ""}`;
            btn.innerHTML = `<span class="ficha-tab-icon">${ficha.icono}</span> <span class="ficha-tab-text">${ficha.titulo}</span>`;
            btn.onclick = () => {
                if (searchInput) searchInput.value = "";
                openQuickCheatSheets(ficha.id);
            };
            sidebar.appendChild(btn);
        });
    }
    
    renderFichaContent(fichaId);
}

function renderFichaContent(fichaId, forceFilas = null) {
    const grid = document.getElementById("fichas-terms-grid");
    if (!grid) return;
    grid.innerHTML = "";

    let targetIcon = "📖";
    let targetTitle = "Ficha";
    let targetDesc = "Descripción...";
    let filasToRender = [];
    let isFavoritosTab = (fichaId === "favoritos");
    let isSearch = (forceFilas !== null);

    if (isSearch) {
        targetIcon = "🔍";
        targetTitle = "Resultados de Búsqueda";
        const query = document.getElementById("fichas-search-input") ? document.getElementById("fichas-search-input").value.trim() : "";
        targetDesc = `Mostrando ${forceFilas.length} coincidencia(s) para "${query}".`;
        filasToRender = forceFilas;
    } else if (isFavoritosTab) {
        targetIcon = "⭐";
        targetTitle = "Mis Favoritos";
        targetDesc = "Tus términos marcados para un acceso rápido de supervivencia.";

        FICHAS_DATA.forEach(ficha => {
            ficha.filas.forEach(fila => {
                if (userProgress.favoriteFichas && userProgress.favoriteFichas.includes(fila.id)) {
                    filasToRender.push({
                        ...fila,
                        categoryIcon: ficha.icono,
                        categoryTitle: ficha.titulo
                    });
                }
            });
        });
    } else {
        const target = FICHAS_DATA.find(f => f.id === fichaId);
        if (target) {
            targetIcon = target.icono;
            targetTitle = target.titulo;
            targetDesc = target.descripcion;
            filasToRender = target.filas;
        }
    }

    // Actualizar cabecera del contenido activo
    const iconEl = document.getElementById("ficha-active-icon");
    const titleEl = document.getElementById("ficha-active-title");
    const descEl = document.getElementById("ficha-active-desc");

    if (iconEl) iconEl.textContent = targetIcon;
    if (titleEl) titleEl.textContent = targetTitle;
    if (descEl) descEl.textContent = targetDesc;

    // Si no hay filas, mostrar el placeholder amigable
    if (filasToRender.length === 0) {
        if (isFavoritosTab) {
            grid.innerHTML = `
                <div class="empty-favorites-container" style="grid-column: 1 / -1; width: 100%;">
                    <div class="empty-favorites-icon">⭐</div>
                    <h4 class="empty-favorites-title">¡Aún sin favoritos!</h4>
                    <p class="empty-favorites-text">Haz clic en la estrella <span>☆</span> de cualquier término de las fichas de consulta para tenerlo siempre a mano aquí.</p>
                </div>
            `;
            return;
        } else if (isSearch) {
            grid.innerHTML = `
                <div class="empty-favorites-container" style="grid-column: 1 / -1; width: 100%;">
                    <div class="empty-favorites-icon">🔍</div>
                    <h4 class="empty-favorites-title">Sin resultados</h4>
                    <p class="empty-favorites-text">No encontramos ninguna coincidencia. Intenta buscar otra palabra en español, bengalí o fonética.</p>
                </div>
            `;
            return;
        }
    }

    // Inyectar tarjetas de término (Grid de dos columnas)
    filasToRender.forEach(fila => {
        const card = document.createElement("div");
        card.className = "ficha-term-card";

        const info = document.createElement("div");
        info.className = "ficha-term-info";

        const bangla = document.createElement("span");
        bangla.className = "ficha-term-bangla";
        bangla.textContent = fila.bangla;

        const sub = document.createElement("span");
        sub.className = "ficha-term-sub";

        const phonetic = document.createElement("span");
        phonetic.className = "ficha-term-phonetic";
        phonetic.textContent = `${fila.fonetica} • `;

        const spanish = document.createElement("span");
        spanish.textContent = fila.espanol;

        sub.appendChild(phonetic);
        sub.appendChild(spanish);

        if (fila.categoryTitle && (isFavoritosTab || isSearch)) {
            const badge = document.createElement("span");
            badge.className = "ficha-term-category-badge";
            badge.textContent = `${fila.categoryIcon} ${fila.categoryTitle.split(" ")[0]}`;
            sub.appendChild(badge);
        }

        info.appendChild(bangla);
        info.appendChild(sub);

        const actions = document.createElement("div");
        actions.className = "ficha-term-actions";

        // Botón Audio
        const btnAudio = document.createElement("button");
        btnAudio.className = "ficha-action-btn";
        btnAudio.textContent = "🔊";
        btnAudio.title = "Escuchar pronunciación";
        btnAudio.onclick = (e) => {
            e.stopPropagation();
            playBengaliAudio(fila.bangla);
        };

        // Botón Estrella Favoritos
        const btnFav = document.createElement("button");
        const isFav = userProgress.favoriteFichas && userProgress.favoriteFichas.includes(fila.id);
        btnFav.className = `fav-star-btn ${isFav ? "active" : "inactive"}`;
        btnFav.textContent = isFav ? "⭐" : "☆";
        btnFav.title = isFav ? "Quitar de favoritos" : "Añadir a favoritos";
        btnFav.onclick = (e) => {
            e.stopPropagation();
            toggleFichaFavorite(fila.id, fichaId);
        };

        actions.appendChild(btnAudio);
        actions.appendChild(btnFav);

        card.appendChild(info);
        card.appendChild(actions);
        grid.appendChild(card);
    });
}

function toggleFichaFavorite(filaId, currentFichaId) {
    if (!userProgress.favoriteFichas) {
        userProgress.favoriteFichas = [];
    }
    
    const index = userProgress.favoriteFichas.indexOf(filaId);
    if (index > -1) {
        userProgress.favoriteFichas.splice(index, 1);
    } else {
        userProgress.favoriteFichas.push(filaId);
    }
    
    saveProgress();
    
    const searchInput = document.getElementById("fichas-search-input");
    if (searchInput && searchInput.value.trim() !== "") {
        filterFichasTerms();
    } else {
        openQuickCheatSheets(currentFichaId);
    }
}

function filterFichasTerms() {
    const searchInput = document.getElementById("fichas-search-input");
    if (!searchInput) return;
    
    const query = searchInput.value.trim().toLowerCase();
    
    if (query === "") {
        renderFichaContent(currentFichaTabId);
        return;
    }
    
    let matchedFilas = [];
    FICHAS_DATA.forEach(ficha => {
        ficha.filas.forEach(fila => {
            const matchBangla = fila.bangla && fila.bangla.toLowerCase().includes(query);
            const matchFonetica = fila.fonetica && fila.fonetica.toLowerCase().includes(query);
            const matchEspanol = fila.espanol && fila.espanol.toLowerCase().includes(query);
            
            if (matchBangla || matchFonetica || matchEspanol) {
                matchedFilas.push({
                    ...fila,
                    categoryIcon: ficha.icono,
                    categoryTitle: ficha.titulo
                });
            }
        });
    });
    
    const tabs = document.querySelectorAll(".ficha-tab-btn");
    tabs.forEach(tab => tab.classList.remove("active"));
    
    renderFichaContent(currentFichaTabId, matchedFilas);
}

function closeFichasModal() {
    const modal = document.getElementById("fichas-rapidas-modal");
    if (modal) modal.classList.add("hidden");
}

function goToCurrentActiveLesson() {
    let currentLesson = LECCIONES_DATA.find(lesson => !userProgress.completedLessons.includes(lesson.id));
    
    if (!currentLesson && LECCIONES_DATA.length > 0) {
        currentLesson = LECCIONES_DATA[0];
    }
    
    if (currentLesson) {
        switchTab("aprendizaje");
        openLesson(currentLesson.id);
    }
}

function updateFloatingLessonButtonVisibility() {
    updateFloatingButtonsVisibility();
}

function updateFloatingButtonsVisibility() {
    const btnLesson = document.getElementById("btn-global-current-lesson");
    const btnFichas = document.getElementById("btn-global-fichas");

    const isAprendizajeActive = document.getElementById("aprendizaje") && document.getElementById("aprendizaje").classList.contains("active");

    const viewerVisible = document.getElementById("aprendizaje-viewer-screen") && !document.getElementById("aprendizaje-viewer-screen").classList.contains("hidden");
    const quizVisible = document.getElementById("aprendizaje-quiz-screen") && !document.getElementById("aprendizaje-quiz-screen").classList.contains("hidden");

    // El botón de la izquierda (Lección Actual) se oculta completamente en toda la pestaña de lecciones
    if (btnLesson) {
        if (isAprendizajeActive) {
            btnLesson.classList.add("hidden");
        } else {
            btnLesson.classList.remove("hidden");
        }
    }

    // El botón de la derecha (Fichas de Ayuda) se oculta solo durante estudio activo (lector de teoría o cuestionario)
    if (btnFichas) {
        if (isAprendizajeActive && (viewerVisible || quizVisible)) {
            btnFichas.classList.add("hidden");
        } else {
            btnFichas.classList.remove("hidden");
        }
    }
}


/* --------------------------------------------------------------------------
   7.10 SECCIÓN: HISTORIA DE BANGLADESH E INFOGRAFÍA INTERACTIVA (SPECS-FIRST)
   -------------------------------------------------------------------------- */

const HISTORIA_DATA = {
    antiguo: {
        id: "antiguo",
        numero: 1,
        titulo: "Periodo Antiguo y Medieval",
        periodo: "Prehistoria - 1576",
        icono: "🏺",
        resumenCorto: "Delta fluvial, Somapura budista y reinos antiguos.",
        contextoDetallado: `<p>El delta de Bengala es el delta más grande del mundo, formado por la confluencia de los ríos Ganges, Brahmaputra y Meghna. En la antigüedad, esta fértil región estuvo habitada por civilizaciones avanzadas con raíces en yacimientos como <strong>Wari-Bateshwar</strong>. Cronistas griegos describieron el poderoso reino de <strong>Gangaridai</strong> <button class="btn-history-audio" onclick="playBengaliAudio('গঙ্গারিডাই', event)" title="Escuchar pronunciación">🔊</button>, cuya temible fuerza de elefantes de guerra detuvo el avance del mismísimo Alejandro Magno en el subcontinente.</p>
        <p>Durante el glorioso Imperio Pala (siglos VIII-XII), de origen budista, floreció la cultura, el arte y la arquitectura. Se fundó el gran centro de enseñanza de <strong>Somapura Mahavihara</strong> <button class="btn-history-audio" onclick="playBengaliAudio('সোমপুর মহাবিহার', event)" title="Escuchar pronunciación">🔊</button>, una de las mayores universidades monásticas del mundo antiguo. Tras el declive de la dinastía Sena, la región vivió la época dorada del <strong>Sultanato independiente de Bengala</strong>, un periodo de esplendor soberano y unificación cultural que floreció hasta la llegada de la administración mogol en 1576.</p>`,
        personajesClave: [
            "Atisha Dipankar (Erudito místico budista)",
            "Gopala (Fundador del Imperio Pala)",
            "Ilyas Shah (Sultán fundador del Sultanato unificado de Bengala)"
        ],
        monumentos: [
            {
                nombre: "Somapura Mahavihara",
                descripcion: "Inmenso vihara budista en Paharpur, Patrimonio de la Humanidad por la UNESCO."
            },
            {
                nombre: "Wari-Bateshwar",
                descripcion: "Yacimiento arqueológico con vestigios de una ciudad fortificada del 450 a.C."
            }
        ],
        pronunciaciones: [
            { termino: "Somapura Mahavihara", bengali: "সোমপুর মহাবিহার" },
            { termino: "Gangaridai", bengali: "গঙ্গারিডাই" }
        ]
    },
    mogol: {
        id: "mogol",
        numero: 2,
        titulo: "Periodo Mogol",
        periodo: "1576 - 1757",
        icono: "🕌",
        resumenCorto: "Jahangirnagar (Dhaka), la mítica muselina y herencia imperial.",
        contextoDetallado: `<p>En 1576, el emperador Akbar el Grande derrotó a los sultanes afganos de Bengala, integrando la región al vasto Imperio Mogol. La provincia (Subah de Bengala) se convirtió en la joya de la corona imperial debido a su inmensa riqueza agrícola y textil, siendo catalogada por los europeos como el "Paraíso de las Naciones".</p>
        <p>En 1610, el gobernador Islam Khan designó a Dhaka como la capital de la provincia, renombrándola <strong>Jahangirnagar</strong> <button class="btn-history-audio" onclick="playBengaliAudio('জাহাঙ্গীরনগর', event)" title="Escuchar pronunciación">🔊</button> en honor al emperador Jahangir. Bajo este periodo floreció el comercio de la mítica <strong>Muselina</strong>, un tejido de algodón de finura celestial que vestía a las cortes imperiales de todo el mundo.</p>`,
        personajesClave: [
            "Shaista Khan (Gobernador bajo el cual Dhaka vivió su edad de oro)",
            "Islam Khan Chishti (Fundador de la capital imperial Jahangirnagar)",
            "Mir Jumla (Famoso general y constructor militar)"
        ],
        monumentos: [
            {
                nombre: "Fuerte de Lalbagh",
                descripcion: "Complejo fortificado del siglo XVII con el icónico mausoleo de Pari Bibi."
            },
            {
                nombre: "Mezquita de Sat Gambuj",
                descripcion: "Elegante mezquita mogol de siete cúpulas construida en la orilla del río Buriganga."
            }
        ],
        pronunciaciones: [
            { termino: "Jahangirnagar", bengali: "জাহাঙ্গীরনগর" },
            { termino: "Lalbagh", bengali: "লালবাগ কেল্লা" }
        ]
    },
    colonial: {
        id: "colonial",
        numero: 3,
        titulo: "Periodo Colonial Británico",
        periodo: "1757 - 1947",
        icono: "💂",
        resumenCorto: "Batalla de Plassey, desindustrialización, hambrunas y renacimiento.",
        contextoDetallado: `<p>La trágica traición en la <strong>Batalla de Plassey</strong> en 1757, donde Siraj-ud-Daulah (el último Nawab independiente) fue derrotado por la Compañía Británica de las Indias Orientales debido a la conspiración de Mir Jafar, marcó el inicio del dominio británico sobre Bengala y la posterior subyugación del subcontinente indio.</p>
        <p>Este periodo estuvo plagado de hambrunas devastadoras (como la de 1770 y la Gran Hambruna de 1943 descrita por Amartya Sen) y una fuerte desindustrialización forzada que destruyó la industria de la muselina. Sin embargo, también fue el caldo de cultivo del <strong>Renacimiento de Bengala</strong>, un renacer cultural, literario y científico liderado por intelectuales como Rabindranath Tagore <button class="btn-history-audio" onclick="playBengaliAudio('রবীন্দ্রনাথ ঠাকুর', event)" title="Escuchar pronunciación">🔊</button>, que transformó el pensamiento del país antes de la Partición de la India en 1947.</p>`,
        personajesClave: [
            "Siraj-ud-Daulah (El último Nawab independiente de Bengala)",
            "Rabindranath Tagore (Premio Nobel de Literatura y compositor del himno nacional)",
            "Kazi Nazrul Islam (El Poeta Rebelde nacional de Bangladesh)"
        ],
        monumentos: [
            {
                nombre: "Ahsan Manzil",
                descripcion: "El fastuoso Palacio Rosa, sede de los Nawabs de Dhaka a orillas del Buriganga."
            },
            {
                nombre: "Curzon Hall",
                descripcion: "Majestuoso edificio de estilo indo-sarraceno, hoy parte de la Universidad de Dhaka."
            }
        ],
        pronunciaciones: [
            { termino: "Siraj-ud-Daulah", bengali: "সিরাজউদ্দৌলা" },
            { termino: "Rabindranath Tagore", bengali: "রবীন্দ্রনাথ ঠাকুর" }
        ]
    },
    lengua: {
        id: "lengua",
        numero: 4,
        titulo: "Pakistán Oriental y la Lengua",
        periodo: "1947 - 1971",
        icono: "🇵🇰",
        resumenCorto: "Marginación política, resistencia lingüística del 21 de febrero y Sheikh Mujib.",
        contextoDetallado: `<p>Con la Partición en 1947, Bengala se dividió: el oeste se unió a la India y el este se anexó a Pakistán como Pakistán Oriental. El nuevo estado estuvo marcado por un fuerte apartheid económico, político y cultural por parte de Pakistán Occidental.</p>
        <p>La chispa de la resistencia nacional estalló cuando se pretendió imponer el urdu como única lengua nacional. El <strong>21 de febrero de 1952</strong>, los estudiantes de Dhaka marcharon pacíficamente en defensa de su lengua materna bengalí, siendo reprimidos por la policía. Esta masacre dio origen al monumento <strong>Shaheed Minar</strong> <button class="btn-history-audio" onclick="playBengaliAudio('শহীদ মিনার', event)" title="Escuchar pronunciación">🔊</button> y consagró esta fecha como el <em>Día Internacional de la Lengua Materna de la UNESCO</em>. La extrema desconexión federal y la negligencia gubernamental tras la catástrofe humanitaria del <strong>Ciclón Bhola</strong> en 1970 exacerbaron la brecha nacionalista, consolidando la campaña por la autodeterminación bajo el liderazgo de Sheikh Mujibur Rahman.</p>`,
        personajesClave: [
            "Sheikh Mujibur Rahman (Padre de la patria y líder máximo del nacionalismo)",
            "Salam, Barkat, Rafiq, Jabbar (Mártires caídos por defender la lengua bengalí)",
            "Maulana Bhashani (Líder campesino y pieza clave en la izquierda movilizada)"
        ],
        monumentos: [
            {
                nombre: "Shaheed Minar",
                descripcion: "Monumento nacional erigido en memoria de quienes dieron su vida por la lengua bengalí."
            },
            {
                nombre: "Raju Memorial Sculpture",
                descripcion: "Estatua que simboliza la movilización estudiantil contra la opresión social y política."
            }
        ],
        pronunciaciones: [
            { termino: "Shaheed Minar", bengali: "শহীদ মিনার" },
            { termino: "Bhasha Andolan", bengali: "ভাষা আন্দোলন" }
        ]
    },
    liberacion: {
        id: "liberacion",
        numero: 5,
        titulo: "Guerra de Liberación",
        periodo: "1971",
        icono: "🇧🇩",
        resumenCorto: "Declaración de independencia, Mukti Bahini, dolor geopolítico y soberanía.",
        contextoDetallado: `<p>Tras la negación de Pakistán a reconocer los resultados electorales de 1970, el histórico <strong>Discurso del 7 de Marzo</strong> de Sheikh Mujibur Rahman unificó al pueblo bajo el anhelo de libertad. En respuesta, el ejército pakistaní lanzó la brutal <em>Operación Searchlight</em> el 25 de marzo de 1971, cometiendo un devastador genocidio y perpetrando una sistemática <strong>masacre de intelectuales</strong> para descabezar culturalmente a la nación. Sheikh Mujibur Rahman declaró la independencia antes de ser arrestado.</p>
        <p>Esto desató la sangrienta <strong>Guerra de Liberación de Bangladesh</strong> de 9 meses, donde la guerrilla popular de los <strong>Mukti Bahini</strong> <button class="btn-history-audio" onclick="playBengaliAudio('মুক্তিবাহিনী', event)" title="Escuchar pronunciación">🔊</button> luchó valientemente. Con el apoyo de las fuerzas armadas indias en diciembre, el mando conjunto forzó la rendición incondicional de Pakistán el <strong>16 de diciembre de 1971</strong> (Día de la Victoria), naciendo la soberana e independiente República Popular de Bangladesh.</p>
        <p>El símbolo absoluto de este sacrificio heroico es el <strong>Jatiyo Smriti Soudho</strong> <button class="btn-history-audio" onclick="playBengaliAudio('জাতীয় স্মৃতি সৌধ', event)" title="Escuchar pronunciación">🔊</button> (Monumento Nacional de los Mártires).</p>`,
        personajesClave: [
            "Tajuddin Ahmad (Primer Ministro del gobierno de Bangladesh en el exilio)",
            "General M.A.G. Osmani (Comandante militar en jefe de las fuerzas del Mukti Bahini)",
            "Bir Sreshtho (Título otorgado a los 7 máximos héroes mártires de la liberación)"
        ],
        monumentos: [
            {
                nombre: "Jatiyo Smriti Soudho",
                descripcion: "El Monumento Nacional de los Mártires en Savar, símbolo de la fuerza soberana."
            },
            {
                nombre: "Suhrawardy Udyan",
                descripcion: "Lugar donde se declaró la independencia y se firmó el acta de rendición pakistaní."
            }
        ],
        pronunciaciones: [
            { termino: "Mukti Bahini", bengali: "মুক্তিবাহিনী" },
            { termino: "Jatiyo Smriti Soudho", bengali: "জাতীয় স্মৃতি সৌধ" }
        ]
    },
    moderno: {
        id: "moderno",
        numero: 6,
        titulo: "Bangladesh Moderno",
        periodo: "1972 - Presente",
        icono: "🏙️",
        resumenCorto: "Reconstrucción, desarrollo textil, Muhammad Yunus y la revolución de 2024.",
        contextoDetallado: `<p>Tras la victoria, el país adoptó su <strong>Constitución</strong> en 1972 y enfrentó la ardua reconstrucción. En las décadas posteriores, la pujante <strong>industria del vestuario</strong> (Ready-Made Garments - RMG) impulsó un despegue económico colosal, posicionando a Bangladesh como el segundo exportador textil mundial y disminuyendo notablemente la pobreza.</p>
        <p>Es la cuna del Dr. <strong>Muhammad Yunus</strong> <button class="btn-history-audio" onclick="playBengaliAudio('মুহাম্মদ ইউনূস', event)" title="Escuchar pronunciación">🔊</button>, pionero de los microcréditos del Banco Grameen y Premio Nobel de la Paz. En agosto de 2024, una revolución civil estudiantil masiva forzó la caída del régimen autocrático precedente, asumiendo un <strong>Gobierno Interino</strong> liderado por el propio Dr. Yunus para reestructurar la democracia del país.</p>
        <p>El poder político de esta república parlamentaria reside en su cámara unicameral, alojada en el majestuoso <strong>Jatiyo Sangshad Bhaban</strong> <button class="btn-history-audio" onclick="playBengaliAudio('জাতীয় সংসদ ভবন', event)" title="Escuchar pronunciación">🔊</button>, obra maestra del arquitecto Louis Kahn.</p>`,
        personajesClave: [
            "Dr. Muhammad Yunus (Premio Nobel de la Paz y actual Consejero Principal Interino)",
            "Fazle Hasan Abed (Fundador de BRAC, la ONG de desarrollo más grande del mundo)",
            "Líderes Estudiantiles del Movimiento Antidiscriminación de 2024"
        ],
        monumentos: [
            {
                nombre: "Jatiyo Sangshad Bhaban",
                descripcion: "El majestuoso Parlamento Nacional diseñado por el genial arquitecto Louis Kahn."
            },
            {
                nombre: "Puente de Padma",
                descripcion: "Megaobra de ingeniería civil completada con recursos propios, orgullo nacional de conexión."
            }
        ],
        pronunciaciones: [
            { termino: "Muhammad Yunus", bengali: "মুহাম্মদ ইউনূস" },
            { termino: "Jatiyo Sangshad Bhaban", bengali: "জাতীয় সংসদ ভবন" }
        ]
    }
};

function renderHistoryTimeline() {
    const trackEl = document.getElementById("history-timeline-track");
    if (!trackEl) return;

    trackEl.innerHTML = "";
    Object.keys(HISTORIA_DATA).forEach(eraId => {
        const era = HISTORIA_DATA[eraId];
        const isActive = selectedHistoryEraId === eraId;
        const cardEl = document.createElement("div");
        cardEl.className = `timeline-node-card ${isActive ? 'active' : ''}`;
        cardEl.id = `timeline-node-${eraId}`;
        cardEl.setAttribute("onclick", `selectHistoryEra('${eraId}')`);
        cardEl.innerHTML = `
            <div class="timeline-node-icon">${era.icono}</div>
            <span class="timeline-node-period">${era.periodo}</span>
            <h4 class="timeline-node-title">${era.titulo}</h4>
            <p class="timeline-node-desc">${era.resumenCorto}</p>
            <div class="timeline-selection-indicator"></div>
        `;
        trackEl.appendChild(cardEl);
    });
}

function selectHistoryEra(eraId) {
    selectedHistoryEraId = eraId;
    
    // Update active class on the cards
    document.querySelectorAll(".timeline-node-card").forEach(card => {
        card.classList.remove("active");
    });
    const activeCard = document.getElementById(`timeline-node-${eraId}`);
    if (activeCard) {
        activeCard.classList.add("active");
    }

    const panelEl = document.getElementById("history-detail-panel");
    if (!panelEl) return;

    const era = HISTORIA_DATA[eraId];
    if (!era) return;

    // Build the characters list HTML
    const charactersHTML = era.personajesClave.map(char => `<li>👤 ${char}</li>`).join("");

    // Build the monuments grid HTML
    const monumentsHTML = era.monumentos.map(mon => `
        <div class="monument-item">
            <h5>🏛️ ${mon.nombre}</h5>
            <p>${mon.descripcion}</p>
        </div>
    `).join("");

    // Build pronunciations HTML if any
    let pronunciationsHTML = "";
    if (era.pronunciaciones && era.pronunciaciones.length > 0) {
        pronunciationsHTML = `
            <div class="history-detail-pronunciations" style="margin-top: 1.5rem; padding: 1rem; background: #f8fafc; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                <h5 style="margin: 0 0 0.75rem 0; color: var(--primary-dark); font-size: 0.95rem;">🗣️ Pronunciación de Términos Clave</h5>
                <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
                    ${era.pronunciaciones.map(pr => `
                        <button class="btn btn-secondary btn-sm" onclick="playBengaliAudio('${pr.bengali}', event)" style="display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.85rem;">
                            <span>${pr.termino}</span>
                            <span class="bengali-script" style="color: var(--primary-color); font-weight: bold;">(${pr.bengali})</span>
                            <span>🔊</span>
                        </button>
                    `).join("")}
                </div>
            </div>
        `;
    }

    panelEl.innerHTML = `
        <div class="history-detail-header">
            <span class="history-detail-header-icon">${era.icono}</span>
            <div class="history-detail-header-title">
                <h3>${era.titulo}</h3>
                <span class="era-period">${era.periodo}</span>
            </div>
        </div>
        <div class="history-detail-layout">
            <div class="history-detail-main">
                <h4>Contexto Histórico y Desarrollo</h4>
                <div class="history-detail-context">
                    ${era.contextoDetallado}
                </div>
                ${pronunciationsHTML}
            </div>
            <div class="history-detail-sidebar">
                <h4>Personajes Clave</h4>
                <ul class="characters-list">
                    ${charactersHTML}
                </ul>
                <h4>Monumentos Emblemáticos</h4>
                <div class="monuments-grid">
                    ${monumentsHTML}
                </div>
            </div>
        </div>
    `;
}

let passportCarouselInterval = null;

function startPassportCarousel() {
    if (passportCarouselInterval) {
        clearInterval(passportCarouselInterval);
    }
    
    const card = document.getElementById("passport-carousel-card");
    if (!card) return;
    
    const slides = card.querySelectorAll(".passport-slide");
    const indicators = card.querySelectorAll(".carousel-indicators .indicator");
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    const goToSlide = (index) => {
        slides.forEach((slide, sIdx) => {
            if (sIdx === index) {
                slide.classList.add("active");
            } else {
                slide.classList.remove("active");
            }
        });
        
        indicators.forEach((indicator, iIdx) => {
            if (iIdx === index) {
                indicator.classList.add("active");
            } else {
                indicator.classList.remove("active");
            }
        });
        
        currentSlide = index;
    };
    
    passportCarouselInterval = setInterval(() => {
        let nextSlide = (currentSlide + 1) % slides.length;
        goToSlide(nextSlide);
    }, 6000); // Rotación cada 6 segundos
    
    // Permitir clics manuales en los indicadores
    indicators.forEach((indicator, idx) => {
        indicator.onclick = (e) => {
            e.stopPropagation(); // Evitar clicks en tarjeta
            clearInterval(passportCarouselInterval); // Detener auto-play al interactuar manualmente
            passportCarouselInterval = null;
            goToSlide(idx);
        };
    });
}


/* --------------------------------------------------------------------------
   8. BOOTSTRAP INICIAL AL CARGAR LA PÁGINA
   -------------------------------------------------------------------------- */
async function initApp() {
    try {
        // 1. Cargar el contenido de los cursos desde el JSON externo
        const [lessonsResponse, chatsResponse] = await Promise.all([
            fetch('./data/course_data.json'),
            fetch('./data/conversations_data.json')
        ]);
        
        if (!lessonsResponse.ok || !chatsResponse.ok) {
            throw new Error('Error de red al intentar cargar datos JSON.');
        }
        
        LECCIONES_DATA = await lessonsResponse.json();
        CONVERSATIONS_DATA = await chatsResponse.json();
        console.log("Datos cargados exitosamente.");
        
        startPassportCarousel();
        
        // 2. Inicializar progreso y otros componentes
        initializeProgress();
        
        initializeNavigation();
        setupTrivia();
        initializeConversations();
        filterAlphabet('vowels');
        filterVocab('saludos');
        initializeLearningModule();
        updateFloatingLessonButtonVisibility();
        
        // Forzar tab de inicio si no hay hash
        if (!window.location.hash) {
            showTab('inicio');
        }
    } catch (error) {
        console.error("Fallo crítico en la inicialización de la aplicación:", error);
        document.body.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: var(--text-main);">
                <h1>Error Crítico de Inicialización 🚨</h1>
                <p>No se pudo cargar el archivo de datos del curso (data/course_data.json).</p>
                <p><b>Detalle técnico:</b> ${error.message}</p>
                <p>Asegúrate de ejecutar esta aplicación a través de un servidor HTTP local (ej. <code style="background:#eee;padding:2px 4px;border-radius:4px">npx http-server</code> o <i>Live Server</i> de VSCode), ya que los navegadores bloquean las peticiones <code>fetch</code> nativas desde archivos locales (protocolo <code>file://</code>) por políticas de seguridad (CORS).</p>
            </div>
        `;
    }
}

// Iniciar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initApp);
