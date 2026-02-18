const GRID_LAYERS = [
  { spacing: 132, lineWidth: 0.8, alpha: 0.08, xSpeed: 0.032, ySpeed: 0.014, drift: 1.6, tint: '#4c5c72' },
  { spacing: 92, lineWidth: 0.95, alpha: 0.11, xSpeed: 0.048, ySpeed: 0.022, drift: 2.3, tint: '#5f7290' },
  { spacing: 62, lineWidth: 1.08, alpha: 0.14, xSpeed: 0.062, ySpeed: 0.028, drift: 3.2, tint: '#768eae' },
];

function wrapOffset(value, spacing) {
  const wrapped = value % spacing;
  return wrapped < 0 ? wrapped + spacing : wrapped;
}

function drawFlatGrid(ctx, canvas, layer, scrollY, t) {
  const width = canvas.width;
  const height = canvas.height;

  const xOffset = wrapOffset(scrollY * layer.xSpeed + t * layer.drift, layer.spacing);
  const yOffset = wrapOffset(scrollY * layer.ySpeed + t * (layer.drift * 0.18), layer.spacing);

  ctx.save();
  ctx.globalAlpha = layer.alpha;
  ctx.strokeStyle = layer.tint;
  ctx.lineWidth = layer.lineWidth;
  ctx.beginPath();

  for (let x = -layer.spacing + xOffset; x <= width + layer.spacing; x += layer.spacing) {
    ctx.moveTo(x, -20);
    ctx.lineTo(x, height + 20);
  }

  for (let y = -layer.spacing + yOffset; y <= height + layer.spacing; y += layer.spacing) {
    ctx.moveTo(-20, y);
    ctx.lineTo(width + 20, y);
  }

  ctx.stroke();
  ctx.restore();
}

/**
 * Single continuous grid background used by every section.
 */
export function initGlobalParallax() {
  const canvas = document.querySelector('#grid-canvas');
  if (!canvas) {
    return { destroy() {} };
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { destroy() {} };
  }

  let frameId = 0;
  let targetScroll = 0;
  let currentScroll = 0;
  const startMs = performance.now();

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const updateScroll = () => {
    targetScroll = window.scrollY;
  };

  const render = () => {
    const t = (performance.now() - startMs) / 1000;
    currentScroll += (targetScroll - currentScroll) * 0.1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#020305';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    GRID_LAYERS.forEach((layer) => {
      drawFlatGrid(ctx, canvas, layer, currentScroll, t);
    });

    frameId = requestAnimationFrame(render);
  };

  resize();
  updateScroll();
  render();

  window.addEventListener('resize', resize);
  window.addEventListener('scroll', updateScroll, { passive: true });

  return {
    destroy() {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', updateScroll);
    },
  };
}
