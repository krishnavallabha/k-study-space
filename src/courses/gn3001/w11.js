/* ===================== SPG WEEK 11 — Engineering sense ===================== */
WEEK({ course: 'gn3001', n: 11, title: 'Engineering Sense',
  blurb: 'Engineering sense is a set of thinking habits: plan before acting, estimate before computing, audit against natural laws, and dig to root causes. Alongside sit habits such as big picture thinking, the current perspective, abstraction vs detailing, divide and conquer, taxonomy, units, associative understanding, benchmarks, mental models and crude experiments.',
  topics: [
    { title: '11.1 Planning, estimation, technical auditing and cause and effect', cs: ['eng-planning'] },
    { title: '11.2 Engineering-sense habits', cs: ['eng-habits'] }] });

/* ---------------- 11.1 Planning ---------------- */
C({ id: 'eng-planning', week: 11, title: 'Planning, approximation and estimation, technical auditing, cause and effect', pri: 'High', prereq: [],
  src: 'SPG end-term notes W11 (planning; approximation and estimation; technical auditing; cause and effect; making things better) · end-term PYQs 2023 T2 – 2026 T2 (planning is the most-tested W11 topic)',
  oneLine: 'Planning = deciding beforehand what, how, when and by whom, to use resources well (think before acting); it also prepares for disasters. Approximation and estimation give an immediate feel for what to expect. Technical auditing verifies conformity with natural laws (conservation of mass, energy, money). Root-cause analysis asks “why?” repeatedly.',
  misShort: 'Treating auditing as financial checking only, or two parallel outcomes as cause and effect.',
  intu: R`<p>Before pouring concrete for a 20-storey tower, an engineer estimates the loads with round numbers on a napkin. If the napkin says 5,000 tonnes and the software says 50, something is wrong – and she knows it in a minute. Later an audit checks that what went in equals what came out. None of this needs advanced maths; it needs habits.</p><p>The question this concept answers: <b>how do engineers think before, during and after doing the work?</b></p>`,
  why: R`<ul><li>Planning definitions and statements appear in almost every end-term paper; cause-and-effect pairs (two statements, five options) recur in 2023 T2 and 2023 T3.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Planning</b> — deciding beforehand which tasks to do, how, when and by whom, to optimally use resources for a goal. Think before acting; logically connect tasks, people, material and time. Also avoids disasters and provides safety for managing them. Management texts add: choosing among alternative courses of action.',
    '<b>Organising / controlling</b> — structuring people and roles; comparing actual with plan.',
    '<b>Approximation</b> — quick calculations for quick, meaningful decisions. <b>Estimation</b> — closely tied to planning; evolve a process to reach a goal. Both give an immediate feel for what is anticipated.',
    '<b>Technical auditing</b> — verifying that what is happening is within reasonable limits, as per plan and laws: conformity with natural laws such as conservation of mass, energy, quantity, momentum, currency. Spots anomalies and deficiencies.',
    '<b>Applying principles</b> — using a newly learnt principle in practical situations.',
    '<b>Cause and effect</b> — what caused it, what will it cause; ask “why?” repeatedly to reach the <b>root cause</b>.',
    '<b>Making things better</b> — continuous improvement; the history of a product opens room to innovate.']))
    + '<p><b>In words:</b> plan, estimate, check against laws that cannot be broken, and keep asking why.</p>',
  vis: M.table(['Pair of statements', 'Usual key'], [['A happened, then B was a response to it', 'A cause, B effect'], ['A and B both follow from one event (rain → umbrellas and raincoats)', 'Effects of a common cause'], ['A and B unrelated', 'Effects of independent causes'], ['A and B both explain C', 'Independent causes']], 'Reading two-statement cause-and-effect items.'),
  ex: [
    M.ex('Introductory', R`<p>Checking that a factory’s output mass plus waste equals its input mass is…</p>`, R`<p><b>Technical auditing</b> (conservation of mass).</p>`),
    M.ex('Standard', R`<p>I. The city saw record rainfall this week. II. Several schools were closed. Relationship?</p>`, R`<p><b>I is the cause and II the effect</b>.</p>`),
    M.ex('Exam-level', R`<p>A machine keeps tripping. Maintenance replaces the fuse each time. Apply root-cause analysis.</p>`, R`<p>Why trip? Overload. Why overload? Motor drawing excess current. Why? Worn bearing. Replacing the fuse treats the symptom; replacing the bearing removes the <b>root cause</b>.</p>`)],
  math: M.rule(R`<p><b>Before → plan and estimate. During/after → audit against conservation laws. Problem → ask why until the root cause. Two parallel outcomes → common cause.</b></p>`)
    + M.why([['Estimation = exact calculation', 'it gives an immediate feel, not precision.'],
      ['Auditing = finance only', 'technical auditing uses natural laws.'],
      ['Sequence = causation', 'two parallel outcomes often share a cause.']]),
  conn: R`<p><b>Earlier:</b> systems thinking (Week 10): circular cause and effect.</p><p><b>Next:</b> engineering-sense habits (11.2); time planning (Week 12).</p>`,
  mis: M.ul(['Planning is not just scheduling; it includes choosing tasks, people and resources.', 'Common cause vs independent causes.', 'Estimation is part of planning, not a separate afterthought.']),
  exam: R`<p><b>How it is asked:</b> definition statements, two-statement cause/effect with five fixed options, which-principle scenarios. <b>Fast method:</b> for cause/effect, ask whether one event can explain both.</p>`
});
Q({ cp: 'eng-planning', type: 'mcq', diff: 'easy', q: 'Technical auditing verifies conformity with…', opts: ['Natural laws such as conservation of mass and energy', 'Only financial records', 'Employee feedback', 'Market trends'], ans: 0,
  why: ['Correct.', 'Too narrow.', 'No.', 'No.'], sol: 'Auditing = verify against well-established natural laws.' });
Q({ cp: 'eng-planning', type: 'mcq', diff: 'moderate', q: 'I. Petrol prices rose sharply. II. Bus ridership increased. Relationship?', opts: ['I cause, II effect', 'II cause, I effect', 'Both independent causes', 'Effects of a common cause', 'Effects of independent causes'], ans: 0,
  why: ['Correct: dearer petrol pushes people to buses.', 'Reversed.', 'They are linked.', 'I directly explains II.', 'Linked.'], sol: 'I explains II directly.' });
Q({ cp: 'eng-planning', type: 'mcq', diff: 'moderate', q: 'Which is NOT part of planning as defined in the notes?', opts: ['Deciding tasks beforehand', 'Deciding who does them', 'Verifying results against conservation laws', 'Preparing for disasters'], ans: 2,
  why: ['Part.', 'Part.', 'Correct: that is auditing.', 'Part.'], sol: 'Verification is technical auditing.' });
Q({ cp: 'eng-planning', type: 'short', diff: 'hard', q: 'You must organise a 300-person college fest with a fixed budget. Show how planning, estimation and technical auditing each help.',
  model: '<p><b>Planning</b>: list tasks (venue, food, stage, security), assign owners and deadlines, connect people, material and time; add a contingency plan for rain or crowding. <b>Estimation</b>: quick numbers – 300 people × 2 meals × ₹100 ≈ ₹60,000 for food; toilets and exits per head – to see early whether the budget works. <b>Technical auditing</b>: during and after, check that money in equals money out plus balance (conservation of currency) and that tickets sold ≈ entries counted, to spot leakages or anomalies.</p>' });

/* ---------------- 11.2 Habits ---------------- */
C({ id: 'eng-habits', week: 11, title: 'Engineering-sense habits: big picture, current perspective, abstraction, divide and conquer and more', pri: 'Medium', prereq: ['eng-planning'],
  src: 'SPG end-term notes W11 (current perspective; big picture; abstraction vs detailing; divide and conquer; taxonomy; units; associative understanding; list of further habits) · Simon (bounded rationality) · end-term PYQs 2023 T2 – 2026 T2',
  oneLine: 'Current perspective: what works in one context may not in another. Big picture: broader view, more solutions. Abstraction: the function or principle; detailing: a specific form. Divide and conquer: functional decomposition. Taxonomy: naming to communicate. Units and dimensions: numbers with a feel. Associative understanding: link similar phenomena (water, current, traffic flow). Also: benchmarks, induction/deduction, interpolation/extrapolation, mental models, simplification, cost analysis, crude experimentation, bounded rationality.',
  misShort: 'Confusing abstraction (shared principle) with associative understanding (linking one system to a similar one).',
  intu: R`<p>An engineer who understands that water pressure pushes flow through pipes can guess how voltage pushes current through wires, and even how traffic piles up at a narrow bridge. She has not learned three subjects; she has learned one pattern three times.</p><p>The question this concept answers: <b>which thinking habits make engineers quick and sensible across problems?</b></p>`,
  why: R`<ul><li>Habit match items and “which principles were missed?” scenarios (e.g. a university building planned from outdated data) appear across end-term papers.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Understanding the current perspective</b> — gauge the situation; the same process need not work in another context.',
    '<b>Big picture thinking</b> — a broader perspective expands opportunities and solutions.',
    '<b>Abstraction</b> — the function, principle or mechanism behind a scenario. <b>Detailing</b> — a specific form with that function.',
    '<b>Divide and conquer</b> — functional decomposition into sub-problems: ease, focus, easier planning, teamwork.',
    '<b>Taxonomy</b> — naming and classifying concepts to communicate (lever, gear, leverage).',
    '<b>Units and dimensions</b> — every quantity has a unit; relate quantities to get a feel.',
    '<b>Associative understanding</b> — connect one system to a similar one (water flow, current, traffic).',
    '<b>Benchmark</b> — a reference to compare against. <b>Induction</b> — specific → general; <b>deduction</b> — general → specific.',
    '<b>Interpolation / extrapolation</b>; <b>mental models</b> (a “cartoon in mind”); <b>simplification</b>; <b>documenting</b>; <b>statistical tools</b>; <b>cost analysis</b>; <b>exchange of ideas</b>; <b>diffusion and irreversibility</b>.',
    '<b>Crude experimentation</b> — quick, cheap tests. <b>Bounded rationality</b> (Simon) — choosing “good enough” under limited time and information.']))
    + '<p><b>In words:</b> zoom out, check context, find the principle, split the job, name things, keep units, and borrow patterns from similar systems.</p>',
  vis: M.table(['Habit', 'Signal words in a stem'], [['Current perspective', '“worked there, fails here”, context changed'], ['Big picture', 'broader view, connections'], ['Abstraction', 'function, principle, mechanism behind'], ['Divide and conquer', 'break into sub-tasks, modules'], ['Associative understanding', 'similar to, like water flow'], ['Bounded rationality', 'good enough, limited time and data']], 'Spotting the habit.'),
  ex: [
    M.ex('Introductory', R`<p>A team splits an app into login, payments and catalogue modules, each with an owner. Which habit?</p>`, R`<p><b>Divide and conquer</b>.</p>`),
    M.ex('Standard', R`<p>A process that worked in a small Kerala plant fails in a large Gujarat plant. Which habit was missed?</p>`, R`<p><b>Understanding the current perspective</b>: context changed.</p>`),
    M.ex('Exam-level', R`<p>A university plans a new hostel using admissions growth from 2010–2019, ignoring a recent shift to online degrees. Which principles were missed?</p>`, R`<p><b>Estimation</b> (bad extrapolation), <b>current perspective</b> (today’s context) and <b>big picture</b> (wider trend).</p>`)],
  math: M.rule(R`<p><b>Context → current perspective. Principle → abstraction. Similar system → associative. Split → divide and conquer. Good enough → bounded rationality.</b></p>`)
    + M.why([['Abstraction = vague thinking', 'it is extracting the underlying principle.'],
      ['Big picture = ignore detail', 'judicious use of both is the habit.'],
      ['Mental models are always reliable', 'they help but can mislead if not updated.']]),
  conn: R`<p><b>Earlier:</b> systems habits (Week 10) – big picture and mental models appear there too.</p><p><b>Next:</b> time management’s “big picture” P (Week 12).</p>`,
  mis: M.ul(['Abstraction vs associative understanding (some keys accept either – read the stem).', 'Induction vs deduction direction.', 'Picking one principle when a scenario misses several.']),
  exam: R`<p><b>How it is asked:</b> which-habit scenarios and multi-principle items. <b>Fast method:</b> map the signal words in the table.</p>`
});
Q({ cp: 'eng-habits', type: 'mcq', diff: 'easy', q: 'Seeing that water flow, electric current and traffic share features is…', opts: ['Associative understanding', 'Taxonomy', 'Divide and conquer', 'Cost analysis'], ans: 0,
  why: ['Correct.', 'Naming.', 'Splitting.', 'Money.'], sol: 'Connecting similar phenomena = associative understanding.' });
