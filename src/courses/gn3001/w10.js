/* ===================== SPG WEEK 10 — Systems thinking ===================== */
WEEK({ course: 'gn3001', n: 10, title: 'Systems Thinking',
  blurb: 'A system is elements, interconnections and a purpose; a heap is just a pile. Behaviour comes from structure: stocks and flows, feedback loops and delays. Systems thinkers practise a set of habits (big picture, successive approximation, time delays, leverage) and recognise recurring traps such as fixes that backfire and shifting the burden.',
  topics: [
    { title: '10.1 Systems, stocks, flows and feedback', cs: ['systems-basics'] },
    { title: '10.2 Habits of a systems thinker and system archetypes', cs: ['systems-habits'] }] });

/* ---------------- 10.1 Systems basics ---------------- */
C({ id: 'systems-basics', week: 10, title: 'What a system is: elements, interconnections, purpose, stocks, flows and feedback loops', pri: 'High', prereq: [],
  src: 'SPG end-term notes W10 (definition; benefits; whole ≠ sum; systems view; rainwater and WFH examples) · Meadows, “Thinking in Systems” (heap vs system; purpose from behaviour; stocks and flows) · Senge, “The Fifth Discipline” (leverage) · end-term PYQs 2023 T2 – 2026 T2',
  oneLine: 'System = interconnected set of elements coherently organised to achieve something: elements + interconnections + purpose. A heap has no interconnections, so halving it leaves a smaller heap. Stocks are accumulations (levels); flows change them (rates). Reinforcing loops amplify; balancing loops stabilise. Structure generates behaviour.',
  misShort: 'Calling a rate a stock, or reading a system’s purpose from its stated goals instead of its behaviour.',
  intu: R`<p>Chennai’s rainwater-harvesting mandate worked brilliantly at first. Years later, denser housing, paved ground and higher demand changed the picture. Nothing about the pipes had failed; the system around them had changed. Looking only at the pipes, you would never see why.</p><p>The question this concept answers: <b>what makes something a system, and how does its structure produce its behaviour?</b></p>`,
  why: R`<ul><li>Heap vs system, stocks vs flows, loop polarity and “purpose” statements recur in nearly every end-term paper since 2023 T2.</li><li>2024 T1 had a causal-loop diagram to classify; 2025 T3 and 2026 T1 had stock–flow items.</li></ul>`,
  formal: M.def(M.lines([
    '<b>System</b> — an interconnected set of elements coherently organised to achieve something. Needs <b>elements</b>, <b>interconnections</b> and a <b>function/purpose</b>.',
    '<b>Heap</b> — a collection without interconnections: add or remove parts and it is still a (smaller) heap. Halve a car and you have no car.',
    '<b>Whole ≠ sum of parts</b> — behaviour emerges from interactions (blind men and the elephant).',
    '<b>Purpose</b> — deduced from behaviour, not from rhetoric or stated goals (Meadows).',
    '<b>Open vs closed</b> — depends on where you draw the boundary.',
    '<b>Stock</b> — an accumulation you can measure at a point in time (water in a tank, employees, goodwill).',
    '<b>Flow</b> — a rate that changes a stock per period (inflow, outflow, hiring per month).',
    '<b>Reinforcing (positive) loop</b> — change amplifies itself (compound interest, word of mouth). Even number of “opposite” links.',
    '<b>Balancing (negative) loop</b> — change is pushed back towards a goal (thermostat). Odd number of “opposite” links.',
    '<b>Leverage point</b> (Senge) — a place where a small, well-focused change produces significant, enduring improvement.']))
    + '<p><b>In words:</b> find the parts, the links and what the whole actually does; then look for what accumulates and what loops back.</p>',
  vis: M.table(['Idea', 'Test question', 'Example'], [['System vs heap', 'Does removing half destroy the function?', 'Car vs pile of sand'], ['Stock', 'Can I measure it at an instant?', 'Bank balance'], ['Flow', 'Is it “per period”?', 'Monthly salary'], ['Reinforcing loop', 'Does more lead to even more?', 'Viral sign-ups'], ['Balancing loop', 'Does it pull back to a target?', 'Thermostat']], 'Five tests that settle most systems items.'),
  ex: [
    M.ex('Introductory', R`<p>Is a pile of bricks a system?</p>`, R`<p><b>No</b>: no interconnections or purpose; it is a heap. A wall built from them is a system.</p>`),
    M.ex('Standard', R`<p>Classify: number of subscribers; new subscriptions per week; cancellations per week.</p>`, R`<p>Subscribers = <b>stock</b>; new subscriptions and cancellations = <b>inflow</b> and <b>outflow</b>.</p>`),
    M.ex('Exam-level', R`<p>A loop: more traffic → more road widening (s) → more road capacity (s) → less congestion (o) → … traffic. Is it reinforcing or balancing?</p>`, R`<p>One “o” link → odd → <b>balancing</b>. In the long run induced demand adds a reinforcing loop – why widening rarely ends congestion.</p>`)],
  math: M.rule(R`<p><b>Elements + interconnections + purpose = system. Level = stock, rate = flow. Odd “o” links = balancing. Purpose = what it does.</b></p>`)
    + M.why([['Positive loop = good outcome', '“positive” means reinforcing; it can amplify a bad trend.'],
      ['Stated goal = purpose', 'Meadows: read purpose from behaviour.'],
      ['CLDs are quantitative', 'they are qualitative maps; stock-and-flow models quantify.']]),
  conn: R`<p><b>Earlier:</b> team synergy (Week 1) is “whole ≠ sum” for people.</p><p><b>Next:</b> habits and archetypes (10.2); cause and effect in engineering sense (Week 11).</p>`,
  mis: M.ul(['Goodwill or trust is a stock even though it is intangible.', 'An open/closed system label is not fixed; it depends on the boundary.', 'Leverage is not “the biggest effort”; it is the best-placed small change.']),
  exam: R`<p><b>How it is asked:</b> heap-vs-system statements, stock/flow classification, loop polarity from a diagram, leverage scenario. <b>Fast method:</b> apply the five tests in the table.</p>`
});
Q({ cp: 'systems-basics', type: 'mcq', diff: 'easy', q: 'Which three things does every system need?', opts: ['Elements, interconnections, purpose', 'Inputs, outputs, feedback', 'Stocks, flows, delays', 'People, process, technology'], ans: 0,
  why: ['Correct (Meadows; course notes).', 'Describes behaviour, not the definition.', 'Structure details.', 'A management slogan.'], sol: 'Elements + interconnections + function/purpose.' });
