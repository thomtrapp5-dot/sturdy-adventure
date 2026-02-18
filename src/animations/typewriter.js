/**
 * Reversible typewriter renderer driven by a numeric reveal index.
 */
export function createTypewriterTween(timeline, {
  target,
  text,
  position,
  duration,
}) {
  const state = { revealIndex: 0 };

  if (!target) {
    return state;
  }

  target.textContent = '';

  timeline.to(
    state,
    {
      revealIndex: text.length,
      duration,
      ease: `steps(${Math.max(1, text.length)})`,
      onUpdate: () => {
        target.textContent = text.slice(0, Math.round(state.revealIndex));
      },
    },
    position,
  );

  return state;
}

/**
 * Deterministic block-cursor blink during waiting windows.
 */
export function createCursorBlinkTween(timeline, {
  cursor,
  position,
  duration,
  blinkStep = 0.7,
}) {
  if (!cursor || duration <= 0) {
    return;
  }

  const repeats = Math.max(1, Math.floor(duration / blinkStep) - 1);

  timeline.to(
    cursor,
    {
      opacity: 0,
      duration: blinkStep,
      repeat: repeats,
      yoyo: true,
      ease: 'steps(1)',
    },
    position,
  );
}
