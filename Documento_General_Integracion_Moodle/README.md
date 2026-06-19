# Documento General de Integración Moodle

## Curso
**NotebookLM como herramienta de apoyo para el estudio universitario**

## Contexto de uso
Curso virtual dirigido a estudiantes universitarios de primeros semestres de la Universidad de Córdoba, Montería, Córdoba, Colombia. Los OVA están pensados para fortalecer hábitos de estudio, lectura crítica, organización de fuentes, preparación académica y uso responsable de inteligencia artificial.

## Alcance de esta entrega
Este documento acompaña siete OVA independientes ya construidos en HTML, CSS y JavaScript puro. Cada carpeta conserva su propuesta de diseño instruccional y contiene archivos listos para revisión local e integración en Moodle Cloud.

## Tabla resumen de los OVA

| OVA | Sección del curso | Objetivo | Actividad interactiva | Evidencia del estudiante | Integración sugerida en Moodle |
|---|---|---|---|---|---|
| OVA 1. Bienvenida al curso | Presentación del curso | Reconocer hábitos de estudio y utilidad del curso | Diagnóstico inicial de hábitos | Captura del diagnóstico y compromiso de mejora | Recurso inicial + foro o tarea breve |
| OVA 2. Metodología de trabajo | Metodología de trabajo | Comprender la ruta de aprendizaje y evidencias | Mapa o línea de progreso | Captura de ruta completada y reflexión | Página/recurso de metodología + foro de dudas |
| OVA 3. Introducción a NotebookLM | Sesión 1 | Reconocer creación de cuaderno y organización de fuentes | Ordenamiento de pasos tipo simulador | Captura del cuaderno o simulador y nombre de fuente | Recurso de sesión + tarea de captura |
| OVA 4. Lectura activa y comprensión | Sesión 2 | Formular mejores preguntas para comprender textos | Clasificación de preguntas académicas | Captura de clasificación y tres preguntas propias | Recurso de sesión + foro/tarea de preguntas |
| OVA 5. Recursos de estudio | Sesión 3 | Elegir estrategia de estudio según necesidad académica | Constructor de estrategia de estudio | Captura de estrategia y recurso breve | Recurso de sesión + tarea de producto de estudio |
| OVA 6. Actividad final y cierre | Actividad final | Validar evidencia final y reflexión ética | Lista de verificación con avance | Entrega final con seis componentes | Recurso previo a tarea final + rúbrica |
| OVA 7. Propuesta de valor | Propuesta de valor | Reconocer valor académico del curso | Tarjetas interactivas de valor | Captura de tarjetas y reflexión breve | Cierre del curso o apoyo para exposición |

## Orden sugerido de publicación en Moodle

1. **OVA_1_Bienvenida_al_curso**  
   Publicar en la sección inicial del curso como actividad diagnóstica.

2. **OVA_2_Metodologia_de_trabajo**  
   Publicar después de la bienvenida para explicar la ruta de trabajo.

3. **OVA_3_Introduccion_a_NotebookLM**  
   Publicar como recurso central de la Sesión 1.

4. **OVA_4_Lectura_activa_y_comprension**  
   Publicar como recurso central de la Sesión 2.

5. **OVA_5_Recursos_de_estudio**  
   Publicar como recurso central de la Sesión 3.

6. **OVA_6_Actividad_final_y_cierre**  
   Publicar antes de la tarea final como guía de verificación.

7. **OVA_7_Propuesta_de_valor**  
   Publicar como cierre motivacional o como apoyo para la presentación del curso.

## Instrucciones para enlazar o cargar cada OVA en Moodle Cloud

Cada OVA tiene una carpeta independiente con:

- `index.html`
- `styles.css`
- `script.js`
- `README.md`

Además, los encabezados de los siete OVA usan el logo CINTIA aportado por el usuario desde `references/cintia-logo.webp`. Para que el logo cargue correctamente, conservar la carpeta `references` en el mismo nivel que las carpetas OVA al subir o publicar el paquete.

