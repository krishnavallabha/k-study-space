/* ===================== SPG WEEK 12 — Personal and professional development ===================== */
WEEK({ course: 'gn3001', n: 12, title: 'Personal and Professional Development',
  blurb: 'Stress is a deviation from a system’s natural balance; moderate stress helps, too much harms. Manage it by managing energy (rhythm, sleep, meditation, breathing, food, movement, kindness) and time (the six Ps). Motivation and careers rest on needs (Maslow, ERG), goals (specific, difficult, accepted, with feedback) and career management.',
  topics: [
    { title: '12.1 Stress, energy and time', cs: ['stress-energy'] },
    { title: '12.2 Motivation, goals and career management', cs: ['career-motivation'] }] });

/* ---------------- 12.1 Stress and energy ---------------- */
C({ id: 'stress-energy', week: 12, title: 'Managing stress, energy and time', pri: 'High', prereq: ['ei-basics'],
  src: 'SPG end-term notes W12 (stress as deviation from natural state; manage energy; six Ps of time) · Yerkes–Dodson (inverted U) · end-term PYQs 2023 T2 – 2026 T2 (stress statements; meditation; amygdala)',
  oneLine: 'Stress = deviation from a system’s natural state of order and balance; it can be internal or external, and arises when an outcome is uncertain and important. Moderate stress improves performance (inverted U). Manage energy: circadian rhythm, meditation, journaling, gratitude, sleep, breathing, nutrition, movement, kindness. Manage time with six Ps: Big picture, Prepare, Prioritise (Eisenhower, 80/20, learn to say no), Plan, be Productive, Perform.',
  misShort: 'Thinking the goal is zero stress, or that suppressing feelings is coping.',
  intu: R`<p>Before an exam, a little stress sharpens you; on the night before, too much blanks your mind. The same mechanism helps and hurts depending on the dose. The course’s answer is not “avoid stress” but “manage your energy and time so the dose stays useful”.</p><p>The question this concept answers: <b>what is stress, when does it help, and what practical levers manage it?</b></p>`,
  why: R`<ul><li>Stress definitions and statement sets appear in most end-term papers since 2024; meditation and amygdala items link back to Week 5.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Stress</b> — deviation from the natural state of order and balance of a system (mind–body, part of a bigger system). Internal or external. Felt when an outcome is perceived as both uncertain and important.',
    '<b>Inverted U</b> (Yerkes–Dodson) — performance rises with moderate arousal and falls with too much.',
    '<b>Circadian rhythm</b> — the body clock aligned to day–night cycles.',
    '<b>Meditation</b> — raises default energy, reduces amygdala hijack, supports flow, increases neuroplasticity and EI, reduces anxiety.',
    '<b>Sleep</b> — repair and regeneration; deep sleep consolidates memory. <b>Breathing</b>, <b>nutrition</b>, <b>movement</b>, <b>gratitude</b>, <b>kindness</b> (oxytocin, serotonin, “helper’s high”).',
    '<b>Six Ps of time</b> — Big picture (what you want in 4–5 years), Prepare (lists, estimates, deadlines), Prioritise (Eisenhower matrix, 80/20 Pareto, learn to say no), Plan (map tasks to productive hours, block time), be Productive (consistency, fewer distractions, no multitasking), Perform (start; progress not perfection; process not outcome).',
    '<b>1% better daily</b> — 1.01<sup>365</sup> ≈ 37.8.']))
    + '<p><b>In words:</b> keep stress in the useful band by protecting energy and spending time on what matters.</p>',
  vis: M.table(['Eisenhower', 'Urgent', 'Not urgent'], [['<b>Important</b>', 'Do now', 'Schedule (most growth lives here)'], ['<b>Not important</b>', 'Delegate', 'Drop']], 'The Eisenhower matrix used in “Prioritise”.'),
  ex: [
    M.ex('Introductory', R`<p>True or false: the aim of stress management is to remove all stress.</p>`, R`<p><b>False</b>: moderate stress improves performance.</p>`),
    M.ex('Standard', R`<p>A student blocks 7–9 a.m. for deep work because she is sharpest then. Which P?</p>`, R`<p><b>Plan</b>: map tasks to productive times of day.</p>`),
    M.ex('Exam-level', R`<p>How many times better is someone who improves 1% a day for a year? (Round.)</p>`, R`<p>1.01<sup>365</sup> ≈ <b>37.8</b> – the notes’ “37 times”.</p>`)],
  math: M.rule(R`<p><b>Uncertain + important → stress. Moderate is useful. “All”, “suppress”, “always harmful” → false.</b></p>`)
    + M.why([['Stress is always harmful', 'moderate stress helps (inverted U).'],
      ['Suppressing feelings copes with stress', 'acknowledging and releasing them does (Week 5, 6R).'],
      ['Multitasking saves time', 'the notes say avoid multitasking.']]),
  conn: R`<p><b>Earlier:</b> amygdala hijack and 6R (Week 5); 4R ReCharge (Week 9).</p><p><b>Next:</b> motivation and goals (12.2).</p>`,
  mis: M.ul(['Some keys treat stress as a flow and resilience as a stock – read stock/flow items carefully.', 'Prioritise vs Plan in the six Ps.', 'Kindness is listed as an energy booster, not just a value.']),
  exam: R`<p><b>How it is asked:</b> statement sets, definition, which-P items. <b>Fast method:</b> absolute words are false; uncertainty + importance define stress.</p>`
});
Q({ cp: 'stress-energy', type: 'mcq', diff: 'easy', q: 'Per the course, stress is…', opts: ['A deviation from a system’s natural state of balance', 'Always caused by work', 'A purely external force', 'The same as anxiety disorder'], ans: 0,
  why: ['Correct.', 'Can be internal or external.', 'Can be internal.', 'No.'], sol: 'Deviation from the natural state of order and balance.' });
Q({ cp: 'stress-energy', type: 'num', diff: 'moderate', q: 'Improving 1% every day compounds to how many times after 365 days? (1 decimal)', ans: 37.8, tol: 0.1, sol: '1.01^365 ≈ 37.78.' });
Q({ cp: 'stress-energy', type: 'mcq', diff: 'moderate', q: 'Using the 80/20 rule and learning to say no belong to which P?', opts: ['Prepare', 'Prioritise', 'Plan', 'Perform'], ans: 1,
  why: ['Lists and estimates.', 'Correct.', 'Time-blocking.', 'Just do it.'], sol: 'Prioritise: Eisenhower, Pareto, say no.' });
Q({ cp: 'stress-energy', type: 'short', diff: 'hard', q: 'Explain the inverted-U link between stress and performance and give two energy practices from the course that keep a student in the useful zone.',
  model: '<p>Performance rises with moderate stress (focus, alertness) and falls once stress is excessive (anxiety, poor recall). Two practices: <b>meditation</b> lowers amygdala reactivity and restores calm focus; <b>sleep</b> aligned to the circadian rhythm restores energy and consolidates memory. Breathing, exercise and planned breaks also qualify.</p>' });

/* ---------------- 12.2 Motivation and careers ---------------- */
C({ id: 'career-motivation', week: 12, title: 'Motivation (Maslow, ERG), goal-setting and career management', pri: 'High', prereq: [],
  src: 'Maslow (hierarchy of needs; modern view that needs overlap) · Alderfer (ERG) · Locke and Latham (goal-setting theory) · SPG book chapter 12 · end-term PYQs 2023 T2 – 2026 T2 (Maslow case blocks; goal-setting statements; career management)',
  oneLine: 'Maslow: physiological → safety → belonging → esteem → self-actualisation; in practice needs overlap and several are pursued at once. ERG: Existence (physiological + safety), Relatedness (belonging + external esteem), Growth (self-esteem + self-actualisation). Goal-setting: specific, difficult, accepted goals with feedback beat “do your best” (SMART = Specific, Measurable, Achievable, Relevant, Time-bound). Career management: helping employees understand and use their skills inside and after the organisation.',
  misShort: 'Placing a person at only one Maslow level when the case shows several needs at once.',
  intu: R`<p>A well-paid engineer with a secure job and good friends at work still feels flat – her manager never acknowledges her ideas. Pay rises will not fix that; recognition will. Knowing which need is unmet tells a manager which lever to pull.</p><p>The question this concept answers: <b>what drives people, and how do goals and careers channel it?</b></p>`,
  why: R`<ul><li>Maslow scenario blocks appear in 2025 T2 and 2026 T1 (four to five questions each) and in SA items.</li><li>Goal-setting statements and career management definitions recur across papers.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Physiological</b> — food, water, rest. <b>Safety</b> — job security, health, stable income.',
    '<b>Belonging</b> — friends, team, acceptance. <b>Esteem</b> — recognition, respect, status (external) and self-respect (internal).',
    '<b>Self-actualisation</b> — becoming what one can be; fulfilling one’s potential.',
    '<b>Modern view</b> — needs overlap; people pursue several at once; order can vary by culture and situation.',
    '<b>ERG</b> (Alderfer) — Existence, Relatedness, Growth; frustration of a higher need can lead to regression to a lower one.',
    '<b>Goal-setting theory</b> (Locke and Latham) — specific, difficult goals that are accepted and paired with feedback raise performance; effects weaken on very complex tasks.',
    '<b>SMART</b> — Specific, Measurable, Achievable, Relevant, Time-bound.',
    '<b>Career management</b> — organisational support (skills audits, internal mobility, outplacement) for employees to understand and use their skills, inside the firm and after they leave.']))
    + '<p><b>In words:</b> find the unmet need, set a specific and accepted goal with feedback, and help people grow their careers.</p>',
  vis: M.ladder([{ t: 'Self-actualisation', d: 'potential' }, { t: 'Esteem', d: 'recognition, self-respect' }, { t: 'Belonging', d: 'friends, team' }, { t: 'Safety', d: 'security, income' }, { t: 'Physiological', d: 'food, rest' }], { top: 'higher', bottom: 'basic', cap: 'Maslow’s hierarchy. Modern view: levels overlap and are pursued together.' }),
  ex: [
    M.ex('Introductory', R`<p>A worker moves to a lower-paid job because it offers a permanent contract. Which need?</p>`, R`<p><b>Safety</b>.</p>`),
    M.ex('Standard', R`<p>Map Maslow’s belonging to ERG.</p>`, R`<p><b>Relatedness</b>.</p>`),
    M.ex('Exam-level', R`<p>Which goal is more motivating: “do your best on sales” or “raise repeat sales from 20% to 30% by March, reviewed fortnightly”? Why?</p>`, R`<p>The second: <b>specific, difficult, time-bound, with feedback</b> – goal-setting theory.</p>`)],
  math: M.rule(R`<p><b>Pay/security → safety. Friends/team → belonging. Recognition → esteem. Lifelong ambition → self-actualisation. Specific + difficult + accepted + feedback → higher performance.</b></p>`)
    + M.why([['People are at exactly one level', 'modern reading: needs overlap.'],
      ['Easy goals motivate most', 'difficult, specific goals do (if accepted).'],
      ['Career management ends at exit', 'it includes support after leaving (outplacement).']]),
  conn: R`<p><b>Earlier:</b> lead self (Week 4); growth zone’s “new goals” (Week 9).</p><p><b>Next:</b> apply to your own development plan.</p>`,
  mis: M.ul(['Esteem split across Relatedness and Growth in ERG.', 'SMART letters altered in distractors.', 'Career development vs career management.']),
  exam: R`<p><b>How it is asked:</b> scenario blocks placing characters on Maslow levels, ERG mapping, goal statements. <b>Fast method:</b> look for the unmet need, not the met ones.</p>`
});
Q({ cp: 'career-motivation', type: 'mcq', diff: 'easy', q: 'Which ERG category covers physiological and safety needs?', opts: ['Existence', 'Relatedness', 'Growth', 'Esteem'], ans: 0,
  why: ['Correct.', 'Belonging + external esteem.', 'Self-esteem + self-actualisation.', 'Not an ERG category.'], sol: 'E = physiological + safety.' });
