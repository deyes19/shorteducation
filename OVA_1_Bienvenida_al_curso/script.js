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