Opciones de integración:

### Opción 1. Subir como archivo HTML
1. Comprimir la carpeta del OVA en formato `.zip` si Moodle lo requiere.
2. Ingresar al curso en Moodle Cloud con permisos de edición.
3. Activar edición.
4. Agregar un recurso tipo **Archivo**.
5. Subir los archivos del OVA o el paquete comprimido.
6. Configurar `index.html` como archivo principal si la plataforma lo permite.
7. Probar visualización en computador y celular.

### Opción 2. Enlazar desde un repositorio o servidor institucional
1. Publicar cada carpeta OVA en un espacio web accesible.
2. Copiar el enlace directo al `index.html` de cada OVA.
3. En Moodle, agregar un recurso tipo **URL**.
4. Pegar el enlace correspondiente.
5. Configurar apertura en la misma ventana o ventana nueva según preferencia docente.

### Opción 3. Embebido en página Moodle
1. Crear una actividad tipo **Página**.
2. Insertar un bloque de contenido con enlace o iframe, si la configuración institucional lo permite.
3. Añadir debajo la instrucción de evidencia que el estudiante debe entregar.

## Recomendaciones para tomar capturas de pantalla

Para documentar el entregable o solicitar evidencia al estudiante:

1. Abrir el OVA en el navegador.
2. Interactuar con la actividad hasta completar el estado esperado.
3. Tomar captura de pantalla:
   - En Windows: `Win + Shift + S`.
   - En macOS: `Cmd + Shift + 4`.
   - En celular: combinación de botones del dispositivo.
4. Verificar que la captura muestre:
   - Título del OVA.
   - Actividad completada.
   - Resultado, retroalimentación o barra de avance.
5. Guardar la imagen con nombre claro, por ejemplo: `OVA1_diagnostico_habitos.png`.

## Orientaciones para armar el PDF de evidencias del entregable

Estructura sugerida del PDF:

1. Portada con nombre del curso y datos del docente/equipo.
2. Breve descripción del propósito del curso.
3. Tabla resumen de los siete OVA.
4. Una sección por cada OVA:
   - Nombre del OVA.
   - Objetivo.
   - Captura de pantalla.
   - Actividad interactiva.
   - Evidencia esperada.
   - Forma de integración en Moodle.
5. Cierre con reflexión pedagógica sobre el uso responsable de NotebookLM.

## Recomendación para presentar los OVA en una exposición de 3 a 5 minutos

### Minuto 0:00 - 0:45
Presentar el problema educativo: estudiantes de primeros semestres necesitan fortalecer lectura académica, organización de información y autonomía de estudio.

### Minuto 0:45 - 1:30
Explicar que el curso usa NotebookLM como apoyo, no como sustituto de lectura crítica ni producción intelectual propia.

### Minuto 1:30 - 3:30
Mostrar rápidamente la ruta de siete OVA:

- Bienvenida y diagnóstico.
- Metodología.
- Creación de cuaderno.
- Lectura activa.
- Recursos de estudio.
- Evidencia final.
- Propuesta de valor.

### Minuto 3:30 - 4:30
Destacar dos interacciones clave: diagnóstico inicial y checklist final, o simulador de cuaderno y constructor de estrategia.

### Minuto 4:30 - 5:00
Cerrar con la idea central: el curso fortalece competencias universitarias mediante uso ético, crítico y organizado de inteligencia artificial.

## Criterios instruccionales comunes para los siete OVA