Q({ cp: 'career-motivation', type: 'mcq', diff: 'moderate', q: 'Which goal best follows goal-setting theory?', opts: ['“Do your best this quarter.”', '“Cut average ticket resolution time from 6 h to 4 h by 31 March, with a weekly dashboard.”', '“Try to be faster.”', '“Resolve every ticket instantly.”'], ans: 1,
  why: ['Vague.', 'Correct: specific, difficult, time-bound, with feedback.', 'Vague.', 'Not achievable, so not accepted.'], sol: 'Specific + difficult + accepted + feedback.' });
Q({ cp: 'career-motivation', type: 'mcq', diff: 'moderate', q: 'An employee with a secure job and friendly team feels unrecognised for her ideas. Which need is unmet?', opts: ['Safety', 'Belonging', 'Esteem', 'Physiological'], ans: 2,
  why: ['Met.', 'Met.', 'Correct.', 'Met.'], sol: 'Recognition = esteem.' });
Q({ cp: 'career-motivation', type: 'short', diff: 'hard', q: 'A manager plans to motivate a team of young engineers only through bonuses. Using Maslow (modern view) and goal-setting theory, critique the plan.',
  model: '<p>Bonuses address lower-level needs (safety/existence), which are likely already met for salaried engineers. In the modern view of Maslow, they also seek belonging (team identity), esteem (recognition of ideas) and self-actualisation (challenging work) at the same time. Goal-setting theory adds that specific, challenging, accepted goals with regular feedback motivate more than vague targets. A better plan combines fair pay with recognition, growth projects and clear goals with feedback.</p>' });

/* ---------------- Glossary and flashcards ---------------- */
[['Stress', 'Deviation from a system’s natural state of balance; felt when outcomes are uncertain and important.'],
 ['Inverted U', 'Performance rises with moderate stress and falls with excess.'],
 ['Six Ps', 'Big picture, Prepare, Prioritise, Plan, Productive, Perform.'],
 ['Maslow', 'Physiological, safety, belonging, esteem, self-actualisation.'],
 ['ERG', 'Existence, Relatedness, Growth (Alderfer).'],
 ['Goal-setting theory', 'Specific, difficult, accepted goals with feedback raise performance.'],
 ['Career management', 'Helping employees understand and use their skills inside and after the organisation.']].forEach(([t, d]) => GLOSS(t, d, 12));
[['Remove all stress?', 'No: moderate stress helps.'],
 ['1.01^365', '≈ 37.8.'],
 ['80/20 rule', 'Prioritise (Pareto).'],
 ['Recognition unmet', 'Esteem.'],
 ['Belonging in ERG', 'Relatedness.'],
 ['SMART', 'Specific, Measurable, Achievable, Relevant, Time-bound.'],
 ['Outplacement support', 'Career management.']].forEach(([f, b]) => CARD(f, b, 12));
