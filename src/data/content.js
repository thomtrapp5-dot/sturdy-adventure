/** @typedef {{ id: number, skin: 'managebac'|'revisionvillage'|'quizlet'|'youtube'|'forest'|'googledocs'|'notion'|'instagram'|'discord'|'chatgpt', body: string, x: number, y: number, rotation: number, driftAngle: number, width: number }} PopupConfig */
/** @typedef {{ title: string, dayIndex: number, timeSlot: number, durationSlot: number, category: string }} CalendarEventSpec */
/** @typedef {{ text: string, phase: 'readable'|'fast'|'burst'|'final', strikeDelay: number }} QuestionSpec */
/** @typedef {{ id: number, quote: string, tagline: string, detail: string }} RoadmapStopSpec */

export const HERO_COPY = Object.freeze({
  headline: 'The IB is hard. Focus is harder.',
  button: 'Join Now',
  scrollHint: 'Scroll to learn more.',
});

export const SECTION_PROMPTS = Object.freeze({
  distraction: 'Are you ever just trying to get work done... but keep getting distracted?',
  calendar: 'Are you ever trying to plan your schedule?',
  finalQuestion: 'Do you ever feel like the IB is hard?',
});

/** @type {ReadonlyArray<PopupConfig>} */
export const POPUP_CONFIGS = Object.freeze([
  { id: 0, skin: 'managebac', body: '3 overdue assignments!', x: 9, y: 13, rotation: -3, driftAngle: 220, width: 300 },
  { id: 1, skin: 'revisionvillage', body: 'IB Math AA HL — Practice Paper 2 now.', x: 54, y: 7, rotation: 2, driftAngle: 135, width: 330 },
  { id: 2, skin: 'quizlet', body: 'Your flashcard streak is about to expire.', x: 29, y: 39, rotation: -1, driftAngle: 310, width: 290 },
  { id: 3, skin: 'youtube', body: 'IB Physics HL: Electromagnetic Induction in 12 minutes.', x: 5, y: 57, rotation: 3, driftAngle: 185, width: 360 },
  { id: 4, skin: 'forest', body: 'Your tree died. You left the app.', x: 66, y: 29, rotation: -2, driftAngle: 52, width: 280 },
  { id: 5, skin: 'googledocs', body: 'Unable to save. Check your connection.', x: 20, y: 10, rotation: 1, driftAngle: 268, width: 315 },
  { id: 6, skin: 'notion', body: 'Your IB Tracker template has updates.', x: 47, y: 53, rotation: -4, driftAngle: 90, width: 290 },
  { id: 7, skin: 'instagram', body: '@ibmemesdaily posted a new reel.', x: 72, y: 15, rotation: 3, driftAngle: 150, width: 275 },
  { id: 8, skin: 'discord', body: '#study-group: anyone done the TOK essay?', x: 14, y: 70, rotation: -2, driftAngle: 338, width: 335 },
  { id: 9, skin: 'chatgpt', body: 'Need help with your Extended Essay?', x: 59, y: 45, rotation: 1, driftAngle: 72, width: 300 },
]);

/** @type {ReadonlyArray<CalendarEventSpec>} */
export const CALENDAR_EVENTS = Object.freeze([
  { title: 'Math IA Draft Due', dayIndex: 1, timeSlot: 2, durationSlot: 2, category: 'ia' },
  { title: 'TOK Presentation', dayIndex: 2, timeSlot: 4, durationSlot: 1, category: 'tok' },
  { title: 'Bio Paper 2 Practice', dayIndex: 3, timeSlot: 5, durationSlot: 2, category: 'paper' },
  { title: 'English IO Rehearsal', dayIndex: 4, timeSlot: 3, durationSlot: 1, category: 'io' },
  { title: 'EE Checkpoint — 2,000 words', dayIndex: 5, timeSlot: 2, durationSlot: 2, category: 'ee' },
  { title: 'Chemistry IA Lab Session', dayIndex: 6, timeSlot: 4, durationSlot: 2, category: 'ia' },
  { title: 'CAS Reflection Due', dayIndex: 0, timeSlot: 6, durationSlot: 1, category: 'cas' },
  { title: 'History IA Source Analysis', dayIndex: 1, timeSlot: 7, durationSlot: 1, category: 'ia' },
  { title: 'Physics HL Problem Set', dayIndex: 2, timeSlot: 1, durationSlot: 2, category: 'hl' },
  { title: 'French B Written Assignment', dayIndex: 3, timeSlot: 8, durationSlot: 1, category: 'lang' },
  { title: 'TOK Essay Final Draft', dayIndex: 4, timeSlot: 9, durationSlot: 1, category: 'tok' },
  { title: 'Group 4 Project Meeting', dayIndex: 5, timeSlot: 6, durationSlot: 2, category: 'project' },
  { title: 'Econ IA Article Submission', dayIndex: 6, timeSlot: 8, durationSlot: 1, category: 'ia' },
  { title: 'College App — Common App', dayIndex: 0, timeSlot: 9, durationSlot: 1, category: 'college' },
  { title: 'Math AA HL Timed Set', dayIndex: 2, timeSlot: 10, durationSlot: 1, category: 'hl' },
  { title: 'Spanish B Oral Notes', dayIndex: 4, timeSlot: 11, durationSlot: 1, category: 'lang' },
  { title: 'EE Bibliography Audit', dayIndex: 1, timeSlot: 11, durationSlot: 1, category: 'ee' },
  { title: 'TOK Exhibition Slide Prep', dayIndex: 6, timeSlot: 10, durationSlot: 1, category: 'tok' },
  { title: 'Chem IA Graph Cleanup', dayIndex: 3, timeSlot: 10, durationSlot: 1, category: 'ia' },
  { title: 'Physics Past Paper 1', dayIndex: 4, timeSlot: 12, durationSlot: 1, category: 'paper' },
]);