- Lenguaje académico, claro y cercano.
- Contexto universitario pertinente para estudiantes de primeros semestres en Montería.
- Diseño sobrio, moderno y responsive en la fase de desarrollo.
- Actividades breves con retroalimentación inmediata.
- Evidencias simples de capturar o entregar en Moodle.
- Reiteración del principio ético: NotebookLM apoya, pero no reemplaza la lectura crítica ni la producción propia.
- Desarrollo de contenido suficiente en cada OVA: introducción contextualizada, explicación paso a paso, ejemplos universitarios, errores frecuentes, actividad interactiva, reflexión, mini evaluación y evidencia.
- Mini evaluación de mínimo cinco preguntas por OVA, preferiblemente con respuesta esperada y retroalimentación inmediata.

## Estándar de ampliación aplicado
A partir de la revisión, cada OVA debe evitar quedar como una simple ficha informativa. La versión instruccional ampliada debe permitir que el docente comprenda qué se enseña, cómo interactúa el estudiante, qué evidencia produce y cómo se verifica el aprendizaje. Para la futura fase HTML/CSS/JS, cada mini evaluación debe implementarse con al menos cinco preguntas, estados de respuesta, retroalimentación y resultado final.

## Próximo paso
Revisar y aprobar las siete propuestas ampliadas. Una vez aprobadas, se generarán las carpetas finales de cada OVA con `index.html`, `styles.css`, `script.js` y `README.md`, manteniendo los documentos instruccionales como referencia editable.



## Actualización pedagógica: presentación + juego evaluable

A partir de la revisión docente, cada OVA separa claramente dos momentos: primero una **presentación interactiva 3D** con contenido amplio y legible; después una **actividad evaluable** ubicada debajo de la presentación. La actividad no aparece mezclada con las diapositivas para que el estudiante entienda primero qué debe aprender y luego qué debe practicar.

### Criterios de evaluación sugeridos para Moodle

- **Recorrido de contenido:** el estudiante debe navegar la presentación y reconocer ideas clave antes de jugar.
- **Relación de conceptos:** el juego evalúa parejas correctas entre conceptos académicos y significados aplicados.
- **Reflexión breve:** la respuesta escrita debe explicar cómo aplicará lo aprendido en una lectura, parcial, exposición o trabajo.
- **Resultado copiable:** el sistema entrega puntaje, retroalimentación y texto de evidencia para pegar o adjuntar en Moodle.

### Uso en el aula virtual

El docente puede solicitar como entrega una captura del resultado del juego, la reflexión escrita y el texto de evidencia generado. Así la actividad queda evaluable sin depender de preguntas memorísticas ni de un banco aleatorio.


## Actualización: formato presentación interactiva 3D

Los siete OVA ahora se muestran como presentaciones interactivas 3D sobrias y legibles. Este formato prioriza el contenido mediante una diapositiva activa completamente visible, sin transparencias laterales, y deja la evaluación como un juego claro de relacionar conceptos ubicado debajo de la presentación.

Para Moodle Cloud se debe conservar esta estructura al subir o comprimir el paquete:

- cada carpeta `OVA_*` con su `index.html`, `styles.css`, `script.js` y `README.md`;
- la carpeta `references/` con `cintia-logo.webp`;
- la carpeta `shared/` con `ova-3d.css` y `ova-3d.js`.

La evidencia evaluable de cada OVA se obtiene desde el panel lateral de la presentación: parejas correctas, diapositivas visitadas, reflexión escrita y resultado copiable para Moodle.


## Actualización: actividades variadas por OVA

Para evitar repetición, el motor compartido ahora presenta un juego distinto según el OVA:

- OVA 1: reto de preguntas con tiempo para diagnosticar decisiones iniciales.
- OVA 2: ordenamiento de la ruta de estudio.
- OVA 3: sopa de letras con vocabulario clave del cuaderno académico.
- OVA 4: clasificación de preguntas de lectura activa.
- OVA 5: relacionar recurso de estudio y uso académico.
- OVA 6: checklist inspector de evidencias válidas.
- OVA 7: escenarios de transferencia a otras asignaturas.

En todos los casos la actividad queda después de la presentación y del avance, con puntaje, bitácora breve y evidencia copiable para Moodle.