Q({ cp: 'eng-habits', type: 'mcq', diff: 'moderate', q: 'Going from “every metal expands when heated” to predicting that a specific steel rail will expand is…', opts: ['Induction', 'Deduction', 'Interpolation', 'Benchmarking'], ans: 1,
  why: ['Specific → general.', 'Correct: general → specific.', 'Estimating between known values.', 'Comparing to a reference.'], sol: 'General rule → specific case = deduction.' });
Q({ cp: 'eng-habits', type: 'mcq', diff: 'moderate', q: 'With two days and partial data, a manager picks a vendor that meets all must-haves without searching further. This is…', opts: ['Bounded rationality', 'Big picture thinking', 'Abstraction', 'Technical auditing'], ans: 0,
  why: ['Correct: satisficing under limits.', 'No.', 'No.', 'No.'], sol: 'Good enough under limited time and information.' });
Q({ cp: 'eng-habits', type: 'short', diff: 'hard', q: 'Explain abstraction vs detailing with an engineering example, and why using both helps innovation.',
  model: '<p><b>Abstraction</b>: identify the function or principle – e.g. “convert rotary motion into linear motion”. <b>Detailing</b>: pick a specific form – rack and pinion, lead screw or cam. Abstracting frees you from the first design you think of and opens alternatives; detailing turns the chosen principle into something buildable. Judicious switching between the two drives innovation and implementation.</p>' });

/* ---------------- Glossary and flashcards ---------------- */
[['Planning', 'Deciding beforehand what, how, when and by whom, to use resources well.'],
 ['Estimation', 'Quick reckoning that gives an immediate feel for what to expect.'],
 ['Technical auditing', 'Verification against natural laws such as conservation of mass and energy.'],
 ['Root-cause analysis', 'Asking “why?” repeatedly to find the real cause.'],
 ['Abstraction', 'The function, principle or mechanism behind a scenario.'],
 ['Associative understanding', 'Linking one system to a similar one to understand it.'],
 ['Bounded rationality', 'Choosing “good enough” under limited time and information.']].forEach(([t, d]) => GLOSS(t, d, 11));
[['Think before acting', 'Planning.'],
 ['Mass in = mass out check', 'Technical auditing.'],
 ['Umbrella and raincoat sales both rise', 'Effects of a common cause.'],
 ['Worked there, fails here', 'Current perspective.'],
 ['Split into modules', 'Divide and conquer.'],
 ['General → specific', 'Deduction.'],
 ['Cardboard prototype with five users', 'Crude experimentation.']].forEach(([f, b]) => CARD(f, b, 11));
