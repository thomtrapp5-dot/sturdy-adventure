import gsap from 'gsap';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function createCalendarCell(day, slot) {
  const cell = document.createElement('div');
  cell.className = 'calendar-cell';
  cell.dataset.interactive = 'true';
  cell.dataset.day = String(day);
  cell.dataset.slot = String(slot);

  cell.addEventListener('mouseenter', () => {
    cell.classList.add('cell-hot');
  });

  cell.addEventListener('mouseleave', () => {
    cell.classList.remove('cell-hot');
  });

  return cell;
}

function createEventChip(event, idx) {
  const chip = document.createElement('button');
  chip.className = `calendar-event category-${event.category}`;
  chip.type = 'button';
  chip.dataset.interactive = 'true';
  chip.textContent = event.title;
  chip.style.gridColumn = `${event.dayIndex + 1}`;
  chip.style.gridRow = `${event.timeSlot} / span ${Math.max(1, event.durationSlot)}`;
  chip.style.zIndex = String(20 + idx);

  chip.addEventListener('click', () => {
    gsap.fromTo(
      chip,
      { scale: 1 },
      {
        scale: 0.93,
        duration: 0.07,
        ease: 'steps(2)',
        yoyo: true,
        repeat: 1,
      },
    );
  });

  return chip;
}

/**
 * Create Apple Calendar-inspired white digital panel and pre-render IB events.
 */
export function initCalendarEngine({ container, events }) {
  container.innerHTML = '';

  const panel = document.createElement('section');
  panel.className = 'calendar-panel';
  panel.dataset.interactive = 'true';

  const toolbar = document.createElement('header');
  toolbar.className = 'calendar-toolbar';

  const left = document.createElement('div');
  left.className = 'calendar-toolbar-left';

  const dots = document.createElement('div');
  dots.className = 'calendar-mac-controls';

  ['#ff5f57', '#ffbd2e', '#28c840'].forEach((color) => {
    const dot = document.createElement('span');
    dot.className = 'calendar-dot';
    dot.style.background = color;
    dots.appendChild(dot);
  });

  const title = document.createElement('h3');
  title.className = 'calendar-title';
  title.textContent = 'Calendar';

  left.append(dots, title);

  const right = document.createElement('div');
  right.className = 'calendar-toolbar-right';
  right.innerHTML = '<span>November</span><span>IB Year 2</span>';

  toolbar.append(left, right);

  const days = document.createElement('div');
  days.className = 'calendar-days';
  DAYS.forEach((day) => {
    const el = document.createElement('div');
    el.className = 'calendar-day-label';
    el.textContent = day;
    el.dataset.interactive = 'true';
    days.appendChild(el);
  });

  const grid = document.createElement('div');
  grid.className = 'calendar-grid';

  for (let slot = 1; slot <= 14; slot += 1) {
    for (let day = 0; day < 7; day += 1) {
      grid.appendChild(createCalendarCell(day, slot));
    }
  }

  const eventsLayer = document.createElement('div');
  eventsLayer.className = 'calendar-events-layer';

  const chips = events.map((event, idx) => {
    const chip = createEventChip(event, idx);
    chip.style.opacity = '0';
    chip.style.visibility = 'hidden';
    eventsLayer.appendChild(chip);
    return chip;
  });

  panel.append(toolbar, days, grid, eventsLayer);
  container.appendChild(panel);

  return { panel, eventEls: chips };
}
