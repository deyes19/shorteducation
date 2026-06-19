---
schemaVersion: 1
scope: workspace
updatedAt: "2026-06-19T18:25:07.198Z"
workspaceName: "Mi moodle TIC 1"
---

# Project Memory

## Project Overview
- Proyecto para diseñar y construir siete Objetos Virtuales de Aprendizaje —OVA— sobre “NotebookLM como herramienta de apoyo para el estudio universitario”.
- Dirigido a estudiantes universitarios de primeros semestres de la Universidad de Córdoba, Montería, Córdoba, Colombia.
- El curso busca fortalecer lectura académica, organización de fuentes, comprensión de textos, generación de recursos de estudio y reflexión ética sobre el uso de inteligencia artificial.
- La entrega final debe integrarse en Moodle Cloud mediante enlaces, archivos HTML embebibles o paquetes descargables.

## Current State
- Existen siete OVA en carpetas independientes, cada uno con `index.html`, `styles.css`, `script.js` y `README.md`.
- La propuesta instruccional ampliada fue aprobada y los OVA ya están construidos en HTML/CSS/JS puro.
- Se integró el logo CINTIA proporcionado por el usuario como marca transversal en los encabezados.
- El enfoque actual es modo presentación interactiva 3D, con contenido protagonista y navegación por diapositivas.
- Se eliminó el efecto visual “fantasma/invisible” lateral por problemas graves de legibilidad.
- Se redujo la escala tipográfica para evitar letras demasiado grandes.
- La distribución quedó orientada a: presentación primero, avance debajo de la presentación y actividad evaluable debajo, en bloque separado.
- Tras nueva retroalimentación, se variaron las actividades para que no todos los OVA usen “relacionar”.
- `shared/ova-3d.js` fue reemplazado por un motor compartido con juegos variados por OVA.
- `shared/ova-3d.css` recibió estilos para sopa de letras, preguntas con tiempo, clasificación, ordenamiento, checklist y escenarios.
- `OVA_1_Bienvenida_al_curso` fue corregido para dejar de usar una variante local rara/desactualizada y cargar el motor compartido.
- `DESIGN.md` fue actualizado y sigue siendo la fuente autorizada del sistema visual.
- La previsualización/verificación HTML del host sigue fallando por dependencia interna (`ms`), pero la verificación final de `DESIGN.md` reportó OK.

## Artifacts
- `OVA_1_Bienvenida_al_curso/`: OVA de bienvenida y mapa inicial; ahora usa el motor compartido y actividad tipo reto con tiempo.
- `OVA_2_Metodologia_de_trabajo/`: OVA sobre ruta de trabajo en Moodle; actividad tipo ordenamiento.
- `OVA_3_Introduccion_a_NotebookLM/`: OVA sobre acceso inicial y organización de fuentes; actividad tipo sopa de letras.
- `OVA_4_Lectura_activa_y_comprension/`: OVA sobre lectura activa y comprensión; actividad tipo clasificación.
- `OVA_5_Recursos_de_estudio/`: OVA sobre recursos de estudio; actividad tipo relacionar.
- `OVA_6_Actividad_final_y_cierre/`: OVA de evidencia final y cierre; actividad tipo checklist inspector.
- `OVA_7_Propuesta_de_valor/`: OVA sobre valor diferencial y uso responsable; actividad tipo escenarios.
- `shared/ova-3d.css`: estilos compartidos para presentación 3D legible, avance inferior y juegos variados.
- `shared/ova-3d.js`: motor compartido de navegación, progreso, actividades variadas, puntaje, retroalimentación y evidencia.
- `Documento_General_Integracion_Moodle/README.md`: guía general de integración, orden sugerido, instrucciones Moodle y conservación de dependencias.
- `references/cintia-logo.webp`: logo CINTIA aportado por el usuario e integrado en los OVA.
- `DESIGN.md`: baton de diseño y fuente autorizada del sistema visual; no copiar tablas completas aquí.

## Design Direction
- Estilo moderno, sobrio, universitario, profesional, responsive y accesible.
- El contenido debe sentirse como presentación interactiva 3D sin sacrificar lectura ni claridad.
- La diapositiva activa debe ser visible, limpia y legible, sin paneles fantasma ni efectos laterales que distraigan.
- Tipografía moderada: evitar letras excesivamente grandes o jerarquías desproporcionadas.
- Flujo visual estable: presentación → avance/progreso → actividad evaluable.
- La información debe ocupar mayor protagonismo que la evaluación.
- Las actividades deben ubicarse después de la presentación, debajo, con instrucciones claras, sentido evaluable y buena distribución.
- Variar juegos entre OVA: preguntas con tiempo, ordenamiento, sopa de letras, clasificación, relacionar, checklist y escenarios.
- Lenguaje académico, claro y cercano, contextualizado para estudiantes universitarios de primeros semestres.
- NotebookLM se presenta como apoyo al estudio, no como reemplazo de lectura crítica ni criterio académico.

