# 💬 Módulo de Conversaciones (Simulador Interactivo)

El simulador interactivo de conversaciones permite recrear diálogos de la vida real de forma dinámica y visual en formato de chat. Este documento describe la estructura de selección previa, las mecánicas de inicio con play voluntario y los escenarios propuestos.

---

## 1. Pantalla Previa de Selección (Tipos y Temáticas)

Para organizar las situaciones de manera limpia y evitar abrumar al usuario con una barra lateral colapsada de botones, el módulo de conversaciones se divide en dos vistas: la **Pantalla de Selección** (Menú de Diálogos) y la **Pantalla del Simulador de Chat**.

### 1. Estructura de Selección Previa:
Al hacer clic por primera vez en la pestaña `#conversaciones`, se muestra un panel principal compuesto por dos grandes bloques diseñados para maximizar la navegabilidad y facilitar la búsqueda rápida de temáticas:
1.  **🎮 Conversaciones interactivas (Destacadas arriba):** Juegos de rol conversacionales donde el usuario toma decisiones dinámicas que ramifican el transcurso de la conversación (Bazar, Restaurante, Perdido en Dhaka, Tarjeta SIM). Esta sección (`.interactive-highlight-section`) se sitúa en la parte superior y cuenta con un sutil fondo verde menta (`#f0fdf4`), un borde sólido de la marca y las tarjetas llevan la clase `.interactive-highlight-card` para darles el máximo protagonismo.
2.  **📚 Catálogo Unificado de Conversaciones (Abajo, Paginado y con Buscador):** Una cuadrícula unificada (`#all-dialogues-grid`) que despliega la totalidad de los diálogos (tanto interactivos como estándar / lineales) ordenados alfabética o secuencialmente. Este catálogo incluye:
    -   **Buscador Local en Tiempo Real (`#conv-search-input`):** Un input de texto que permite filtrar de manera instantánea las conversaciones comparando la búsqueda contra el `title` de cada diálogo. Cuenta con un botón de limpieza rápida (`#conv-search-clear`).
    -   **Paginación Dinámica (`#conversations-pagination-container`):** Los resultados del catálogo se paginan automáticamente con un límite estricto de **12 tarjetas por página** para evitar el scroll infinito, mantener la interfaz limpia y encajar perfectamente de forma matemática en las rejillas del CSS Grid (evitando huecos asimétricos al ser divisible por 2, 3, 4 y 6). Se proveen controles interactivos para cambiar de página (Anterior, números de página activos, y Siguiente).

Cada situación se expone mediante una tarjeta de temática (`.dialogue-topic-card`) que muestra:
-   Un emoji ilustrativo (ej: 🛒, 🍽️, 🗺️, 🚗).
-   El título del diálogo (ej: "Tomar un Rickshaw").
-   Un breve indicador de dificultad o etiquetas.

### 2. Botón "Volver al Menú" (Navegación y Ocultamiento de Encabezado):
- Dentro del Simulador de Chat, se inyecta un botón destacado **"⬅️ Volver a Diálogos"** (`#btn-back-to-menu`).
- **Ocultamiento de Encabezado:** Al ingresar a la pantalla del simulador de chat activo, el encabezado general de la pestaña (`.section-header` con id `#conversaciones-header`) **se oculta automáticamente** (`display: none`). Esto optimiza radicalmente el espacio vertical en el viewport, permitiendo que la ventana del simulador ocupe el mayor tamaño posible sin estorbo visual.
- Al pulsar "Volver a Diálogos" o al salir de la pestaña:
  - Se detiene cualquier reproducción asíncrona de autoplay en curso.
  - Se oculta el panel de chat activo y se muestra de nuevo el menú de selección previa de temáticas.
  - Se vuelve a mostrar el encabezado general del módulo (`display: block`).

---

## 1.2 Pantalla de Introducción y Play Obligatorio al Entrar

Para garantizar que el usuario esté preparado mentalmente antes de escuchar el audio (y cumplir con las políticas de interacción de audio de navegadores modernos):

### 1. Comportamiento al Cargar una Conversación:
- Al seleccionar una conversación (desde el menú previo o el botón Siguiente Diálogo), **el simulador NO inyecta burbujas de diálogo automáticamente ni reproduce sonido**.
- En su lugar, el `#chat-container` se vacía y se renderiza una **Tarjeta de Introducción** (`.chat-intro-card`):
  - Muestra el título de la situación (ej: *"Regateo en el Bazar"*).
  - Describe el contexto de la situación (ej: *"Te encuentras en Karwan Bazar negociando el precio de un kilo de mangos..."*).
  - Muestra un botón gigante y destacado: **"▶️ Comenzar Conversación"** (`#btn-start-dialogue-play`).

