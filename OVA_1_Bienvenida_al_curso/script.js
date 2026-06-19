// Motor local anterior desactivado: OVA 1 ahora usa el motor compartido variado.
if (false) {
document.addEventListener('DOMContentLoaded', () => {
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "primaryColor":"#1f6b52",
  "accentColor":"#d6a642",
  "cardRadius":18,
  "density":1
}/*EDITMODE-END*/;


  const habitForm = document.querySelector('#habitForm');
  const habitResult = document.querySelector('#habitResult');
  if (habitForm && habitResult) {
    habitForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = Array.from(new FormData(habitForm).values()).map(Number);
      if (values.length < 5) {
        habitResult.textContent = 'Responde todos los ítems para recibir tu perfil.';
        return;
      }
      const total = values.reduce((sum, value) => sum + value, 0);
      if (total <= 6) habitResult.textContent = 'Perfil inicial: necesitas construir una rutina básica. Empieza por organizar fuentes y leer orientaciones antes de usar NotebookLM.';
      else if (total <= 11) habitResult.textContent = 'Perfil en desarrollo: ya tienes algunos hábitos. Fortalece la verificación de fuentes y la toma de apuntes propios.';
      else habitResult.textContent = 'Perfil autónomo: cuentas con buenas bases. Usa NotebookLM para profundizar, contrastar y preparar mejores preguntas académicas.';
    });
  }

  const quiz = document.querySelector('#quizForm');
  const quizResult = document.querySelector('#quizResult');
  if (quiz && quizResult) {
    quiz.addEventListener('submit', (event) => {
      event.preventDefault();
      let score = 0;
      const questions = quiz.querySelectorAll('fieldset[data-answer]');
      questions.forEach((fieldset, index) => {
        const selected = fieldset.querySelector(`input[name="q${index + 1}"]:checked`);
        const feedback = fieldset.querySelector('.feedback');
        fieldset.classList.remove('is-correct','is-wrong');
        if (!selected) {
          fieldset.classList.add('is-wrong');
          feedback.textContent = 'Selecciona una opción para recibir retroalimentación.';
          return;
        }
        if (selected.value === fieldset.dataset.answer) {
          score += 1;
          fieldset.classList.add('is-correct');
          feedback.textContent = feedback.dataset.ok;
        } else {
          fieldset.classList.add('is-wrong');
          feedback.textContent = feedback.dataset.bad;
        }
      });
      quizResult.textContent = `Resultado: ${score} de ${questions.length}. ${score >= 4 ? 'Buen avance. Continúa con el siguiente OVA.' : 'Revisa la retroalimentación y vuelve a intentarlo.'}`;
    });
  }

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = document.querySelector(button.dataset.copy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        button.textContent = 'Texto copiado';
      } catch (error) {
        button.textContent = 'Selecciona y copia manualmente';
      }
      setTimeout(() => { button.textContent = 'Copiar texto'; }, 1800);
    });
  });
});


