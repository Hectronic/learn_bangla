const LECCIONES_DATA = [
    {
        id: "leccion_00",
        unidad: 1,
        numero: 0,
        titulo: "Lección 00: Introducción al Bengalí",
        subtitulo: "La hermosa lengua de la resistencia poética",
        categoriaIcono: "🎓",
        paginasTeoria: [
            {
                tituloPagina: "Historia de la Resistencia",
                contenidoHtml: `<p>El <strong>bengalí</strong> (o <em>Bangla</em>) es más que un idioma; es el alma de un pueblo. En 1952, estudiantes y ciudadanos dieron su vida en Dhaka defendiendo su derecho a hablar su lengua materna frente a la imposición del urdu.</p>
                <blockquote>
                    "Este heroico sacrificio inspiró a la UNESCO a declarar el 21 de febrero como el Día Internacional de la Lengua Materna."
                </blockquote>
                <p>Para tus primeros pasos cordiales, consulta la ficha rápida de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('cortesia')">Cortesía 🤝</button>.</p>`
            },
            {
                tituloPagina: "Características Clave y Fonética",
                contenidoHtml: `<p>El bengalí pertenece a la rama indoirania de la familia indoeuropea. Aquí tienes tres pilares de su escritura y pronunciación:</p>
                <ul>
                    <li><strong>Dirección:</strong> Se escribe horizontalmente de izquierda a derecha.</li>
                    <li><strong>Sin Mayúsculas:</strong> No distingue entre letras mayúsculas y minúsculas.</li>
                    <li><strong>Lectura Fonética:</strong> Casi todo se lee y pronuncia exactamente como se escribe.</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "বাংলা", fonetica: "bangla", espanol: "bengalí" },
            { bangla: "সালাম", fonetica: "salam", espanol: "Hola (común)" },
            { bangla: "ধন্যবাদ", fonetica: "dhonnobad", espanol: "gracias" }
        ],
        cuestionario: [
            {
                id: "q00_1",
                pregunta: "¿Qué tiene de especial e histórico el idioma bengalí?",
                opciones: [
                    "Es una lengua muerta sin escritura.",
                    "Es la quinta lengua nativa más hablada del mundo y tiene una historia heroica de defensa por su identidad.",
                    "Es una variante del latín imperial."
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "El bengalí tiene un profundo valor de identidad histórica. Fue el núcleo de la revolución y la independencia de Bangladesh."
            },
            {
                id: "q00_2",
                pregunta: "¿Cuál es el saludo cotidiano y neutral más común en Bangladesh?",
                opciones: ["Salam", "Bonjour", "Ciao"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "Salam (abreviatura de Assalamu Alaikum) es el saludo predominante en toda la sociedad de Bangladesh."
            },
            {
                id: "q00_3",
                pregunta: "¿Cómo se escribe y pronuncia 'gracias' en bengalí?",
                opciones: ["dhonnobad", "shubho shokal", "khoda hafez"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "Dhonnobad (ধন্যবাদ) es la forma oficial y cordial de expresar gratitud."
            },
            {
                id: "q00_4",
                pregunta: "¿De qué dirección se escribe el idioma bengalí?",
                opciones: [
                    "De derecha a izquierda.",
                    "De izquierda a derecha.",
                    "De arriba hacia abajo."
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "El bengalí se lee y escribe horizontalmente de izquierda a derecha, igual que el español."
            },
            {
                id: "q00_5",
                pregunta: "¿Distingue el bengalí entre letras mayúsculas y minúsculas?",
                opciones: [
                    "Sí, al inicio de cada frase.",
                    "Solo para nombres propios.",
                    "No, no distingue entre mayúsculas y minúsculas."
                ],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "A diferencia del alfabeto latino, el alfabeto bengalí no tiene distinción de mayúsculas ni minúsculas."
            },
            {
                id: "q00_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "সালাম",
                opciones: ["Gracias", "Hola (saludo común)", "Adiós"],
                respuestaCorrecta: 1,
                explicacion: "El término 'salam' es el saludo universal de cortesía en Bangladesh."
            },
            {
                id: "q00_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "ধন্যবাদ",
                opciones: ["Adiós", "Gracias", "Por favor"],
                respuestaCorrecta: 1,
                explicacion: "'Dhonnobad' significa gracias en idioma bengalí."
            },
            {
                id: "q00_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "বাংলা",
                opciones: ["Bengalí", "Español", "Inglés"],
                respuestaCorrecta: 0,
                explicacion: "'Bangla' es la autodenominación y el término nativo para referirse al idioma bengalí."
            },
            {
                id: "q00_9",
                pregunta: "¿En qué fecha se celebra el Día Internacional de la Lengua Materna, inspirado por el Movimiento de la Lengua Bengalí?",
                opciones: ["12 de Octubre", "21 de Febrero", "4 de Julio"],
                respuestaCorrecta: 1,
                explicacion: "La UNESCO declaró el 21 de febrero como el Día Internacional de la Lengua Materna en memoria de los estudiantes que murieron en Dhaka defendiendo su lengua."
            },
            {
                id: "q00_10",
                pregunta: "¿A qué familia lingüística pertenece el idioma bengalí?",
                opciones: ["Indoeuropea", "Semítica", "Sino-tibetana"],
                respuestaCorrecta: 0,
                explicacion: "El bengalí pertenece a la rama indoirania de la gran familia de lenguas indoeuropeas."
            }
        ]
    },
    {
        id: "leccion_01",
        unidad: 1,
        numero: 1,
        titulo: "Lección 01: Saludos y Cortesía",
        subtitulo: "Primeros contactos y amabilidad en la calle",
        categoriaIcono: "👋",
        paginasTeoria: [
            {
                tituloPagina: "El Arte de Saludar en Dhaka",
                contenidoHtml: `<p>En Bangladesh, la hospitalidad es sagrada. Saludar de forma correcta demuestra respeto inmediato y te abrirá los corazones locales.</p>
                <p>El saludo de cortesía cotidiano por excelencia es <strong>Salam</strong> (abreviatura de <em>Assalamu Alaikum</em>). Es universal y bien recibido por toda la población.</p>
                <p>Consulta expresiones útiles en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('cortesia')">Cortesía 🤝</button>.</p>`
            },
            {
                tituloPagina: "Nomoshkar y Despedidas",
                contenidoHtml: `<p>Además del Salam, existen variaciones culturales y religiosas de gran respeto:</p>
                <ul>
                    <li><strong>Nomoshkar:</strong> Saludo respetuoso tradicional de la población hindú.</li>
                    <li><strong>Abar dekha hobe:</strong> Significa "nos volveremos a ver" y es la despedida informal más querida.</li>
                    <li><strong>Khoda Hafez:</strong> Adiós formal de origen persa ("Que Dios te proteja").</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "নমস্কার", fonetica: "nomoshkar", espanol: "Hola (hindú)" },
            { bangla: "खोদা হাফেজ", fonetica: "khoda hafez", espanol: "Adiós" },
            { bangla: "কেমন আছেন?", fonetica: "kemon achen?", espanol: "¿Cómo está usted?" },
            { bangla: "আবার দেখা হবে", fonetica: "abar dekha hobe", espanol: "Nos vemos" }
        ],
        cuestionario: [
            {
                id: "q01_1",
                pregunta: "¿Cómo saludas formalmente a un miembro de la comunidad hindú?",
                opciones: ["Nomoshkar", "Salam", "Hello"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "Nomoshkar es el saludo respetuoso tradicional de la población hindú."
            },
            {
                id: "q01_2",
                pregunta: "¿Qué significa 'Abar dekha hobe'?",
                opciones: ["Buen provecho", "Nos volveremos a ver (hasta la vista)", "Quiero agua"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "Literalmente significa 'nuevamente nos veremos', una despedida cordial muy común."
            },
            {
                id: "q01_3",
                pregunta: "¿Cómo se dice '¿Cómo está usted?' de forma respetuosa?",
                opciones: ["kemon acho?", "kemon achen?", "kemon achis?"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Kemon achen?' se dirige a la segunda persona formal (Apni / usted). 'Kemon acho' es informal."
            },
            {
                id: "q01_4",
                pregunta: "¿Qué significa la frase de despedida 'Khoda Hafez'?",
                opciones: [
                    "Hasta mañana",
                    "Que Dios te proteja (Adiós formal)",
                    "Buen provecho"
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Khoda Hafez' es un deseo tradicional de despedida respetuosa en Bangladesh."
            },
            {
                id: "q01_5",
                pregunta: "¿Qué gesto corporal suele acompañar a un saludo respetuoso en Bangladesh?",
                opciones: [
                    "Un fuerte apretón de manos prolongado.",
                    "Llevar la mano derecha ligeramente hacia el pecho o corazón.",
                    "Hacer una reverencia completa de 90 grados."
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "Llevar la mano derecha ligeramente al pecho después de estrechar la mano demuestra sincero respeto y calidez."
            },
            {
                id: "q01_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "নমস্কার",
                opciones: ["Adiós", "Hola (saludo tradicional hindú)", "¿Cómo estás?"],
                respuestaCorrecta: 1,
                explicacion: "'Nomoshkar' es el saludo tradicional usado de forma predominante por la población hindú."
            },
            {
                id: "q01_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "খোদা হাফেজ",
                opciones: ["Gracias", "Hola", "Adiós (Que Dios te proteja)"],
                respuestaCorrecta: 2,
                explicacion: "'Khoda Hafez' es la despedida formal tradicional de origen persa."
            },
            {
                id: "q01_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "আবার দেখা হবে",
                opciones: ["Nos volveremos a ver", "¿Cómo está usted?", "Muchas gracias"],
                respuestaCorrecta: 0,
                explicacion: "'Abar dekha hobe' significa literalmente 'nos volveremos a ver' o 'hasta la vista'."
            },
            {
                id: "q01_9",
                pregunta: "¿Cómo se traduce de forma respetuosa la pregunta '¿Cómo está usted?'?",
                opciones: ["Kemon achis?", "Kemon achen?", "Kemon acho?"],
                respuestaCorrecta: 1,
                explicacion: "'Kemon achen?' es la forma formal (dirigida al pronombre Apni), ideal para usar con choferes o extraños."
            },
            {
                id: "q01_10",
                pregunta: "En la etiqueta social de Bangladesh, ¿qué mano debes usar preferiblemente para entregar y recibir objetos?",
                opciones: ["La mano izquierda únicamente.", "La mano derecha siempre.", "Cualquier mano indistintamente."],
                respuestaCorrecta: 1,
                explicacion: "En Bangladesh, la mano derecha es la mano considerada de cortesía para comer, entregar y recibir objetos."
            }
        ]
    },
    {
        id: "leccion_02",
        unidad: 1,
        numero: 2,
        titulo: "Lección 02: Pronombres Personales y Posesivos",
        subtitulo: "Establecer quién es quién",
        categoriaIcono: "👤",
        paginasTeoria: [
            {
                tituloPagina: "Usted, Tú y Yo en Bengalí",
                contenidoHtml: `<p>El bengalí tiene niveles muy marcados de formalidad social, que se reflejan directamente en la elección de pronombres de segunda persona.</p>
                <p>Al hablar con conductores, comerciantes, extraños o personas mayores, debes usar la forma de máximo respeto: <strong>Apni</strong> (Usted).</p>
                <p>Consulta la tabla completa en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('pronombres')">Pronombres 👤</button>.</p>`
            },
            {
                tituloPagina: "Amistad y Posesivos",
                contenidoHtml: `<p>Con amigos cercanos, familiares o personas menores, se usa <strong>Tumi</strong> (Tú).</p>
                <ul>
                    <li><strong>Ami:</strong> Yo (neutral, sin niveles de formalidad).</li>
                    <li><strong>Amar:</strong> Mi / mío (ej: <em>Amar nam</em> = Mi nombre).</li>
                    <li><strong>Apnar:</strong> Su / suyo (formal).</li>
                    <li><strong>Tomar:</strong> Tu / tuyo (informal).</li>
                </ul>
                <blockquote>
                    Dato curioso: El verbo copulativo "ser" se suele omitir en presente simple. Ej: "Ami Hector" = "Yo Héctor" (Yo soy Héctor).
                </blockquote>`
            }
        ],
        vocabulario: [
            { bangla: "আমি", fonetica: "ami", espanol: "yo" },
            { bangla: "তুমি", fonetica: "tumi", espanol: "tú" },
            { bangla: "আপনি", fonetica: "apni", espanol: "usted" },
            { bangla: "আমার", fonetica: "amar", espanol: "mi / mío" }
        ],
        cuestionario: [
            {
                id: "q02_1",
                pregunta: "¿Cuál es el pronombre formal para dirigirse a 'Usted'?",
                opciones: ["Tumi", "Apni", "Ami"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Apni' es el pronombre respetuoso de cortesía que debes usar con desconocidos en Bangladesh."
            },
            {
                id: "q02_2",
                pregunta: "¿Cómo se dice 'Mi nombre es...'?",
                opciones: ["Ami nam...", "Amar nam...", "Tumi nam..."],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Amar nam...' significa literalmente 'Mi nombre...'. El verbo ser se suele omitir en presente."
            },
            {
                id: "q02_3",
                pregunta: "¿Qué pronombre bengalí corresponde a 'Yo'?",
                opciones: ["tumi", "apni", "ami"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Ami' significa Yo. Ej: 'Ami Hector' = Yo (soy) Héctor."
            },
            {
                id: "q02_4",
                pregunta: "¿Qué pronombre posesivo significa 'Tu / Tuyo' en modo informal?",
                opciones: ["Amar", "Tomar", "Apnar"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Tomar' es el posesivo correspondiente a 'Tumi' (Tú)."
            },
            {
                id: "q02_5",
                pregunta: "¿Cómo se comporta el verbo 'ser' en oraciones de presente simple en bengalí?",
                opciones: [
                    "Se duplica en cada oración.",
                    "Generalmente se omite en el habla.",
                    "Es obligatorio usar conjugación formal siempre."
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "En presente simple, el verbo 'ser' se omite de forma natural. 'Ami Hector' es directo y gramaticalmente correcto."
            },
            {
                id: "q02_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "আমি",
                opciones: ["Tú", "Él", "Yo"],
                respuestaCorrecta: 2,
                explicacion: "'Ami' es el pronombre básico e invariable para decir 'Yo'."
            },
            {
                id: "q02_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "তুমি",
                opciones: ["Tú (informal)", "Usted (formal)", "Nosotros"],
                respuestaCorrecta: 0,
                explicacion: "'Tumi' es el pronombre para 'Tú', empleado en relaciones de confianza o amistad."
            },
            {
                id: "q02_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "আপনি",
                opciones: ["Tú", "Usted (formal)", "Yo"],
                respuestaCorrecta: 1,
                explicacion: "'Apni' es el pronombre respetuoso obligatorio para referirse a 'Usted'."
            },
            {
                id: "q02_9",
                pregunta: "¿Cómo se traduce el pronombre posesivo formal 'Su / Suyo (de usted)'?",
                opciones: ["Amar", "Tomar", "Apnar"],
                respuestaCorrecta: 2,
                explicacion: "'Apnar' es el posesivo correspondiente a la forma respetuosa 'Apni'."
            },
            {
                id: "q02_10",
                pregunta: "Si quieres decir 'Yo soy Héctor', ¿cómo lo traduces en bengalí en tiempo presente?",
                opciones: ["Ami hoy Hector", "Ami Hector", "Amar Hector"],
                respuestaCorrecta: 1,
                explicacion: "Dado que el verbo ser se suele omitir en presente, basta con decir 'Ami Hector'."
            }
        ]
    },
    {
        id: "leccion_03",
        unidad: 1,
        numero: 3,
        titulo: "Lección 03: Las Preguntas de Oro",
        subtitulo: "Las herramientas definitivas de indagación",
        categoriaIcono: "❓",
        paginasTeoria: [
            {
                tituloPagina: "Las 6 Preguntas de Oro",
                contenidoHtml: `<p>Formular preguntas rápidamente te sacará de cualquier apuro en las concurridas calles de Dhaka. En bengalí, las partículas interrogativas comúnmente se ubican justo antes del verbo o al final de la frase.</p>
                <p>Consulta la lista de partículas en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('interrogativos')">Interrogativos ❓</button>.</p>`
            },
            {
                tituloPagina: "Las Palabras Clave",
                contenidoHtml: `<p>Domina estas cuatro preguntas indispensables:</p>
                <ul>
                    <li><strong>Ki:</strong> ¿Qué? (ej: <em>Apnar nam ki?</em> = ¿Qué es su nombre?).</li>
                    <li><strong>Kothay:</strong> ¿Dónde? (ej: <em>Hotel kothay?</em> = ¿Dónde está el hotel?).</li>
                    <li><strong>Koto:</strong> ¿Cuánto? (ej: <em>Eta koto?</em> = ¿Cuánto cuesta esto?).</li>
                    <li><strong>Keno:</strong> ¿Por qué?</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "কি?", fonetica: "ki?", espanol: "¿Qué?" },
            { bangla: "কোথায়?", fonetica: "kothay?", espanol: "¿Dónde?" },
            { bangla: "কত?", fonetica: "koto?", espanol: "¿Cuánto?" },
            { bangla: "কেন?", fonetica: "keno?", espanol: "¿Por qué?" }
        ],
        cuestionario: [
            {
                id: "q03_1",
                pregunta: "Si necesitas encontrar el hotel, ¿cuál de estas palabras de pregunta usas?",
                opciones: ["ki", "kothay", "koto"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Kothay' significa 'dónde'. Por ejemplo, 'Hotel kothay?' significa '¿Dónde está el hotel?'."
            },
            {
                id: "q03_2",
                pregunta: "¿Cómo preguntas rápidamente '¿Cuánto es esto?'?",
                opciones: ["eta ki?", "eta koto?", "eta kothay?"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Eta' (esto) + 'koto' (cuánto) = '¿Cuánto cuesta esto?'."
            },
            {
                id: "q03_3",
                pregunta: "¿Qué significa la palabra 'Ki?'?",
                opciones: ["¿Por qué?", "¿Qué?", "¿Cuándo?"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Ki' significa 'Qué'. Ej: 'Apnar nam ki?' = '¿Cuál/Qué es su nombre?'."
            },
            {
                id: "q03_4",
                pregunta: "¿Cómo se formula de forma rápida '¿Quién es él/ella?'?",
                opciones: ["she ke?", "she kothay?", "she koto?"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'She' (él/ella) + 'ke' (quién) = '¿Quién es él/ella?'."
            },
            {
                id: "q03_5",
                pregunta: "¿Cuál es la partícula interrogativa bengalí para preguntar '¿Cuándo?'?",
                opciones: ["ki", "kothay", "kokhon?"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Kokhon' es el equivalente exacto para preguntar '¿Cuándo?'."
            },
            {
                id: "q03_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "কোথায়?",
                opciones: ["¿Qué?", "¿Dónde?", "¿Cuánto?"],
                respuestaCorrecta: 1,
                explicacion: "'Kothay' es el pronombre interrogativo bengalí para preguntar por una ubicación ('¿Dónde?')."
            },
            {
                id: "q03_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "কত?",
                opciones: ["¿Por qué?", "¿Cuándo?", "¿Cuánto?"],
                respuestaCorrecta: 2,
                explicacion: "'Koto' es la palabra utilizada en bengalí para indagar precios o cantidades ('¿Cuánto?')."
            },
            {
                id: "q03_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "কেন?",
                opciones: ["¿Por qué?", "¿Qué?", "¿Quién?"],
                respuestaCorrecta: 0,
                explicacion: "'Keno' se utiliza en bengalí para preguntar el motivo de algo ('¿Por qué?')."
            },
            {
                id: "q03_9",
                pregunta: "¿Cómo se escribe y pronuncia la partícula interrogativa '¿Qué?' en bengalí?",
                opciones: ["Kothay?", "Ki?", "Koto?"],
                respuestaCorrecta: 1,
                explicacion: "'Ki' (কি) es la partícula básica para preguntar '¿Qué?' en bengalí."
            },
            {
                id: "q03_10",
                pregunta: "¿Cuál es el orden típico de las palabras en una pregunta básica bengalí como '¿Su nombre qué?'?",
                opciones: ["Primero el pronombre, luego el nombre y al final la partícula interrogativa.", "Igual que en español, primero la partícula de pregunta.", "De derecha a izquierda invertido completamente."],
                respuestaCorrecta: 0,
                explicacion: "En bengalí, la estructura típica de pregunta sitúa primero el pronombre posesivo, luego el sustantivo y finalmente el interrogativo: 'Apnar nam ki?' (¿Su nombre qué?)."
            }
        ]
    },
    {
        id: "leccion_esp_dias",
        unidad: 1,
        numero: 4,
        titulo: "Lección Especial: Días de la Semana y Tiempo",
        subtitulo: "Agendar citas y entender el calendario de descanso",
        categoriaIcono: "📅",
        paginasTeoria: [
            {
                tituloPagina: "El Calendario y Descanso",
                contenidoHtml: `<p>Para agendar tus viajes, reuniones o paseos en Bangladesh, dominar las nociones de tiempo es fundamental.</p>
                <p>Al ser un país de mayoría musulmana, el día oficial y sagrado de descanso nacional obligatorio es el <strong>Shokrobar</strong> (Viernes), no el domingo. Muchos comercios y oficinas estatales cierran en este día.</p>
                <p>Revisa vocabulario temporal en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('estaciones')">Estaciones y Tiempo 🌦️</button>.</p>`
            },
            {
                tituloPagina: "Nociones Temporales Clave",
                contenidoHtml: `<p>Guarda estas referencias rápidas de tiempo:</p>
                <ul>
                    <li><strong>Aj:</strong> Hoy.</li>
                    <li><strong>Agami kal:</strong> Mañana (tiempo futuro).</li>
                    <li><strong>Goto kal:</strong> Ayer.</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "আজ", fonetica: "aj", espanol: "hoy" },
            { bangla: "আগামীকাল", fonetica: "agami kal", espanol: "mañana" },
            { bangla: "গতকাল", fonetica: "goto kal", espanol: "ayer" },
            { bangla: "শুক্রবার", fonetica: "shokrobar", espanol: "viernes (festivo)" }
        ],
        cuestionario: [
            {
                id: "qesp_d_1",
                pregunta: "¿Cuál es el principal día de descanso semanal en Bangladesh?",
                opciones: ["Lunes", "Sábado", "Viernes"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "Como país de mayoría musulmana, el viernes (Shokrobar) es el día oficial de descanso y culto."
            },
            {
                id: "qesp_d_2",
                pregunta: "Si planeas tomar un tren mañana, dices que irás:",
                opciones: ["aj", "agami kal", "goto kal"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Agami kal' significa mañana en el futuro."
            },
            {
                id: "qesp_d_3",
                pregunta: "¿Qué significa 'aj'?",
                opciones: ["hoy", "ayer", "viernes"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Aj' significa Hoy."
            },
            {
                id: "qesp_d_4",
                pregunta: "¿Cómo se traduce el concept 'Ayer' al bengalí?",
                opciones: ["goto kal", "agami kal", "aj"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Goto kal' significa ayer, mientras que 'agami kal' significa mañana."
            },
            {
                id: "qesp_d_5",
                pregunta: "¿Qué día de la semana corresponde a la palabra 'Shokrobar'?",
                opciones: ["Lunes", "Viernes", "Domingo"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Shokrobar' es el día Viernes, el inicio del fin de semana bengalí."
            },
            {
                id: "qesp_d_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "আজ",
                opciones: ["Ayer", "Mañana", "Hoy"],
                respuestaCorrecta: 2,
                explicacion: "'Aj' es la palabra utilizada en bengalí para designar el día de hoy."
            },
            {
                id: "qesp_d_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "আগামীকাল",
                opciones: ["Hoy", "Mañana", "Ayer"],
                respuestaCorrecta: 1,
                explicacion: "'Agami kal' significa mañana en el tiempo futuro."
            },
            {
                id: "qesp_d_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "গতকাল",
                opciones: ["Ayer", "Hoy", "Viernes"],
                respuestaCorrecta: 0,
                explicacion: "'Goto kal' significa ayer en el tiempo pasado."
            },
            {
                id: "qesp_d_9",
                pregunta: "¿Cuál es el nombre del día viernes, consagrado al descanso y la oración en Bangladesh?",
                opciones: ["Shonibar", "Sombar", "Shokrobar"],
                respuestaCorrecta: 2,
                explicacion: "El viernes se denomina 'Shokrobar' en bengalí y es el día sagrado de la semana."
            },
            {
                id: "qesp_d_10",
                pregunta: "Si una oficina de administración pública cierra el Shokrobar y el Shonibar, ¿qué días de la semana está cerrada?",
                opciones: ["Viernes y Sábado", "Sábado y Domingo", "Lunes y Martes"],
                respuestaCorrecta: 0,
                explicacion: "'Shokrobar' significa viernes y 'Shonibar' significa sábado, los cuales conforman el fin de semana oficial en el país."
            }
        ]
    },
    {
        id: "leccion_04",
        unidad: 1,
        numero: 5,
        titulo: "Lección 05: Números Básicos y Dinero",
        subtitulo: "El manejo del Taka en el comercio",
        categoriaIcono: "💵",
        paginasTeoria: [
            {
                tituloPagina: "El Taka Bengalí y sus Cifras",
                contenidoHtml: `<p>La moneda de curso legal en Bangladesh es el <strong>Taka</strong> (símbolo: ৳, código: BDT). Al comprar en los bazares o pagar un trayecto, contar en bengalí te brindará una inmensa ventaja y respeto.</p>
                <p>Consulta la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('numeros')">Números y Comercio 💵</button>.</p>`
            },
            {
                tituloPagina: "Contar del 1 al 10",
                contenidoHtml: `<p>Memoriza estas cinco cifras esenciales de supervivencia:</p>
                <ul>
                    <li><strong>Ek:</strong> 1 (এক)</li>
                    <li><strong>Dui:</strong> 2 (দুই)</li>
                    <li><strong>Paach:</strong> 5 (পাঁচ)</li>
                    <li><strong>Dosh:</strong> 10 (দশ)</li>
                </ul>
                <p>Para expresar precios, di el número seguido de Taka, ej: <em>dosh taka</em> (10 Taka).</p>`
            }
        ],
        vocabulario: [
            { bangla: "এক", fonetica: "ek", espanol: "uno (1)" },
            { bangla: "দুই", fonetica: "dui", espanol: "dos (2)" },
            { bangla: "পাঁচ", fonetica: "paach", espanol: "cinco (5)" },
            { bangla: "দশ", fonetica: "dosh", espanol: "diez (10)" },
            { bangla: "টাকা", fonetica: "taka", espanol: "taka (moneda)" }
        ],
        cuestionario: [
            {
                id: "q04_1",
                pregunta: "¿Cuál es la moneda oficial de Bangladesh?",
                opciones: ["Rupia", "Taka", "Dólar"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "El Taka bengalí (BDT, símbolo ৳) es la moneda nacional."
            },
            {
                id: "q04_2",
                pregunta: "¿Cómo se escribe y pronuncia el número 5?",
                opciones: ["ek", "dui", "paach"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "Cinco se escribe পাঁচ y se pronuncia 'paach'."
            },
            {
                id: "q04_3",
                pregunta: "¿Cómo dirías '10 Taka'?",
                opciones: ["ek taka", "dui taka", "dosh taka"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "Diez ('dosh') + 'taka' = dosh taka (10 Taka)."
            },
            {
                id: "q04_4",
                pregunta: "🎒 ¿Cuál es la pronunciación del número 2 en bengalí?",
                opciones: ["ek", "dui", "tin"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "El número 2 se pronuncia 'dui' y se escribe দুই."
            },
            {
                id: "q04_5",
                pregunta: "¿Cómo se pronuncia el número 10 en bengalí?",
                opciones: ["dosh", "char", "at"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "Diez se pronuncia 'dosh' y se escribe দশ."
            },
            {
                id: "q04_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "এক",
                opciones: ["Dos", "Uno", "Cinco"],
                respuestaCorrecta: 1,
                explicacion: "'Ek' (এক) representa al número uno en idioma bengalí."
            },
            {
                id: "q04_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "দশ",
                opciones: ["Diez", "Dos", "Cinco"],
                respuestaCorrecta: 0,
                explicacion: "'Dosh' (দশ) es la forma en la que se dice diez en bengalí."
            },
            {
                id: "q04_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "টাকা",
                opciones: ["Comida", "Pasaje", "Taka (moneda oficial)"],
                respuestaCorrecta: 2,
                explicacion: "'Taka' (টাকা) es el nombre de la divisa de curso legal en Bangladesh."
            },
            {
                id: "q04_9",
                pregunta: "¿Cómo se escribe y pronuncia el número dos en caracteres bengalíes?",
                opciones: ["দুই (dui)", "এক (ek)", "পাঁচ (paach)"],
                respuestaCorrecta: 0,
                explicacion: "El número dos se escribe 'দুই' y se pronuncia 'dui' en bengalí."
            },
            {
                id: "q04_10",
                pregunta: "Si un conductor de bicitaxi te pide 'paach taka', ¿cuántos Takas debes pagarle?",
                opciones: ["10 Takas", "5 Takas", "2 Takas"],
                respuestaCorrecta: 1,
                explicacion: "'Paach' representa la cifra cinco en bengalí, por tanto 'paach taka' son 5 Takas."
            }
        ]
    },
    {
        id: "leccion_05",
        unidad: 1,
        numero: 6,
        titulo: "Lección 06: Alimentos y Comer Fuera",
        subtitulo: "Disfrutar de los sabores locales de forma segura",
        categoriaIcono: "🍛",
        paginasTeoria: [
            {
                tituloPagina: "Sabores de Bangladesh",
                contenidoHtml: `<p>La comida nacional es una explosión exquisita de especias y texturas. El plato tradicional insustituible es el arroz blanco cocido (<strong>bhaat</strong>) servido con pescado fresco de río (<strong>maach</strong>).</p>
                <p>El refrán nacional dice: <em>"Maachhe Bhaate Bangali"</em> (El pescado y el arroz hacen al bengalí).</p>
                <p>Consulta la lista de platos en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('alimentos')">Alimentos Básicos 🍱</button>.</p>`
            },
            {
                tituloPagina: "Sobrevivir al Picante",
                contenidoHtml: `<p>¡Advertencia! Los platos bengalíes contienen chiles verdes y picantes muy intensos. Si deseas pedir comida sin picante para cuidar tu digestión, di claramente:</p>
                <blockquote>
                    <strong>Jhal chara:</strong> "sin picante / sin chiles".
                </blockquote>
                <p>Para mayor seguridad vial e higiénica, bebe siempre agua embotellada pidiéndola como <strong>pani</strong>.</p>`
            }
        ],
        vocabulario: [
            { bangla: "ভাত", fonetica: "bhaat", espanol: "arroz" },
            { bangla: "মাছ", fonetica: "maach", espanol: "pescado" },
            { bangla: "পানি", fonetica: "pani", espanol: "agua" },
            { bangla: "ঝাল ছাড়া", fonetica: "jhal chara", espanol: "sin picante" }
        ],
        cuestionario: [
            {
                id: "q05_1",
                pregunta: "Si deseas pedir comida que NO tenga picante, ¿qué frase debes usar?",
                opciones: ["jhal chara", "khub jhal", "bhaat deen"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Jhal chara' significa literalmente 'sin picante / sin chiles'."
            },
            {
                id: "q05_2",
                pregunta: "¿Cómo pides agua mineral embotellada en Bangladesh?",
                opciones: ["bhaat", "maach", "pani"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Pani' es la palabra universal para agua en Bangladesh."
            },
            {
                id: "q05_3",
                pregunta: "¿Cuál es el refrán nacional sobre su alimentación?",
                opciones: [
                    "Maachhe Bhaate Bangali (El pescado y el arroz hacen al bengalí).",
                    "A comer tacos.",
                    "El pan es vida."
                ],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Maachhe Bhaate Bangali' es el refrán nacional que simboliza su herencia agrícola y fluvial."
            },
            {
                id: "q05_4",
                pregunta: "¿Qué tipo de carne designa la palabra 'murgi'?",
                opciones: ["pescado", "pollo / gallina", "cordero"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Murgi' (মুরগি) se refiere al pollo, ingrediente muy común en la cocina bengalí."
            },
            {
                id: "q05_5",
                pregunta: "¿Cuál es el carbohidrato base en el almuerzo bengalí diario?",
                opciones: ["Patatas fritas", "Pan de centeno", "Bhaat (arroz cocido)"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "El arroz blanco cocido ('bhaat') es el acompañante diario e irremplazable de todos los curris."
            },
            {
                id: "q05_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "ভাত",
                opciones: ["Pollo", "Pescado", "Arroz blanco cocido"],
                respuestaCorrecta: 2,
                explicacion: "'Bhaat' (ভাত) es el arroz blanco cocido, pilar de la mesa diaria de Bangladesh."
            },
            {
                id: "q05_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "মাছ",
                opciones: ["Pescado", "Carne de res", "Pollo"],
                respuestaCorrecta: 0,
                explicacion: "'Maach' (মাছ) significa pescado, ingrediente muy querido de los ríos del país."
            },
            {
                id: "q05_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "ঝাল ছাড়া",
                opciones: ["Con mucho picante", "Sin picante / sin chile", "Sopa caliente"],
                respuestaCorrecta: 1,
                explicacion: "'Jhal' (picante) y 'chara' (sin) combinados significan pedir un plato libre de picante."
            },
            {
                id: "q05_9",
                pregunta: "¿Cómo se escribe 'agua' en caracteres bengalíes puros?",
                opciones: ["ভাত", "পানি", "মাছ"],
                respuestaCorrecta: 1,
                explicacion: "Agua se escribe con los caracteres bengalíes 'পানি' y se pronuncia 'pani'."
            },
            {
                id: "q05_10",
                pregunta: "Si quieres expresar el refrán 'el pescado y el arroz hacen al bengalí', ¿cuál es la frase adecuada?",
                opciones: ["Maachhe Bhaate Bangali", "Jhal chara murgi", "Pani deen"],
                respuestaCorrecta: 0,
                explicacion: "El dicho popular bengalí 'Maachhe Bhaate Bangali' ilustra la profunda herencia de la cultura fluvial y agrícola de su pueblo."
            }
        ]
    },
    {
        id: "leccion_06",
        unidad: 2,
        numero: 7,
        titulo: "Lección 07: Direcciones y Posiciones",
        subtitulo: "Guía al conductor por el laberinto de Dhaka",
        categoriaIcono: "📍",
        paginasTeoria: [
            {
                tituloPagina: "Navegar la Ciudad",
                contenidoHtml: `<p>Moverse por Dhaka requiere indicaciones rápidas al conductor de bicitaxi (Rickshaw) o mototaxi (CNG). Saber guiarlo de forma asertiva te ahorrará vueltas innecesarias.</p>
                <p>Revisa todos los comandos viales de forma interactiva en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('chofer')">Comandos de Tránsito 🚗</button>.</p>`
            },
            {
                tituloPagina: "Instrucciones Clave",
                contenidoHtml: `<p>Usa estas cuatro direcciones esenciales:</p>
                <ul>
                    <li><strong>Dan-e:</strong> A la derecha.</li>
                    <li><strong>Bam-e:</strong> A la izquierda.</li>
                    <li><strong>Samne:</strong> Adelante / recto.</li>
                    <li><strong>Ekhane thamen:</strong> Deténgase / pare aquí.</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "ডানে", fonetica: "dan-e", espanol: "a la derecha" },
            { bangla: "বামে", fonetica: "bam-e", espanol: "a la izquierda" },
            { bangla: "সামনে", fonetica: "samne", espanol: "adelante" },
            { bangla: "এখানে থামেন", fonetica: "ekhane thamen", espanol: "pare aquí" }
        ],
        cuestionario: [
            {
                id: "q06_1",
                pregunta: "¿Cómo le dices al chofer que gire a la izquierda?",
                opciones: ["dan-e", "bam-e", "samne"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Bam-e' es izquierda. 'Dan-e' es derecha."
            },
            {
                id: "q06_2",
                pregunta: "Si has llegado al destino exacto y quieres bajarte, ¿qué debes gritar?",
                opciones: ["ekhane thamen", "jhal chara", "kemon achen?"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Ekhane thamen' significa literalmente 'Aquí pare/deténgase'."
            },
            {
                id: "q06_3",
                pregunta: "¿Qué significa 'samne'?",
                opciones: ["Atrás", "Gire a la derecha", "Adelante (recto)"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Samne' le indica al conductor que continúe recto o hacia adelante."
            },
            {
                id: "q06_4",
                pregunta: "¿Cómo se dice 'gire a la derecha' al conducir?",
                opciones: ["dan-e", "bam-e", "samne"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Dan-e' significa 'a la derecha' en bengalí."
            },
            {
                id: "q06_5",
                pregunta: "Si quieres detener el Rickshaw de inmediato, ¿cuál de estos comandos de tránsito es el correcto?",
                opciones: ["ekhane thamen", "bame jan", "dan-e jan"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Ekhane thamen' le ordena detenerse en el lugar actual."
            },
            {
                id: "q06_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "ডানে",
                opciones: ["A la derecha", "A la izquierda", "Adelante"],
                respuestaCorrecta: 0,
                explicacion: "'Dan-e' (ডানে) es la indicación vial de dirección para ir hacia la derecha."
            },
            {
                id: "q06_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "বামে",
                opciones: ["Deténgase", "A la izquierda", "Adelante"],
                respuestaCorrecta: 1,
                explicacion: "'Bam-e' (বামে) es la indicación de dirección para girar hacia la izquierda."
            },
            {
                id: "q06_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "এখানে থামেন",
                opciones: ["Deténgase aquí", "Siga recto", "Gire a la derecha"],
                respuestaCorrecta: 0,
                explicacion: "'Ekhane thamen' (এখানে থামেন) le instruye formalmente al chofer a detener el vehículo en ese punto."
            },
            {
                id: "q06_9",
                pregunta: "¿Cuál es el significado del término 'samne' al dar instrucciones de dirección?",
                opciones: ["Dar la vuelta", "Atrás", "Adelante / Recto"],
                respuestaCorrecta: 2,
                explicacion: "'Samne' le indica al conductor del transporte que continúe en dirección recta hacia adelante."
            },
            {
                id: "q06_10",
                pregunta: "Si quieres indicarle a un chofer de Rickshaw que continúe recto y luego se detenga a la izquierda, ¿qué combinación lógica usarías?",
                opciones: ["Samne, ekhane thamen, bam-e", "Samne, bam-e, ekhane thamen", "Dan-e, samne, koto"],
                respuestaCorrecta: 1,
                explicacion: "Samne (recto), bam-e (izquierda) y ekhane thamen (pare aquí) es la secuencia lógica correcta para guiarlo."
            }
        ]
    },
    {
        id: "leccion_07",
        unidad: 2,
        numero: 8,
        titulo: "Lección 08: Verbos de Supervivencia",
        subtitulo: "Llevar tu bengalí a la acción inmediata",
        categoriaIcono: "🏃",
        paginasTeoria: [
            {
                tituloPagina: "Llevar la Lengua a la Acción",
                contenidoHtml: `<p>Los verbos son el verdadero motor del habla de supervivencia. Al usar sus formas imperativas formales, te ganarás el respeto de tus interlocutores.</p>
                <p>El verbo principal para pedir transacciones o solicitar objetos de forma respetuosa es <strong>Deen</strong> (Deme). Ej: <em>Pani deen</em> (Deme agua).</p>
                <p>Aprende las conjugaciones de auxilio en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('verbos')">Verbos de Supervivencia 🏃</button>.</p>`
            },
            {
                tituloPagina: "La Curiosidad del Verbo Comer",
                contenidoHtml: `<p>Domina estos tres verbos esenciales:</p>
                <ul>
                    <li><strong>Chai:</strong> Quiero / deseo (ej: <em>Ami chai</em> = Yo quiero). No cambia por persona.</li>
                    <li><strong>Jan / Ashen:</strong> Vaya / venga (imperativos formales).</li>
                    <li><strong>Khan:</strong> Coma o beba.</li>
                </ul>
                <blockquote>
                    Fascinación Cultural: En bengalí, beber líquidos (como agua o té) se expresa gramaticalmente con el verbo "comer" (pani khawa / cha khawa).
                </blockquote>`
            }
        ],
        vocabulario: [
            { bangla: "দিন", fonetica: "deen", espanol: "deme" },
            { bangla: "চাই", fonetica: "chai", espanol: "quiero" },
            { bangla: "যান", fonetica: "jan", espanol: "vaya" },
            { bangla: "খান", fonetica: "khan", espanol: "coma / beba" }
        ],
        cuestionario: [
            {
                id: "q07_1",
                pregunta: "¿Cómo pides de forma educada 'Deme esto'?",
                opciones: ["Eta jan", "Eta deen", "Eta khan"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Eta' (esto) + 'deen' (deme) es la forma correcta para solicitar un objeto en una tienda."
            },
            {
                id: "q07_2",
                pregunta: "¿Cómo se dice 'Yo quiero' en bengalí de supervivencia?",
                opciones: ["Ami ashen", "Ami chai", "Ami jan"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Ami' (yo) + 'chai' (quiero) = 'Ami chai'."
            },
            {
                id: "q07_3",
                pregunta: "El verbo 'Khan' se usa para comer comida y también para beber líquidos. ¿Verdadero o falso?",
                opciones: ["Verdadero", "Falso"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "Verdadero. En bengalí se usa 'khaoa' (comer) tanto para comer arroz como para 'comer' agua (pani khoa) o té."
            },
            {
                id: "q07_4",
                pregunta: "¿Cuál es el imperativo formal para decirle a alguien 'coma' o 'beba'?",
                opciones: ["Jan", "Ashen", "Khan"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Khan' es el verbo respetuoso para ofrecer o pedir comer/beber."
            },
            {
                id: "q07_5",
                pregunta: "¿Cómo se escribe y pronuncia 'deme' en bengalí de forma respetuosa?",
                opciones: ["deen", "chai", "jan"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Deen' (দিন) es la forma imperativa de cortesía para pedir que te den un objeto."
            },
            {
                id: "q07_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "দিন",
                opciones: ["Quiero", "Vaya", "Deme"],
                respuestaCorrecta: 2,
                explicacion: "'Deen' (দিন) es la forma imperativa formal y sumamente cortés de solicitar que te den algo."
            },
            {
                id: "q07_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "চাই",
                opciones: ["Quiero", "Deme", "Coma"],
                respuestaCorrecta: 0,
                explicacion: "'Chai' (চাই) expresa el deseo o voluntad de obtener o requerir un objeto o acción ('Quiero')."
            },
            {
                id: "q07_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "খান",
                opciones: ["Vaya", "Coma o beba", "Venga"],
                respuestaCorrecta: 1,
                explicacion: "'Khan' (খান) es la forma verbal de respeto para invitar a comer o a beber líquidos."
            },
            {
                id: "q07_9",
                pregunta: "¿Cómo le pides respetuosamente a alguien de forma imperativa que 'vaya'?",
                opciones: ["Ashen", "Jan", "Khan"],
                respuestaCorrecta: 1,
                explicacion: "'Jan' es la forma respetuosa para pedirle a alguien que avance, se retire o vaya."
            },
            {
                id: "q07_10",
                pregunta: "Si quieres pedirle a un conductor que se acerque o venga de forma respetuosa, ¿qué verbo usas?",
                opciones: ["Jan", "Khan", "Ashen"],
                respuestaCorrecta: 2,
                explicacion: "'Ashen' es el verbo imperativo cortés para dar la bienvenida o invitar a alguien a venir."
            }
        ]
    },
    {
        id: "leccion_esp_transporte",
        unidad: 2,
        numero: 9,
        titulo: "Lección Especial: Rickshaws, CNG y Transporte",
        subtitulo: "Dominar la jungla del asfalto de Dhaka",
        categoriaIcono: "🚗",
        paginasTeoria: [
            {
                tituloPagina: "El Tránsito y sus Reyes",
                contenidoHtml: `<p>Moverse por Dhaka es una experiencia multisensorial. Para distancias cortas usarás bicitaxis pintados artísticamente (**Rickshaws**). Para trayectos largos, mototaxis verdes cerrados de gas natural (**CNG**).</p>
                <p>Para indicarle direcciones al chofer en tiempo real, puedes abrir la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('chofer')">Comandos de Tránsito 🚗</button>.</p>`
            },
            {
                tituloPagina: "El Regateo de Tarifa",
                contenidoHtml: `<p>¡Regla primordial! En Dhaka no existen taxímetros funcionales. Debes <strong>regatear y acordar la tarifa de pasaje de antemano</strong> antes de subirte al transporte.</p>
                <ul>
                    <li>Pregunta al chofer: <strong>Gulshan koto bhaara?</strong> (¿Cuánto el pasaje a Gulshan?).</li>
                    <li>O bien: <strong>Jaben?</strong> (¿Va usted?).</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "রিকশা", fonetica: "riksha", espanol: "rickshaw" },
            { bangla: "সিএনজি", fonetica: "see-en-jee", espanol: "mototaxi de gas" },
            { bangla: "যাবেন?", fonetica: "jaben?", espanol: "¿va usted?" },
            { bangla: "কত ভাড়া?", fonetica: "koto bhaara?", espanol: "¿cuánto es el pasaje?" }
        ],
        cuestionario: [
            {
                id: "qesp_t_1",
                pregunta: "¿Cuál es el transporte tradicional, ecológico y artísticamente decorado de Dhaka?",
                opciones: ["Rickshaw de pedal", "Tren bala subterráneo", "Tranvía eléctrico"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "El Rickshaw de pedal es un símbolo de identidad nacional de Bangladesh y el rey de las calles."
            },
            {
                id: "qesp_t_2",
                pregunta: "¿Qué acción de seguridad económica debes hacer siempre antes de subirte a un Rickshaw o CNG?",
                opciones: [
                    "Comprar un seguro de viaje caro.",
                    "Fijar y acordar de antemano el precio exacto con el conductor.",
                    "Firmar un contrato legal escrito."
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "Al no haber taxímetros, fijar la tarifa verbal de antemano evita disputas de cobro excesivo al llegar."
            },
            {
                id: "qesp_t_3",
                pregunta: "¿Cómo preguntarías al chofer la tarifa de pasaje a la zona de Gulshan?",
                opciones: ["Gulshan koto bhaara?", "Gulshan ekhane thamen", "Gulshan kothay?"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Gulshan koto bhaara?' traduce literalmente como '¿A Gulshan cuánta tarifa/precio?'."
            },
            {
                id: "qesp_t_4",
                pregunta: "¿Qué significa la palabra 'bhaara' en el contexto del transporte público?",
                opciones: [
                    "Precio / tarifa de pasaje",
                    "Licencia de conducir",
                    "Seguridad vial"
                ],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Bhaara' significa tarifa o precio de pasaje en bicitaxis o mototaxis."
            },
            {
                id: "qesp_t_5",
                pregunta: "Si quieres preguntarle al chofer de un Rickshaw si irá a un destino, ¿qué le preguntas?",
                opciones: ["jaben? (¿irá?)", "koman", "bachao"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Jaben?' (del verbo jawa, ir) significa '¿irá usted?'."
            },
            {
                id: "qesp_t_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "রিকশা",
                opciones: ["Mototaxi", "Autobús", "Rickshaw (bicitaxi)"],
                respuestaCorrecta: 2,
                explicacion: "'Riksha' (রিকশা) designa al bicitaxi icónico decorado que recorre las calles de Bangladesh."
            },
            {
                id: "qesp_t_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "যাবেন?",
                opciones: ["¿Cuánto es?", "¿Va usted? / ¿Irá?", "Pare aquí"],
                respuestaCorrecta: 1,
                explicacion: "'Jaben?' (যাবেন?) es la pregunta estándar de cortesía para saber si el conductor está libre para llevarte."
            },
            {
                id: "qesp_t_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "কত ভাড়া?",
                opciones: ["¿Cuánto es el pasaje / tarifa?", "¿Qué es esto?", "¿Dónde está?"],
                respuestaCorrecta: 0,
                explicacion: "'Koto bhaara?' (কত ভাড়া?) se emplea para acordar el costo del trayecto antes de iniciar el viaje."
            },
            {
                id: "qesp_t_9",
                pregunta: "¿De qué color distintivo son los CNG (mototaxis de tres ruedas cerrados de gas natural) autorizados para el transporte público en Dhaka?",
                opciones: ["Amarillos", "Azules", "Verdes"],
                respuestaCorrecta: 2,
                explicacion: "Los CNG oficiales en Dhaka son de color verde brillante, lo que los identifica como vehículos de gas limpio."
            },
            {
                id: "qesp_t_10",
                pregunta: "Si deseas nombrar un mototaxi de tres ruedas local de gas natural, ¿cómo se escribe su fonética estándar?",
                opciones: ["See-en-jee", "Riksha", "Gari"],
                respuestaCorrecta: 0,
                explicacion: "Se les conoce en todo el país como 'CNG' debido a que funcionan exclusivamente con Gas Natural Comprimido."
            }
        ]
    },
    {
        id: "leccion_08",
        unidad: 2,
        numero: 10,
        titulo: "Lección 10: En el Mercado y Regateo",
        subtitulo: "El arte del regateo cordial (Dor-dam)",
        categoriaIcono: "🛒",
        paginasTeoria: [
            {
                tituloPagina: "Dor-dam (El Regateo)",
                contenidoHtml: `<p>En los bazares tradicionales de Bangladesh, regatear el precio (<em>Dor-dam</em>) es una costumbre comercial natural y amena. Nunca pagues la primera cifra que te indique el vendedor.</p>
                <p>Para repasar cifras y expresiones de pago, abre la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('numeros')">Números y Comercio 💵</button>.</p>`
            },
            {
                tituloPagina: "Frases de Bazar",
                contenidoHtml: `<p>Usa estas dos potentes expresiones de regateo:</p>
                <ul>
                    <li><strong>Khub dami!:</strong> ¡Muy caro! (exclámalo sorprendido).</li>
                    <li><strong>Koman:</strong> Bájelo / redúzcalo (imperativo formal y respetuoso).</li>
                    <li><strong>ek keji koto?:</strong> ¿Cuánto por un kilogramo? (ideal para frutas y verduras).</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "খুব দামি!", fonetica: "khub dami!", espanol: "¡Muy caro!" },
            { bangla: "সস্তা", fonetica: "shosta", espanol: "barato" },
            { bangla: "কমান", fonetica: "koman", espanol: "bájelo / reduzca" },
            { bangla: "এক কেজি কত?", fonetica: "ek keji koto?", espanol: "¿cuánto por un kilo?" }
        ],
        cuestionario: [
            {
                id: "q08_1",
                pregunta: "Si un vendedor te da un precio excesivo por un souvenir, exclamas:",
                opciones: ["khub shosta", "khub dami!", "dhonnobad"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Khub dami!' expresa de forma contundente que consideras el producto demasiado costoso."
            },
            {
                id: "q08_2",
                pregunta: "¿Qué palabra usas para pedirle que rebaje o ajuste el precio?",
                opciones: ["koman", "ashen", "ekhane thamen"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Koman' (del verbo komano) significa 'bájelo' o 'disminúyalo'."
            },
            {
                id: "q08_3",
                pregunta: "¿Qué significa 'ek keji koto?'?",
                opciones: ["¿Tiene comida?", "¿Cuánto cuesta un kilo?", "Deme un kilo gratis"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "Significa exactamente '¿cuánto cuesta un kilo?' en transacciones de vegetales o frutas."
            },
            {
                id: "q08_4",
                pregunta: "¿Qué significa la palabra 'shosta'?",
                opciones: ["Caro", "Barato", "Precioso"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Shosta' (সস্তা) significa barato o económico en bengalí."
            },
            {
                id: "q08_5",
                pregunta: "Si quieres preguntar el precio por un kilo de mangos de Sylhet, ¿qué dices?",
                opciones: ["ek keji koto?", "koto bhaara?", "khub dami"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "La expresión correcta para preguntar el precio de un kilogramo es 'ek keji koto?'."
            },
            {
                id: "q08_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "খুব দামি!",
                opciones: ["¡Muy caro!", "Muy barato", "Quiero esto"],
                respuestaCorrecta: 0,
                explicacion: "'Khub dami!' (খুব দামি!) es la exclamación perfecta para iniciar un regateo cordial demostrando sorpresa."
            },
            {
                id: "q08_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "কমান",
                opciones: ["Pare", "Coma", "Bájelo / redúzcalo"],
                respuestaCorrecta: 2,
                explicacion: "'Koman' (কমান) le pide de forma educada al vendedor que rebaje el precio solicitado."
            },
            {
                id: "q08_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "সস্তা",
                opciones: ["Caro", "Hermoso", "Barato / económico"],
                respuestaCorrecta: 2,
                explicacion: "'Shosta' (সস্তা) significa de bajo costo o económico."
            },
            {
                id: "q08_9",
                pregunta: "¿Cómo preguntas '¿Cuánto cuesta un kilo?' si estás de compras en el bazar?",
                opciones: ["ek keji koto?", "koto bhaara?", "eta koto?"],
                respuestaCorrecta: 0,
                explicacion: "La frase estándar 'ek keji koto?' se emplea ampliamente para conocer precios por peso."
            },
            {
                id: "q08_10",
                pregunta: "¿Cómo se denomina el arte de regatear amistosamente el precio de un producto en Bangladesh?",
                opciones: ["Dor-dam", "Jhal chara", "Shadhinota"],
                respuestaCorrecta: 0,
                explicacion: "Se le llama 'Dor-dam' (literalmente precio-valor) y es parte esencial de la etiqueta comercial en los mercados locales."
            }
        ]
    },
    {
        id: "leccion_09",
        unidad: 2,
        numero: 11,
        titulo: "Lección 11: Emergencias y Seguridad",
        subtitulo: "Vocabulario vital para imprevistos",
        categoriaIcono: "🚨",
        paginasTeoria: [
            {
                tituloPagina: "Gritos de Auxilio",
                contenidoHtml: `<p>Aunque Bangladesh es un país extremadamente seguro y hospitalario, el caos de tráfico o cualquier imprevisto de salud requiere que sepas actuar rápido.</p>
                <p>El grito universal y desesperado de socorro ante un peligro inminente es:</p>
                <blockquote>
                    <strong>Bachao!:</strong> Sálvame / Auxilio.
                </blockquote>
                <p>Si necesitas pedir ayuda cotidiana de cortesía, abre la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('cortesia')">Cortesía 🤝</button>.</p>`
            },
            {
                tituloPagina: "Servicios de Ayuda",
                contenidoHtml: `<p>Domina estas tres palabras vitales adaptadas del inglés:</p>
                <ul>
                    <li><strong>Daktar:</strong> Doctor / médico.</li>
                    <li><strong>Pulish:</strong> Policía.</li>
                    <li><strong>Oushodh:</strong> Medicina (ej: <em>Oushodh Dokan</em> = Farmacia).</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "বাঁচাও!", fonetica: "bachao!", espanol: "¡Auxilio! / ¡Sálvame!" },
            { bangla: "ডাক্তার", fonetica: "daktar", espanol: "doctor / médico" },
            { bangla: "পুলিশ", fonetica: "pulish", espanol: "policía" },
            { bangla: "ওষুধ", fonetica: "oushodh", espanol: "medicina" }
        ],
        cuestionario: [
            {
                id: "q09_1",
                pregunta: "Si te encuentres en peligro inminente y necesitas atraer ayuda inmediata, gritas:",
                opciones: ["bachao!", "dhonnobad", "khoda hafez"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Bachao!' es el imperativo desesperado para pedir rescate o auxilio inmediato."
            },
            {
                id: "q09_2",
                pregunta: "¿Cómo se escribe y pronuncia la palabra adaptada para 'doctor'?",
                opciones: ["oushodh", "pulish", "daktar"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Daktar' es la transposición fonética directa del inglés 'doctor'."
            },
            {
                id: "q09_3",
                pregunta: "Si necesitas comprar bandages o fármacos, debes buscar una tienda de:",
                opciones: ["bhaat", "oushodh", "pani"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Oushodh' significa medicina. Un local de medicamentos se llama 'Oushodh dokan'."
            },
            {
                id: "q09_4",
                pregunta: "¿Cuál es la palabra en bengalí para denominar a la policía local?",
                opciones: ["Daktar", "Pulish", "Oushodh"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Pulish' es el equivalente fonético directo de 'Police'."
            },
            {
                id: "q09_5",
                pregunta: "¿Qué significa la palabra 'Oushodh'?",
                opciones: ["Doctor", "Comida picante", "Medicina / fármaco"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "'Oushodh' (ওষুধ) se refiere a la medicina o remedio en bengalí."
            },
            {
                id: "q09_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "বাঁচাও!",
                opciones: ["Deténgase", "¡Auxilio! / ¡Sálvame!", "Perdón"],
                respuestaCorrecta: 1,
                explicacion: "'Bachao!' (বাঁচাও!) es el grito tradicional e inconfundible de socorro en caso de emergencia."
            },
            {
                id: "q09_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "পুলিশ",
                opciones: ["Policía", "Doctor", "Medicina"],
                respuestaCorrecta: 0,
                explicacion: "'Pulish' (পুলিশ) se traduce como policía en idioma bengalí."
            },
            {
                id: "q09_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "ওষুধ",
                opciones: ["Doctor", "Comida", "Medicina"],
                respuestaCorrecta: 2,
                explicacion: "'Oushodh' (ওষুধ) significa medicamento, fármaco o medicina."
            },
            {
                id: "q09_9",
                pregunta: "Si requieres comprar vendas o medicamentos, ¿cómo se denomina localmente la farmacia?",
                opciones: ["Oushodh Dokan", "Bhaat Dokan", "Riksha Dokan"],
                respuestaCorrecta: 0,
                explicacion: "'Oushodh' (medicina) + 'Dokan' (tienda) = Oushodh Dokan (tienda de medicinas)."
            },
            {
                id: "q09_10",
                pregunta: "¿Cómo se escribe y pronuncia 'médico' adaptado de forma fonética del inglés?",
                opciones: ["Daktar", "Pulish", "Bachao"],
                respuestaCorrecta: 0,
                explicacion: "Se escribe 'ডাক্তার' y se pronuncia 'daktar', un préstamo directo del inglés 'doctor'."
            }
        ]
    },
    {
        id: "leccion_10",
        unidad: 2,
        numero: 12,
        titulo: "Lección 12: Conversación Social y Cortesía Avanzada",
        subtitulo: "Ganarte el corazón del pueblo de Bangladesh",
        categoriaIcono: "❤️",
        paginasTeoria: [
            {
                tituloPagina: "Elogiar con Sinceridad",
                contenidoHtml: `<p>Los bengalíes son sumamente cálidos y hospitalarios. Elogiar su país o su exquisita comida te ganará su respeto instantáneo.</p>
                <p>Usa siempre las siguientes palabras de aprobación:</p>
                <ul>
                    <li><strong>Khub bhalo:</strong> Muy bien / muy bueno.</li>
                    <li><strong>Shundor:</strong> Hermoso / bonito.</li>
                </ul>
                <p>Revisa expresiones de cortesía en la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('cortesia')">Cortesía 🤝</button>.</p>`
            },
            {
                tituloPagina: "Pedir Disculpas",
                contenidoHtml: `<p>Si empujas accidentalmente a alguien en las muy concurridas calles de Dhaka, o cometes una falta de etiqueta, di inmediatamente con amabilidad:</p>
                <blockquote>
                    <strong>Dukhito:</strong> Lo siento / perdón.
                </blockquote>
                <p>Para expresar agrado por algo, puedes decir: <strong>Pochhondo kori</strong> (Me gusta).</p>`
            }
        ],
        vocabulario: [
            { bangla: "খুব ভালো", fonetica: "khub bhalo", espanol: "muy bien / bueno" },
            { bangla: "সুন্দর", fonetica: "shundor", espanol: "hermoso" },
            { bangla: "দুঃখিত", fonetica: "dukhito", espanol: "lo siento" },
            { bangla: "পছন্দ করি", fonetica: "pochhondo kori", espanol: "me gusta" }
        ],
        cuestionario: [
            {
                id: "q10_1",
                pregunta: "¿Cómo dices 'Muy bueno / Muy bien' para felicitar a alguien?",
                opciones: ["khub dami", "khub bhalo", "khub shosta"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Khub bhalo' es el halago más común y efectivo en bengalí."
            },
            {
                id: "q10_2",
                pregunta: "Si chocas con alguien accidentalmente en la calle, dices de inmediato:",
                opciones: ["dukhito", "dhonnobad", "shundor"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Dukhito' (দুঃখিত) es la palabra formal para pedir disculpas o expresar pena."
            },
            {
                id: "q10_3",
                pregunta: "¿Cómo se dice 'hermoso / bonito'?",
                opciones: ["shundor", "pochhondo", "koto"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Shundor' (সুন্দর) es el adjetivo predilecto para alabar lugares o personas."
            },
            {
                id: "q10_4",
                pregunta: "¿Qué significa la palabra 'shundor' en bengalí?",
                opciones: ["Sabor amargo", "Hermoso / bonito", "Muy costoso"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Shundor' (সুন্দর) se traduce directamente como hermoso, lindo o bello."
            },
            {
                id: "q10_5",
                pregunta: "¿Cómo expresas de forma educada y sincera 'Me gusta'?",
                opciones: ["pochhondo kori", "dukhito", "shundor"],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "'Pochhondo kori' es la construcción correcta para declarar agrado."
            },
            {
                id: "q10_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "খুব ভালো",
                opciones: ["Muy caro", "Lo siento", "Muy bien / muy bueno"],
                respuestaCorrecta: 2,
                explicacion: "'Khub bhalo' (খুব ভালো) es la exclamación predilecta para valorar positivamente algo o expresar bienestar."
            },
            {
                id: "q10_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "সুন্দর",
                opciones: ["Hermoso / bonito", "Barato", "Comida picante"],
                respuestaCorrecta: 0,
                explicacion: "'Shundor' (সুন্দর) se utiliza de manera muy frecuente para alabar la estética o apariencia de algo."
            },
            {
                id: "q10_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "দুঃখিত",
                opciones: ["Gracias", "Lo siento / perdón", "Hola"],
                respuestaCorrecta: 1,
                explicacion: "'Dukhito' (দুঃখিত) es la expresión formal de cortesía para disculparse."
            },
            {
                id: "q10_9",
                pregunta: "¿Cómo dices en bengalí de cortesía 'Me gusta' para dar tu agrado hacia un plato o lugar?",
                opciones: ["Pochhondo kori", "Khub dami", "Ekhane thamen"],
                respuestaCorrecta: 0,
                explicacion: "'Pochhondo kori' es la construcción adecuada para declarar agrado o preferencia."
            },
            {
                id: "q10_10",
                pregunta: "Si te invitan a comer a una casa en Bangladesh y la comida te encanta, ¿qué halago resultaría más apropiado y cariñoso?",
                opciones: ["Khub bhalo khabar! (Muy buena comida)", "Khub dami khabar! (Comida muy costosa)", "Jhal chara murgi"],
                respuestaCorrecta: 0,
                explicacion: "'Khub bhalo' (muy bueno) + 'khabar' (comida) se traduce como '¡Muy buena comida!', un elogio excelente para tus anfitriones."
            }
        ]
    },
    {
        id: "leccion_esp_historia",
        unidad: 2,
        numero: 13,
        titulo: "Lección Especial: Contexto Histórico y de Liberación",
        subtitulo: "Entender el orgullo y las raíces de la nación",
        categoriaIcono: "🇧🇩",
        paginasTeoria: [
            {
                tituloPagina: "La Lucha Lingüística",
                contenidoHtml: `<p>Bangladesh tiene una historia heroica basada en la defensa de su identidad cultural. Tras la división de la India británica en 1947, formó parte de Pakistán como 'Pakistán Oriental'.</p>
                <p>La llama revolucionaria se encendió en el <strong>Movimiento de la Lengua de 1952</strong>, donde el pueblo defendió con su vida el estatus oficial del Bangla.</p>
                <p>Para ver términos geográficos, abre la ficha de <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 0.8rem; margin: 0 4px;" onclick="openQuickCheatSheets('estaciones')">Geografía 🌦️</button>.</p>`
            },
            {
                tituloPagina: "La Guerra de Liberación",
                contenidoHtml: `<p>El país declaró su independencia formal el 26 de marzo de 1971, iniciando una dura **Guerra de Liberación** liderada por el Padre de la Nación, Sheikh Mujibur Rahman (aclamado como *Bangabandhu*).</p>
                <ul>
                    <li><strong>Victory Day:</strong> Se celebra el 16 de diciembre de 1971.</li>
                    <li><strong>Shadhinota:</strong> Independencia.</li>
                </ul>`
            }
        ],
        vocabulario: [
            { bangla: "স্বাধীনতা", fonetica: "shadhinota", espanol: "independencia" },
            { bangla: "দেশ", fonetica: "desh", espanol: "país" },
            { bangla: "ভাষা আন্দোলন", fonetica: "bhasha andolon", espanol: "movimiento de la lengua" },
            { bangla: "মাতৃভাষা", fonetica: "matri bhasha", espanol: "lengua materna" }
        ],
        cuestionario: [
            {
                id: "qesp_h_1",
                pregunta: "¿En qué año logró Bangladesh independizarse tras su sangrienta Guerra de Liberación?",
                opciones: ["1947", "1952", "1971"],
                value: 2,
                respuestaCorrecta: 2,
                explicacion: "Bangladesh obtuvo su victoria y soberanía total en diciembre de 1971."
            },
            {
                id: "qesp_h_2",
                pregunta: "¿Qué gesta popular inspiró el Día Internacional de la Lengua Materna cada 21 de febrero?",
                opciones: [
                    "La Revolución Industrial",
                    "El Movimiento de la Lengua de 1952 en Dhaka",
                    "Un tratado comercial antiguo"
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "Los mártires de la lengua de 1952 murieron defendiendo el estatus oficial del Bangla, inspirando a la UNESCO."
            },
            {
                id: "qesp_h_3",
                pregunta: "¿Qué significa 'matri bhasha'?",
                opciones: ["Bandera patria", "Lengua materna", "Río sagrado"],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "'Matri bhasha' se traduce literalmente como idioma/lengua materna."
            },
            {
                id: "qesp_h_4",
                pregunta: "¿Cuál era el nombre político del territorio de Bangladesh entre 1947 y 1971?",
                opciones: [
                    "Provincia de la India británica",
                    "Pakistán Oriental",
                    "Independencia soberana"
                ],
                value: 1,
                respuestaCorrecta: 1,
                explicacion: "Se denominaba Pakistán Oriental bajo la administración central pakistaní."
            },
            {
                id: "qesp_h_5",
                pregunta: "¿Quién es considerado el Padre de la Nación (Bangabandhu) de Bangladesh?",
                opciones: [
                    "Sheikh Mujibur Rahman",
                    "Ziaur Rahman",
                    "Rabindranath Tagore"
                ],
                value: 0,
                respuestaCorrecta: 0,
                explicacion: "Sheikh Mujibur Rahman fue el líder principal que declaró la independencia y fundó la república soberana de Bangladesh."
            },
            {
                id: "qesp_h_6",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "দেশ",
                opciones: ["Ciudad", "País / nación", "Independencia"],
                respuestaCorrecta: 1,
                explicacion: "'Desh' (দেশ) significa país, patria o territorio nacional en bengalí."
            },
            {
                id: "qesp_h_7",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "স্বাধীনতা",
                opciones: ["Guerra", "Independencia", "Idioma"],
                respuestaCorrecta: 1,
                explicacion: "'Shadhinota' (স্বাধীনতা) significa libertad o independencia, el valor histórico más preciado del país."
            },
            {
                id: "qesp_h_8",
                pregunta: "Escucha el siguiente término y selecciona su traducción correcta:",
                audioText: "মাতৃভাষা",
                opciones: ["Madre patria", "Bandera nacional", "Lengua materna"],
                respuestaCorrecta: 2,
                explicacion: "'Matri bhasha' (মাতৃভাষা) es la lengua materna, pilar central de la revolución social de 1952."
            },
            {
                id: "qesp_h_9",
                pregunta: "¿Qué hito histórico se conmemora cada 16 de diciembre en Bangladesh (conocido como Victory Day)?",
                opciones: ["La victoria en la Guerra de Liberación en 1971", "La declaración oficial de la UNESCO", "El tratado de paz de Cachemira"],
                respuestaCorrecta: 0,
                explicacion: "El 16 de diciembre se celebra el Día de la Victoria, cuando las fuerzas de ocupación firmaron la rendición incondicional en 1971."
            },
            {
                id: "qesp_h_10",
                pregunta: "¿Qué significa literalmente el histórico y popular lema patriótico de la revolución 'Joy Bangla'?",
                opciones: ["Viva el bengalí", "Victoria para Bengala", "El país de las lluvias"],
                respuestaCorrecta: 1,
                explicacion: "'Joy Bangla' (জয় বাংলা) es el grito de libertad e independencia que unió al pueblo, significando 'Victoria para Bengala'."
            }
        ]
    }
];