### 2. Inicio del Diálogo y Autoplay Automático:
- El chat se mantiene en reposo absoluto hasta que el usuario hace clic en **"Comenzar Conversación"**.
- Al pulsarlo:
  1. Se limpia la tarjeta de introducción.
  2. **Se activa automáticamente el modo Autoplay (Auto)** (`isAutoplayActive = true`), cambiando el estado del botón a "Pausa" (⏸️).
  3. Se inicia la conversación inyectando la primera burbuja (paso 0), reproduciendo su sonido de inmediato.
  4. Se habilitan los controles de reproducción (Siguiente Paso, Autoplay, Atrás).
  5. Se programa de forma asíncrona la auto-reproducción del siguiente paso de diálogo, permitiendo que la conversación fluya sola desde el principio sin clics adicionales.

---

## 1.3 Escenarios de Diálogo (Los 13 Diálogos en Detalle)

Cada situación constará de un título descriptivo y una secuencia ordenada de burbujas de diálogo (`dialogue`). Cada diálogo tiene un remitente (`you` - el usuario en verde; u `other` - el interlocutor local en blanco).

### Especificación del Dataset:

```javascript
const CONVERSATIONS_DATA = [
    {
        id: "comprar_agua",
        title: "Comprar agua",
        dialogue: [
            { sender: "other", speaker: "Vendedor", bangla: "আসসালামু আলাইকুম! আমি কীভাবে সাহায্য করতে পারি?", pronunciation: "Assalamu alaikum! Ami kibhabe sahajjo korte pari?", spanish: "¡La paz sea contigo! ¿Cómo te puedo ayudar?" },
            { sender: "you", speaker: "Tú", bangla: "ওয়ালাইকুম আসসালাম। আমি ঠান্ডা পানি চাই।", pronunciation: "Walaikum assalam. Ami thanda pani chai.", spanish: "Y con tigo la paz. Quiero agua fría." },
            { sender: "other", speaker: "Vendedor", bangla: "অবশ্যই, এই নিন বোতল। এক বোতল বিশ টাকা।", pronunciation: "Oboshshoi, ei nin botol. Ek botol bish taka.", spanish: "Por supuesto, tome la botella. Una botella son 20 takas." },
            { sender: "you", speaker: "Tú", bangla: "ঠিক আছে, এই নিন টাকা। ধন্যবাদ!", pronunciation: "Thik ache, ei nin taka. Dhonnobad!", spanish: "De acuerdo, tome el dinero. ¡Gracias!" },
            { sender: "other", speaker: "Vendedor", bangla: "স্বাগতম! আবার আসবেন।", pronunciation: "Shagotom! Barbar ashben.", spanish: "¡Bienvenido! Vuelva otra vez." }
        ]
    },
    {
        id: "saludos",
        title: "Saludos iniciales",
        dialogue: [
            { sender: "other", speaker: "Sujon", bangla: "শুভ সকাল! আপনার নাম কী?", pronunciation: "Shuvo shokal! Apnar nam ki?", spanish: "¡Buenos días! ¿Cuál es su nombre?" },
            { sender: "you", speaker: "Tú", bangla: "শুভ সকাল! আমার নাম হেক্টর। আপনার নাম কী?", pronunciation: "Shuvo shokal! Amar nam Hector. Apnar nam ki?", spanish: "¡Buenos días! Mi nombre es Hector. ¿Cuál es su nombre?" },
            { sender: "other", speaker: "Sujon", bangla: "আমার নাম সুজন। আপনি কেমন আছেন?", pronunciation: "Amar nam Sujon. Apni kemon achen?", spanish: "Mi nombre es Sujon. ¿Cómo está usted?" },
            { sender: "you", speaker: "Tú", bangla: "আমি ভালো আছি, ধন্যবাদ। আর আপনি?", pronunciation: "Ami bhalo achi, dhonnobad. Ar apni?", spanish: "Estoy bien, gracias. ¿Y usted?" },
            { sender: "other", speaker: "Sujon", bangla: "আমিও ভালো আছি। আপনার সাথে দেখা করে ভালো লাগলো!", pronunciation: "Amio bhalo achi. Apnar shathe dekha kore bhalo laglo!", spanish: "Yo también estoy bien. ¡Gusto en conocerlo!" }
        ]
    },
    {
        id: "rickshaw",
        title: "Tomar un Rickshaw",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "রিকশাওয়ালা মামা! শাহবাগ যাবেন?", pronunciation: "Rikshawala mama! Shahbag jaben?", spanish: "¡Tío conductor! ¿Va hacia Shahbag?" },
            { sender: "other", speaker: "Conductor", bangla: "হ্যাঁ যাবো। ভাড়া পঞ্চাশ টাকা।", pronunciation: "He jabo. Bhara ponchash taka.", spanish: "Sí, voy. El pasaje cuesta cincuenta takas." },
            { sender: "you", speaker: "Tú", bangla: "পঞ্চাশ টাকা বেশি! ত্রিশ টাকা দেবো।", pronunciation: "Ponchash taka beshi! Trish taka debo.", spanish: "¡Cincuenta takas es mucho! Te doy treinta." },
            { sender: "other", speaker: "Conductor", bangla: "না মামা, অনেক জ্যাম। ঠিক আছে, চল্লিশ টাকা দিন।", pronunciation: "Na mama, onek jam. Thik ache, chollish taka din.", spanish: "No tío, hay mucho tráfico. De acuerdo, déme cuarenta." },
            { sender: "you", speaker: "Tú", bangla: "ঠিক আছে, চলুন!", pronunciation: "Thik ache, cholun!", spanish: "¡De acuerdo, vamos!" }
        ]
    },
    {
        id: "restaurante",
        title: "Pedir comida en un restaurante",
        dialogue: [
            { sender: "other", speaker: "Camarero", bangla: "টেবিলে স্বাগতম। আপনি কী খেতে চান?", pronunciation: "Tebile shagotom. Apni ki khete chan?", spanish: "Bienvenido a la mesa. ¿Qué desea comer?" },
            { sender: "you", speaker: "Tú", bangla: "আমি ভাত আর ইলিশ মাছ ভাজি চাই।", pronunciation: "Ami bhaat ar ilish maachh bhaji chai.", spanish: "Quiero arroz y pescado hilsa frito." },
            { sender: "other", speaker: "Camarero", bangla: "আর কিছু? ডাল বা সবজি দেবো?", pronunciation: "Ar kichhu? Dal ba shobji debo?", spanish: "¿Algo más? ¿Le traigo lentejas (dal) o vegetales?" },
            { sender: "you", speaker: "Tú", bangla: "হ্যাঁ, ডাল দিন। আর এক কাপ গরম চা চাই।", pronunciation: "He, dal din. Ar ek kap gorom cha chai.", spanish: "Sí, traiga lentejas. Y quiero una taza de té caliente." },
            { sender: "other", speaker: "Camarero", bangla: "ঠিক আছে, দশ মিনিটের মধ্যে আসছি।", pronunciation: "Thik ache, dosh miniter moddhe ashchhi.", spanish: "De acuerdo, vuelvo en diez minutos." }
        ]
    },
    {
        id: "direcciones",
        title: "Preguntar direcciones",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "মাফ করবেন, শহীদ মিনার কোথায়?", pronunciation: "Maf korben, Shaheed Minar kothay?", spanish: "Disculpe, ¿dónde está el Shaheed Minar?" },
            { sender: "other", speaker: "Peatón", bangla: "শহীদ মিনার কাছেই। সোজা গিয়ে বামে যান।", pronunciation: "Shaheed Minar kachhei. Shoja giye bame jan.", spanish: "El Shaheed Minar está cerca. Vaya recto y gire a la izquierda." },
            { sender: "you", speaker: "Tú", bangla: "সেখান থেকে কি হেঁটে যাওয়া যায়?", pronunciation: "Shekhan theke ki hete jawa jay?", spanish: "¿Se puede ir andando desde allí?" },
            { sender: "other", speaker: "Peatón", bangla: "হ্যাঁ, পাঁচ মিনিট লাগবে। ঢাকা বিশ্ববিদ্যালয়ের পাশে।", pronunciation: "He, pach minit lagbe. Dhaka bishshobiddaloyer pashe.", spanish: "Sí, le tomará cinco minutos. Está al lado de la Universidad de Dhaka." },
            { sender: "you", speaker: "Tú", bangla: "অনেক ধন্যবাদ!", pronunciation: "Onek dhonnobad!", spanish: "¡Muchas gracias!" }
        ]
    },
    {
        id: "mercado",
        title: "En el mercado de frutas",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "এই আমগুলোর কেজি কত?", pronunciation: "Ei amgulor keji koto?", spanish: "¿Cuánto cuesta el kilo de estos mangos?" },
            { sender: "other", speaker: "Vendedor", bangla: "এক কেজি একশো টাকা। খুব মিষ্টি আম!", pronunciation: "Ek keji eksho taka. Khub mishti am!", spanish: "Cien takas el kilo. ¡Mangos muy dulces!" },
            { sender: "you", speaker: "Tú", bangla: "আমি তিন কেজি চাই। কিছু কম রাখা যাবে?", pronunciation: "Ami tin keji chai. Kichhu kom rakha jabe?", spanish: "Quiero tres kilos. ¿Se puede rebajar un poco?" },
            { sender: "other", speaker: "Vendedor", bangla: "তিন কেজি নিলে দুইশো আশি টাকা দিন।", pronunciation: "Tin keji nile duisho ashi taka din.", spanish: "Si lleva tres kilos, déme doscientos ochenta takas." },
            { sender: "you", speaker: "Tú", bangla: "ঠিক আছে, আমাকে ভালো আমগুলো দিন।", pronunciation: "Thik ache, amake bhalo amgulo din.", spanish: "De acuerdo, déme los mangos buenos." }
        ]
    },
    {
        id: "farmacia",
        title: "En la farmacia",
        dialogue: [
            { sender: "other", speaker: "Farmacéutico", bangla: "আপনার কী হয়েছে?", pronunciation: "Apnar ki hoyeche?", spanish: "¿Qué le ocurre?" },
            { sender: "you", speaker: "Tú", bangla: "আমার জ্বর এবং মাথাব্যথা হয়েছে।", pronunciation: "Amar jor ebong mathabyatha hoyeche.", spanish: "Tengo fiebre y dolor de cabeza." },
            { sender: "other", speaker: "Farmacéutico", bangla: "এই প্যারাসিটামল নিন। দিনে তিনবার খাবেন।", pronunciation: "Ei paracetamol nin. Dine tinbar khaben.", spanish: "Tome este paracetamol. Tome tres veces al día." },
            { sender: "you", speaker: "Tú", bangla: "খাবারের আগে না পরে খাবো?", pronunciation: "Khabarer age na pore khabo?", spanish: "¿Lo tomo antes o después de la comida?" },
            { sender: "other", speaker: "Farmacéutico", bangla: "অবশ্যই খাবারের পরে খাবেন। পানি বেশি খাবেন।", pronunciation: "Oboshshoi khabarer pore khaben. Pani beshi khaben.", spanish: "Sin duda tómelo después de comer. Beba mucha agua." }
        ]
    },
    {
        id: "amigo",
        title: "Hacer un nuevo amigo",
        dialogue: [
            { sender: "other", speaker: "Anis", bangla: "আপনি কি এখানে ঘুরতে এসেছেন?", pronunciation: "Apni ki ekhane ghurte eshechen?", spanish: "¿Ha venido aquí de turismo/viaje?" },
            { sender: "you", speaker: "Tú", bangla: "হ্যাঁ, আমি বাংলাদেশ ঘুরতে এসেছি। সুন্দর দেশ!", pronunciation: "He, ami Bangladesh ghurte eshechi. Shundor desh!", spanish: "Sí, he venido a viajar por Bangladesh. ¡Es un país hermoso!" },
            { sender: "other", speaker: "Anis", bangla: "ধন্যবাদ! আপনার দেশ কোথায়?", pronunciation: "Dhonnobad! Apnar desh kothay?", spanish: "¡Gracias! ¿Dónde está su país?" },
            { sender: "you", speaker: "Tú", bangla: "আমার দেশ স্পেন। আমি মাদ্রিদে থাকি।", pronunciation: "Amar desh Spain. Ami Madride thaki.", spanish: "Mi país es España. Vivo en Madrid." },
            { sender: "other", speaker: "Anis", bangla: "দারুণ! আমাদের দেশে আপনাকে স্বাগতম।", pronunciation: "Darun! Amader deshe apnake shagotom.", spanish: "¡Increíble! Bienvenido a nuestro país." }
        ]
    },
    {
        id: "estacion_tren",
        title: "En la estación de tren",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "সিলেট যাওয়ার ট্রেনের টিকিট চাই।", pronunciation: "Sylhet jawar trener ticket chai.", spanish: "Quiero un billete de tren para ir a Sylhet." },
            { sender: "other", speaker: "Taquillero", bangla: "কখন যেতে চান? আজ নাকি কাল?", pronunciation: "Kokhon jete chan? Aj naki kal?", spanish: "¿Cuándo quiere ir? ¿Hoy o mañana?" },
            { sender: "you", speaker: "Tú", bangla: "আমি আগামীকাল সকালে যেতে চাই।", pronunciation: "Ami agamikahl shokale jete chai.", spanish: "Quiero ir mañana por la mañana." },
            { sender: "other", speaker: "Taquillero", bangla: "সকাল সাতটায় 'উপবন এক্সপ্রেস' আছে। এসি নাকি নন-এসি?", pronunciation: "Shokal shattay 'Upabon Express' ache. AC naki non-AC?", spanish: "A las siete de la mañana está el 'Upabon Express'. ¿Clase AC o no-AC?" },
            { sender: "you", speaker: "Tú", bangla: "একটি এসি সিট দিন। টিকিট কত?", pronunciation: "Ekti AC seat din. Ticket koto?", spanish: "Déme un asiento en clase AC. ¿Cuánto cuesta el billete?" },
            { sender: "other", speaker: "Taquillero", bangla: "ভাড়া পাঁচশো টাকা। এই নিন টিকিট।", pronunciation: "Bhara pachsho taka. Ei nin ticket.", spanish: "El precio es quinientas takas. Aquí tiene su billete." }
        ]
    },
    {
        id: "clima",
        title: "El Clima Monzónico",
        dialogue: [
            { sender: "other", speaker: "Sumi", bangla: "বাইরে অনেক বৃষ্টি হচ্ছে! বর্ষাকাল শুরু হলো।", pronunciation: "Baire onek brishti hochche! Borshakal shuru holo.", spanish: "¡Está lloviendo mucho afuera! Comenzó la época de monzones." },
            { sender: "you", speaker: "Tú", bangla: "হ্যাঁ, বৃষ্টি দেখতে খুব সুন্দর লাগছে।", pronunciation: "He, brishti dekhte khub shundor lagche.", spanish: "Sí, se ve muy hermoso mirar la lluvia." },
            { sender: "other", speaker: "Sumi", bangla: "আজ খিচুড়ি আর ইলিশ মাছ খাওয়ার পারফেক্ট দিন।", pronunciation: "Aj khichuri ar ilish maachh khaowar perfect din.", spanish: "Hoy es el día perfecto para comer Khichuri (arroz con lentejas) y pescado hilsa." },
            { sender: "you", speaker: "Tú", bangla: "দারুণ আইডিয়া! চলুন একসাথে রান্না করি।", pronunciation: "Darun idea! Cholun ekshathe ranna kori.", spanish: "¡Gran idea! Vamos a cocinar juntos." },
            { sender: "other", speaker: "Sumi", bangla: "হ্যাঁ, চলুন! বাইরে যাওয়ার দরকার নেই।", pronunciation: "He, cholun! Baire jawar dorkar nei.", spanish: "¡Sí, vamos! No hay necesidad de salir." }
        ]
    },
    {
        id: "hotel",
        title: "Registro en el Hotel",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "শুভ অপরাহ্ন। এখানে কি রুম খালি আছে?", pronunciation: "Shuvo oporahnho. Ekhane ki room khali ache?", spanish: "Buenas tardes. ¿Hay habitaciones libres aquí?" },
            { sender: "other", speaker: "Recepcionista", bangla: "হ্যাঁ, সিঙ্গেল নাকি ডাবল রুম চান?", pronunciation: "He, single naki double room chan?", spanish: "Sí, ¿desea una habitación individual o doble?" },
            { sender: "you", speaker: "Tú", bangla: "আমার একটি সিঙ্গela এসি রুম দরকার। ওয়াইফাই আছে?", pronunciation: "Amar ekti single AC room dorkar. Wifi ache?", spanish: "Necesito una habitación individual con aire acondicionado. ¿Tienen wifi?" },
            { sender: "other", speaker: "Recepcionista", bangla: "হ্যাঁ, পুরো হোটেলে ফ্রি ওয়াইফাই আছে। এক রাত দুই হাজার টাকা।", pronunciation: "He, puro hotele free wifi ache. Ek rat dui hajar taka.", spanish: "Sí, hay wifi gratis en todo el hotel. Son dos mil takas por noche." },
            { sender: "you", speaker: "Tú", bangla: "ঠিক আছে, আমি দুই রাত থাকবো।", pronunciation: "Thik ache, ami dui rat thakbo.", spanish: "De acuerdo, me quedaré dos noches." }
        ]
    },
    {
        id: "emergencia",
        title: "Emergencia médica",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "বাঁচান! আমার সাহায্য দরকার। এক্সিডেন্ট হয়েছে!", pronunciation: "Bachan! Amar sahajjo dorkar. Accident hoyeche!", spanish: "¡Auxilio! Necesito ayuda. ¡Ha habido un accidente!" },
            { sender: "other", speaker: "Policía", bangla: "শান্ত হোন। কী হয়েছে? কেউ কি আহত?", pronunciation: "Shanto hon. Ki hoyeche? Keu ki ahoto?", spanish: "Cálmese. ¿Qué ha pasado? ¿Hay alguien herido?" },
            { sender: "you", speaker: "Tú", bangla: "হ্যাঁ, আমার বন্ধু পায়ে আঘাত পেয়েছে। হাঁটতে পারছে না।", pronunciation: "He, amar bondhu paye aghat peyeche. Hatte parche na.", spanish: "Sí, mi amigo se ha lastimado la pierna. No puede caminar." },
            { sender: "other", speaker: "Policía", bangla: "আমি এখনই অ্যাম্বুলেন্স ডাকছি। একটু অপেক্ষা করুন।", pronunciation: "Ami ekhoni ambulance dakchi. Ektu opekkha korun.", spanish: "Llamo a la ambulancia ahora mismo. Espere un momento." },
            { sender: "you", speaker: "Tú", bangla: "তাড়াতাড়ি করুন, অনেক রক্ত পড়ছে! ধন্যবাদ।", pronunciation: "Taratari korun, onek rokto porchhe! Dhonnobad.", spanish: "Por favor dese prisa, ¡está sangrando mucho! Gracias." }
        ]
    },
    {
        id: "cambiar_dinero",
        title: "Cambiar moneda",
        dialogue: [
            { sender: "you", speaker: "Tú", bangla: "আমি ইউরো পরিবর্তন করে বাংলাদেশি টাকা নিতে চাই।", pronunciation: "Ami Euro poriborton kore Bangladeshi taka nite chai.", spanish: "Quiero cambiar Euros y obtener Takas bangladesíes." },
            { sender: "other", speaker: "Cajero", bangla: "অবশ্যই। আজ এক ইউরো সমান একশো বিশ টাকা।", pronunciation: "Oboshshoi. Aj ek Euro shoman eksho bish taka.", spanish: "Por supuesto. Hoy un Euro equivale a ciento veinte takas." },
            { sender: "you", speaker: "Tú", bangla: "ভালো রেট। আমি পাঁচশত ইউরো পরিবর্তন করতে চাই।", pronunciation: "Bhalo rate. Ami pachshot Euro poriborton korte chai.", spanish: "Buen tipo de cambio. Quiero cambiar quinientos Euros." },
            { sender: "other", speaker: "Cajero", bangla: "ঠিক আছে, আপনার পাসপোর্ট দিন। ফর্মটি স্বাক্ষর করুন।", pronunciation: "Thik ache, apnar passport din. Form-ti shakkhor korun.", spanish: "De acuerdo, déme su pasaporte. Firme el formulario." },
            { sender: "you", speaker: "Tú", bangla: "এই নিন পাসপোর্ট এবং স্বাক্ষর।", pronunciation: "Ei nin passport ebong shakkhor.", spanish: "Aquí tiene el pasaporte y la firma." },
            { sender: "other", speaker: "Cajero", bangla: "এই নিন আপনার ষাট হাজার টাকা। গণনা করে নিন।", pronunciation: "Ei nin apnar shat hajar taka. Gono-na kore nin.", spanish: "Tome sus sesenta mil takas. Por favor cuéntelos." }
        ]
    }
];
```

