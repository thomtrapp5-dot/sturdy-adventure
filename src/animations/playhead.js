import gsap from 'gsap';

const AUTOPLAY_SPEED = 0.026;
const FORWARD_SENSITIVITY = 0.000012;
const BACKWARD_SENSITIVITY = 0.00022;
const MAX_FORWARD_STEP = 0.008;
const MAX_BACKWARD_STEP = 0.06;
const IDLE_THRESHOLD_MS = 260;

/**
 * Playhead controller for fixed-stage autoplay + asymmetric wheel authority.
 */
export function initPlayheadController({ onProgress, onComplete }) {
  let playhead = 0;
  let active = false;
  let completed = false;
  let lastScrollAt = performance.now();
  let lastTickTime = gsap.ticker.time;

  const wheelHandler = (event) => {
    if (!active) {
      return;
    }

    event.preventDefault();
    lastScrollAt = performance.now();

    if (event.deltaY > 0) {
      const step = Math.min(MAX_FORWARD_STEP, event.deltaY * FORWARD_SENSITIVITY);
      playhead = Math.min(1, playhead + Math.max(0, step));
    } else if (event.deltaY < 0) {
      const step = Math.max(-MAX_BACKWARD_STEP, event.deltaY * BACKWARD_SENSITIVITY);
      playhead = Math.max(0, playhead + Math.min(0, step));
      completed = false;
    }
  };

  const tickerHandler = () => {
    const nowTime = gsap.ticker.time;
    const dt = Math.max(0, nowTime - lastTickTime);
    lastTickTime = nowTime;

    if (active) {
      const idleForMs = performance.now() - lastScrollAt;
      if (idleForMs >= IDLE_THRESHOLD_MS && !completed) {
        playhead = Math.min(1, playhead + dt * AUTOPLAY_SPEED);
      }

      onProgress(playhead);

      if (playhead >= 1 && !completed) {
        completed = true;
        onComplete?.();
      }
    }
  };

  window.addEventListener('wheel', wheelHandler, { passive: false });
  gsap.ticker.add(tickerHandler);

  return {
    destroy() {
      window.removeEventListener('wheel', wheelHandler);
      gsap.ticker.remove(tickerHandler);
    },
    setActive(nextActive) {
      active = Boolean(nextActive);
      if (active) {
        lastScrollAt = performance.now();
      }
    },
    reset() {
      playhead = 0;
      completed = false;
      onProgress(playhead);
    },
    setPlayhead(value) {
      playhead = Math.max(0, Math.min(1, Number(value) || 0));
      if (playhead < 1) {
        completed = false;
      }
      onProgress(playhead);
      if (playhead >= 1 && !completed) {
        completed = true;
        onComplete?.();
      }
    },
    getPlayhead() {
      return playhead;
    },
    getIdleMs() {
      return performance.now() - lastScrollAt;
    },
    isCompleted() {
      return completed;
    },
  };
}
