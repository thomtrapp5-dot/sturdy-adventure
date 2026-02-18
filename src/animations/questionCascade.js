/**
 * Build question rows for the escalating type-and-strike sequence.
 */
export function initQuestionCascade({ container, questions }) {
  container.innerHTML = '';

  const lines = questions.map((question, idx) => {
    const row = document.createElement('div');
    row.className = `question-line phase-${question.phase}`;
    row.dataset.interactive = 'true';
    row.style.opacity = '0';

    const text = document.createElement('p');
    text.className = 'question-text';
    text.dataset.fullText = question.text;
    text.textContent = '';

    const strike = document.createElement('span');
    strike.className = 'question-strike';

    row.append(text, strike);

    if (question.phase === 'final') {
      row.classList.add('final-line');
    }

    row.style.zIndex = String(200 - idx);
    container.appendChild(row);

    return {
      idx,
      root: row,
      text,
      strike,
      phase: question.phase,
      strikeDelay: question.strikeDelay,
      fullText: question.text,
    };
  });

  return { lines };
}
