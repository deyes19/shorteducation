---
version: alpha
name: Sistema OVA NotebookLM Córdoba
---

## Overview
Sistema base para siete Objetos Virtuales de Aprendizaje sobre NotebookLM como herramienta de apoyo al estudio universitario. La propuesta visual posterior debe ser moderna, sobria, universitaria, accesible y apta para Moodle Cloud.

## colors
- `background`: marfil muy claro para lectura prolongada.
- `surface`: blanco cálido para tarjetas y módulos.
- `surfaceAlt`: verde azulado muy suave para bloques de apoyo.
- `text`: grafito con matiz frío, evitando negro puro.
- `muted`: gris académico para textos secundarios.
- `primary`: verde universitario sobrio, sin asumir identidad oficial.
- `accent`: dorado suave para avances, estados y énfasis.
- `danger`: rojo arcilla para advertencias éticas o verificación.

## typography
- Usar tipografía del sistema para máxima compatibilidad offline.
- Jerarquía clara: título de OVA, subtítulos de sección, cuerpo legible y etiquetas breves.
- Evitar párrafos centrados extensos.
- Mantener tono académico, cercano y directo.

## rounded
- Tarjetas: radio medio.
- Botones: radio medio-alto.
- Etiquetas y chips: radio completo.

## spacing
- Espaciado amplio para lectura en computador.
- Bloques apilados y respirables en celular.
- Ancho máximo de lectura controlado para evitar líneas demasiado largas.

## components
- Encabezado de OVA con sección, título y propósito.
- Tarjetas de contenido con iconografía simple en CSS/SVG local si se requiere.
- Acordeones accesibles.
- Botones con estados hover, active y focus visible.
- Barra de avance o indicador de completado.
- Bloque de reflexión ética destacado.
- Panel de evidencia esperada.
- Bloque “Texto listo para Moodle”.

## interactionPatterns
- Diagnóstico con resultado final.
- Línea de progreso clicable.
- Ordenamiento de pasos con controles accesibles.
- Clasificación de preguntas por categoría.
- Selector de estrategia con respuesta dinámica.
- Checklist con porcentaje de avance.
- Tarjetas expandibles de valor.

## accessibility
- HTML semántico.
- Contraste adecuado.
- Navegación por teclado.
- Botones reales para acciones sin destino.
- Enlaces reales solo para NotebookLM o recursos válidos.
- Interacciones compatibles con celular y sin depender exclusivamente de arrastrar y soltar.

## brand
- Marca gráfica transversal: logo CINTIA aportado por el usuario en `references/cintia-logo.webp`.
- Usar el logo en el encabezado de cada OVA dentro de una cápsula clara, con texto alternativo `Logo CINTIA`.
- Mantener el tratamiento sobrio: no saturar la interfaz con colores del logo; la paleta académica base sigue siendo prioritaria.
- Para publicación en Moodle, conservar la carpeta `references` en el mismo nivel que las carpetas OVA, o copiar el archivo de logo ajustando la ruta relativa.

## technical
- Cada OVA será independiente.
- HTML, CSS y JavaScript puro.
- Sin frameworks ni dependencias externas.
- Funcionamiento offline salvo enlace opcional a NotebookLM.
- No usar logos oficiales de la Universidad de Córdoba salvo autorización posterior; el logo CINTIA sí queda adoptado como marca del paquete.


## implementationStatus
- Siete OVA construidos como carpetas independientes.
- Cada carpeta incluye `index.html`, `styles.css`, `script.js`, `README.md` y la propuesta instruccional.
- OVA 1 actúa como patrón visual con controles EDITMODE: `primaryColor`, `accentColor`, `cardRadius`, `density`.
- Mantener HTML/CSS/JS puro y funcionamiento offline salvo enlaces externos deliberados.



## Patrón actualizado: misión gamificada evaluable

Cada OVA debe incluir una sección `Reto gamificado evaluable` antes del bloque Moodle. Esta sección usa una narrativa de misión, tres rondas de decisión, checklist de evidencia, bitácora escrita y resultado con puntaje e insignia. El objetivo es desplazar la evaluación desde bancos de preguntas o selecciones múltiples superficiales hacia decisiones contextualizadas que permitan valorar criterio académico, verificación de fuentes, planeación y ética.

### Componentes del patrón

- `game-card`: tarjeta destacada con franja de color y fondo suave.
- `mission-form`: formulario evaluable con retroalimentación inmediata.
- `mission-step`: ronda de decisión con alternativas de distinto valor pedagógico.
- `evidence-box`: checklist de evidencia observable para Moodle.
- `mission-result`: resultado con puntaje formativo, barra de avance, estado de insignia y recomendación.

### Regla de evaluación

La misión se considera lograda cuando el estudiante alcanza el puntaje mínimo de decisiones, marca al menos una evidencia real y escribe una bitácora suficientemente desarrollada. Este resultado puede capturarse o copiarse como evidencia dentro de Moodle.


## Patrón actualizado: presentación interactiva 3D

- Los OVA se presentan como una experiencia tipo presentación 3D sobria: una diapositiva activa visible, navegación clara, flechas de teclado, indicador de avance y profundidad visual sin transparencias laterales que afecten lectura.
- El contenido ocupa el centro de la experiencia: cada OVA desarrolla situación universitaria, modelo de aprendizaje, decisiones críticas y cierre de evidencia antes de cualquier actividad evaluable.
- La actividad principal aparece debajo de la presentación y después de una franja de avance: primero diapositiva legible, luego progreso/navegación, y finalmente juego evaluable con instrucciones claras.
- Se mantiene accesibilidad: botones reales, navegación por teclado, contraste, reducción de movimiento y texto alternativo del logo CINTIA.
- Archivos compartidos del patrón: `shared/ova-3d.css` y `shared/ova-3d.js`. Cada OVA conserva su carpeta independiente y carga el patrón sin frameworks.

## Controles EDITMODE vigentes

- `deckDepth`: intensidad de profundidad 3D.
- `slideScale`: escala visual de la diapositiva activa.
- `motionSpeed`: velocidad de transición.
- `panelGlow`: brillo ambiental del escenario 3D.
- `stageRadius`: redondeo del escenario principal.
- `contentSize`: escala de lectura para títulos, párrafos y tarjetas internas.



## Actividades evaluables variadas

- No repetir el mismo juego en todos los OVA: cada actividad debe responder al propósito didáctico del módulo.
- OVA 1 usa reto de preguntas con tiempo para diagnosticar decisiones iniciales de uso responsable.
- OVA 2 usa ordenamiento de ruta para evaluar secuencia metodológica.
- OVA 3 usa sopa de letras para reconocer vocabulario operativo del cuaderno académico.
- OVA 4 usa clasificación de preguntas para fortalecer lectura activa.
- OVA 5 mantiene relacionar conceptos cuando el objetivo sea conectar recurso y uso.
- OVA 6 usa checklist inspector para distinguir evidencias válidas de pistas débiles.
- OVA 7 usa escenarios de transferencia para aplicar el método en nuevas asignaturas.
- Todas las actividades permanecen debajo de la presentación, con instrucciones, puntaje, bitácora y evidencia copiable para Moodle.
