# Especificación Técnica: Desafíos de Nivel y Modo Personalizado - Gimnasio de Números 🏆⚙️

Esta especificación detalla el diseño visual, la estructura del DOM, la lógica de negocio, la persistencia de datos y el plan de pruebas para el sistema de **24 Desafíos de Nivel progresivos** y el **Modo Personalizado** en el Gimnasio de Números de **Amar Bangla**.

---

## 📂 1. Estructura del DOM (Pestañas en `#num-game-setup`)

El panel `#num-game-setup` se dividirá en una interfaz de pestañas estéticas que permite alternar entre los dos modos de juego:
1. **Pestaña Desafíos de Nivel (por defecto activa):** Muestra una cuadrícula con 24 tarjetas de nivel bloqueadas de forma secuencial.
2. **Pestaña Personalizado:** Muestra los controles tradicionales de selección de rango, formato de evaluación y un botón para iniciar una sesión de entrenamiento libre.

### Estructura de Marcado HTML Esperada:

```html
<div id="num-game-setup" class="panel-card">
    <!-- Selectores de Modo (Pestañas) -->
    <div class="gym-game-tabs">
        <button id="tab-btn-levels" class="gym-tab-btn active" onclick="switchNumGameTab('levels')">🏆 Desafíos de Nivel (24)</button>
        <button id="tab-btn-custom" class="gym-tab-btn" onclick="switchNumGameTab('custom')">⚙️ Personalizado</button>
    </div>

    <!-- Contenido de la pestaña: Niveles progresivos -->
    <div id="num-setup-content-levels" class="gym-tab-content">
        <p class="tab-desc">Completa cada nivel alcanzando la racha consecutiva de aciertos requerida para desbloquear el siguiente reto de Héctor.</p>
        <div class="levels-grid" id="levels-grid">
            <!-- Renderizado dinámico desde script.js -->
        </div>
    </div>

    <!-- Contenido de la pestaña: Configuración personalizada (Libre) -->
    <div id="num-setup-content-custom" class="gym-tab-content hidden">
        <p class="tab-desc">Ajusta los parámetros manualmente para practicar libremente sin racha requerida.</p>
        <div class="setup-grid">
            <div class="setup-group">
                <label>Rango de Cifras:</label>
                <select id="num-game-range">
                    <option value="1-10">Fácil (Números del 1 al 10)</option>
                    <option value="1-20">Medio (Números del 1 al 20)</option>
                    <option value="1-50">Completo (Números del 1 al 50)</option>
                    <option value="million">Bazar Millonario (Lakh & Crore)</option>
                </select>
            </div>
            <div class="setup-group">
                <label>Formato de Evaluación:</label>
                <select id="num-game-mode">
                    <option value="opciones">Opción Múltiple (Recomendado)</option>
                    <option value="escritura">Escritura Directa (Teclado occidental)</option>
                </select>
            </div>
        </div>
        <button class="btn btn-primary btn-lg" onclick="startNumGameCustom()">¡Empezar a Jugar! 🚀</button>
    </div>
</div>
```

---

## 🗄️ 2. Estructura de Datos de los Niveles (`NUM_GAME_LEVELS`)

Se define la constante global `NUM_GAME_LEVELS` en `script.js` como un arreglo de **exactamente 24 objetos de configuración progresiva**, agrupados en 6 Bloques Temáticos:

| Bloque | ID | Nombre del Nivel | Rango de Cifras | Formato / Audio | Objetivo (`target`) |
|---|---|---|---|---|---|
| **Bloque 1: El Bazar de Dhaka (1-10)** | 1 | "Primer Regateo" | 1-5 | Opciones | 3 aciertos seguidos |
| | 2 | "Los Números del Té" | 1-10 | Opciones | 4 aciertos |
| | 3 | "Oído en el Bazar" | 1-10 | Opciones + Audio Obligatorio | 4 aciertos |
| | 4 | "Cajero Veloz" | 1-10 | Escritura Directa | 3 aciertos |
| **Bloque 2: Logística en la Calle (1-20)** | 5 | "Tarifa de Rickshaw" | 1-15 | Opciones | 4 aciertos |
| | 6 | "El Regateo del CNG" | 1-20 | Opciones | 5 aciertos |
| | 7 | "Oído Callejero" | 1-20 | Opciones + Audio Obligatorio | 4 aciertos |
| | 8 | "Dirección Rápida" | 1-20 | Escritura Directa | 4 aciertos |
| **Bloque 3: Alimentos y Comer Fuera (1-50)** | 9 | "El Puesto de Fuchka" | 10-30 | Opciones | 5 aciertos |
| | 10 | "Propina Justa" | 1-50 | Opciones | 5 aciertos |
| | 11 | "Camarero Hablador" | 1-50 | Opciones + Audio Obligatorio | 5 aciertos |
| | 12 | "Caja del Restaurante" | 1-50 | Escritura Directa | 4 aciertos |
| **Bloque 4: Alquileres y Grandes Gastos (1-100)** | 13 | "Pago del Staff" | 50-100 | Opciones | 5 aciertos |
| | 14 | "Cambio de Moneda" | 1-100 | Opciones | 5 aciertos |
| | 15 | "Dictado de Precios" | 1-100 | Opciones + Audio Obligatorio | 5 aciertos |
| | 16 | "Factura de Luz" | 1-100 | Escritura Directa | 5 aciertos |
| **Bloque 5: Comercio de Bangladesh (Lakh & Crore)** | 17 | "El Gran Hajar (Miles)" | 1,000-10,000 | Opciones | 5 aciertos |
| | 18 | "Introducción al Lakh" | 10,000-1,00,000 | Opciones | 5 aciertos |
| | 19 | "Compras de Lujo" | 50,000-1,00,000 | Opciones + Audio Obligatorio | 5 aciertos |
| | 20 | "Grandes Transacciones" | 10,000-1,00,000 | Escritura Directa | 5 aciertos |
| **Bloque 6: Desafíos Extremos (Dhaka Legend)** | 21 | "Desafío de Velocidad" | 1-100 | Opciones | 7 aciertos |
| | 22 | "Maestro de Escritura" | 1-1,000 | Escritura Directa | 6 aciertos |
| | 23 | "Dictado Avanzado" | 1,000-1,00,000 | Opciones + Audio Obligatorio | 6 aciertos |
| | 24 | "Leyenda de Dhaka" | 1-10,00,000 | Escritura Directa | 7 aciertos |