Q({ cp: 'systems-basics', type: 'mcq', diff: 'moderate', q: 'Which is a flow?', opts: ['Water in a reservoir', 'Number of employees today', 'Litres of rain per day into the reservoir', 'Customer goodwill'], ans: 2,
  why: ['Stock.', 'Stock.', 'Correct: a per-period rate.', 'Stock (intangible).'], sol: 'Flows are rates; stocks are levels.' });
Q({ cp: 'systems-basics', type: 'num', diff: 'moderate', q: 'A loop has links s, o, s, o, o. How many “o” links, and is the number odd? Enter the count of “o” links.', ans: 3, tol: 0, sol: 'Three “o” links → odd → balancing loop.' });
Q({ cp: 'systems-basics', type: 'short', diff: 'hard', q: 'Use the work-from-home example to show why “problems and solutions cannot be viewed in isolation”.',
  model: '<p>The pandemic forced a WFH shift that solved an immediate safety problem. But WFH interacted with other parts of the system: employees reorganised their lives, commuting costs fell, and team routines changed. When companies asked people to return, they met reluctance and new management problems. A fix in one part changed the connections, so the later “problem” was created by the earlier “solution”. A systems view anticipates such interactions.</p>' });

/* ---------------- 10.2 Habits and archetypes ---------------- */
C({ id: 'systems-habits', week: 10, title: 'Habits of a systems thinker and system archetypes', pri: 'High', prereq: ['systems-basics'],
  src: 'SPG end-term notes W10 (habits list) · Waters Foundation “Habits of a Systems Thinker” · Senge, “The Fifth Discipline” (archetypes) · end-term PYQs 2023 T2 – 2026 T2 (habit match and SA items; archetype items)',
  oneLine: 'Habits: see the big picture; observe change over time; successive approximation (check results, change actions); surface and test assumptions; see circular cause and effect; consider short-term, long-term and unintended consequences; recognise time delays; watch accumulations and rates; resist quick conclusions; use structure to find leverage; make connections; consider mental models; change perspectives; structure generates behaviour (avoid blame). Archetypes: fixes that backfire, shifting the burden, limits to growth, drifting goals, tragedy of the commons, escalation, success to the successful.',
  misShort: 'Confusing successive approximation (check and adjust) with recognising time delays (wait before judging).',
  intu: R`<p>A sales manager misses target, so she pushes discounts. Sales jump this quarter – and next quarter customers wait for discounts, so sales fall, so she discounts more. She is not lazy or stupid; the structure she built is producing the behaviour.</p><p>The question this concept answers: <b>what do systems thinkers habitually do, and which traps keep recurring?</b></p>`,
  why: R`<ul><li>Habit match items and “which habit is shown?” scenarios appear in most end-term papers; SA questions ask you to name and explain a habit or archetype (2023 T3, 2025 T2, 2026 T2).</li></ul>`,
  formal: M.def(M.lines([
    '<b>Big picture</b> — the forest and the tree. <b>Change over time</b> — patterns and trends.',
    '<b>Successive approximation</b> — gather information to assess progress, then adjust actions.',
    '<b>Surfaces and tests assumptions</b>. <b>Circular cause and effect</b> — interdependencies and feedback.',
    '<b>Consequences</b> — short-term, long-term and unintended. <b>Time delays</b> — cause and effect separated in time.',
    '<b>Accumulations and rates</b> — stocks and flows. <b>Resists quick conclusions</b>.',
    '<b>Leverage</b> — uses structure to find small actions with big results. <b>Connections</b> within and between systems.',
    '<b>Mental models</b> — beliefs and attitudes shape behaviour. <b>Changes perspectives</b>. <b>Structure generates behaviour</b> — avoid blame.',
    '<b>Fixes that backfire</b> — a quick fix directly worsens the problem later.',
    '<b>Shifting the burden</b> — a symptomatic fix weakens the fundamental solution.',
    '<b>Limits to growth</b> — growth meets a constraint. <b>Drifting goals</b> — targets lowered to close the gap.',
    '<b>Tragedy of the commons</b> — individuals overuse a shared resource. <b>Escalation</b> — two sides keep outdoing each other. <b>Success to the successful</b> — winners get more resources.']))
    + '<p><b>In words:</b> look wider, wait for feedback, look at structure before blaming people, and recognise the usual traps.</p>',
  vis: M.table(['Archetype', 'Signature', 'Typical remedy'], [['Fixes that backfire', 'Fix → unintended effect worsens the same problem', 'Look for long-term side effects'], ['Shifting the burden', 'Quick fix → fundamental solution never built', 'Invest in the fundamental fix'], ['Limits to growth', 'Growth → hits a constraint → slows', 'Remove the constraint early'], ['Drifting goals', 'Gap → lower the target', 'Hold the standard'], ['Tragedy of the commons', 'Each user gains, shared resource collapses', 'Shared rules']], 'System archetypes.'),
  ex: [
    M.ex('Introductory', R`<p>A lead runs a small pilot, measures, adjusts, then rolls out wider. Which habit?</p>`, R`<p><b>Successive approximation</b>.</p>`),
    M.ex('Standard', R`<p>After a bad release, a manager examines the review process and incentives rather than blaming the engineer. Which habit?</p>`, R`<p><b>Structure generates behaviour</b>.</p>`),
    M.ex('Exam-level', R`<p>A firm keeps hiring contractors to meet deadlines; permanent staff never get trained and turnover rises. Archetype?</p>`, R`<p><b>Shifting the burden</b>: the symptomatic fix (contractors) erodes the fundamental solution (training staff).</p>`)],
  math: M.rule(R`<p><b>Check-and-adjust → successive approximation. Wait-before-judging → time delays. Look at design not people → structure. Small change, big effect → leverage. Quick fix + neglected real fix → shifting the burden.</b></p>`)
    + M.why([['Every quick-fix story is fixes that backfire', 'if a fundamental solution is being neglected, it is shifting the burden.'],
      ['Leverage = biggest action', 'leverage = small, well-placed action.'],
      ['Changing perspectives = changing your mind', 'it means viewing the system from others’ positions.']]),
  conn: R`<p><b>Earlier:</b> systems basics (10.1); team dynamics (Week 1).</p><p><b>Next:</b> engineering sense (Week 11) uses big picture, cause and effect and mental models.</p>`,
  mis: M.ul(['Successive approximation vs time delays.', 'Fixes that backfire vs shifting the burden.', 'Mental models: some papers call them flexible, others warn they can be rigid – read the stem.']),
  exam: R`<p><b>How it is asked:</b> match habits to behaviours; name the archetype; SA “explain one habit with an example”. <b>Fast method:</b> find the verb in the scenario (checks, waits, blames, widens view) and map it.</p>`
});
Q({ cp: 'systems-habits', type: 'mcq', diff: 'easy', q: 'A systems thinker who focuses on design and avoids blaming people shows which habit?', opts: ['Successive approximation', 'Structure generates behaviour', 'Time delays', 'Big picture'], ans: 1,
  why: ['Check and adjust.', 'Correct.', 'Wait before judging.', 'Forest and tree.'], sol: 'Structure generates behaviour → avoid blame.' });
