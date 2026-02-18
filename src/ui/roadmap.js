const STOP_X = [74, 28, 72, 30, 70, 32, 68];
const START_Y_VH = 18;
const STEP_Y_VH = 58;
const END_PADDING_VH = 18;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function buildPoints(stopsCount) {
  return Array.from({ length: stopsCount }).map((_, idx) => ({
    x: STOP_X[idx] ?? (idx % 2 === 0 ? 72 : 30),
    y: START_Y_VH + idx * STEP_Y_VH,
  }));
}

function buildPath(points) {
  if (points.length < 1) {
    return '';
  }

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const next = points[i];
    const controlY = lerp(prev.y, next.y, 0.5);
    d += ` Q ${prev.x} ${controlY} ${next.x} ${next.y}`;
  }
  return d;
}

function samplePoint(points, progress) {
  if (points.length < 2) {
    return points[0] || { x: 50, y: 0 };
  }

  const scaled = clamp(progress, 0, 1) * (points.length - 1);
  const index = Math.floor(scaled);
  const t = scaled - index;
  const a = points[index];
  const b = points[Math.min(points.length - 1, index + 1)];

  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
  };
}

function createStop(stop, idx, point) {
  const side = point.x <= 50 ? 'left' : 'right';

  const root = document.createElement('article');
  root.className = `roadmap-stop side-${side}`;
  root.dataset.interactive = 'true';
  root.style.left = `${point.x}%`;
  root.style.top = `${point.y}vh`;
  root.style.opacity = '0';

  const marker = document.createElement('span');
  marker.className = 'roadmap-stop-number';
  marker.textContent = String(stop.id).padStart(2, '0');

  const card = document.createElement('div');
  card.className = 'roadmap-card';

  const quote = document.createElement('h3');
  quote.className = 'roadmap-quote';
  quote.textContent = stop.quote;

  const tagline = document.createElement('p');
  tagline.className = 'roadmap-tagline';
  tagline.textContent = stop.tagline;

  const expand = document.createElement('button');
  expand.type = 'button';
  expand.className = 'roadmap-expand';
  expand.dataset.interactive = 'true';
  expand.innerHTML = '<span>+ Expand</span>';

  const detail = document.createElement('p');
  detail.className = 'roadmap-detail';
  detail.textContent = stop.detail;
  detail.dataset.open = 'false';

  expand.addEventListener('click', () => {
    const open = detail.dataset.open === 'true';
    detail.dataset.open = open ? 'false' : 'true';
    expand.innerHTML = open ? '<span>+ Expand</span>' : '<span>− Collapse</span>';
  });

  card.append(quote, tagline, expand, detail);
  root.append(marker, card);
  root.style.zIndex = String(120 - idx);
  return root;
}

/**
 * Vertical zig-zag roadmap canvas with descending camera pan.
 */
export function initRoadmap({ container, stops }) {
  container.innerHTML = '';

  const points = buildPoints(stops.length);
  const totalVh = START_Y_VH + Math.max(0, stops.length - 1) * STEP_Y_VH + END_PADDING_VH;

  const viewport = document.createElement('div');
  viewport.className = 'roadmap-viewport';

  const canvas = document.createElement('div');
  canvas.className = 'roadmap-canvas';
  canvas.style.width = '100%';
  canvas.style.height = `${totalVh}vh`;

  const routeSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  routeSvg.setAttribute('class', 'roadmap-route');
  routeSvg.setAttribute('viewBox', `0 0 100 ${totalVh}`);
  routeSvg.setAttribute('preserveAspectRatio', 'none');

  const basePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  basePath.setAttribute('class', 'roadmap-route-base');

  const progressPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  progressPath.setAttribute('class', 'roadmap-route-progress');

  const d = buildPath(points);
  basePath.setAttribute('d', d);
  progressPath.setAttribute('d', d);

  routeSvg.append(basePath, progressPath);
  canvas.appendChild(routeSvg);

  const stopNodes = stops.map((stop, idx) => {
    const node = createStop(stop, idx, points[idx]);
    canvas.appendChild(node);
    return node;
  });

  viewport.appendChild(canvas);
  container.appendChild(viewport);

  const routeLength = progressPath.getTotalLength();
  progressPath.style.strokeDasharray = `${routeLength}`;
  progressPath.style.strokeDashoffset = `${routeLength}`;

  const updateRouteProgress = (progress) => {
    const clamped = clamp(progress, 0, 1);
    progressPath.style.strokeDashoffset = `${routeLength * (1 - clamped)}`;
  };

  const getTravelDistance = () => {
    const viewportHeight = window.innerHeight || viewport.clientHeight || 0;
    const canvasHeight = viewportHeight * (totalVh / 100);
    return Math.max(0, canvasHeight - viewportHeight);
  };

  const getCameraTransform = (progress) => {
    const clamped = clamp(progress, 0, 1);
    const viewportHeight = window.innerHeight || viewport.clientHeight || 0;
    const viewportWidth = window.innerWidth || viewport.clientWidth || 0;
    const canvasHeight = viewportHeight * (totalVh / 100);
    const travelY = Math.max(0, canvasHeight - viewportHeight);

    const point = samplePoint(points, clamped);
    const pointY = (point.y / totalVh) * canvasHeight;
    const y = clamp(pointY - viewportHeight * 0.38, 0, travelY);
    const x = ((point.x - 50) / 100) * viewportWidth * 0.82;

    return { x, y };
  };

  return {
    viewport,
    canvas,
    stopNodes,
    pathProgressNode: progressPath,
    updateRouteProgress,
    getTravelDistance,
    getCameraTransform,
  };
}
