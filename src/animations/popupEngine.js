import gsap from 'gsap';

const SKIN_META = {
  managebac: {
    app: 'ManageBac',
    icon: 'MB',
    accent: '#2e7d32',
    title: 'Deadline Escalation',
    action: 'Open Planner',
  },
  revisionvillage: {
    app: 'Revision Village',
    icon: 'RV',
    accent: '#d1ab4b',
    title: 'Exam Pack',
    action: 'Start Drill',
  },
  quizlet: {
    app: 'Quizlet',
    icon: 'Q',
    accent: '#4257b2',
    title: 'Streak Warning',
    action: 'Keep Streak',
  },
  youtube: {
    app: 'YouTube',
    icon: '▶',
    accent: '#ff0000',
    title: 'Recommended Now',
    action: 'Watch',
  },
  forest: {
    app: 'Forest',
    icon: '🌲',
    accent: '#2d5a27',
    title: 'Focus Session',
    action: 'Restart',
  },
  googledocs: {
    app: 'Google Docs',
    icon: '📄',
    accent: '#1a73e8',
    title: 'Sync Conflict',
    action: 'Resolve',
  },
  notion: {
    app: 'Notion',
    icon: 'N',
    accent: '#111111',
    title: 'Workspace Update',
    action: 'Open',
  },
  instagram: {
    app: 'Instagram',
    icon: '◎',
    accent: '#e1306c',
    title: 'New Activity',
    action: 'View Post',
  },
  discord: {
    app: 'Discord',
    icon: '#',
    accent: '#5865f2',
    title: 'Mentions',
    action: 'Reply',
  },
  chatgpt: {
    app: 'ChatGPT',
    icon: '✦',
    accent: '#10a37f',
    title: 'Prompt Suggestion',
    action: 'Generate',
  },
};

const EXTRA_LINES = [
  'Due in 09:00',
  'Priority: High',
  'Requires attention',
  '3 pending actions',
  'Updated just now',
  'Action recommended',
  'Milestone at risk',
  'New event queued',
];

const POPUP_SLOTS = [
  { x: 14, y: 16, r: -3.5 },
  { x: 32, y: 14, r: -2.2 },
  { x: 50, y: 13, r: -1.2 },
  { x: 68, y: 14, r: 1.6 },
  { x: 86, y: 16, r: 2.8 },
  { x: 20, y: 35, r: -2.4 },
  { x: 40, y: 33, r: -1.2 },
  { x: 60, y: 33, r: 1.1 },
  { x: 80, y: 35, r: 2.2 },
  { x: 16, y: 56, r: -2.6 },
  { x: 36, y: 54, r: -1.4 },
  { x: 56, y: 54, r: 1.2 },
  { x: 76, y: 56, r: 2.1 },
  { x: 24, y: 76, r: -1.8 },
  { x: 46, y: 77, r: -0.8 },
  { x: 68, y: 76, r: 1.4 },
];

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function buildExpandedConfigs(configs, targetCount = 22) {
  const random = seededRandom(92117);
  const output = [];

  for (let i = 0; i < targetCount; i += 1) {
    const base = configs[i % configs.length];
    const slot = POPUP_SLOTS[i % POPUP_SLOTS.length];
    const ring = Math.floor(i / POPUP_SLOTS.length);
    const jitter = 2.4 + ring * 1.2;
    const widthScale = 0.88 + random() * 0.28;

    output.push({
      id: `${base.id}-${i}`,
      skin: base.skin,
      body: `${base.body}${ring > 0 ? ` • ${EXTRA_LINES[(i + ring) % EXTRA_LINES.length]}` : ''}`,
      x: clamp(slot.x + (random() - 0.5) * jitter, 6, 94),
      y: clamp(slot.y + ring * 4.8 + (random() - 0.5) * jitter, 8, 90),
      width: Math.round(base.width * widthScale + ring * 6),
      rotation: slot.r + (random() - 0.5) * 2.4,
      driftAngle: base.driftAngle + (random() - 0.5) * 90,
      zBias: ring,
    });
  }

  return output;
}

function createControls() {
  const controls = document.createElement('div');
  controls.className = 'popup-controls';

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'popup-control popup-close';
  close.dataset.interactive = 'true';
  close.setAttribute('aria-label', 'Close popup');

  const min = document.createElement('span');
  min.className = 'popup-control popup-min';

  const max = document.createElement('span');
  max.className = 'popup-control popup-max';

  controls.append(close, min, max);
  return { controls, close };
}