## User Feedback
- El usuario pidió inicialmente no generar código hasta aprobar la propuesta instruccional.
- Luego aprobó la propuesta y solicitó comenzar la construcción de cada OVA.
- El usuario indicó varias veces que el contenido estaba muy corto y pidió más profundidad.
- El usuario pidió mini evaluaciones de al menos cinco preguntas cuando existan.
- El usuario proporcionó el logo CINTIA y pidió usarlo.
- El usuario prefiere entrega organizada en carpetas independientes.
- El usuario rechazó actividades poco claras, bancos de preguntas o selecciones múltiples innecesarias.
- El usuario pidió actividades más llamativas y evaluables, como sopa de letras o relacionar.
- El usuario pidió contenido tipo presentación interactiva 3D.
- El usuario rechazó el efecto invisible/fantasma lateral por ilegible y de mal diseño.
- El usuario pidió que el avance quede debajo de la presentación y la actividad debajo del avance.
- Retroalimentación más reciente: pidió variar las actividades, no usar siempre relacionar, incluir sopas de letras o retos de preguntas con tiempo, y revisar especialmente el OVA 1 porque se mantenía raro.

## Decisions
- Cada OVA se mantiene como paquete independiente con `index.html`, `styles.css`, `script.js` y `README.md`.
- Se usa HTML, CSS y JavaScript puro, sin frameworks complejos.
- Los OVA funcionan sin dependencia de internet, salvo enlaces externos hacia NotebookLM.
- El patrón principal es presentación interactiva 3D legible con navegación por diapositivas.
- La actividad evaluable va debajo de la presentación y no dentro del escenario 3D.
- Las actividades ahora se diferencian por OVA para evitar repetición y mejorar interés.
- OVA 1 debe usar el motor compartido para no quedar visualmente distinto ni desactualizado.
- Se usan dependencias locales compartidas en `shared/`; deben viajar junto con las carpetas OVA al publicar.
- Se mantiene `Documento_General_Integracion_Moodle` como guía general.
- Se conserva `references/cintia-logo.webp` como marca transversal.
- No se usan logos oficiales de la Universidad de Córdoba salvo indicación posterior.
- `DESIGN.md` es la única fuente autorizada del sistema visual.

## Open Questions
- Falta confirmar si la entrega final será en ZIP o como carpetas listas para subir.
- Falta confirmar si cada OVA requiere un documento editable adicional además del README y los archivos web.
- Falta revisión visual completa en navegador local si el entorno del usuario lo permite.
- Falta confirmar el método exacto de integración en Moodle: enlace, HTML embebible, recurso descargable o paquete comprimido.
- Falta confirmar si el docente desea rúbricas Moodle separadas para calificar los juegos/evidencias.
- Falta validar con el usuario si la nueva variedad de juegos y la corrección del OVA 1 cumplen la expectativa.

## Next Steps
- Revisar localmente cada `index.html` en navegador para validar logo, responsive, legibilidad, presentación 3D, avance, puntajes e interacciones.
- Confirmar con el usuario si la variedad de juegos entre OVA se entiende y se ve profesional.
- Revisar especialmente `OVA_1_Bienvenida_al_curso` en navegador, porque fue migrado al motor compartido.
- Asegurar que `shared/` y `references/` viajen junto con los OVA al publicar en Moodle.
- Si el usuario lo solicita, crear rúbricas o criterios de calificación Moodle para los juegos evaluables.
- Completar instrucciones finales según el método Moodle elegido.

## Promotion Candidates For DESIGN.md
- Flujo visual estable: presentación interactiva 3D primero, avance debajo y actividad evaluable después.
- Regla de legibilidad: tipografía moderada, sin letras sobredimensionadas ni efectos fantasma.
- Actividad evaluable separada en bloque propio con instrucciones claras, tablero, retroalimentación y evidencia.
- Variación de juegos por OVA como patrón estable: tiempo, ordenamiento, sopa, clasificación, relacionar, checklist y escenarios.
- Navegación por diapositivas con contenido amplio, visual y progresivo.
- Logo CINTIA como marca gráfica transversal en encabezados.
- Estilo visual sobrio, universitario, moderno y accesible.
- Mensaje transversal: uso responsable de IA y centralidad del criterio académico del estudiante.

## Recent History
- 2026-06-19: Se creó el proyecto “Propuesta OVA NotebookLM”.
- 2026-06-19: Se generaron siete carpetas con propuestas de diseño instruccional, una por OVA.
- 2026-06-19: Se creó `Documento_General_Integracion_Moodle/README.md`.
- 2026-06-19: Se creó y actualizó `DESIGN.md` como baton visual.
- 2026-06-19: Se construyeron los siete OVA con HTML/CSS/JS/README en carpetas independientes.
- 2026-06-19: El usuario proporcionó el logo CINTIA; se integró en los encabezados de los siete OVA.
- 2026-06-19: El usuario pidió más contenido y actividades más interactivas, gamificadas y evaluables.
- 2026-06-19: Se transformó el enfoque hacia presentación interactiva 3D con juego evaluable de relacionar conceptos.
- 2026-06-19: Se corrigió el modo 3D para quitar efecto invisible lateral y mover la actividad debajo.
- 2026-06-19: Se redujo la escala tipográfica, se reorganizó el flujo en presentación → avance → actividad.
- 2026-06-19: Se variaron las actividades por OVA y se corrigió OVA 1 para usar el motor compartido.