# Proposed PR Title

docs: define autoplay-first interaction spec to fix flow, pacing, and narrative continuity

## PR Body

### Discovery Summary

- Current state: The landing page has strong foundations (core concept, visual direction, and section structure), but interaction quality is inconsistent.
- Problems addressed: disconnected phase transitions, rushed sequencing, scroll-overridable narrative, laggy cursor feel, and insufficient roadmap flow cohesion.
- Scope exclusions: keep current button visual style/colors.

### Why

- The product narrative depends on controlled pacing: users must feel overload before the solution lands.
- Current timing and continuity issues weaken persuasion and reduce perceived product quality.

### What Changed

- Added a formal autoplay-first experience spec with explicit sequence and control requirements.
- Defined acceptance criteria for continuity, pacing, cursor responsiveness, and roadmap camera motion.
- Added a strict manual QA checklist and WEBSITE_DONE_CRITERIA target for follow-up implementation.

### Verification

- Build: Pass (`npm run build`).
- Tests: No automated test suite beyond build currently configured.
- Browser QA: To be completed in follow-up implementation PR using checklist in the spec.
- WEBSITE_DONE_CRITERIA.md: current state fails release threshold; this PR establishes the implementation target.

### Risks

- Autoplay-heavy control could feel restrictive if tuning is too rigid.
- Animation density could impact performance without careful orchestration.

### Open Questions

- Final phase-by-phase timing constants to be tuned during implementation.

### Follow-ups

- Implement spec updates across timeline, scroll authority, cursor loop, and roadmap motion.
- Run full manual QA and attach evidence in implementation PR.

## Reviewer Checklist

- [ ] Scope matches user intent and preserves button visual style.
- [ ] Acceptance criteria are concrete and implementable.
- [ ] Build evidence included.
- [ ] WEBSITE_DONE_CRITERIA status and target are explicit.
- [ ] Follow-up implementation and QA requirements are clear.