document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.mission-form').forEach(form=>{form.addEventListener('submit',e=>{e.preventDefault();const result=form.parentElement.querySelector('.mission-result');const max=Number(form.dataset.max||12),pass=Number(form.dataset.pass||8),badge=form.dataset.badge||'Insignia de misión';let score=0,answered=0;form.querySelectorAll('.mission-step').forEach(step=>{const selected=step.querySelector('input[type=radio]:checked');step.classList.remove('is-correct','is-wrong');if(selected){answered++;score+=Number(selected.value||0);step.classList.add(Number(selected.value)>=4?'is-correct':'is-wrong')}else{step.classList.add('is-wrong')}});const checks=[...form.querySelectorAll('input[name=evidence]')],done=checks.filter(c=>c.checked).length;const reflection=form.querySelector('textarea');const reflectionOk=reflection&&reflection.value.trim().length>=40;const total=score+done+(reflectionOk?2:0),totalMax=max+checks.length+2;const pct=Math.round((total/totalMax)*100);if(answered<form.querySelectorAll('.mission-step').length){result.innerHTML='<strong class="badge-review">Misión incompleta</strong><p>Responde todas las rondas para recibir retroalimentación.</p>';return}const passed=score>=pass&&done>=1&&reflectionOk;result.innerHTML=`<strong class="${passed?'badge-pass':'badge-review'}">${passed?'🏅 '+badge:'Misión en mejora'}</strong><div class="score-bar" aria-label="Puntaje ${pct}%"><span style="width:${pct}%"></span></div><p>Puntaje formativo: ${total} de ${totalMax}. Decisiones académicas: ${score}/${max}; evidencias marcadas: ${done}/${checks.length}; bitácora: ${reflectionOk?'suficiente':'necesita más detalle'}.</p><p class="mission-tip">${passed?'Puedes subir captura o texto de esta misión como evidencia evaluable en Moodle.':'Ajusta las decisiones de bajo criterio, marca una evidencia real y escribe una bitácora de al menos 40 caracteres.'}</p>`})})});


// Presentación interactiva 3D generada para Moodle
const PRESENTATION_TWEAKS = /*EDITMODE-BEGIN*/{
  "deckDepth":28,
  "slideScale":1,
  "motionSpeed":0.55,
  "panelGlow":0.18
}/*EDITMODE-END*/;

