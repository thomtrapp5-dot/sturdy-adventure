/**
 * Tracks phantom-container viewport state for fixed stage activation.
 */
export function initStageFixed({ phantomEl, stageEl, onStateChange }) {
  const compute = () => {
    if (!phantomEl) {
      return;
    }

    const rect = phantomEl.getBoundingClientRect();
    const inView = rect.top <= 0 && rect.bottom > 0;
    const past = rect.bottom <= 0;

    if (stageEl) {
      stageEl.classList.toggle('stage-fixed', inView && !past);
      stageEl.classList.toggle('stage-past', past);
    }

    onStateChange?.({ inView, past, rect });
  };

  window.addEventListener('scroll', compute, { passive: true });
  window.addEventListener('resize', compute);
  compute();

  return {
    destroy() {
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', compute);
    },
    compute,
  };
}