---

## 2. Máquina de Estados del Simulador

Para mantener la conversación interactiva y controlada, se mantendrán dos variables globales en JS:
- `currentConversationIndex`: Índice del diálogo seleccionado actualmente (0 por defecto).
- `currentStep`: Índice del mensaje/burbuja actual expuesto en pantalla (comienza en -1 o 0).

### Comportamiento Requerido:

1.  **Carga del Selector (`initializeConversations`):**
    - En el inicio de la app, se rellenará `#conversation-selector` con botones que representan cada diálogo.
    - Cada botón tendrá un `onclick` que disparará `selectConversation(index)`.
    - El primer elemento del selector de la lista tendrá la clase `.active`.

2.  **Selección de Conversación (`selectConversation(index)`):**
    - Actualiza `currentConversationIndex` con el parámetro recibido.
    - Actualiza el título `#active-conv-title` en el DOM.
    - Llama a `resetChat()` para vaciar los mensajes y reiniciar `currentStep` a `0`.
    - Muestra automáticamente la primera burbuja llamando a `renderNextBubble()`.

3.  **Avance del Chat (`nextBubble()`):**
    - Se invoca al hacer clic en `#btn-next-bubble`.
    - Si el `currentStep` es menor que el número de diálogos totales de la situación, se renderiza la burbuja actual y se incrementa `currentStep`.
    - Si se llega al final del diálogo, se debe **deshabilitar** o cambiar el estilo visual del botón "Siguiente" para indicar que ha terminado, o mostrar un aviso discreto de "Diálogo completado".