---

## 🧠 3. Lógica del Juego y Progreso del Usuario

### A. Persistencia y Carga de Estado:
- El progreso del usuario se almacena en el objeto global `userProgress` (ej: `userProgress.completedGymLevels` que es un arreglo de IDs completados, como `[1, 2]`).
- Al guardar el perfil (`saveProgress()`), este se sincroniza en `localStorage`.
- Si el arreglo `completedGymLevels` está vacío o no definido, se inicializa como `[]`.
- Un nivel con ID $N$ está **desbloqueado** si $N = 1$ o si el nivel anterior $N-1$ ya se encuentra en `completedGymLevels`.

### B. Renderizado Dinámico de Niveles:
La función `renderGymLevels()` genera los bloques y sus respectivas tarjetas inyectándolos en `#levels-grid`.
Cada tarjeta contiene:
- El número correlativo del nivel y su estado (`✅`, `▶️`, `🔒`).
- Nombre del nivel.
- Subtítulo con el rango de cifras (ej: "1-10") y el formato de evaluación ("Opciones" o "Teclado").
- Indicador del objetivo de racha requerida (ej: "Objetivo: 4").
- Si está bloqueada (`.locked`), no responde a clics y muestra cursor no permitido. Si está desbloqueada (`.active`), inicia el nivel correspondiente mediante `startGymLevel(levelId)`.

### C. Flujo de Juego en un Nivel Activo:
- Al iniciar un nivel, se guarda la configuración en la variable global `activeGymLevelConfig`.
- Se configura la pregunta del juego utilizando los rangos y formato de evaluación del nivel.
- **Audio Local Obligatorio:** Si la configuración tiene `ttsRequired: true` (requiere audio), al generar una nueva pregunta, el audio se reproduce automáticamente llamando a `playNumGameQuestionAudio()`.
- Al responder correctamente, la racha aumenta. Si la racha (`numGameStreak`) alcanza el `target` del nivel, se detiene el juego y se activa la **Pantalla de Éxito Festivo del Nivel**.

---

## 🎨 4. Pantalla de Éxito de Nivel (`#num-level-success`)

Cuando se supera el nivel de forma exitosa, se oculta el panel de juego activo (`#num-game-active`) y se muestra un panel especial de felicitación `#num-level-success` con:
- Título espectacular: `¡Nivel Completado! 🎉🏆`
- Nombre del nivel superado.
- Recompensa de experiencia (Bono de +15 XP para el perfil de Héctor).
- Botón grande `Continuar a Desafíos` para regresar a la lista de niveles y ver el nuevo nivel desbloqueado.

---

## 💎 5. Diseño Estético y CSS (`style.css`)

Se diseñan las siguientes clases siguiendo el sistema de diseño del proyecto:
- **Pestañas (`.gym-game-tabs`):** Botones en fila con colores base del proyecto, sombras suaves y transición suave de fondo al pasar el cursor (hover).
- **Cuadrícula (`.levels-grid`):** Responsiva usando CSS Grid `grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 0.75rem;`.
- **Tarjeta de Nivel (`.level-card`):**
  - Estilo base: Fondo blanco, borde de `1px solid var(--border-color)`, transición suave `transform 0.2s ease`.
  - `.completed`: Borde verde de éxito, check verde, fondo sutilmente tintado.
  - `.active`: Borde dorado de juego, cursor táctil (pointer), sombra interactiva en hover.
  - `.locked`: Opacidad general de `0.6`, cursor de prohibido (`not-allowed`), fondo gris, candado visible.
