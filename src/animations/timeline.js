import gsap from 'gsap';
import { createTypewriterTween, createCursorBlinkTween } from './typewriter';
import { initPopupEngine } from './popupEngine';
import { initCalendarEngine } from './calendarEngine';
import { initQuestionCascade } from './questionCascade';

function phaseSettings(phase) {
  if (phase === 'readable') {
    return { step: 1.6, charFactor: 0.038, minDur: 1.2 };
  }
  if (phase === 'fast') {
    return { step: 0.95, charFactor: 0.026, minDur: 0.72 };
  }
  if (phase === 'burst') {
    return { step: 0.48, charFactor: 0.015, minDur: 0.28 };
  }
  return { step: 1.5, charFactor: 0.032, minDur: 1.2 };
}

function placeQuestionRows(lines) {
  let y = 0;

  lines.forEach((line) => {
    let spacing = 56;
    if (line.phase === 'fast') {
      spacing = 44;
    }
    if (line.phase === 'burst') {
      spacing = 34;
    }
    if (line.phase === 'final') {
      spacing = 72;
    }

    if (line.phase !== 'final') {
      line.root.style.top = `${y}px`;
    }

    y += spacing;
  });
}

/**
 * Build deterministic stage timeline. Progress is externally controlled (0..1).
 */