4.  **Reiniciar Chat (`resetChat()`):**
    - Vacía el contenedor `#chat-container`.
    - Reinicia `currentStep` a `0`.
    - Renderiza de nuevo la primera burbuja automáticamente.

5.  **Renderizado de la Burbuja de Diálogo:**
    - Crea la estructura DOM especificada en `style.css` (véase sección 1).
    - Se añade clase `.you` u `.other` al envoltorio para alinearlo de manera nativa (derecha o izquierda).
    - El scroll del chat `#chat-container` debe bajar automáticamente (`scrollTo` al fondo) cada vez que aparece un mensaje nuevo para simular fluidez.

6.  **Toggles de Visibilidad (Español / Pronunciación):**
    - Al activar o desactivar los checkboxes `#toggle-spanish` y `#toggle-pronunciation`, se deben añadir/remover las clases `.hide-spanish` y `.hide-pronunciation` en el contenedor `#chat-container` de forma reactiva.
    - Se debe verificar que esto funcione de forma dinámica incluso para las burbujas que se inyectan en el futuro.

    ---

    ## 1.5 Motor de Bifurcación Interactiva (Branching Conversations)

    Para transformar la experiencia estática en un entorno de aprendizaje activo de toma de decisiones, se introduce un sistema de diálogos ramificados aplicable de forma genérica y reutilizable.

    ### 1. Especificación del Esquema de Datos Ramificado:
    Un paso de diálogo puede contener una propiedad `choices`, que es un arreglo de opciones de interacción. Cada opción contiene la respuesta del usuario (`you`) y la posterior réplica del interlocutor local (`other`).

    ```typescript
    interface DialogueChoice {
    text: string;           // Texto del botón de opción (en español, ej: "Ofrecer 110 Takas")
    bangla: string;         // Frase en bengalí que el usuario dirá al pulsar la opción
    pronunciation: string;  // Transliteración de la frase del usuario
    spanish: string;        // Significado exacto en español
    nextResponse: {         // Siguiente réplica automática del personaje local
    sender: 'other';
    speaker: string;      // Nombre del personaje (ej: "Vendedor", "Camarero")
    bangla: string;       // Respuesta en bengalí
    pronunciation: string;// Transliteración
    spanish: string;      // Traducción al español
    }
    }
    ```

    ### 2. Algoritmo del Motor de Decisiones en JS:
    - Al procesar `nextBubble()`, el motor comprueba si el objeto del paso actual contiene la propiedad `choices`.
    - Si `choices` está presente:
    - Se genera la burbuja del personaje que realiza la pregunta o plantea el dilema.
    - Se deshabilita y oculta temporalmente el botón estándar de avance `#btn-next-bubble`.
    - Se genera dinámicamente un panel `#chat-choices-container` que inyecta botones para cada opción disponible en `choices`.
    - Al pulsar una opción:
    1.  Se inyecta la burbuja del usuario (`you`) con la frase correspondiente al botón pulsado, activando automáticamente su pronunciación mediante la reproducción de audio local (Local Audio Playback).
    2.  De manera inmediata, se inyecta el **indicador de escritura animado** (`.typing-bubble`) simulando que el interlocutor está redactando su réplica de forma realista en tiempo real.
    3.  Tras una pequeña pausa natural de `1000ms`, se elimina el indicador y se inyecta la réplica correspondiente del interlocutor (`nextResponse`), reproduciendo su voz.
    4.  Se remueven los botones de opciones.
    5.  Se vuelve a habilitar y mostrar el botón principal de avance `#btn-next-bubble`.
    6.  **Auto-reanudación de Autoplay:** Si el modo de reproducción automática (Autoplay) estaba activo antes de mostrar las opciones interactivas, se reactiva de forma transparente continuando la conversación de manera autónoma sin requerir clics manuales del usuario.

    ### 3. Las Tres Situaciones Ramificadas Reutilizables:

    #### Escenario I: Regateo en el Bazar (`regateo_bazar`)
    - **Pregunta Inicial:** El vendedor te ofrece un kilo de mangos de Rajshahi por 150 Takas.
    - **Bifurcaciones:**
    - *Opción A (Amable - Pagar completo):* Pagas 150 Takas. Te agradece y te da un mango extra gratis.
    - *Opción B (Estratégico - Oferta media):* Ofreces 110 Takas. Te contraoferta dejarlo en 120 si te llevas dos kilos.
    - *Opción C (Atrevido - Oferta baja):* Ofreces 80 Takas. Se sorprende dramáticamente diciendo que es de primera calidad y que subas un poco.

    #### Escenario II: Pedido en el Restaurante (`pedido_restaurante`)
    - **Pregunta Inicial:** El camarero del Dokan te pregunta qué deseas almorzar hoy.
    - **Bifurcaciones:**
    - *Opción A (Pescado Ilish con arroz):* Pides pescado frito. Te avisa que es muy fresco pero tiene espinas finas.
    - *Opción B (Lentejas Dal con pan Roti):* Pides dal. Te pregunta si lo quieres muy picante (*jhal*) o moderado.
    - *Opción C (Té caliente Dudh Cha):* Pides té con leche dulce de Bengala. Te pregunta cuántas cucharadas de azúcar deseas.

    #### Escenario III: Perdido en Dhaka (`perdido_dhaka`)
    - **Pregunta Inicial:** Preguntas a un estudiante cerca de la Universidad de Dhaka cómo llegar al monumento Shaheed Minar y te sugiere dos formas de ir.
    - **Bifurcaciones:**
    - *Opción A (Ir caminando):* Decides ir andando. Te indica caminar recto por la calle principal y girar a la izquierda.
    - *Opción B (Tomar un Rickshaw):* Decides tomar un Rickshaw. Llama a un conductor por ti y te ayuda a negociar el viaje por 30 Takas.

    ---

    ### Fragmento de Código de Renderizado:
```javascript
function renderNextBubble() {
    const activeConv = CONVERSATIONS_DATA[currentConversationIndex];
    if (currentStep >= activeConv.dialogue.length) {
        // Fin de la conversación
        document.getElementById('btn-next-bubble').disabled = true;
        return;
    }

    const bubbleData = activeConv.dialogue[currentStep];
    const container = document.getElementById('chat-container');
    if (!container) return;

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
    currentStep++;

    // Desplazamiento automático al fondo con animación suave
    container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
    });

    // Validar si es el final
    if (currentStep >= activeConv.dialogue.length) {
        document.getElementById('btn-next-bubble').classList.add('disabled');
        document.getElementById('btn-next-bubble').style.opacity = '0.5';
    }
}
```
*Nota: Toggles reactivos en CSS (añadir a `style.css` si no se hace por JS individualmente):*
```css
#chat-container.hide-spanish .bubble-espanol { display: none !important; }
#chat-container.hide-pronunciation .bubble-pronunciation { display: none !important; }
```

---

## 1.8 Controles de Reproducción y Navegación del Chat (Autoplay, Atrás, Adelante y Siguiente Diálogo)

Para dotar al simulador de conversaciones de un control total e interactivo similar al de un reproductor multimedia de alto nivel:

### 1. Barra de Controles en la Interfaz (Rediseño):
Debajo del contenedor `#chat-container`, el panel de control se rediseña para separar de forma inteligente la navegación **interna** del chat y la navegación **global** de situaciones:

1.  **Navegación Interna de la Conversación:**
    -   **Botón Atrás Paso (`#btn-prev-bubble` - ⬅️ Paso):** Permite retroceder un paso en el diálogo actual, eliminando la última burbuja y decrementando `currentStep`. Soporta revertir y re-renderizar los paneles de `choices` si el usuario vuelve atrás sobre una decisión ramificada.
    -   **Botón Play/Pausa (`#btn-autoplay-chat` - ▶️ Auto / ⏸️ Pausa):** Controla la auto-reproducción de frases y audios con pausas de lectura inteligentes.
    -   **Botón Siguiente Paso (`#btn-next-step` - Siguiente Paso ➡️):** Inyecta el siguiente mensaje del diálogo actual (reemplazando el comportamiento del antiguo botón Siguiente).

2.  **Navegación Global entre Diálogos:**
    -   **Botón Siguiente Diálogo (`#btn-next-bubble` - Siguiente Diálogo ⏭️):** Este botón se independiza para permitir la transición fluida a la **siguiente situación de la lista en la barra lateral**. Al pulsarlo:
        -   Se calcula la siguiente conversación de forma secuencial: `(currentConversationIndex + 1) % CONVERSATIONS_DATA.length`.
        -   Se invoca automáticamente `selectConversation(nextIndex)`.
        -   Se detiene cualquier autoplay anterior y se limpia el historial para un inicio fresco de la nueva situación.