function attachDragBehavior(windowEl, dragHandle) {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let dragX = 0;
  let dragY = 0;

  const move = (event) => {
    if (!dragging) {
      return;
    }
    dragX = event.clientX - startX;
    dragY = event.clientY - startY;
    windowEl.style.setProperty('--drag-x', `${dragX}px`);
    windowEl.style.setProperty('--drag-y', `${dragY}px`);
  };

  const end = (event) => {
    if (!dragging) {
      return;
    }

    dragging = false;
    windowEl.classList.remove('is-dragging');
    windowEl.releasePointerCapture(event.pointerId);

    gsap.to(windowEl, {
      '--drag-x': '0px',
      '--drag-y': '0px',
      duration: 0.22,
      ease: 'steps(6)',
      onComplete: () => {
        dragX = 0;
        dragY = 0;
      },
    });
  };

  dragHandle.addEventListener('pointerdown', (event) => {
    if (event.target.closest('.popup-close')) {
      return;
    }

    dragging = true;
    startX = event.clientX - dragX;
    startY = event.clientY - dragY;
    windowEl.classList.add('is-dragging');
    windowEl.setPointerCapture(event.pointerId);
  });

  windowEl.addEventListener('pointermove', move);
  windowEl.addEventListener('pointerup', end);
  windowEl.addEventListener('pointercancel', end);
}

function createPopupContent(config) {
  const meta = SKIN_META[config.skin];

  const bodyWrap = document.createElement('div');
  bodyWrap.className = 'popup-body';

  const title = document.createElement('h4');
  title.className = 'popup-title';
  title.textContent = meta.title;

  if (config.skin === 'youtube') {
    const thumb = document.createElement('div');
    thumb.className = 'popup-youtube-thumb';

    const play = document.createElement('span');
    play.textContent = '▶';
    thumb.appendChild(play);

    bodyWrap.appendChild(thumb);
  }

  if (config.skin === 'instagram') {
    const instaMeta = document.createElement('div');
    instaMeta.className = 'popup-instagram-meta';

    const avatar = document.createElement('span');
    avatar.className = 'popup-instagram-avatar';

    const handle = document.createElement('span');
    handle.textContent = 'ibmemesdaily';

    instaMeta.append(avatar, handle);
    bodyWrap.appendChild(instaMeta);
  }

  bodyWrap.appendChild(title);

  if (config.skin === 'discord') {
    const row = document.createElement('div');
    row.className = 'popup-discord-row';

    const dot = document.createElement('span');
    dot.className = 'popup-discord-dot';

    const text = document.createElement('p');
    text.className = 'popup-message';
    text.textContent = config.body;

    row.append(dot, text);
    bodyWrap.appendChild(row);
  } else {
    const text = document.createElement('p');
    text.className = 'popup-message';
    text.textContent = config.body;
    bodyWrap.appendChild(text);
  }

  const footer = document.createElement('div');
  footer.className = 'popup-footer';

  const stamp = document.createElement('span');
  stamp.className = 'popup-stamp';
  stamp.textContent = `${6 + (config.id.length % 5)} min ago`;

  const action = document.createElement('button');
  action.className = 'popup-action';
  action.type = 'button';
  action.dataset.interactive = 'true';
  action.textContent = meta.action;

  footer.append(stamp, action);
  bodyWrap.appendChild(footer);

  return bodyWrap;
}

function createPopup(config, index) {
  const meta = SKIN_META[config.skin];

  const shell = document.createElement('div');
  shell.className = 'popup-shell';
  shell.dataset.popupId = String(config.id);
  shell.style.left = `${config.x}%`;
  shell.style.top = `${config.y}%`;
  shell.style.width = `${config.width}px`;
  shell.style.transform = `translate(-50%, -50%) rotate(${config.rotation}deg)`;
  shell.style.zIndex = String(3000 + index + (config.zBias || 0) * 20);
  shell.style.opacity = '0';
  shell.style.visibility = 'hidden';
  shell.style.pointerEvents = 'none';

  const centerOffset = config.x - 50;
  const directionX = centerOffset >= 0 ? 1 : -1;
  shell.dataset.floatX = String(directionX * (300 + Math.abs(centerOffset) * 7.4));
  shell.dataset.floatY = String(-980 - Math.abs(centerOffset) * 3.4);
  shell.dataset.floatR = String(directionX * (12 + Math.abs(centerOffset) * 0.22));

  const popup = document.createElement('article');
  popup.className = `popup-window popup-skin-${config.skin}`;
  popup.dataset.interactive = 'true';

  const chrome = document.createElement('header');
  chrome.className = 'popup-chrome';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'popup-brand';

  const icon = document.createElement('span');
  icon.className = 'popup-brand-icon';
  icon.textContent = meta.icon;

  const titleText = document.createElement('span');
  titleText.textContent = meta.app;

  titleWrap.append(icon, titleText);

  const { controls, close } = createControls();
  chrome.append(titleWrap, controls);

  const body = createPopupContent(config);

  popup.append(chrome, body);
  shell.appendChild(popup);

  close.addEventListener('click', () => {
    shell.classList.add('manual-closed');
    shell.style.pointerEvents = 'none';
  });

  attachDragBehavior(popup, chrome);

  return shell;
}

export function initPopupEngine({ container, configs }) {
  container.innerHTML = '';

  const expandedConfigs = buildExpandedConfigs(configs, 22);
  const popups = expandedConfigs.map((config, index) => {
    const popup = createPopup(config, index);
    container.appendChild(popup);
    return popup;
  });

  return { popups };
}
