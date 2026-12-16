/* ===================== SPG WEEK 9 — Growth mindset and positive persistence ===================== */
WEEK({ course: 'gn3001', n: 9, title: 'Growth Mindset and Positive Persistence',
  blurb: 'Abilities can be developed, and how you read effort, failure and criticism decides whether they are. The four zones (comfort, fear, learning, growth) map that journey. Positive persistence turns rejection into information, and the 4R framework (ReCharge, ReSource, ReFrame, ReFocus) is the reset routine when you are stuck.',
  topics: [
    { title: '9.1 Fixed vs growth mindset and the four zones', cs: ['growth-mindset'] },
    { title: '9.2 Positive persistence, rejection and the 4R framework', cs: ['positive-persistence'] }] });

/* ---------------- 9.1 Growth mindset ---------------- */
C({ id: 'growth-mindset', week: 9, title: 'Fixed vs growth mindset, other mindsets and the four zones of growth', pri: 'High', prereq: ['lead-self'],
  src: 'SPG end-term notes W9 (fixed vs growth lists; competition, unethical, scarcity mindsets) · Dweck, “Mindset” (false growth mindset) · end-term PYQs 2023 T2 – 2026 T2 (zones and mindset items in almost every paper)',
  oneLine: 'Fixed mindset: ability is static, so avoid challenges, give up early, ignore criticism, feel threatened by others’ success. Growth mindset: ability grows with effort, so embrace challenges, persist, learn from criticism, find inspiration in others’ success. Four zones: Comfort → Fear → Learning → Growth.',
  misShort: 'Calling any positive-sounding statement “growth”, or reading excuses as the comfort zone.',
  intu: R`<p>Two new analysts get the same harsh code review. One thinks, “I’m not cut out for this,” and quietly stops volunteering for hard tickets. The other thinks, “So that’s what I don’t know yet,” and asks the reviewer for an hour of pairing. A year later the gap between them is not talent; it is what each did with the review.</p><p>The question this concept answers: <b>what beliefs about ability make people grow or stall, and what stages do they pass through?</b></p>`,
  why: R`<ul><li>Every end-term paper from 2023 T2 onward has at least one mindset or zones item; several have 4–5-question case blocks on the zones (2025 T2, 2026 T1, 2026 T2).</li><li>Short-answer questions ask you to place a character in a zone and justify it.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Fixed mindset</b> — abilities are static. Avoids challenges, gives up early, sees effort as fruitless, ignores useful negative feedback, feels threatened by others’ success.',
    '<b>Growth mindset</b> (Dweck) — abilities develop through effort, strategies and help. Embraces challenges, persists after setbacks, sees effort as the path to mastery, learns from criticism, finds lessons in others’ success.',
    '<b>False growth mindset</b> (Dweck) — praising effort without progress, affirming potential without enabling it, or claiming a growth mindset while acting fixed.',
    '<b>Other mindsets in the notes</b> — competition (winning at others’ expense, withholding information); scarcity (resources are limited, so refuse to share or delegate); unethical (personal gain over moral principles); abundance (opportunities can grow; share).',
    '<b>Comfort zone</b> — feel safe and in control.',
    '<b>Fear zone</b> — lack self-confidence, find excuses, affected by others’ opinions.',
    '<b>Learning zone</b> — deal with challenges and problems, acquire new skills, extend the comfort zone.',
    '<b>Growth zone</b> — find purpose, live dreams, set new goals, conquer objectives (and help others).']))
    + '<p><b>In words:</b> what you believe about ability decides whether you step out of comfort, and the zones describe what that step feels like.</p>',
  vis: M.flow([{ t: 'Comfort: safe, in control' }, { t: 'Fear: excuses, others’ opinions' }, { t: 'Learning: problems, new skills', hl: true }, { t: 'Growth: purpose, new goals' }], { cap: 'Four zones of growth. A mastered skill widens the comfort zone; growth is about purpose and new goals.' }),
  ex: [
    M.ex('Introductory', R`<p>“She’s just a natural at presenting; I never will be.” Which mindset?</p>`, R`<p><b>Fixed</b>: ability treated as innate and static.</p>`),
    M.ex('Standard', R`<p>Arjun keeps postponing the cloud certification, saying he has no time and asking colleagues whether it is “really worth it”. Which zone?</p>`, R`<p><b>Fear zone</b>: excuses and dependence on others’ opinions. Not comfort: he is not content, he is avoiding.</p>`),
    M.ex('Exam-level', R`<p>A manager praises a struggling intern for “trying so hard” every week but never gives feedback or new strategies. Results do not change. Name the trap.</p>`, R`<p><b>False growth mindset</b>: effort praised without progress; potential affirmed but not enabled.</p>`)],
  math: M.rule(R`<p><b>Excuses or approval-seeking → fear. Problems, mistakes, new skills → learning. Purpose, new goals, helping others → growth. Withholding to win → competition. “Not enough to go round” → scarcity.</b></p>`)
    + M.why([['Avoiding a challenge always means comfort zone', 'excuses and worry about others’ opinions mark the fear zone.'],
      ['Positive talk = growth mindset', 'without changed strategy and progress it is a false growth mindset.'],
      ['Scarcity = fixed', 'scarcity is about resources and opportunities; fixed is about ability.']]),
  conn: R`<p><b>Earlier:</b> leading self and the power of choice (Week 4); EI self-awareness (Week 5).</p><p><b>Next:</b> positive persistence (9.2) is what growth looks like after a “no”.</p>`,
  mis: M.ul(['Reading “I’ll practise in small groups first” as fixed – it is growth with a plan.', 'Calling a skilled, content employee “growth zone” – that is comfort.', 'Taking “collaboration is a quarterly activity” as neutral – papers key it as a fixed-mindset culture.']),
  exam: R`<p><b>How it is asked:</b> statement classification (count the fixed statements), case blocks with 3–5 characters to place in zones, and SA justifications. <b>Fast method:</b> underline the behaviour words (excuses, approval, new skills, purpose) and map each to its zone.</p>`
});
Q({ cp: 'growth-mindset', type: 'mcq', diff: 'easy', q: 'Which is a growth-mindset response to a colleague’s promotion?', opts: ['“She was lucky with her projects.”', '“What did she do that I can learn from?”', '“I’ll never be promoted here.”', '“I’ll keep my methods to myself from now on.”'], ans: 1,
  why: ['Discounts effort.', 'Correct: finds lessons in others’ success.', 'Fixed.', 'Competition mindset.'], sol: 'Growth: others’ success is a source of lessons.' });
Q({ cp: 'growth-mindset', type: 'mcq', diff: 'moderate', q: 'Priya now handles client calls she once dreaded, has made several mistakes and learned from them, and is building new negotiation skills. Which zone?', opts: ['Comfort', 'Fear', 'Learning', 'Growth'], ans: 2,
  why: ['She is still stretching.', 'She has moved past excuses.', 'Correct: dealing with problems, new skills.', 'No sign yet of new purpose or helping others.'], sol: 'Mistakes + new skills = learning zone.' });
Q({ cp: 'growth-mindset', type: 'msq', diff: 'moderate', q: 'Which are signs of a false growth mindset?', opts: ['Praising effort that is not leading to progress', 'Telling someone they can do anything without giving support', 'Changing strategy after feedback', 'Claiming a growth mindset while avoiding every hard task'], ans: [0, 1, 3],
  why: ['Yes.', 'Yes.', 'No: that is genuine growth.', 'Yes.'], sol: 'False growth = words without strategies or progress.' });
Q({ cp: 'growth-mindset', type: 'short', diff: 'hard', q: 'A trainee avoids volunteering for presentations, blaming workload and asking peers whether she “looks stupid”. Place her in a zone and suggest two steps to move her to the next zone.',
  model: '<p><b>Fear zone</b>: she finds excuses (workload) and is driven by others’ opinions. To reach the <b>learning zone</b>: (1) set a small, specific challenge, e.g. a 3-minute update in a team meeting, and (2) ask a mentor for one piece of feedback after each attempt and change one thing next time. Mistakes then become data, and new skills extend her comfort zone.</p>' });

/* ---------------- 9.2 Positive persistence ---------------- */
C({ id: 'positive-persistence', week: 9, title: 'Positive persistence: transforming rejection, ABRA and the 4R framework', pri: 'High', prereq: ['growth-mindset'],
  src: 'SPG end-term notes W9 (transforming rejection; ABRA; 4R framework) · end-term PYQs 2023 T2 – 2026 T2 (4R match items; resilience items; 4R short answers)',
  oneLine: 'Rejection is external (“no”) or internal (limiting beliefs, fear, negative self-talk). Transform it: be willing to fail, be curious about the “no”, ask questions, iterate and persist. ABRA ends negative self-talk: Acknowledge, Breathe, Release, Align. 4R: ReCharge mind and body, ReSource your potential, ReFrame your strategy, ReFocus to take inspired action.',
  misShort: 'Mixing up ReSource (strengths, support) and ReFrame (mindset, expectations).',
  intu: R`<p>A founder pitches to 40 investors and hears 39 “no”s. Each time she asks what made them hesitate, adjusts the deck, and tries again. The fortieth says yes – to a much better pitch than the first. Persistence alone would have repeated the same pitch 40 times; positive persistence learned from each “no”.</p><p>The question this concept answers: <b>how do you keep going after rejection without just repeating the same mistake?</b></p>`,
  why: R`<ul><li>4R items appear as match-the-following and as 5-mark short answers (2023 T3, 2024 T1, 2026 T2).</li><li>Rejection and resilience statements appear in most end-term papers.</li></ul>`,
  formal: M.def(M.lines([
    '<b>External rejection</b> — the “no” from others. <b>Inner rejection/resistance</b> — limiting beliefs, fears, negative self-talk.',
    '<b>Transforming rejection</b> — be willing to fail, fall or make a mistake; be curious about the “no”; ask questions and dig deeper; iterate, improvise and persist positively.',
    '<b>Fringe benefits of failure</b> — failure strips away what is not essential and builds resilience and self-knowledge.',
    '<b>ABRA</b> — Acknowledge the chatter (what you resist persists); Breathe in what you want; Release what you don’t want; Align with who you wish to become.',
    '<b>ReCharge</b> your mind and body — meditation, journaling, gratitude, exercise, time in nature.',
    '<b>ReSource</b> your potential — identify and use strengths, talents, skills and support.',
    '<b>ReFrame</b> your strategy — review and adjust mindset, intentions, expectations, choices, behaviours, habits.',
    '<b>ReFocus</b> to take inspired action — act with clarity, an abundance mindset, empowering beliefs, powerful habits and resourcefulness.']))
    + '<p><b>In words:</b> rest, take stock, rethink, then act – and treat every “no” as data.</p>',
  vis: M.flow([{ t: 'ReCharge: mind and body' }, { t: 'ReSource: strengths, support' }, { t: 'ReFrame: mindset, expectations', hl: true }, { t: 'ReFocus: inspired action' }], { cap: 'The 4R framework for recreating your life.' }),
  ex: [
    M.ex('Introductory', R`<p>After burnout, Kiran starts sleeping properly, walking daily and journaling. Which R?</p>`, R`<p><b>ReCharge</b>: mind and body rejuvenation.</p>`),
    M.ex('Standard', R`<p>Kiran then lists his strengths and asks a former manager to mentor him. Which R?</p>`, R`<p><b>ReSource</b>: strengths, skills and support.</p>`),
    M.ex('Exam-level', R`<p>An engineer whose app was rejected by three stores keeps resubmitting it unchanged. What is missing from positive persistence?</p>`, R`<p>Curiosity about the “no” and <b>iteration</b>: ask why it was rejected and improvise. Persistence without learning is not positive persistence.</p>`)],
  math: M.rule(R`<p><b>Body/rest → ReCharge. Strengths/skills/mentors → ReSource. Mindset/expectations/habits reviewed → ReFrame. Clear goal + action → ReFocus.</b></p>`)
    + M.why([['Persistence = repeating until it works', 'positive persistence iterates and improvises.'],
      ['Fight negative self-talk hard', 'ABRA starts by acknowledging it: what you resist persists.'],
      ['ReFrame = reflect on strengths', 'that is ReSource; ReFrame adjusts mindset and strategy.']]),
  conn: R`<p><b>Earlier:</b> resilience in the 6R model of emotions (Week 5).</p><p><b>Next:</b> systems thinking’s “successive approximation” (Week 10) is persistence with feedback.</p>`,
  mis: M.ul(['ReSource vs ReFrame in match items.', 'Thinking rejection is only external.', 'Treating stubborn repetition as positive persistence.']),
  exam: R`<p><b>How it is asked:</b> match the R to an action; SA “apply the 4R framework to X”. <b>Fast method:</b> body → strengths → mindset → action, always in that order.</p>`
});
Q({ cp: 'positive-persistence', type: 'mcq', diff: 'easy', q: 'Limiting beliefs and negative self-talk are which kind of rejection?', opts: ['External', 'Inner (resistance)', 'Organisational', 'Social'], ans: 1,
  why: ['External is the “no” from others.', 'Correct.', 'Not a category in the notes.', 'Not a category in the notes.'], sol: 'Inner rejection = limiting beliefs, fears, negative self-talk.' });
Q({ cp: 'positive-persistence', type: 'mcq', diff: 'moderate', q: 'Which order does ABRA follow?', opts: ['Acknowledge, Breathe, Release, Align', 'Accept, Believe, Reframe, Act', 'Align, Breathe, Release, Acknowledge', 'Acknowledge, Believe, Recharge, Act'], ans: 0,
  why: ['Correct.', 'Invented.', 'Reversed.', 'Mixed with 4R.'], sol: 'Acknowledge the chatter, Breathe, Release, Align.' });
Q({ cp: 'positive-persistence', type: 'mcq', diff: 'moderate', q: 'Meena decides to lower her expectation of a perfect first draft and to write for 30 minutes every morning instead of waiting for inspiration. Which R?', opts: ['ReCharge', 'ReSource', 'ReFrame', 'ReFocus'], ans: 2,
  why: ['No rest or body practice.', 'No strengths or support.', 'Correct: adjusts expectations and habits.', 'ReFocus is the inspired action after reframing.'], sol: 'Adjusting expectations and habits = ReFrame.' });
Q({ cp: 'positive-persistence', type: 'short', diff: 'hard', q: 'Apply the 4R framework to a final-year student who failed three placement interviews.',
  model: '<p><b>ReCharge</b>: two days off, sleep, exercise, journaling to process the setback. <b>ReSource</b>: list strengths (projects, coding skill), ask seniors and the placement cell for mock interviews. <b>ReFrame</b>: treat each rejection as feedback; ask interviewers what was missing; adjust expectations from “perfect” to “better each time”. <b>ReFocus</b>: set a clear goal (e.g. two mock interviews a week, one DSA topic a day) and act on it consistently.</p>' });

/* ---------------- Glossary and flashcards ---------------- */
[['Growth mindset', 'Belief that abilities develop through effort, strategies and help (Dweck).'],
 ['Fixed mindset', 'Belief that abilities are static.'],
 ['False growth mindset', 'Praising effort or potential without strategies or progress.'],
 ['Scarcity mindset', 'Belief that resources and opportunities are limited, leading to fear and not sharing.'],
 ['Four zones', 'Comfort, Fear, Learning, Growth.'],
 ['ABRA', 'Acknowledge, Breathe, Release, Align – to end negative self-talk.'],
 ['4R framework', 'ReCharge, ReSource, ReFrame, ReFocus.']].forEach(([t, d]) => GLOSS(t, d, 9));
[['Excuses + others’ opinions', 'Fear zone.'],
 ['New skills + mistakes', 'Learning zone.'],
 ['Purpose + new goals', 'Growth zone.'],
 ['Withholding information to win', 'Competition mindset.'],
 ['Strengths and mentors', 'ReSource.'],
 ['Adjust expectations and habits', 'ReFrame.'],
 ['What you resist…', '…persists (ABRA).']].forEach(([f, b]) => CARD(f, b, 9));
