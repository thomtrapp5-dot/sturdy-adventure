import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';
import {
  HERO_COPY,
  SECTION_PROMPTS,
  POPUP_CONFIGS,
  CALENDAR_EVENTS,
  QUESTION_BANK,
  ROADMAP_STOPS,
  CTA_COPY,
} from './data/content';
import { buildMasterTimeline } from './animations/timeline';
import { initGlobalParallax } from './animations/parallax';
import { initRoadmap } from './ui/roadmap';

gsap.registerPlugin(ScrollTrigger);

function setStaticCopy() {
  const heroHeadline = document.querySelector('#hero-headline');
  const heroCta = document.querySelector('#hero-cta');
  const heroHint = document.querySelector('#hero-scroll-text');

  const stageCta = document.querySelector('#stage-cta-button');
  const stageHint = document.querySelector('#stage-cta-hint');
  const finalCta = document.querySelector('#final-cta');

  heroHeadline.textContent = HERO_COPY.headline;
  heroCta.textContent = HERO_COPY.button;
  heroHint.textContent = HERO_COPY.scrollHint;

  stageCta.textContent = CTA_COPY.midButton;
  stageHint.textContent = CTA_COPY.midHint;
  finalCta.textContent = CTA_COPY.finalButton;
}

function initHeroAnimation() {
  const heroSection = document.querySelector('#hero');
  const headline = document.querySelector('#hero-headline');
  const heroCta = document.querySelector('#hero-cta');
  const hint = document.querySelector('.hero .scroll-hint');

  const words = headline.textContent.trim().split(/\s+/);
  headline.innerHTML = words.map((word) => `<span class="hero-word" data-interactive="true">${word}</span>`).join(' ');

  const wordEls = gsap.utils.toArray('.hero-word', headline);

  gsap.set(wordEls, {
    autoAlpha: 0,
    y: 26,
    rotateX: -45,
    transformOrigin: 'center 80%',
  });
  gsap.set(heroCta, { autoAlpha: 0, y: 20 });
  gsap.set(hint, { autoAlpha: 0, y: 14 });

  const intro = gsap.timeline();

  intro.to(wordEls, {
    autoAlpha: 1,
    y: 0,
    rotateX: 0,
    duration: 0.42,
    stagger: 0.055,
    ease: 'steps(6)',
  });

  intro.to(
    heroCta,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.22,
      ease: 'steps(4)',
    },
    '-=0.06',
  );

  intro.to(
    hint,
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.24,
      ease: 'steps(4)',
    },
    '-=0.08',
  );

  gsap.to(heroSection, {
    autoAlpha: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '#stage-phantom',
      start: 'top bottom',
      end: 'top top',
      scrub: true,
    },
  });
}

function initMechanicalTapFeedback() {
  document.addEventListener('pointerdown', (event) => {
    const target = event.target.closest('[data-interactive="true"]');
    if (!target) {
      return;
    }

    target.classList.add('is-tapped');
    window.setTimeout(() => target.classList.remove('is-tapped'), 120);
  });
}

function initRoadmapSection() {
  const roadmapSection = document.querySelector('#roadmap');
  const roadmapContainer = document.querySelector('#roadmap-container');
  const finalSection = document.querySelector('#cta-final');

  const roadmap = initRoadmap({
    container: roadmapContainer,
    stops: ROADMAP_STOPS,
  });

  const setFinalVisibility = (visible) => {
    if (!finalSection) {
      return;
    }
    gsap.set(finalSection, { autoAlpha: visible ? 1 : 0 });
    finalSection.style.pointerEvents = visible ? 'auto' : 'none';
  };

  let cameraTimeline = null;

  const buildCameraTimeline = () => {
    if (cameraTimeline) {
      cameraTimeline.scrollTrigger?.kill();
      cameraTimeline.kill();
    }

    const travelDistance = roadmap.getTravelDistance();
    const stopCount = roadmap.stopNodes.length;

    gsap.set(roadmap.canvas, { x: 0, y: 0 });
    roadmap.updateRouteProgress(0);

    cameraTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: roadmapSection,
        start: 'top top',
        end: `+=${Math.round(Math.max(1400, travelDistance * 0.72))}`,
        pin: roadmap.viewport,
        scrub: 1.05,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnter: () => setFinalVisibility(false),
        onEnterBack: () => setFinalVisibility(false),
        onLeave: () => setFinalVisibility(true),
        onLeaveBack: () => setFinalVisibility(false),
        onUpdate: (self) => {
          roadmap.updateRouteProgress(self.progress);
          const camera = roadmap.getCameraTransform(self.progress);
          gsap.set(roadmap.canvas, {
            x: -camera.x,
            y: -camera.y,
          });
        },
      },
    });

    roadmap.stopNodes.forEach((node, index) => {
      const at = stopCount <= 1 ? 0 : (index / (stopCount - 1)) * 0.9;
      cameraTimeline.to(
        node,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.12,
          ease: 'back.out(1.7)',
        },
        at,
      );
    });

    ScrollTrigger.refresh();
  };

  setFinalVisibility(false);
  buildCameraTimeline();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(buildCameraTimeline, 120);
  });
}

function initStageExperience() {
  const stage = document.querySelector('#stage');
  const phantom = document.querySelector('#stage-phantom');

  const { master } = buildMasterTimeline({
    stage,
    popupConfigs: POPUP_CONFIGS,
    calendarEvents: CALENDAR_EVENTS,
    questions: QUESTION_BANK,
    prompts: SECTION_PROMPTS,
  });

  let stageActive = false;
  const setStageVisible = (visible) => {
    stage.classList.toggle('stage-visible', visible);
    stage.classList.toggle('stage-fixed', visible);
    stage.classList.toggle('stage-hidden', !visible);
    stage.setAttribute('aria-hidden', visible ? 'false' : 'true');
  };

  const stageTrigger = ScrollTrigger.create({
    trigger: phantom,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.35,
    onToggle: (self) => {
      stageActive = self.isActive;
      setStageVisible(self.isActive);
    },
    onUpdate: (self) => {
      master.progress(self.progress);
    },
  });

  setStageVisible(false);

  window.__stageDebug = {
    get playhead() {
      return stageTrigger.progress;
    },
    get stageActive() {
      return stageActive;
    },
    get idleForMs() {
      return 0;
    },
    get completed() {
      return stageTrigger.progress >= 0.999;
    },
    setPlayhead(value) {
      const progress = Math.max(0, Math.min(1, Number(value) || 0));
      const scrollY = stageTrigger.start + ((stageTrigger.end - stageTrigger.start) * progress);
      window.scrollTo({ top: scrollY, behavior: 'auto' });
    },
  };
}

function init() {
  setStaticCopy();
  initHeroAnimation();
  initMechanicalTapFeedback();
  initStageExperience();
  initRoadmapSection();
  initGlobalParallax();

  window.setTimeout(() => {
    ScrollTrigger.refresh();
  }, 120);
}

init();