export function buildMasterTimeline({
  stage,
  popupConfigs,
  calendarEvents,
  questions,
  prompts,
}) {
  const typewriterLayer = stage.querySelector('#typewriterLayer');
  const popupLayer = stage.querySelector('#popupLayer');
  const calendarLayer = stage.querySelector('#calendarLayer');
  const questionsLayer = stage.querySelector('#questionsLayer');
  const stageCta = stage.querySelector('#stageCta');

  const promptOne = stage.querySelector('#typePromptOne');
  const promptOneText = stage.querySelector('#typePromptOneText');
  const promptOneCursor = stage.querySelector('#typePromptOneCursor');

  const promptTwo = stage.querySelector('#typePromptTwo');
  const promptTwoText = stage.querySelector('#typePromptTwoText');
  const promptTwoCursor = stage.querySelector('#typePromptTwoCursor');

  const calendarShell = stage.querySelector('#calendar-shell');
  const questionList = stage.querySelector('#question-list');

  const { popups } = initPopupEngine({
    container: popupLayer,
    configs: popupConfigs,
  });

  const { panel: calendarPanel, eventEls } = initCalendarEngine({
    container: calendarShell,
    events: calendarEvents,
  });

  const { lines } = initQuestionCascade({
    container: questionList,
    questions,
  });
  const nonFinalLines = lines.filter((line) => line.phase !== 'final');
  const finalLine = lines.find((line) => line.phase === 'final');
  const stagedLines = [...nonFinalLines.slice(0, 12), ...(finalLine ? [finalLine] : [])];

  placeQuestionRows(lines);

  promptOneText.textContent = '';
  promptTwoText.textContent = '';

  gsap.set(typewriterLayer, { autoAlpha: 1 });
  gsap.set([calendarLayer, questionsLayer], { autoAlpha: 0 });
  gsap.set(stageCta, { autoAlpha: 0, y: 24 });

  gsap.set(promptOne, { autoAlpha: 1 });
  gsap.set(promptTwo, { autoAlpha: 0 });
  gsap.set([promptOneCursor, promptTwoCursor], { opacity: 0 });

  gsap.set(popups, {
    autoAlpha: 0,
    scale: 0.82,
    y: 48,
    x: 0,
    transformOrigin: '50% 50%',
  });

  gsap.set(calendarPanel, {
    autoAlpha: 0,
    y: 105,
    scale: 0.9,
    rotate: -3,
    transformOrigin: '50% 50%',
  });

  gsap.set(eventEls, {
    autoAlpha: 0,
    scale: 0.88,
    y: 12,
    transformOrigin: '50% 50%',
  });

  gsap.set(lines.map((line) => line.root), {
    autoAlpha: 0,
    y: 16,
    filter: 'blur(0px)',
  });

  gsap.set(lines.map((line) => line.strike), {
    scaleX: 0,
    transformOrigin: 'left center',
  });

  const master = gsap.timeline({ paused: true, defaults: { ease: 'none' } });

  master.add('prompt1');
  master.to(promptOneCursor, { opacity: 1, duration: 0.01 }, 'prompt1');
  createTypewriterTween(master, {
    target: promptOneText,
    text: prompts.distraction,
    position: 'prompt1+=0.08',
    duration: 5.8,
  });
  createCursorBlinkTween(master, {
    cursor: promptOneCursor,
    position: 'prompt1+=6.1',
    duration: 1.2,
    blinkStep: 0.6,
  });
  master.to(promptOneCursor, { opacity: 0, duration: 0.12 }, 'prompt1+=7.25');

  master.to(popupLayer, { autoAlpha: 1, duration: 0.02 }, 'prompt1+=6.95');
  master.add('popupBuild', 'prompt1+=7.1');

  popups.forEach((popup, idx) => {
    master.to(
      popup,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.36,
        ease: 'power2.out',
        onStart: () => {
          popup.style.pointerEvents = 'auto';
          popup.style.visibility = 'visible';
          popup.classList.remove('manual-closed');
        },
        onReverseComplete: () => {
          popup.style.pointerEvents = 'none';
        },
      },
      `popupBuild+=${(idx * 0.24).toFixed(3)}`,
    );
  });

  master.to(promptOne, { autoAlpha: 0, duration: 0.55 }, 'popupBuild+=0.6');
  master.to({}, { duration: 1.4 }, `popupBuild+=${(popups.length * 0.24 + 0.4).toFixed(3)}`);

  master.add('popupExit', `popupBuild+=${(popups.length * 0.24 + 1.9).toFixed(3)}`);
  popups.forEach((popup, idx) => {
    master.to(
      popup,
      {
        x: `+=${popup.dataset.floatX}`,
        y: `+=${popup.dataset.floatY}`,
        rotate: `+=${popup.dataset.floatR}`,
        autoAlpha: 0,
        duration: 1.85,
        ease: 'power2.inOut',
        onComplete: () => {
          popup.style.pointerEvents = 'none';
        },
      },
      `popupExit+=${(idx * 0.03).toFixed(3)}`,
    );
  });

  master.add('calendarIntro', `popupExit+=${(1.85 + popups.length * 0.03 + 0.45).toFixed(3)}`);
  master.to(promptTwo, { autoAlpha: 1, duration: 0.22 }, 'calendarIntro');
  master.to(promptTwoCursor, { opacity: 1, duration: 0.01 }, 'calendarIntro+=0.02');
  createTypewriterTween(master, {
    target: promptTwoText,
    text: prompts.calendar,
    position: 'calendarIntro+=0.18',
    duration: 5.4,
  });
  createCursorBlinkTween(master, {
    cursor: promptTwoCursor,
    position: 'calendarIntro+=5.65',
    duration: 1.4,
    blinkStep: 0.7,
  });

  master.to(calendarLayer, { autoAlpha: 1, duration: 0.12 }, 'calendarIntro+=0.42');
  master.to(
    calendarPanel,
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      duration: 2.8,
      ease: 'steps(9)',
    },
    'calendarIntro+=0.5',
  );

  eventEls.forEach((eventEl, idx) => {
    master.to(
      eventEl,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.22,
        ease: 'steps(4)',
      },
      `calendarIntro+=${(1.15 + idx * 0.09).toFixed(3)}`,
    );
  });

  master.to({}, { duration: 3.2 }, 'calendarIntro+=3.7');
  master.add('calendarExit', 'calendarIntro+=6.9');
  master.to(promptTwoCursor, { opacity: 0, duration: 0.12 }, 'calendarExit');
  master.to(promptTwo, { autoAlpha: 0, duration: 0.4 }, 'calendarExit+=0.05');
  master.to(
    calendarPanel,
    {
      x: 760,
      y: -420,
      rotate: 22,
      autoAlpha: 0,
      duration: 2.9,
      ease: 'power2.inOut',
      onComplete: () => {
        calendarPanel.style.pointerEvents = 'none';
      },
    },
    'calendarExit+=0.12',
  );

  master.add('questionsIn', 'calendarExit+=3.25');
  master.to(questionsLayer, { autoAlpha: 1, duration: 0.14 }, 'questionsIn');

  let cursor = master.labels.questionsIn + 0.2;
  let readableIntroCount = 0;
  stagedLines.forEach((line, index) => {
    const settings = phaseSettings(line.phase);
    const typeDur = Math.max(settings.minDur, line.fullText.length * settings.charFactor);
    const blur = line.phase === 'burst' ? 0.8 : 0;
    const smear = 0;

    master.to(
      line.root,
      {
        autoAlpha: 1,
        y: 0,
        filter: `blur(${blur}px)`,
        duration: Math.max(0.08, settings.step * 0.48),
        ease: line.phase === 'burst' ? 'steps(2)' : 'steps(3)',
      },
      cursor,
    );

    master.to(line.text, { y: smear, duration: 0.01, ease: 'none' }, cursor);

    createTypewriterTween(master, {
      target: line.text,
      text: line.fullText,
      position: cursor,
      duration: typeDur,
    });

    let strikeLead = 0.16;
    if (line.phase === 'readable') {
      strikeLead = readableIntroCount < 3 ? 1.1 : 0.55;
      readableIntroCount += 1;
    } else if (line.phase === 'fast') {
      strikeLead = 0.28;
    } else if (line.phase === 'final') {
      strikeLead = 0.52;

      stagedLines.forEach((otherLine) => {
        if (otherLine === line) {
          return;
        }
        master.to(
          otherLine.root,
          {
            autoAlpha: 0.08,
            duration: 0.26,
            ease: 'none',
          },
          cursor - 0.08,
        );
      });
    }

    master.to(
      line.strike,
      {
        scaleX: 1,
        duration: Math.max(0.1, line.strikeDelay * 1.25),
        ease: line.phase === 'burst' ? 'steps(2)' : 'steps(3)',
      },
      cursor + typeDur + strikeLead,
    );

    if (index > 6) {
      const oldLine = stagedLines[index - 7];
      master.to(
        oldLine.root,
        {
          autoAlpha: 0.14,
          duration: 0.22,
          ease: 'none',
        },
        cursor + 0.12,
      );
    }

    cursor += settings.step;
    if (line.phase === 'readable') {
      cursor += 0.44;
    }
  });

  const fadeOutAt = cursor + 1.8;
  master.to(
    [typewriterLayer, popupLayer, calendarLayer, questionsLayer],
    {
      autoAlpha: 0,
      duration: 2.4,
      ease: 'none',
    },
    fadeOutAt,
  );

  master.to(
    stageCta,
    {
      autoAlpha: 1,
      y: 0,
      duration: 2.2,
      ease: 'none',
    },
    fadeOutAt + 1.35,
  );

  master.eventCallback('onUpdate', () => {
    popups.forEach((popup) => {
      const visible = Number(gsap.getProperty(popup, 'opacity')) > 0.1;
      if (!popup.classList.contains('manual-closed')) {
        popup.style.pointerEvents = visible ? 'auto' : 'none';
      }
      popup.style.visibility = visible ? 'visible' : 'hidden';
    });
  });

  master.progress(0);

  return {
    master,
  };
}
