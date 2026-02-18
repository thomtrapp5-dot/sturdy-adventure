import gsap from 'gsap';

function ensureCursorElement() {
  let root = document.querySelector('.custom-cursor');
  if (root) {
    return root;
  }

  root = document.createElement('div');
  root.className = 'custom-cursor';
  root.innerHTML = '<span class="cursor-core"></span>';
  document.body.appendChild(root);
  return root;
}

/**
 * Circular cursor with mechanical click/hover feedback.
 */
export function initCursor() {
  const cursor = ensureCursorElement();
  gsap.set(cursor, { xPercent: -50, yPercent: -50 });

  const setX = gsap.quickTo(cursor, 'x', { duration: 0.015, ease: 'power2.out' });
  const setY = gsap.quickTo(cursor, 'y', { duration: 0.015, ease: 'power2.out' });

  window.addEventListener('pointermove', (event) => {
    cursor.classList.add('visible');
    setX(event.clientX);
    setY(event.clientY);
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    cursor.classList.remove('visible');
  });

  window.addEventListener('mousedown', () => {
    cursor.classList.add('pressed');
  });

  window.addEventListener('mouseup', () => {
    cursor.classList.remove('pressed');
  });

  document.addEventListener('mouseover', (event) => {
    if (event.target.closest('[data-interactive="true"]')) {
      cursor.classList.add('is-hovering');
    }
  });

  document.addEventListener('mouseout', (event) => {
    if (!event.relatedTarget || !event.relatedTarget.closest('[data-interactive="true"]')) {
      cursor.classList.remove('is-hovering');
    }
  });
}