document.addEventListener('DOMContentLoaded',()=>{
  const data={
    1:{code:'OVA 1',title:'Bienvenida al curso',kicker:'Mapa inicial',goal:'Comprender para qué usar NotebookLM en la vida universitaria sin delegar el criterio académico.',layers:['Leer primero: el texto sigue siendo la fuente principal.','Preguntar mejor: NotebookLM ayuda cuando la pregunta es concreta.','Verificar siempre: ninguna respuesta sustituye la revisión de la fuente.'],case:'Estás iniciando semestre, tienes guías, apuntes y lecturas dispersas. Tu reto es convertir ese material en una ruta de estudio con propósito, evidencias y límites éticos.',pairs:[['Fuente','Documento usado como base verificable'],['Pregunta guía','Interrogante que orienta la lectura'],['Criterio','Decisión propia argumentada'],['Evidencia','Producto que demuestra aprendizaje']]},
    2:{code:'OVA 2',title:'Metodología de trabajo',kicker:'Ruta de estudio',goal:'Organizar tiempos, fuentes y evidencias para trabajar cada OVA con autonomía.',layers:['Antes: revisar propósito, tiempo y producto esperado.','Durante: leer, preguntar, contrastar y registrar hallazgos.','Después: entregar evidencia y escribir reflexión breve.'],case:'Tienes una semana con parcial, exposición y lectura. Debes decidir cómo avanzar sin dejar todo a la herramienta ni improvisar la entrega en Moodle.',pairs:[['Cronograma','Distribución realista del tiempo'],['Evidencia','Archivo, captura o texto que se puede valorar'],['Acompañamiento','Momento para pedir orientación'],['Bitácora','Registro breve de decisiones y aprendizajes']]},
    3:{code:'OVA 3',title:'Introducción a NotebookLM',kicker:'Cuaderno académico',goal:'Crear un cuaderno de NotebookLM con fuentes pertinentes, ordenadas y verificables.',layers:['Crear cuaderno: un tema delimitado por asignatura.','Cargar fuentes: documentos reales, legibles y pertinentes.','Consultar: pedir síntesis con citas y volver a la fuente.'],case:'Vas a estudiar para un parcial. Tienes PDF, apuntes y una guía. El desafío es armar un cuaderno que no mezcle temas ni invente respuestas.',pairs:[['Cuaderno','Espacio de trabajo por tema o asignatura'],['Fuente cargada','Material que NotebookLM puede consultar'],['Cita','Pista para volver al fragmento original'],['Alucinación','Respuesta no respaldada por la fuente']]},
    4:{code:'OVA 4',title:'Lectura activa y comprensión',kicker:'Lectura crítica',goal:'Usar NotebookLM para comprender textos académicos, no para saltarse la lectura.',layers:['Explorar: ubicar tesis, conceptos y estructura.','Profundizar: formular preguntas de causa, comparación y aplicación.','Contrastar: revisar si la respuesta coincide con el texto.'],case:'Debes leer un artículo difícil. La meta no es copiar un resumen, sino construir preguntas que te ayuden a explicar el argumento con tus palabras.',pairs:[['Tesis','Idea central que sostiene el texto'],['Inferencia','Conclusión razonada desde pistas del texto'],['Contraste','Comparación entre respuesta y fuente'],['Paráfrasis','Explicación propia sin copiar literalmente']]},
    5:{code:'OVA 5',title:'Recursos de estudio',kicker:'Kit para parcial',goal:'Transformar información en recursos útiles: fichas, mapas, preguntas y guías de repaso.',layers:['Seleccionar: elegir conceptos realmente evaluables.','Convertir: pasar del texto a ficha, mapa o pregunta.','Probar: usar el recurso para explicar o resolver un caso.'],case:'Un grupo prepara exposición y parcial. Necesita un recurso que no sea bonito solamente, sino que permita recordar, explicar y verificar comprensión.',pairs:[['Ficha','Resumen breve con concepto, ejemplo y fuente'],['Mapa conceptual','Relación jerárquica entre ideas'],['Pregunta aplicada','Situación que exige usar un concepto'],['Repaso activo','Recordar antes de mirar la respuesta']]},
    6:{code:'OVA 6',title:'Actividad final y cierre',kicker:'Evidencia integradora',goal:'Consolidar una entrega final que muestre proceso, criterio, verificación y reflexión ética.',layers:['Producto: recurso o análisis construido con fuentes.','Proceso: decisiones registradas en bitácora.','Cierre: reflexión sobre límites y mejoras.'],case:'Debes entregar una evidencia final. El docente necesita ver qué hiciste tú, qué apoyó NotebookLM y cómo verificaste la calidad del resultado.',pairs:[['Producto final','Evidencia académica entregable'],['Proceso','Pasos y decisiones tomadas'],['Verificación','Revisión contra fuentes originales'],['Ética','Uso transparente y responsable de IA']]},
    7:{code:'OVA 7',title:'Propuesta de valor',kicker:'Transferencia',goal:'Reconocer el valor del curso para estudiar mejor en otras asignaturas.',layers:['Autonomía: planear y monitorear el estudio.','Criterio: preguntar, contrastar y decidir.','Transferencia: aplicar el método en nuevos cursos.'],case:'Terminaste el recorrido. Ahora debes explicar cómo esta forma de estudiar puede ayudarte en lectura, parciales, exposiciones y trabajos escritos.',pairs:[['Valor académico','Mejora concreta del aprendizaje'],['Transferencia','Uso en una situación nueva'],['Autonomía','Capacidad de regular el propio estudio'],['Transparencia','Declarar cómo se usó la herramienta']]}
  };
  const path=decodeURIComponent(location.pathname);const found=Object.keys(data).find(n=>path.includes(`OVA_${n}_`))||'1';const ova=data[found];
  if(found!=='1'&&!document.querySelector('link[data-shared-3d]')){const l=document.createElement('link');l.rel='stylesheet';l.href='../OVA_1_Bienvenida_al_curso/styles.css';l.dataset.shared3d='true';document.head.appendChild(l)}
  const logo=document.querySelector('.brand-logo')?.getAttribute('src')||'../references/cintia-logo.webp';
  document.body.classList.add('presentation-mode');
  const slides=[
    {k:'Inicio 3D',h:ova.title,p:ova.goal,points:['Navega con los botones, puntos o flechas del teclado.','Cada tarjeta presenta una idea amplia y una acción concreta.','Al final hay un juego de relacionar evaluable para Moodle.']},
    {k:'Situación universitaria',h:'¿Para qué sirve aquí?',p:ova.case,points:['Parte de una necesidad real de estudio.','Usa NotebookLM como apoyo, no como reemplazo.','Deja evidencia visible de lo aprendido.']},
    {k:'Modelo de aprendizaje',h:'Tres capas de trabajo',p:'El contenido se presenta como una maqueta: primero comprendes, luego practicas y finalmente verificas.',points:ova.layers},
    {k:'Decisión crítica',h:'Lo que sí y lo que no',p:'La herramienta puede resumir, organizar y sugerir preguntas, pero el estudiante debe leer, contrastar y explicar con voz propia.',points:['Sí: pedir preguntas, comparar ideas y ubicar fragmentos.','No: copiar respuestas sin leer ni revisar citas.','Evidencia: captura, bitácora o producto académico breve.']},
    {k:'Juego evaluable',h:'Relaciona conceptos',p:'Selecciona un concepto y luego su significado. Cada pareja correcta suma puntos y genera evidencia exportable.',points:['Puntaje automático.','Retroalimentación inmediata.','Producto claro para entregar en Moodle.']},
    {k:'Cierre',h:'Evidencia final del OVA',p:'Cuando completes el juego y la reflexión, copia tu resultado como constancia de aprendizaje.',points:['Meta mínima: 4 parejas correctas.','Reflexión: al menos 60 caracteres.','Resultado: puntaje + compromiso académico.']}
  ];
  const app=document.createElement('main');app.className='ova-3d';app.id='contenido';app.innerHTML=`<div class="deck-topbar"><div class="deck-brand"><img src="${logo}" alt="Logo CINTIA"><div><div>${ova.code}</div><span class="mini-note">Presentación interactiva 3D · NotebookLM</span></div></div><span class="deck-chip">${ova.kicker}</span></div><section class="deck-shell" aria-label="Presentación 3D"><div class="deck-stage" aria-live="polite">${slides.map((s,i)=>`<article class="slide3d" data-slide="${i}" tabindex="0"><div class="slide-copy"><p class="slide-kicker">${s.k}</p><h${i===0?'1':'2'}>${s.h}</h${i===0?'1':'2'}><p>${s.p}</p><ul class="slide-points">${s.points.map(x=>`<li>${x}</li>`).join('')}</ul></div><aside class="model-card" aria-label="Maqueta 3D del aprendizaje">${(i===2?ova.layers:s.points).slice(0,4).map(x=>`<span class="layer">${x}</span>`).join('')}</aside></article>`).join('')}</div><aside class="deck-side"><div class="progress-panel"><strong>Avance de presentación</strong><div class="progress-track" aria-hidden="true"><div class="progress-fill"></div></div><p class="mini-note"><span id="slideCount">1</span> de ${slides.length}. Usa ← → para navegar.</p><div class="nav-buttons"><button class="deck-button secondary" id="prevSlide" type="button">Anterior</button><button class="deck-button" id="nextSlide" type="button">Siguiente</button></div><div class="deck-dots">${slides.map((_,i)=>`<button class="deck-dot" type="button" aria-label="Ir a diapositiva ${i+1}" data-goto="${i}"></button>`).join('')}</div></div><div class="game-panel"><h2>Juego evaluable: relacionar</h2><p class="mini-note">Elige una tarjeta verde y una dorada. Si corresponden, quedan bloqueadas.</p><div class="match-grid" id="matchGrid"></div><div class="reflection-box"><label for="reflection3d"><strong>Bitácora breve</strong></label><textarea id="reflection3d" placeholder="Escribe qué aprendiste y cómo lo aplicarás en una asignatura..."></textarea></div><button class="deck-button" id="gradeGame" type="button">Calificar juego</button><button class="deck-button secondary" id="copyGame" type="button">Copiar evidencia</button><div class="score-output" id="score3d"></div></div></aside></section>`;
  const skip=document.querySelector('.skip-link');(skip?skip.after(app):document.body.prepend(app));
  let current=0,visited=new Set([0]),selected=null,matched=0,attempts=0,lastEvidence='';
  const cards=ova.pairs.flatMap((p,i)=>[{text:p[0],pair:i,kind:'concept'},{text:p[1],pair:i,kind:'meaning'}]).sort(()=>Math.random()-.5);
  const grid=app.querySelector('#matchGrid');cards.forEach(c=>{const b=document.createElement('button');b.type='button';b.className='match-card';b.dataset.pair=c.pair;b.dataset.kind=c.kind;b.textContent=c.text;grid.appendChild(b)});
  function render(){app.querySelectorAll('.slide3d').forEach((el,i)=>{el.classList.toggle('is-active',i===current);el.classList.toggle('is-prev',i===current-1);el.classList.toggle('is-next',i===current+1)});app.querySelector('.progress-fill').style.width=`${((current+1)/slides.length)*100}%`;app.querySelector('#slideCount').textContent=current+1;app.querySelectorAll('.deck-dot').forEach((d,i)=>d.classList.toggle('is-active',i===current));visited.add(current)}
  app.querySelector('#prevSlide').onclick=()=>{current=Math.max(0,current-1);render()};app.querySelector('#nextSlide').onclick=()=>{current=Math.min(slides.length-1,current+1);render()};app.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>{current=Number(b.dataset.goto);render()});document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){current=Math.min(slides.length-1,current+1);render()}if(e.key==='ArrowLeft'){current=Math.max(0,current-1);render()}});render();
  grid.addEventListener('click',e=>{const btn=e.target.closest('.match-card');if(!btn||btn.classList.contains('is-matched'))return;if(!selected){selected=btn;btn.classList.add('is-selected');return}if(selected===btn){selected.classList.remove('is-selected');selected=null;return}attempts++;const ok=selected.dataset.pair===btn.dataset.pair&&selected.dataset.kind!==btn.dataset.kind;if(ok){selected.classList.add('is-matched');btn.classList.add('is-matched');matched++}else{selected.classList.add('is-error');btn.classList.add('is-error');setTimeout(()=>{selected?.classList.remove('is-error');btn.classList.remove('is-error')},650)}selected.classList.remove('is-selected');selected=null});
  app.querySelector('#gradeGame').onclick=()=>{const reflection=app.querySelector('#reflection3d').value.trim();const reflectionOk=reflection.length>=60;const slidePts=Math.min(2,Math.floor(visited.size/3));const matchPts=matched;const reflectionPts=reflectionOk?2:0;const total=matchPts+slidePts+reflectionPts;lastEvidence=`${ova.code} - ${ova.title}\nPuntaje: ${total}/8\nParejas correctas: ${matched}/4\nDiapositivas visitadas: ${visited.size}/${slides.length}\nReflexión: ${reflection||'Pendiente'}`;app.querySelector('#score3d').innerHTML=`${total>=6?'🏅 Logro alcanzado':'🔁 Sigue practicando'} · Puntaje ${total}/8<br>Parejas: ${matched}/4 · Exploración: ${slidePts}/2 · Reflexión: ${reflectionPts}/2.<br>${reflectionOk?'La bitácora es suficiente para Moodle.':'Amplía la bitácora a mínimo 60 caracteres.'}`};
  app.querySelector('#copyGame').onclick=async()=>{if(!lastEvidence)app.querySelector('#gradeGame').click();try{await navigator.clipboard.writeText(lastEvidence);app.querySelector('#copyGame').textContent='Evidencia copiada'}catch(e){app.querySelector('#copyGame').textContent='Copia manualmente el resultado'}setTimeout(()=>app.querySelector('#copyGame').textContent='Copiar evidencia',1800)};
});
}

// Cargar presentación interactiva 3D compartida
(function(){
  const s=document.createElement('script');
  s.src='../shared/ova-3d.js';
  s.defer=true;
  document.head.appendChild(s);
})();