/** @type {ReadonlyArray<QuestionSpec>} */
export const QUESTION_BANK = Object.freeze([
  { text: 'Do you keep checking your phone between paragraphs?', phase: 'readable', strikeDelay: 0.5 },
  { text: 'Have you rewritten your TOK introduction four times and still hate it?', phase: 'readable', strikeDelay: 0.48 },
  { text: 'Is your Extended Essay still at 800 words the night before the checkpoint?', phase: 'readable', strikeDelay: 0.45 },
  { text: 'Did you just spend 40 minutes researching on YouTube?', phase: 'readable', strikeDelay: 0.42 },
  { text: 'Are you scheduling study sessions you never actually start?', phase: 'readable', strikeDelay: 0.4 },
  { text: 'Have you opened ManageBac, panicked, and closed it?', phase: 'readable', strikeDelay: 0.38 },
  { text: 'Did just five minutes on Instagram become an hour?', phase: 'readable', strikeDelay: 0.36 },
  { text: 'Are you writing your English IO script the morning of?', phase: 'fast', strikeDelay: 0.26 },
  { text: 'Did your study block become setup, not study?', phase: 'fast', strikeDelay: 0.24 },
  { text: 'Are your quick breaks now the whole evening?', phase: 'fast', strikeDelay: 0.22 },
  { text: 'Did you start with math and end up reorganizing folders?', phase: 'fast', strikeDelay: 0.2 },
  { text: 'Are you still collecting sources without deciding a claim?', phase: 'fast', strikeDelay: 0.18 },
  { text: 'Did you promise after dinner and start at midnight?', phase: 'burst', strikeDelay: 0.1 },
  { text: 'Have you mistaken panic for progress all week?', phase: 'burst', strikeDelay: 0.1 },
  { text: 'Are you still avoiding the hardest paragraph first?', phase: 'burst', strikeDelay: 0.095 },
  { text: 'Did your question bank stay untouched again?', phase: 'burst', strikeDelay: 0.09 },
  { text: 'Did you lose 25 minutes deciding what to start?', phase: 'burst', strikeDelay: 0.09 },
  { text: 'Did your concentration crash after one popup?', phase: 'burst', strikeDelay: 0.09 },
  { text: 'Is your workflow scattered across too many apps?', phase: 'burst', strikeDelay: 0.085 },
  { text: 'Did your plan collapse at the first notification?', phase: 'burst', strikeDelay: 0.085 },
  { text: 'Are your deadlines visible but still unmanaged?', phase: 'burst', strikeDelay: 0.08 },
  { text: 'Did you spend focus on setup instead of output?', phase: 'burst', strikeDelay: 0.08 },
  { text: 'Are you delaying the one task that moves grades?', phase: 'burst', strikeDelay: 0.08 },
  { text: 'Do you ever feel like the IB is hard?', phase: 'final', strikeDelay: 0.68 },
]);

/** @type {ReadonlyArray<RoadmapStopSpec>} */
export const ROADMAP_STOPS = Object.freeze([
  {
    id: 1,
    quote: 'We lock you in.',
    tagline: 'No social media. No external AI. No way out until the work is done.',
    detail:
      'System-level block that whitelists only Focus IB and essential research tools. The block does not lift on a timer — it lifts when you hit your milestone. Write 300 words. Complete 10 Physics Paper 1 questions. Then it opens.',
  },
  {
    id: 2,
    quote: 'Your schedule knows the difference.',
    tagline: 'We build it for you. You just show up.',
    detail:
      'We connect to ManageBac and Toddle, pull every deadline automatically, and schedule your week around summative weight and energy levels. High-focus hours go to IA drafts and essays. Low-energy hours go to flashcards and CAS. A minor quiz never bumps an IA draft.',
  },
  {
    id: 3,
    quote: "We decode what they're actually asking.",
    tagline: 'The criteria is confusing on purpose. We un-confuse it.',
    detail:
      'Every IA and essay is broken down criterion by criterion — what each point is really asking for, what examiners are looking for, and what a top-band response actually looks like. No interpretation needed on your end.',
  },
  {
    id: 4,
    quote: 'Every concept. Fully explained.',
    tagline: 'Extensive lessons and videos for every subject, every topic.',
    detail:
      'A full library of concept breakdowns across every IB subject — not surface-level summaries, but the actual explanation you need to understand it. Short enough to stay focused. Deep enough to actually help.',
  },
  {
    id: 5,
    quote: "Past papers. Until you can't get them wrong.",
    tagline: 'Every question ranked by difficulty. Every answer explained.',
    detail:
      'A full bank of past paper questions organized by subject and topic. Work through them in order of difficulty. Every single question has a full explanation — not just the answer, but why.',
  },
  {
    id: 6,
    quote: 'Everything in one place.',
    tagline: 'Your documents, your schedule, your practice — all here.',
    detail:
      'No more bouncing between ManageBac, Google Docs, Notion, Revision Village, and YouTube. Focus IB is where you write your IAs, track your deadlines, run your past papers, and store every draft. One platform. Nothing lost.',
  },
  {
    id: 7,
    quote: "We make sure you don't quit.",
    tagline: 'Your study buddy gets notified the second you break focus.',
    detail:
      'Lock in with a friend. If either of you leaves the focus block early, the other knows. Earn Focus Points, climb the leaderboard, collect badges — IB Survivor, Math King, Deep Work Streak. Accountability is not a feature. It is the engine.',
  },
]);

export const CTA_COPY = Object.freeze({
  midButton: 'Join Now',
  midHint: 'Or see how we do it.',
  finalButton: 'Start Today',
});
