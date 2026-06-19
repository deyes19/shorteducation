---
schemaVersion: 1
scope: workspace
updatedAt: "2026-06-19T16:39:59.664Z"
workspaceName: "Mi moodle TIC 1"
---

# Project Memory

## Project Overview
- Proyecto para diseñar y construir siete Objetos Virtuales de Aprendizaje —OVA— sobre “NotebookLM como herramienta de apoyo para el estudio universitario”.
- Dirigido a estudiantes universitarios de primeros semestres de la Universidad de Córdoba, Montería, Córdoba, Colombia.
- El curso busca fortalecer lectura académica, organización de fuentes, comprensión de textos, generación de recursos de estudio y reflexión ética sobre el uso de inteligencia artificial.
- La entrega final debe integrarse en Moodle Cloud mediante enlaces, archivos HTML embebibles o paquetes descargables.

## Current State
- La propuesta instruccional ampliada fue aprobada por el usuario.
- Ya se construyeron los siete OVA en carpetas independientes, cada uno con `index.html`, `styles.css`, `script.js` y `README.md`.
- Cada OVA incluye contenido desarrollado, actividad interactiva, reflexión, evidencia y mini evaluación de mínimo cinco preguntas con retroalimentación.
- Se integró el logo CINTIA proporcionado por el usuario como marca transversal en los encabezados de los siete OVA.
- Se actualizaron los estilos CSS de los siete OVA para que el logo se vea como marca formal dentro del encabezado.
- Se actualizó `Documento_General_Integracion_Moodle/README.md` para reflejar la entrega técnica construida y la necesidad de conservar el archivo del logo al publicar.
- `DESIGN.md` existe y sigue siendo la fuente autorizada del sistema visual; fue actualizado con la decisión de uso del logo CINTIA.
- La previsualización/verificación del host falló inicialmente por una dependencia interna (`ms`), pero la verificación final sobre el documento general reportó OK.

## Artifacts
- `OVA_1_Bienvenida_al_curso/`: OVA técnico de bienvenida, diagnóstico inicial y sentido del curso; incluye HTML/CSS/JS/README y propuesta instruccional.
- `OVA_2_Metodologia_de_trabajo/`: OVA técnico sobre ruta de trabajo en Moodle, dinámica de estudio, evidencias y acompañamiento.
- `OVA_3_Introduccion_a_NotebookLM/`: OVA técnico sobre acceso inicial, creación de cuaderno académico y organización de fuentes en NotebookLM.
- `OVA_4_Lectura_activa_y_comprension/`: OVA técnico sobre lectura activa, formulación de preguntas y comprensión de textos académicos.
- `OVA_5_Recursos_de_estudio/`: OVA técnico sobre construcción de recursos de estudio para parciales, exposiciones y trabajos.
- `OVA_6_Actividad_final_y_cierre/`: OVA técnico de evidencia final, lista de verificación y cierre reflexivo.
- `OVA_7_Propuesta_de_valor/`: OVA técnico sobre valor diferencial del curso y uso responsable de NotebookLM.
- `Documento_General_Integracion_Moodle/README.md`: guía general de integración, orden sugerido, instrucciones Moodle, estándar de contenido/evaluación y nota sobre conservar el logo.
- `references/cintia-logo.webp`: logo CINTIA aportado por el usuario e integrado en los siete OVA.
- `DESIGN.md`: baton de diseño y fuente autorizada del sistema visual; no copiar tablas completas aquí.

## Design Direction
- Estilo moderno, sobrio, universitario, profesional y accesible.
- Lenguaje académico, claro y cercano.
- Diseño responsive pensado para Moodle Cloud, usable en computador y celular.
- Interacciones breves y prácticas: diagnóstico, línea de progreso, ordenamiento de pasos, clasificación de preguntas, constructor de estrategia, checklist y tarjetas de valor.
- Uso de tarjetas, botones, acordeones, barra de avance y retroalimentación inmediata.
- La identidad visual ahora incorpora el logo CINTIA como marca transversal del paquete, manteniendo el criterio institucional no oficial para el resto del diseño.
- Enfoque ético: NotebookLM como apoyo al estudio, no como reemplazo de lectura crítica, criterio académico ni producción intelectual propia.