### 2. Comportamiento del Autoplay:
- Al activar el Autoplay (Play):
  1. Si la conversación no ha comenzado o ya ha finalizado, se reinicia y se inyecta el **primer mensaje, reproduciendo su audio de inmediato**.
  2. Si ya está en curso, se programa de inmediato el siguiente paso.
  3. **Sincronización de Audio Perfecta (UX Premium):** Al inyectar cada burbuja de diálogo, se reproduce su correspondiente archivo de audio local (Local Audio Playback). Para **garantizar de forma absoluta que ningún audio se corte de forma abrupta**, la programación del siguiente mensaje está enlazada dinámicamente al evento `ended` de la reproducción de audio actual.
  4. **Pausa de Lectura y Asimilación:** Al finalizar por completo el audio actual, se inicia una pausa fija y confortable de `3000ms` que emula el tiempo que tarda un hablante real en asimilar lo escuchado y prepararse para el siguiente paso.
  5. **Indicador de Escritura Animado ("Escribiendo..."):** Si el siguiente mensaje es del interlocutor (`sender === 'other'`), se muestra de forma inmediata la burbuja temporal de escritura animada (`.typing-bubble` con tres puntos rebotando) durante los 3000ms de pausa para simular una respuesta en vivo.
  6. Al vencer la pausa de 3000ms, si el autoplay sigue activo, se remueve el indicador de escritura, se inyecta la siguiente burbuja (llamando a `nextBubble()`) y se repite de forma recursiva todo el ciclo.
- **Interrupción Inteligente:**
  - Si el diálogo actual requiere una decisión interactiva (tiene la propiedad `choices`), el Autoplay se **pausa automáticamente** y cambia el botón a icono "Play" (▶️), esperando que el usuario seleccione una opción. Una vez tomada la decisión y reproducida la réplica, el usuario puede reactivar el Autoplay para continuar el desenlace.
  - Hacer clic manual en "Atrás" o cambiar de conversación desactiva inmediatamente el Autoplay en curso para evitar bucles asíncronos huérfanos y elimina cualquier indicador de escritura activo.

