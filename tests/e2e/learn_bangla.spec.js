import { test, expect } from '@playwright/test';

test.describe('Amar Bangla SPA - End-to-End Suite 🇧🇩', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navegar a la página principal del servidor local
    await page.goto('/');
  });

  test('1. SPA: Navegación de pestañas básicas y enrutamiento por hash', async ({ page }) => {
    // Al cargar por primera vez, el tab por defecto es #inicio
    const inicioSection = page.locator('#inicio');
    await expect(inicioSection).toHaveClass(/active/);

    const navToggle = page.locator('.nav-toggle');

    // Navegar a Alfabeto (abriendo menú móvil si es necesario)
    if (await navToggle.isVisible()) {
      await navToggle.click();
      // En móvil, hacer clic en el trigger 'Práctica' para expandir el acordeón
      await page.locator('.nav-dropdown', { hasText: 'Práctica' }).locator('.dropdown-trigger').click();
    } else {
      // En escritorio, pasar el cursor por encima de 'Práctica'
      await page.locator('.nav-dropdown', { hasText: 'Práctica' }).hover();
    }
    await page.locator('.nav-link[data-tab="alfabeto"]').click();
    await expect(page.locator('#alfabeto')).toHaveClass(/active/);
    await expect(page).toHaveURL(/#alfabeto/);

    // Navegar a Vocabulario (abriendo menú móvil si es necesario)
    if (await navToggle.isVisible()) {
      await navToggle.click();
      await page.locator('.nav-dropdown', { hasText: 'Práctica' }).locator('.dropdown-trigger').click();
    } else {
      await page.locator('.nav-dropdown', { hasText: 'Práctica' }).hover();
    }
    await page.locator('.nav-link[data-tab="vocabulario"]').click();
    await expect(page.locator('#vocabulario')).toHaveClass(/active/);
    await expect(page).toHaveURL(/#vocabulario/);
  });

  test('2. Móvil: Toggle del menú de navegación responsive', async ({ page }) => {
    // Cambiar el tamaño a pantalla móvil típica
    await page.setViewportSize({ width: 375, height: 667 });

    const navToggle = page.locator('.nav-toggle');
    const navLinks = page.locator('.nav-links');

    // Comprobar estado inicial (cerrado / oculto en móvil)
    await expect(navLinks).not.toHaveClass(/show/);

    // Abrir menú hamburguesa
    await navToggle.click();
    await expect(navLinks).toHaveClass(/show/);

    // En móvil, hacer clic en el trigger 'Práctica' para expandir el acordeón
    await page.locator('.nav-dropdown', { hasText: 'Práctica' }).locator('.dropdown-trigger').click();

    // Hacer clic en un enlace del menú móvil (ej. 'Vocabulario')
    await page.locator('.nav-link[data-tab="vocabulario"]').click();
    
    // Verificar que cambia la pestaña y el menú móvil se cierra automáticamente
    await expect(page.locator('#vocabulario')).toHaveClass(/active/);
    await expect(navLinks).not.toHaveClass(/show/);
  });

  test('3. Alfabeto: Filtrado de vocales/consonantes y botones de audio', async ({ page }) => {
    await page.goto('/#alfabeto');

    // Por defecto carga las vocales (11)
    const vowelCards = page.locator('#alphabet-container .alphabet-card');
    await expect(vowelCards).toHaveCount(11);

    // Verificar presencia del botón de audio y su icono SVG
    const firstVowelAudioBtn = vowelCards.first().locator('.audio-btn');
    await expect(firstVowelAudioBtn).toBeVisible();
    await expect(firstVowelAudioBtn.locator('.speaker-icon-svg')).toBeVisible();

    // Cambiar a consonantes
    await page.locator('#alfabeto .subnav-btn', { hasText: 'Consonantes' }).click();
    
    // Debe renderizar más tarjetas (consonantes)
    const consonantCards = page.locator('#alphabet-container .alphabet-card');
    const count = await consonantCards.count();
    expect(count).toBeGreaterThan(10);
  });

  test('4. Vocabulario: Flashcards 3D, Audio Automático al girar y texto bengalí trasero', async ({ page }) => {
    await page.goto('/#vocabulario');

    // Asegurar modo estudio (tarjetas de memorización)
    await page.locator('#btn-vocab-study').click();

    // Seleccionar categoría "Saludos"
    await page.locator('#vocab-categories-bar .cat-btn', { hasText: 'Saludos' }).click();

    const firstCardWrapper = page.locator('#vocab-container .vocab-card-wrapper').first();
    const vocabCard = firstCardWrapper.locator('.vocab-card');

    // Comprobar estado inicial (sin clase flipped)
    await expect(vocabCard).not.toHaveClass(/flipped/);

    // Hacer clic para girar la tarjeta
    await vocabCard.click();

    // Verificar que se añade la clase flipped
    await expect(vocabCard).toHaveClass(/flipped/);

    // Verificar que la cara trasera muestra el texto bengalí original, pronunciación y español
    const backFace = vocabCard.locator('.card-face.back');
    await expect(backFace.locator('.vocab-bangla-back')).toBeVisible();
    await expect(backFace.locator('h4')).toBeVisible(); // pronunciación
    await expect(backFace.locator('p')).toBeVisible();  // español
  });

  test('5. Vocabulario: Buscador inteligente en tiempo real y mensaje sin resultados', async ({ page }) => {
    await page.goto('/#vocabulario');

    const searchInput = page.locator('#vocab-search-input');
    const clearBtn = page.locator('#btn-clear-search');

    // 1. Escribir término existente (ej: "Agua")
    await searchInput.fill('agua');
    
    // El botón de limpiar debe ser visible
    await expect(clearBtn).toBeVisible();

    // Las tarjetas deben filtrarse (ahora hay 2 que contienen la palabra "agua": "Agua" y "¿Hay agua caliente?")
    const filteredCards = page.locator('#vocab-container .vocab-card-wrapper');
    await expect(filteredCards).toHaveCount(2);
    
    // Usamos el unicode exacto del bengalí "পানি" (p-a-n-i) en el primer elemento
    await expect(filteredCards.first().locator('.vocab-bangla')).toContainText('পানি / জল');

    // 2. Escribir un término que no exista
    await searchInput.fill('termino_inexistente_xyz');
    
    // Debe aparecer el cartel de sin resultados
    const noResultsMessage = page.locator('#vocab-container .no-results-message');
    await expect(noResultsMessage).toBeVisible();
    await expect(noResultsMessage.locator('p')).toContainText('No encontramos resultados para "termino_inexistente_xyz"');

    // 3. Hacer clic en "Restablecer búsqueda" en el cartel de sin resultados
    await noResultsMessage.locator('button', { hasText: 'Restablecer búsqueda' }).click();

    // Debe limpiar el input y cargar el listado normal
    await expect(searchInput).toHaveValue('');
    await expect(clearBtn).not.toBeVisible();
    const count = await page.locator('#vocab-container .vocab-card-wrapper').count();
    expect(count).toBeGreaterThan(1);
  });

  test('6. Conversaciones: Simulador de chat interactivo, avance por pasos y toggles', async ({ page }) => {
    await page.goto('/#conversaciones');

    // Comprobar las 4 tarjetas destacadas interactivas arriba
    const interactiveCards = page.locator('#interactive-dialogues-grid .dialogue-topic-card');
    await expect(interactiveCards).toHaveCount(4);

    // Comprobar las 12 tarjetas paginadas del catálogo abajo (ahora adaptado a tamaño de página de 12 para evitar huecos en grid)
    const catalogCards = page.locator('#all-dialogues-grid .dialogue-topic-card');
    await expect(catalogCards).toHaveCount(12);

    // Iniciar diálogo directamente haciendo bypass a la capa de UI que pueda estar bloqueada por progreso
    await page.evaluate(() => { window.launchDialogueById('comprar_agua'); });
    await expect(page.locator('#active-conv-title')).toHaveText('Comprar agua');

    // Al entrar, debe mostrar la tarjeta de introducción con el botón de Play obligatorio
    const playBtn = page.locator('#btn-start-dialogue-play');
    await expect(playBtn).toBeVisible();

    // Hacer clic en Play para comenzar (activa autoplay de forma automática)
    await playBtn.click();

    // Pausar inmediatamente para poder verificar el estado del primer paso estáticamente
    await page.locator('#btn-autoplay-chat').click();

    // Ahora sí debe inyectarse automáticamente la primera burbuja
    const chatContainer = page.locator('#chat-container');
    const initialBubbles = chatContainer.locator('.chat-bubble-wrapper');
    await expect(initialBubbles).toHaveCount(1);

    // Avanzar la conversación haciendo clic en "Paso ➡️"
    const btnNext = page.locator('#btn-next-step');
    await btnNext.click();
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(2);

    // Probar ocultado de traducción en español
    const toggleSpanish = page.locator('#toggle-spanish');
    await expect(chatContainer).not.toHaveClass(/hide-spanish/);

    await toggleSpanish.uncheck();
    await expect(chatContainer).toHaveClass(/hide-spanish/);

    // Probar ocultado de pronunciación
    const togglePronunciation = page.locator('#toggle-pronunciation');
    await expect(chatContainer).not.toHaveClass(/hide-pronunciation/);

    await togglePronunciation.uncheck();
    await expect(chatContainer).toHaveClass(/hide-pronunciation/);
  });

  test('7. Conversaciones: Diálogos interactivos ramificados y toma de decisiones', async ({ page }) => {
    await page.goto('/#conversaciones');

    const dialogueCards = page.locator('.dialogue-topic-card');
    
    // Iniciar diálogo interactivo directamente haciendo bypass
    await page.evaluate(() => { window.launchDialogueById('regateo_bazar'); });
    await expect(page.locator('#active-conv-title')).toHaveText('🛒 Regateo en el Bazar (Interactivo)');

    // Iniciar con Play obligatorio (que activa autoplay automáticamente)
    await page.locator('#btn-start-dialogue-play').click();

    // Pausar de inmediato para poder verificar y avanzar de forma estática
    await page.locator('#btn-autoplay-chat').click();

    const chatContainer = page.locator('#chat-container');
    const btnNext = page.locator('#btn-next-step');

    // Primera burbuja (Tú preguntas el precio) debe estar visible
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(1);

    // Hacer clic en Siguiente Paso para inyectar la pregunta del vendedor con las choices
    await btnNext.click();
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(2);

    // El botón Siguiente debe inhabilitarse
    await expect(btnNext).toBeDisabled();

    // Deben aparecer los 3 botones de opciones de regateo
    const choicesContainer = page.locator('#chat-choices-container');
    await expect(choicesContainer).toBeVisible();
    
    const choiceButtons = choicesContainer.locator('.choice-chip-btn');
    await expect(choiceButtons).toHaveCount(3);

    // Hacer clic en la Opción B: "Regatear con una oferta moderada (110 Takas)"
    await choiceButtons.nth(1).click();

    // El panel de opciones debe desaparecer de inmediato
    await expect(choicesContainer).not.toBeVisible();

    // Se inyecta el mensaje del usuario y, tras una pausa, la réplica del vendedor
    // Esperamos a que se inyecte la réplica (esperar que hayan 4 burbujas en total en el chat)
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(4);

    // Se debe rehabilitar el botón de Siguiente para continuar
    await expect(btnNext).toBeEnabled();

    // Hacer clic en Siguiente para continuar el hilo de cierre
    await btnNext.click();
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(5);
  });

  test('8. Conversaciones: Botón de Atrás y Autoplay multimedia', async ({ page }) => {
    await page.goto('/#conversaciones');

    // Iniciar diálogo interactivo directamente haciendo bypass
    await page.evaluate(() => { window.launchDialogueById('comprar_agua'); });

    // Iniciar con Play obligatorio (que activa autoplay automáticamente)
    await page.locator('#btn-start-dialogue-play').click();

    // Pausar de inmediato para poder avanzar y retroceder manualmente sin conflictos asíncronos
    await page.locator('#btn-autoplay-chat').click();

    const chatContainer = page.locator('#chat-container');
    const btnNext = page.locator('#btn-next-step');
    const btnPrev = page.locator('#btn-prev-bubble');
    const btnAutoplay = page.locator('#btn-autoplay-chat');

    // Estado inicial: 1 burbuja (paso 0), botón Atrás deshabilitado
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(1);
    await expect(btnPrev).toBeDisabled();

    // Avanzar dos veces
    await btnNext.click();
    await btnNext.click();
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(3);
    
    // El botón Atrás debe rehabilitarse
    await expect(btnPrev).toBeEnabled();

    // Hacer clic en Atrás (debe remover la tercera burbuja)
    await btnPrev.click();
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(2);

    // Probar Autoplay: hacer clic en el botón de Auto-reproducción
    await expect(btnAutoplay).toHaveText('▶️ Auto');
    await btnAutoplay.click();
    await expect(btnAutoplay).toHaveText('⏸️ Pausa');

    // Esperar a que se inyecte automáticamente la tercera burbuja por autoplay de forma asíncrona (con timeout de 10s para el nuevo delay amplio)
    await expect(chatContainer.locator('.chat-bubble-wrapper')).toHaveCount(3, { timeout: 10000 });

    // Detener / Pausar
    await btnAutoplay.click();
    await expect(btnAutoplay).toHaveText('▶️ Auto');
  });

  test('9. Conversaciones: Botón Siguiente Diálogo transiciona globalmente de situación', async ({ page }) => {
    await page.goto('/#conversaciones');

    // Iniciar diálogo interactivo directamente haciendo bypass
    await page.evaluate(() => { window.launchDialogueById('comprar_agua'); });
    
    // Iniciar con Play obligatorio
    await page.locator('#btn-start-dialogue-play').click();
    await expect(page.locator('#active-conv-title')).toHaveText('Comprar agua');

    // Clic en "Siguiente Diálogo" (que es el botón #btn-next-bubble)
    await page.locator('#btn-next-bubble').click();
    
    // Al cambiar globalmente de diálogo por Siguiente Diálogo, el título cambia al segundo de la lista,
    // y debe mostrarse de nuevo la tarjeta de introducción con el botón de Play obligatorio para el nuevo diálogo
    await expect(page.locator('#active-conv-title')).toHaveText('Saludos iniciales');
    await expect(page.locator('#btn-start-dialogue-play')).toBeVisible();
  });

  test('10. Vocabulario: Enlace a conversaciones desde la parte trasera de las tarjetas flashcards', async ({ page }) => {
    // 1. Ir a la sección de vocabulario
    await page.goto('/#vocabulario');

    // 2. Seleccionar la categoría 'supermercado' (índice 1 en barra de categorías)
    const categoryButton = page.locator('#vocab-categories-bar .cat-btn').nth(1);
    await categoryButton.click();

    // 3. Obtener la primera flashcard que debería ser una palabra con ejemplos en conversaciones
    const firstCard = page.locator('#vocab-container .vocab-card').first();
    
    // 4. Hacer clic para girarla (haciendo clic en el tap-hint para evitar tocar el botón de audio)
    await firstCard.locator('.tap-hint').click();
    await expect(firstCard).toHaveClass(/flipped/);

    // 5. Verificar que el enlace "Ver en conversaciones" está visible en el reverso
    const convLink = firstCard.locator('.card-face.back .vocab-conv-link');
    await expect(convLink).toBeVisible();

    // 6. Hacer clic en el enlace
    await convLink.click();

    // 7. Verificar que nos redirigió automáticamente a la sección de conversaciones
    await expect(page).toHaveURL(/#conversaciones/);
    
    // 8. Verificar que la pantalla activa del chat está visible y muestra el título correspondiente de la conversación ejemplo
    await expect(page.locator('#conversations-chat-screen')).toBeVisible();
    await expect(page.locator('#active-conv-title')).not.toBeEmpty();
  });

  test('11. Alfabeto: Pantalla de práctica dedicada con palabras y sonidos fonéticos destacados', async ({ page }) => {
    // 1. Ir a la sección de alfabeto
    await page.goto('/#alfabeto');

    // 2. Obtener la primera tarjeta de letra (que debería ser 'অ') y pulsar 'Practicar letra'
    const firstLetterCard = page.locator('#alphabet-container .alphabet-card').first();
    const practiceLink = firstLetterCard.locator('.letter-vocab-link');
    await expect(practiceLink).toBeVisible();
    await expect(practiceLink).toHaveText('🔎 Practicar letra');

    // 3. Hacer clic en el enlace
    await practiceLink.click();

    // 4. Verificar que la pantalla de práctica está visible y la grilla principal oculta
    await expect(page.locator('#alphabet-practice-screen')).toBeVisible();
    await expect(page.locator('#alphabet-menu-screen')).not.toBeVisible();

    // 5. Verificar la letra gigante de la cabecera
    const bigLetter = page.locator('#practice-letter-big-char');
    await expect(bigLetter).toContainText('অ');

    // 6. Verificar que hay tarjetas de práctica de palabras visibles
    const practiceCards = page.locator('#alphabet-practice-words-grid .practice-word-card');
    await expect(practiceCards.first()).toBeVisible();

    // 7. Verificar destaque de letra bengalí (.highlight-letter) en la primera palabra
    const highlightLetter = practiceCards.first().locator('.practice-word-bangla .highlight-letter');
    await expect(highlightLetter).toBeVisible();
    await expect(highlightLetter).toContainText('অ');

    // 8. Verificar destaque de sonido fonético (.highlight-sound) en la primera palabra (usando .first() para evitar violaciones de strict-mode si hay múltiples sonidos coincidentes)
    const highlightSound = practiceCards.first().locator('.practice-word-pronunciation .highlight-sound');
    await expect(highlightSound.first()).toBeVisible();
  });

  test('12. Aprendizaje: Hub del Camino de Aprendizaje, Carga de Mapa y Visor de Lecciones', async ({ page }) => {
    // 1. Navegar a la sección de aprendizaje
    await page.goto('/#aprendizaje');

    // 2. Verificar que se renderiza el Hub del camino de aprendizaje
    const hubScreen = page.locator('#aprendizaje-hub-screen');
    await expect(hubScreen).toBeVisible();

    // 3. Verificar panel de estado (Racha y XP)
    await expect(page.locator('#user-streak')).toBeVisible();
    await expect(page.locator('#user-xp')).toContainText('0 XP');

    // 4. El primer nodo del camino (Lección 00) debe estar activo/current o completado
    const firstNode = page.locator('.roadmap-node').first();
    await expect(firstNode).toHaveAttribute('data-lesson-id', 'leccion_00');
    // No debería ser blocked (por ende, el botón no debe estar deshabilitado)
    const firstNodeButton = firstNode.locator('.node-circle');
    await expect(firstNodeButton).toBeEnabled();

    // 5. Hacer clic en el primer nodo para abrir el visor de lección
    await firstNodeButton.click();

    // 6. El visor debe estar visible y el hub oculto
    await expect(page.locator('#aprendizaje-viewer-screen')).toBeVisible();
    await expect(hubScreen).not.toBeVisible();

    // 7. Verificar que los textos de la lección cargada son correctos
    await expect(page.locator('#lesson-viewer-title')).toContainText('Lección 00: Introducción al Bengalí');
    await expect(page.locator('#btn-start-quiz')).toBeVisible();

    // 8. Verificar la existencia y renderizado de la sección de Vocabulario dedicada
    const vocabContainer = page.locator('#lesson-vocab-content');
    await expect(vocabContainer).toBeVisible();
    
    // Verificar que existen tarjetas de vocabulario inyectadas
    const firstVocabCard = vocabContainer.locator('.lesson-vocab-card-wrapper').first();
    await expect(firstVocabCard).toBeVisible();
    
    // Verificar los componentes clave de la tarjeta
    await expect(firstVocabCard.locator('.vocab-word-bangla')).not.toBeEmpty();
    await expect(firstVocabCard.locator('.vocab-word-phonetic')).not.toBeEmpty();
    await expect(firstVocabCard.locator('.audio-btn')).toBeVisible();

    // 9. Hacer clic en "Volver al mapa" para retornar al Hub
    await page.locator('#aprendizaje-viewer-screen button', { hasText: 'Volver al Mapa' }).click();
    await expect(hubScreen).toBeVisible();
  });

  test('13. Gimnasio de Números: Conversión dinámica y lectura fonética', async ({ page }) => {
    // 1. Navegar a la sección de aprendizaje
    await page.goto('/#aprendizaje');

    // 2. Abrir el Gimnasio de Números
    await page.locator('.gym-teaser-card.bg-numbers').click();
    await expect(page.locator('#aprendizaje-numeros-screen')).toBeVisible();

    // 3. Escribir el número "7" en el input del conversor inteligente
    const input = page.locator('#num-converter-input');
    await input.fill('7');

    // 4. El display en bengalí debe actualizarse instantáneamente a "৭" y la fonética a "shat"
    await expect(page.locator('#num-converter-bengali')).toContainText('৭');
    await expect(page.locator('#num-converter-phonetic')).toContainText('shat');

    // 5. Escribir el número "52"
    await input.fill('52');
    await expect(page.locator('#num-converter-bengali')).toContainText('৫২');
    await expect(page.locator('#num-converter-phonetic')).toContainText('bahanno');

    // 6. Cambiar a la pestaña de "Juego de Práctica"
    await page.locator('#btn-gym-tab-juego').click();
    await expect(page.locator('#gym-content-juego')).toBeVisible();
    await expect(page.locator('#num-game-setup')).toBeVisible();
  });

  test('14. Vocabulario: Juego de práctica interactiva, tipos de ejercicios y control de transliteración', async ({ page }) => {
    // 1. Ir a la sección de vocabulario
    await page.goto('/#vocabulario');

    // 2. Cambiar al modo de práctica interactiva
    await page.locator('#btn-vocab-practice').click();
    await expect(page.locator('#vocab-practice-panel')).toBeVisible();

    // 3. Confirmar que el contenedor del toggle de transliteración está visible y el checkbox está adjunto y activado por defecto
    const container = page.locator('.toggle-container');
    await expect(container).toBeVisible();
    
    const checkbox = page.locator('#toggle-transliteration');
    await expect(checkbox).toBeAttached();
    await expect(checkbox).toBeChecked();

    // 4. Verificar que se muestra la pista de transliteración si el tipo de ejercicio lo permite
    const badgeText = await page.locator('#quiz-exercise-type').textContent();
    const hint = page.locator('#quiz-question-hint');
    
    if (badgeText !== 'Selecciona la traducción bengalí') {
      await expect(hint).toBeVisible();
    }

    // 5. Desactivar el toggle de transliteración haciendo clic en el contenedor visible y confirmar que se oculta la pista fonética
    await container.click();
    await expect(checkbox).not.toBeChecked();
    await expect(hint).not.toBeVisible();

    // 6. Reactivar el toggle
    await container.click();
    await expect(checkbox).toBeChecked();

    // 7. Responder a la pregunta haciendo clic en la primera opción disponible
    const firstOption = page.locator('#quiz-options-container .quiz-option-btn').first();
    await expect(firstOption).toBeVisible();
    await firstOption.click();

    // 8. El botón Siguiente debe aparecer para avanzar al siguiente reto
    const nextBtn = page.locator('#btn-next-quiz');
    await expect(nextBtn).toBeVisible();
  });

  test('16. Aprendizaje: Libro de la Unidad y Examen Final Global', async ({ page, isMobile }) => {
    // 1. Navegar a la sección de aprendizaje
    await page.goto('/#aprendizaje');

    // 2. Verificar que los botones de "Leer Unidad" existen
    const btnReadUnit1 = page.locator('.btn-read-unit-book').first();
    await expect(btnReadUnit1).toBeVisible();

    // 3. Hacer clic en "Leer Unidad 1 como Libro"
    await btnReadUnit1.click();

    // 4. Verificar que se despliega el visor de libro continuo
    const bookScreen = page.locator('#aprendizaje-libro-screen');
    await expect(bookScreen).toBeVisible();
    await expect(page.locator('#libro-viewer-title')).toContainText('Unidad 1: Fundamentos de Supervivencia');

    const firstSection = page.locator('#book-section-leccion_00');
    await expect(firstSection).toHaveClass(/active-reading/);

    // 5. Verificar que se renderiza el contenido (por ejemplo, el título de la Lección 0)
    await expect(page.locator('#libro-scroll-content')).toContainText('Lección 0');

    // 6. Verificar el sidebar y los botones del quiz
    const sidebar = page.locator('#libro-sidebar');
    await expect(sidebar).toBeVisible();
    await expect(sidebar.locator('.book-sidebar-link')).toHaveCount(7); // La unidad 1 tiene 7 lecciones

    // El botón del quiz dentro del libro debe ser visible
    const bookQuizBtn = page.locator('.book-quiz-action-box button').first();
    await expect(bookQuizBtn).toBeVisible();

    // 7. Hacer clic en "Volver al Mapa" para retornar (usar .first() para evitar violación estricta)
    await page.locator('#aprendizaje-libro-screen button', { hasText: 'Volver al Mapa' }).first().click();
    await expect(page.locator('#aprendizaje-hub-screen')).toBeVisible();

    // 8. El examen final global debe estar inicialmente bloqueado
    const globalExamNode = page.locator('[data-lesson-id="examen_global"]');
    await expect(globalExamNode).toBeVisible();
    await expect(globalExamNode).toHaveClass(/blocked/);
  });

  test('15. Gramática Progresiva: Unidades bloqueadas y navegación interna', async ({ page, isMobile }) => {
    await page.goto('/');

    if (isMobile) {
      await page.click('.nav-toggle');
    }

    // Ir a gramática
    await page.click('button.dropdown-trigger:has-text("Estudio")');
    await page.click('a[data-tab="gramatica"]');
    
    // Al principio, el usuario no tiene lecciones, por lo que la unidad 2 (Tiempos) debe estar bloqueada
    const tiemposCard = page.locator('.grammar-unit-card[data-unit="tiempos"]');
    await expect(tiemposCard).toHaveClass(/locked/);
    
    // Forzar completado de lección en localStorage
    await page.evaluate(() => {
        let progress = JSON.parse(localStorage.getItem('userProgress')) || { completedLessons: [] };
        progress.completedLessons.push('leccion_00'); // Desbloquea tiempos verbales
        localStorage.setItem('userProgress', JSON.stringify(progress));
        window.location.reload();
    });
    
    if (isMobile) {
      await page.click('.nav-toggle');
    }

    // Ir a gramática de nuevo
    await page.click('button.dropdown-trigger:has-text("Estudio")');
    await page.click('a[data-tab="gramatica"]');

    // Ahora la unidad "tiempos" debe estar desbloqueada
    await expect(tiemposCard).toHaveClass(/unlocked/);

    // Entrar a la unidad
    await tiemposCard.click();
    
    // Verificar que estamos en la vista de detalle
    await expect(page.locator('#grammar-detail-view')).toBeVisible();
    await expect(page.locator('#grammar-index')).not.toBeVisible();
    
    // Volver
    await page.click('.btn-back-grammar');
    await expect(page.locator('#grammar-detail-view')).not.toBeVisible();
    await expect(page.locator('#grammar-index')).toBeVisible();
  });

  test('16. Unit Tests: Verificación científica de pruebas locales (tests.html)', async ({ page }) => {
    // 1. Navegar al entorno autocontenido de pruebas unitarias
    await page.goto('/tests.html');

    // 2. Esperar a que se cargue la página y se ejecuten los tests
    const summaryBox = page.locator('#summary');
    await expect(summaryBox).toBeVisible();
    await page.waitForTimeout(1000); // Give time for async tests to complete

    const errors = await page.locator('.error-log').allInnerTexts();
    if (errors.length > 0) {
        console.error("ERRORES EN tests.html:", errors);
    }

    // 3. Confirmar que el resumen reporte éxito absoluto y cero fallas
    await expect(page.locator('#summary-text')).toContainText('¡Todas las pruebas pasaron con éxito!');
    await expect(page.locator('#summary-stats')).toContainText('Fallidas: 0');
  });
});