## User Feedback
- El usuario pidió inicialmente no generar código hasta aprobar la propuesta instruccional.
- Luego aprobó la propuesta y solicitó comenzar la construcción de cada OVA.
- El usuario indicó que el contenido inicial estaba muy corto y pidió más profundidad en todos los OVA.
- El usuario pidió que cada mini evaluación tuviera al menos cinco preguntas.
- El usuario proporcionó el logo y dijo: “ese es el logo”, por lo que se integró el archivo `cintia-logo.webp`.
- El usuario prefiere entrega organizada en carpetas independientes y no en un único archivo general.

## Decisions
- Cada OVA se mantiene como paquete independiente.
- Cada OVA contiene `index.html`, `styles.css`, `script.js` y `README.md`.
- Cada OVA incluye propósito, resultado de aprendizaje, contenido, actividad interactiva, reflexión, mini evaluación, evidencia esperada e integración en Moodle.
- Cada mini evaluación tiene mínimo cinco preguntas con retroalimentación.
- Se usa HTML, CSS y JavaScript puro, sin frameworks ni dependencias externas.
- Los OVA funcionan sin dependencia de internet, salvo enlaces externos hacia NotebookLM.
- Se mantiene `Documento_General_Integracion_Moodle` como guía general.
- Se integró el logo CINTIA en los encabezados de los siete OVA; debe conservarse `references/cintia-logo.webp` al empaquetar o publicar.
- No se usan logos oficiales de la Universidad de Córdoba salvo indicación posterior.

## Open Questions
- Falta confirmar si la entrega final será en ZIP o como carpetas listas para subir.
- Falta confirmar si cada OVA requiere un documento editable adicional además del README y los archivos web.
- Falta revisión visual completa en navegador local si el entorno del usuario lo permite.
- Falta confirmar el método exacto de integración en Moodle: enlace, HTML embebible, recurso descargable o paquete comprimido.

## Next Steps
- Revisar localmente cada `index.html` en navegador para validar visual, logo e interacciones.
- Confirmar con el usuario si desea empaquetado ZIP.
- Si se publica en Moodle, asegurar que la carpeta `references/` viaje junto con los OVA para que cargue el logo CINTIA.
- Ajustar tono, extensión, colores o detalles visuales si el usuario solicita cambios.
- Completar instrucciones finales según el método Moodle elegido.

## Promotion Candidates For DESIGN.md
- Logo CINTIA como marca gráfica transversal en encabezados de todos los OVA.
- Estilo visual sobrio, universitario, moderno y accesible.
- Navegación simple con tarjetas, botones, acordeones, barra de avance y retroalimentación inmediata.
- Componentes recurrentes: encabezado del OVA, bloque de propósito, resultado de aprendizaje, desarrollo conceptual, actividad interactiva, reflexión, mini evaluación de cinco preguntas y evidencia.
- Mensaje transversal: uso responsable de IA y centralidad del criterio académico del estudiante.

## Recent History
- 2026-06-19: Se creó el proyecto “Propuesta OVA NotebookLM”.
- 2026-06-19: Se generaron siete carpetas con propuestas de diseño instruccional, una por OVA.
- 2026-06-19: Se creó `Documento_General_Integracion_Moodle/README.md`.
- 2026-06-19: Se creó y actualizó `DESIGN.md` como baton visual.
- 2026-06-19: El usuario pidió ampliar contenido y mini evaluaciones de mínimo cinco preguntas.
- 2026-06-19: Se ampliaron las propuestas instruccionales y se actualizó el documento general.
- 2026-06-19: El usuario aprobó la propuesta y solicitó construir los OVA.
- 2026-06-19: Se construyeron los siete OVA con HTML/CSS/JS/README en carpetas independientes.
- 2026-06-19: El usuario proporcionó el logo CINTIA; se integró en los encabezados de los siete OVA y se actualizó la guía Moodle y `DESIGN.md`.