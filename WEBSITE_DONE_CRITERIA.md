# Website Done Criteria

Use this rubric to decide whether the website is done and production-ready.

## Release Gates (must pass all)

- No blocker or high-severity defects remain.
- Core user journeys work end-to-end on desktop and mobile.
- Build succeeds and relevant tests pass.
- Accessibility basics are satisfied for key pages and controls.
- Performance is acceptable for first-time and repeat visits.

## Quality Rubric (score each 0-5)

Score every category during verification. Include evidence and file/page references.

1. Product Fit
   - 0: Does not meet core requirements
   - 3: Meets most requirements, minor gaps
   - 5: Fully meets requirements and user intent

2. Visual Design Quality
   - 0: Inconsistent, generic, or broken layout
   - 3: Good quality with minor polish issues
   - 5: Distinctive, polished, intentional design system

3. UX and Interaction Quality
   - 0: Confusing flow or broken interactions
   - 3: Mostly usable, some friction remains
   - 5: Clear, smooth, predictable interactions

4. Responsiveness
   - 0: Layout breaks on common viewports
   - 3: Mostly responsive with minor issues
   - 5: Excellent behavior across mobile/tablet/desktop

5. Accessibility Basics
   - 0: Major barriers (contrast, keyboard, semantics)
   - 3: Basic compliance with some gaps
   - 5: Strong accessible structure and interactions

6. Performance and Stability
   - 0: Slow, janky, or error-prone
   - 3: Acceptable but can improve
   - 5: Fast, stable, and robust under normal usage

7. Content and Messaging
   - 0: Unclear or inconsistent messaging
   - 3: Mostly clear with editing needed
   - 5: Clear, concise, persuasive, and consistent

8. Code Health and Maintainability
   - 0: Fragile, hard to reason about code
   - 3: Reasonable structure with debt
   - 5: Clean, modular, testable, maintainable code

## Done Threshold

- Each category must be >= 4.
- Average score must be >= 4.5.
- No blocker/high defects.

If thresholds are not met, return to loop:

research -> solve -> implement -> browser critique -> fix -> verify

## Verification Report Format

- Iteration number
- Release gate status (pass/fail for each)
- Rubric table with category scores
- Defects found and severity
- Changes made this iteration
- Final decision: continue looping or done
