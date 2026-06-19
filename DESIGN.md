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
