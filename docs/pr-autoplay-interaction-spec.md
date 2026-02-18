# Autoplay-First Landing Experience Spec

## Objective

Align the website experience to a single smooth journey that demonstrates overload first, then solution clarity, with strong ambience and controlled interaction.

## Scope

- In scope: narrative flow, timing, section connectivity, cursor behavior, autoplay control, roadmap camera motion, ambience and parallax refinement, interaction polish.
- Out of scope: changing the current button visual style/colors.

## Experience Contract

1. Hero is visible on load and transitions naturally into the next content with minimal scroll requirement.
2. Typewriter content is visible directly below hero and starts promptly in the narrative sequence.
3. Stage timeline is autoplay-first; users cannot fast-forward through key beats.
4. Users can scrub backward with resistance, but cannot accidentally skip core story states.
5. All sections share one coherent background system (no jarring visual phase disconnects).
6. Roadmap uses a smooth downward zigzag camera progression with clear stop sequencing.
7. The emotional arc is explicit: overload builds gradually, then Focus IB resolves the chaos.

## Stage Sequencing Requirements

### 1) Distraction Prompt

- Prompt appears legibly and holds long enough to be read.
- Cursor typing cadence is intentional and stable (no jitter).

### 2) Popup Escalation

- Popups spawn slowly at first, then escalate in cadence.
- Coverage increases toward full-screen overwhelm.
- Exit motion is coordinated and smooth (group departure, not fragmented chaos).

### 3) Calendar Beat

- Calendar remains on screen long enough to understand.
- Transition out is slower and cleaner; typing does not begin until transition has fully resolved.

### 4) Post-Calendar Type + Strike (Full Redesign)

- Must be fully reworked.
- Sequence starts with readable, paced examples before crossing out begins.
- Escalation is gradual and legible before intensity increases.
- Strike timing must support comprehension first, pressure second.
- Entire section should feel deliberate and persuasive, not rushed.

## Scroll and Control Model

- Primary progression is autoplay.
- Wheel input should not allow rapid forward skipping.
- Reverse navigation is allowed but controlled and resistant.
- Timeline progression should feel interactive but directed.

## Cursor Behavior

- Remove laggy or "slow" cursor feel.
- Cursor should track pointer smoothly and consistently at 60fps target under normal load.
- Hover/press interactions remain tactile without stutter.

## Roadmap Motion

- Preserve zigzag concept but ensure panning feels physically connected to the page flow.
- Camera should move down-diagonal then back down-diagonal in a smooth rhythm.
- Stop reveal timing should align with camera arrival, not pop in abruptly.

## Ambience and Visual Continuity

- Maintain one unified grid background language across the entire page.
- Improve atmospheric depth subtly (parallax/haze) without introducing disconnected phase backgrounds.
- Keep the color mood consistent with current direction.

## Acceptance Criteria (Implementation PR)

1. `npm run build` passes.
2. Manual QA checklist passes on desktop and mobile viewports.
3. No blocker/high-severity defects in core journey.
4. Post-calendar type + strike sequence is perceived as clear, paced, and intentional.
5. Users cannot fast-forward through critical narrative beats via scroll.

## Manual QA Checklist

- [ ] Hero to stage transition feels continuous with no jarring jump.
- [ ] Typewriter content is visible without excessive scrolling.
- [ ] Popup sequence starts slow, escalates, then exits cohesively.
- [ ] Calendar remains readable long enough before leaving.
- [ ] Post-calendar sequence is slower and comprehensible before escalation.
- [ ] Scroll cannot rapidly skip story beats.
- [ ] Reverse movement works with resistance and does not break state.
- [ ] Cursor motion feels responsive and stable.
- [ ] Roadmap panning follows smooth downward zigzag camera motion.
- [ ] Background/ambience remains visually connected across sections.

## WEBSITE_DONE_CRITERIA Status

- Current status: fail for release readiness due to timing, smoothness, continuity, and narrative control gaps.
- Target for follow-up implementation PR: satisfy release gates and raise all rubric categories to at least 4, with average at least 4.5.