Q({ cp: 'systems-habits', type: 'mcq', diff: 'moderate', q: 'A city repeatedly lowers its air-quality target whenever it misses it. Which archetype?', opts: ['Limits to growth', 'Drifting goals', 'Escalation', 'Success to the successful'], ans: 1,
  why: ['No growth meeting a constraint.', 'Correct: gap closed by lowering the target.', 'No rival.', 'No winner getting more.'], sol: 'Lowering targets = drifting goals.' });
Q({ cp: 'systems-habits', type: 'mcq', diff: 'moderate', q: 'A manager hires extra staff and waits three months before judging whether backlog has fallen. Which habit?', opts: ['Recognises time delays', 'Successive approximation', 'Changes perspectives', 'Surfaces assumptions'], ans: 0,
  why: ['Correct.', 'Close, but the emphasis is on waiting for a delayed effect.', 'No.', 'No.'], sol: 'Cause and effect separated in time → time delays.' });
Q({ cp: 'systems-habits', type: 'short', diff: 'hard', q: 'Explain “fixes that backfire” with a workplace example and say how a systems thinker would avoid it.',
  model: '<p>A quick fix relieves a symptom but its unintended consequence worsens the same problem later. Example: to hit quarterly sales, a manager offers deep discounts; customers learn to wait for discounts, so future sales fall, prompting more discounts. A systems thinker considers short- and long-term and unintended consequences, maps the loop, and looks for a fundamental fix (better value proposition, pipeline building) instead.</p>' });

/* ---------------- Glossary and flashcards ---------------- */
[['System', 'Elements + interconnections + purpose, coherently organised to achieve something.'],
 ['Heap', 'A collection without interconnections.'],
 ['Stock', 'An accumulation measurable at a point in time.'],
 ['Flow', 'A rate that changes a stock.'],
 ['Reinforcing loop', 'Feedback that amplifies change (positive feedback).'],
 ['Balancing loop', 'Feedback that pulls towards a goal (negative feedback).'],
 ['Leverage point', 'Where a small change gives a large, lasting improvement (Senge).'],
 ['Successive approximation', 'Check results and adjust actions.'],
 ['Shifting the burden', 'Symptomatic fix undermines the fundamental solution.']].forEach(([t, d]) => GLOSS(t, d, 10));
[['Half a heap?', 'Still a (smaller) heap.'],
 ['Half a car?', 'No car: a system.'],
 ['Odd number of “o” links', 'Balancing loop.'],
 ['Purpose of a system', 'Read it from behaviour.'],
 ['Avoid blame, examine design', 'Structure generates behaviour.'],
 ['Quick fix worsens the same problem', 'Fixes that backfire.'],
 ['Lowering the target', 'Drifting goals.']].forEach(([f, b]) => CARD(f, b, 10));
