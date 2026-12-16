/* ===================== SE WEEK 9 — Software testing ===================== */
WEEK({ course: 'cs3001', n: 9, title: 'Software Testing',
  blurb: 'How to choose test inputs on purpose: the [I, S, R] test case, blackbox design (equivalence classes, boundary values), whitebox coverage (branch, multiple condition, path), integration approaches with drivers and stubs, system-level testing (alpha, beta, acceptance, smoke, performance) and test-driven development. In the end-term papers this is the single heaviest week: coverage sets alone appear in nearly every paper.',
  topics: [
    { title: '9.1 Test cases and blackbox vs whitebox', cs: ['test-cases'] },
    { title: '9.2 Blackbox: equivalence classes and boundary values', cs: ['equiv-classes'] },
    { title: '9.3 Whitebox: branch, multiple condition and path coverage', cs: ['coverage'] },
    { title: '9.4 Unit and integration testing: drivers and stubs', cs: ['integration-testing'] },
    { title: '9.5 System, acceptance, smoke and performance testing', cs: ['system-testing'] },
    { title: '9.6 Test-driven development', cs: ['tdd'] }] });

/* ---------------- 9.1 Test cases ---------------- */
C({ id: 'test-cases', week: 9, title: 'Test cases, test suites, blackbox vs whitebox', pri: 'High', prereq: ['testing-levels'],
  src: 'Study guide ch.8 §8.1–8.2 · End-term PYQs 2024 T1 AN Q3, 2024 T3 AN Q25, 2024 T3 FN Q28, 2026 T2 AN Q13',
  oneLine: 'A test case is [Input, State, expected Result]. Blackbox designs cases from the specification only (equivalence classes, boundary values); whitebox designs them from the code’s structure (branch, condition, path coverage).',
  misShort: 'Swapping the two: “blackbox needs the source code” is false — whitebox does.',
  intu: R`<p>A buggy <code>min(x, y)</code> has its <code>else</code> branch written as <code>min = x</code> instead of <code>min = y</code>. Throw a thousand random pairs at it and, by luck, many will have x smaller anyway — the bug can hide. One <i>designed</i> case with x &gt; y exposes it immediately.</p>
<p>That is the whole week in one example: <b>test cases are designed, not sampled</b>. You design them either by reading the specification (what should happen?) or by reading the code (which branches exist?).</p>`,
  why: R`<ul><li>Four end-term questions ask directly which techniques are blackbox vs whitebox, or which statements about them are true.</li><li>Every coverage and equivalence-class question later in the paper assumes you know which side of the line the technique is on.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Test case</b> — a triplet [I, S, R]: I = input data, S = state of the program when the input is given, R = expected result.',
    '<b>Test suite</b> — the set of all test cases designed for a program. Goal: a small suite where each case is likely to expose a different kind of error.',
    '<b>Testing loop</b> — design the suite → run cases and check results → locate the error → correct it → test again.',
    '<b>Blackbox testing</b> — cases designed from input/output values only; no knowledge of the design or code needed. Techniques: equivalence classes, boundary value analysis.',
    '<b>Whitebox testing</b> — cases designed by analysing the program’s internal structure. Techniques: branch coverage, multiple condition coverage, path coverage.']))
    + '<p><b>In words:</b> blackbox asks “what should it do?”; whitebox asks “what paths does the code have?”.</p>',
  vis: M.table(['', 'Blackbox', 'Whitebox'], [['Designed from', 'Specification: inputs and expected outputs', 'Source code: branches, conditions, paths'], ['Needs the code?', 'No', 'Yes'], ['Techniques', 'Equivalence classes, boundary values', 'Branch, multiple condition, path coverage'], ['Typical question', '“How many equivalence classes?”', '“Which set gives branch coverage?”']], 'The two families of test design.'),
  ex: [
    M.ex('Introductory', R`<p>Classify: branch coverage, equivalence classes, path coverage, boundary values.</p>`,
      R`<p>Blackbox: equivalence classes, boundary values. Whitebox: branch coverage, path coverage (2024 T1 AN Q3).</p>`),
    M.ex('Standard', R`<p>A team wants (1) to verify every functional requirement works and (2) to make sure every statement and branch of the code runs at least once. Which approach for each?</p>`,
      R`<p>(1) is about behaviour against the requirements → <b>blackbox</b>. (2) is about the code’s structure → <b>whitebox</b> (2026 T2 AN Q13).</p>`),
    M.ex('Exam-level', R`<p>Mark true/false: (a) whitebox test design needs access to the source code; (b) blackbox cases examine only inputs and outputs; (c) blackbox testing requires knowing the program’s structure; (d) random testing guarantees most errors are found.</p>`,
      R`<p>(a) True. (b) True. (c) False — that is whitebox. (d) False — random cases can all miss the faulty branch, which is why suites are designed (2024 T3 AN Q25, FN Q28).</p>`)],
  math: M.rule('<p><b>Test case = [I, S, R]. Spec only → blackbox (EC, BVA). Code structure → whitebox (branch ⊂ multiple condition; path).</b></p>')
    + M.why([['“Blackbox requires the source code”', 'the defining property of blackbox is that it does not.'], ['“Random testing is enough”', 'random inputs can repeatedly miss the one faulty branch.']]),
  conn: R`<p><b>Earlier:</b> Week 1 named the levels of testing (unit, integration, acceptance, alpha, beta); Week 7 introduced cyclomatic complexity as a metric. <b>Now:</b> how to choose the inputs. <b>Next:</b> the techniques one by one.</p>`,
  mis: M.ul(['Putting boundary values under whitebox — they come from the specification.', 'Thinking a test case is only the input; the expected result and state are part of it.']),
  exam: R`<p><b>Fast method:</b> if the technique needs to look at <code>if</code>s and loops it is whitebox; if it only needs the problem statement it is blackbox.</p>`
});
Q({ cp: 'test-cases', type: 'mcq', diff: 'easy', q: 'In the test-case triplet [I, S, R], what is S?', opts: ['The source code', 'The state of the program when the input is given', 'The size of the test suite', 'The specification'], ans: 1,
  why: ['Source code is not part of a test case.', 'Correct.', 'No.', 'The specification is where R comes from, not S.'], sol: 'I = input, S = state, R = expected result.' });
Q({ cp: 'test-cases', type: 'mcq', diff: 'moderate', q: 'Which technique can be applied with no access to the code?', opts: ['Branch coverage', 'Path coverage', 'Boundary value analysis', 'Multiple condition coverage'], ans: 2,
  why: ['Needs the branches.', 'Needs the control-flow graph.', 'Correct: boundaries come from the specification.', 'Needs the conditions in the code.'], sol: 'BVA is blackbox.' });
Q({ cp: 'test-cases', type: 'msq', diff: 'moderate', q: 'Select ALL true statements.', opts: ['A test suite should aim to be small but expose different kinds of error', 'Whitebox testing designs cases from the program’s structure', 'Random test selection guarantees that most errors are found', 'Blackbox testing needs no knowledge of the code'], ans: [0, 1, 3],
  why: ['True.', 'True.', 'False: random cases can keep missing the faulty branch.', 'True.'], sol: 'Only the random-testing statement is false.' });
Q({ cp: 'test-cases', type: 'short', diff: 'moderate', q: 'Explain, with the buggy min(x, y) example, why test cases are designed rather than chosen at random, and name the two design approaches.',
  model: '<p>If the else branch wrongly returns x, every random pair where x is already the minimum passes, so random testing can miss the bug; one designed case with x &gt; y exposes it. Cases are designed either from the specification (blackbox: equivalence classes, boundary values) or from the code’s structure (whitebox: branch, multiple condition, path coverage).</p>' });

/* ---------------- 9.2 Equivalence classes ---------------- */
C({ id: 'equiv-classes', week: 9, title: 'Equivalence classes and boundary value analysis', pri: 'High', prereq: ['test-cases'],
  src: 'Study guide ch.8 §8.2.1–8.2.2 · End-term PYQs 2022 T3 AN Q141, 2023 T1 AN Q293, 2023 T1 FN Q233, 2023 T2 AN Q17, 2023 T3 AN Q33, 2023 T3 FN Q31, 2024 T2 AN Q40, 2024 T2 FN Q45, 2024 T3 AN Q3, 2024 T3 FN Q17, 2025 T2 FN Q43, 2025 T3 AN Q4, 2025 T3 FN Q6, 2026 T1 AN Q11',
  oneLine: 'Count the distinct behaviours in the specification — that is the number of equivalence classes (invalid input is a class too). Pick one representative per class; then add the values at each edge for boundary value analysis.',
  misShort: 'Forgetting the invalid-input class, or counting the code’s if-statements instead of the specification’s behaviours.',
  intu: R`<p>A ticket counter charges children, adults and seniors differently, and rejects negative ages. You would never test all ages 0–120. You test <b>one child, one adult, one senior, one invalid age</b> — because every child behaves like every other child. Those four groups are the equivalence classes.</p>
<p>Bugs love edges (<code>&lt;</code> vs <code>&lt;=</code>, <code>range(n)</code> vs <code>range(n-1)</code>), so you then add the ages right at the cut-offs: that is boundary value analysis.</p>`,
  why: R`<ul><li>Fourteen end-term questions: “how many equivalence classes?” (numeric answer) and “which set has one value per class?”.</li><li>The guide marks it as one of the most consistently repeated end-term question types.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Equivalence class</b> — a partition of the input domain such that the program is expected to behave the same way for every input in it.',
    '<b>Blackbox recipe</b> — (1) from the specification identify inputs/outputs; (2) identify equivalence classes; (3) pick one representative per class; (4) add boundary values at the edges of each class.',
    '<b>Boundary value analysis</b> — testing at the boundaries of the classes, where off-by-one errors hide. For <code>isPrime</code>: 0 and 1.',
    '<b>Invalid inputs</b> — every distinct “invalid” behaviour (e.g. not an integer, negative) is its own class if the specification treats it separately.']))
    + '<p><b>In words:</b> one class per distinct outcome; one test per class; extra tests at each cut-off.</p>',
  vis: M.table(['Class', 'Rule from the spec', 'Representative', 'Boundaries to add'], [['Invalid', 'income &lt; 0', '−100', '−1, 0'], ['Not eligible', '0 ≤ income ≤ 1,50,000', '1,00,000', '1,50,000, 1,50,001'], ['Eligible', 'income &gt; 1,50,000', '2,50,000', '1,50,001']], 'Income example (2023 T2 AN Q17 / 2022 T3 AN Q141): 3 classes, one representative each.'),
  ex: [
    M.ex('Introductory', R`<p><code>check(n)</code> returns "Even" if <code>n % 2 == 0</code>, else "Odd". Which inputs are in the same class: {2, 4, 6}, {1, 2, 3}, {0, 1}, {3, 4}?</p>`,
      R`<p><b>{2, 4, 6}</b> — all even, same behaviour (2026 T1 AN Q11). The others mix even and odd.</p>`),
    M.ex('Standard', R`<p>A function compares the lengths of two strings: 0 if equal, positive if the first is longer, negative if shorter. How many equivalence classes?</p>`,
      R`<p>Three behaviours → <b>3</b> classes: equal, first longer, first shorter (2024 T3 AN Q3).</p><p><b>Now suppose</b> the spec also rejected empty strings with an error: that adds a fourth class.</p>`),
    M.ex('Exam-level', R`<p><code>grade_score(score)</code>: not int/float → "invalid"; score &lt; 0 or &gt; 100 → "invalid"; then A (≥90), B (≥80), C (≥70), D (≥60), F. How many equivalence classes?</p>`,
      R`<p>Count distinct behaviours: non-number invalid, out-of-range invalid, A, B, C, D, F = <b>7</b> (2025 T3 AN Q4). The two invalid rules are separate checks in the spec, so they are separate classes.</p>`)],
  math: M.rule('<p><b># classes = # distinct behaviours in the specification (count each invalid rule). One representative per class; add the edges for BVA.</b></p>')
    + M.why([['Counting only valid outputs', 'invalid input is a behaviour too.'], ['Picking two values from one class and none from another', 'that set does not cover every class.'], ['Choosing a boundary as the “representative” when the question asks for one per class', 'fine only if it truly lies inside that class — check ≤ vs &lt;.']]),
  conn: R`<p><b>Earlier:</b> the ambiguity problem (Week 2) — if the specification is ambiguous you cannot even count classes. <b>Next:</b> whitebox coverage uses the code instead of the spec.</p>`,
  mis: M.ul(['Treating 0 as “valid” when the spec says “≤ 0 is invalid” (2023 T1 FN Q233: price = 0 is in the invalid class).', 'Merging two invalid rules that the spec handles separately (2025 T3 AN Q4, FN Q6).']),
  exam: R`<p><b>Fast method:</b> list the spec’s outcomes in a column, put one sample value beside each, then check each option set against the column. Watch every <code>&lt;</code>/<code>&lt;=</code> at the cut-offs.</p>`
});
Q({ cp: 'equiv-classes', type: 'num', diff: 'easy', q: 'A function returns "cold" below 15 °C, "moderate" from 15 to 30 °C and "hot" above 30 °C. How many equivalence classes (no invalid input defined)?', ans: 3, tol: 0, sol: 'Three behaviours → 3 classes.' });
Q({ cp: 'equiv-classes', type: 'mcq', diff: 'moderate', q: '<code>findInterest(months)</code>: months ≤ 0 → invalid; &lt; 12 → 5%; &lt; 36 → 7%; else 6%. Which set has exactly one value from each class?', opts: ['{−4, 4, 25, 48}', '{0, −4, 4, 25}', '{4, 11, 25, 48}', '{−4, 4, 12, 13}'], ans: 0,
  why: ['Correct: invalid, 5%, 7%, 6%.', 'Two invalid values and no 6% value.', 'No invalid value; 4 and 11 share a class.', '12 and 13 are both in the 7% class; no 6% value.'], sol: 'Classes: ≤0, 1–11, 12–35, ≥36.' });
Q({ cp: 'equiv-classes', type: 'mcq', diff: 'moderate', q: 'For <code>isPrime(num)</code>, which values are the boundary values the guide singles out?', opts: ['0 and 1', '2 and 3', '97 and 101', '−1 and 100'], ans: 0,
  why: ['Correct: the edge where primeness first becomes possible.', '2 and 3 are just primes.', 'Arbitrary primes.', 'Not the named boundaries.'], sol: 'Edges of the classes: 0 and 1.' });
Q({ cp: 'equiv-classes', type: 'short', diff: 'moderate', q: 'A module takes a string; length &gt; 80 → "Invalid input"; length ≤ 10 → "short"; otherwise "long". List the equivalence classes, one representative each, and the boundary values you would add.',
  model: '<p>Three classes: length ≤ 10 (e.g. "hello"), 11–80 (e.g. a 40-character string), &gt; 80 invalid (e.g. 100 characters). Boundaries: lengths 10, 11, 80, 81 (and 0 for the empty string).</p>' });

/* ---------------- 9.3 Coverage ---------------- */
C({ id: 'coverage', week: 9, title: 'Whitebox coverage: branch, multiple condition, path', pri: 'High', prereq: ['test-cases', 'cyclomatic'],
  src: 'Study guide ch.8 §8.2.3 · End-term PYQs 2022 T3 AN Q160–161, 2023 T1 FN Q243, 2023 T2 AN Q25, 2023 T2 FN Q25–26, 2023 T3 AN Q29–30, 2024 T1 AN Q10, 2024 T1 FN Q53–54, 2024 T2 AN Q42–44, 2024 T3 AN Q16–17, 2024 T3 FN Q18–19, 2025 T2 FN Q60–61, 2025 T3 AN Q2, 2025 T3 FN Q2, 2026 T2 AN Q25–26',
  oneLine: 'Branch coverage: every if/elif/else outcome taken at least once. Multiple condition coverage: every sub-condition joined by and/or is both True and False somewhere in the set (stricter; implies branch). Path coverage: every linearly independent path — cyclomatic complexity of them.',
  misShort: 'Accepting a set that only flips the whole “A or B” condition as multiple-condition coverage — each of A and B must be both True and False.',
  intu: R`<p>Think of the code as a road map with forks. <b>Branch coverage</b>: drive down every fork at least once. <b>Multiple condition coverage</b>: some forks have two traffic lights joined by “or” — test each light both red and green, not just the fork. <b>Path coverage</b>: drive every distinct route from start to finish.</p>
<p>The exam hands you a short Python function and four candidate sets. You trace each value by hand and tick which branches and sub-conditions it hits. Slow and reliable beats fast and wrong.</p>`,
  why: R`<ul><li>The heaviest family in the end-term papers: 31 questions, nearly every paper, usually as a pair (branch set, then multiple-condition set) on the same code.</li><li>Path-count questions reuse cyclomatic complexity from Week 7.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Branch coverage</b> — every branch (each outcome of every decision) is taken at least once.',
    '<b>Multiple condition coverage</b> — for every composite condition (sub-conditions joined by and/or), each sub-condition takes both True and False across the suite. Satisfying it implies branch coverage; not the reverse.',
    '<b>Path coverage</b> — every linearly independent path through the control-flow graph is exercised at least once.',
    '<b>Cyclomatic complexity</b> — decisions (if/elif/while/for) + 1 = number of linearly independent paths = minimum cases for path coverage.']))
    + '<p><b>In words:</b> forks → branch; each light in a fork → multiple condition; each route → path. Strictness: branch → multiple condition → path.</p>',
  vis: M.code(`if num < 50 or num > 150:
    doSomething()
else:
    doSomethingElse()`, '{49, 100}: branch coverage only (num > 150 is never True). {49, 100, 200}: multiple condition coverage — each sub-condition is True and False somewhere.')
    + M.table(['Value', 'num &lt; 50', 'num &gt; 150', 'Branch'], [['49', 'T', 'F', 'if'], ['100', 'F', 'F', 'else'], ['200', 'F', 'T', 'if']], 'Tracing table: tick each sub-condition’s T and F.'),
  ex: [
    M.ex('Introductory', R`<p><code>if x &lt; y: min = x else: min = y</code>. Which set gives branch coverage: (a) x=5,y=10 only; (b) x=5,y=10 and x=15,y=10; (c) x=10,y=10 only?</p>`,
      R`<p><b>(b)</b> — one case takes the if, one the else (2025 T3 FN Q2). (c) takes only the else.</p>`),
    M.ex('Standard', R`<p><code>categorize(value)</code>: <code>if value &lt; 0 or value &gt; 100: return "invalid"</code>, else <code>return "valid"</code>. Which is the smallest branch-coverage set: {−10, 50}, {50, 60}, {−10, 150}?</p>`,
      R`<p><b>{−10, 50}</b>: −10 takes the if, 50 the else (2025 T3 AN Q2). {−10, 150} never reaches the else. For multiple condition coverage you would need 150 as well, so that <code>value &gt; 100</code> is also True.</p>`),
    M.ex('Exam-level', R`<pre class="code">if len(p) &lt; 3 or len(p) &gt; 8:
    print("invalid")
else:
    if len(p) &gt; 5: print("strong")
    else: print("weak")</pre><p>Which lengths give multiple condition coverage?</p>`,
      R`<ol><li>Outer: need <code>len &lt; 3</code> True (e.g. 2) and <code>len &gt; 8</code> True (e.g. 9); both False for a valid length.</li><li>Inner: <code>len &gt; 5</code> True (e.g. 6) and False (e.g. 4).</li><li>Set {2, 9, 6, 4} works (2023 T2 AN Q25, 2024 T3 AN Q17). A set without a length &gt; 8 only covers branches.</li></ol>`)],
  math: M.rule('<p><b>Branch: each outcome once. MCC: each sub-condition T and F (⇒ branch). Paths = decisions + 1.</b></p>')
    + M.why([['A set that covers if and else but never makes the second “or” term True', 'that is branch coverage only.'], ['Counting “or” as an extra decision for paths', 'the guide counts decision statements and loops (if/elif/while/for) + 1.'], ['Ignoring nested ifs', 'inner decisions need their own True and False.']]),
  conn: R`<p><b>Earlier:</b> cyclomatic complexity (Week 7) is exactly the path count. <b>Next:</b> once units are tested, integration testing joins them.</p>`,
  mis: M.ul(['Forgetting the inner decision in nested code (2024 T3 FN Q19).', 'Assuming the code says “or” when it says “and” — read the operator (see Sources: 2024 T1 FN Q53–54).']),
  exam: R`<p><b>Fast method:</b> draw a table: one row per candidate value, one column per sub-condition and one per branch. Fill T/F. A set gives branch coverage if every branch column has a tick; MCC if every sub-condition column has both T and F.</p>`
});
Q({ cp: 'coverage', type: 'mcq', diff: 'easy', q: 'Which statement is true?', opts: ['Branch coverage implies multiple condition coverage', 'Multiple condition coverage implies branch coverage', 'They are the same criterion', 'Path coverage is weaker than branch coverage'], ans: 1,
  why: ['The reverse.', 'Correct.', 'MCC is stricter.', 'Path coverage is the strongest.'], sol: 'Branch ⊂ MCC.' });
Q({ cp: 'coverage', type: 'num', diff: 'moderate', q: 'A function has 2 if statements, 1 elif and 1 for loop and no other branching. How many linearly independent paths?', ans: 5, tol: 0, sol: '4 decisions + 1 = 5.', calc: () => 4 + 1 });
Q({ cp: 'coverage', type: 'msq', diff: 'hard', q: '<code>if age &lt; 0 or age &gt; 100: invalid</code>; else <code>if age &lt; 18 or age &gt; 60: not eligible</code> else eligible. Select ALL sets that give <b>multiple condition coverage</b>.', opts: ['{−5, 30, 10, 70, 110}', '{−5, 30, 10, 70}', '{110, 30, 10, 70, −5, 50}', '{−5, 110, 30}'], ans: [0, 2],
  why: ['Correct: −5 (age&lt;0 T), 110 (age&gt;100 T), 10 (&lt;18 T), 70 (&gt;60 T), 30 (all F).', 'No value makes age &gt; 100 True.', 'Correct: a superset of option 1.', 'Inner sub-conditions are never True.'], sol: 'Each of the four sub-conditions must be True somewhere and False somewhere.' });
Q({ cp: 'coverage', type: 'short', diff: 'moderate', q: 'For <code>if (a and b): f() else: g()</code>, give two test cases that achieve branch coverage, explain why they do not achieve multiple condition coverage, and fix the set.',
  model: '<p>(a=T, b=T) takes f(); (a=F, b=T) takes g() — branch coverage. But b is never False, so MCC fails. Add (a=T, b=F): now a and b are each both True and False.</p>' });

/* ---------------- 9.4 Integration testing ---------------- */
C({ id: 'integration-testing', week: 9, title: 'Unit and integration testing: drivers, stubs and the four approaches', pri: 'High', prereq: ['testing-levels', 'test-cases'],
  src: 'Study guide ch.8 §8.3.1–8.3.2 · End-term PYQs 2023 T1 AN Q291, 2023 T1 FN Q244, 2023 T2 AN Q23, 2023 T2 FN Q22, 2025 T2 FN Q44, 2025 T3 FN Q4, 2026 T1 AN Q9, 2026 T2 AN Q5, 2026 T2 AN Q12',
  oneLine: 'Driver = fake caller above the module; stub = fake callee below it. Bottom-up needs drivers, top-down needs stubs, mixed needs both, big bang needs neither — and makes errors hard to localise.',
  misShort: 'Picking Mixed for “needs neither stubs nor drivers” — only Big Bang needs neither.',
  intu: R`<p>You are building a car. Test the engine on a bench: something has to turn the key (a <b>driver</b> — a fake caller). Test the dashboard before the engine exists: something must pretend to send RPM readings (a <b>stub</b> — a fake callee).</p>
<p>Start from the bottom (engine parts first) and you keep needing fake callers → drivers. Start from the top (dashboard first) and you keep needing fake parts → stubs. Bolt everything together at once and you need no fakes — but when it fails, good luck finding which part.</p>`,
  why: R`<ul><li>Nine end-term questions; “which approach needs stubs / drivers / neither” is a precise, repeated MSQ.</li><li>Scenario versions: “all modules at once, hard to find the fault” (big bang), “main logic tested early” (top-down).</li></ul>`,
  formal: M.def(M.lines([
    '<b>Unit testing</b> — during coding, by the module’s own author, in isolation. Python tools: unittest, pytest.',
    '<b>Driver</b> — supplies the non-local data and calls the module under test (stands in for its caller).',
    '<b>Stub</b> — a dummy with the same I/O parameters as a function the module calls, with simplified behaviour (stands in for a callee).',
    '<b>Integration testing</b> — after unit testing; finds errors at module interfaces.',
    '<b>Big bang</b> — all modules integrated in one step; only sensible for small systems; errors hard to localise. Needs neither.',
    '<b>Bottom-up</b> — lowest-level modules first, upward. Needs drivers.',
    '<b>Top-down</b> — root module plus one or two subordinates first, lower levels later. Needs stubs.',
    '<b>Mixed (sandwich)</b> — top-down and bottom-up together, as modules become available. Needs both.']))
    + '<p><b>In words:</b> missing caller → driver; missing callee → stub.</p>',
  vis: M.flow([{ t: 'Driver\n(fake caller)' }, { t: 'Module under test', hl: true }, { t: 'Stub\n(fake callee)' }], { cap: 'A driver sits above the module and calls it; a stub sits below and is called by it.' })
    + M.table(['Approach', 'Drivers?', 'Stubs?', 'Signature'], [['Big bang', 'No', 'No', 'All at once; hard to localise errors'], ['Bottom-up', 'Yes', 'No', 'Lowest modules first'], ['Top-down', 'No', 'Yes', 'Root / main logic tested early'], ['Mixed', 'Yes', 'Yes', 'Both directions as modules become ready']]),
  ex: [
    M.ex('Introductory', R`<p>Which integration approach(es) do not require stubs or drivers?</p>`,
      R`<p><b>Big bang</b> only (2023 T2 AN Q23).</p>`),
    M.ex('Standard', R`<p>A banking application has five unit-tested modules. The team integrates all five at once and then tests; when a failure occurs it is very hard to tell which module caused it. Approach?</p>`,
      R`<p><b>Big bang</b> — “all at once” and “difficult to localise” are its two signatures (2026 T1 AN Q9, 2025 T2 FN Q44).</p>`),
    M.ex('Exam-level', R`<p>Module M1 (root) calls M2, M3, M4; M4 calls M5. The team tests M1 first while M2–M5 are unfinished. What scaffolding is needed, and which approach is this?</p>`,
      R`<p>M1 calls modules that do not exist yet → <b>stubs</b> for M2, M3, M4. Starting at the root = <b>top-down</b> (2025 T3 FN Q4: “early testing of the main logic”). If instead they had started with M5, a <b>driver</b> would have to call it (bottom-up).</p>`)],
  math: M.rule('<p><b>Bottom-up → drivers. Top-down → stubs. Mixed → both. Big bang → neither (hard to localise).</b></p>')
    + M.why([['Mixed for “neither”', 'mixed combines both directions, so it needs both.'], ['Stubs for bottom-up', 'the low-level modules exist; what is missing is their caller.']]),
  conn: R`<p><b>Earlier:</b> Week 1 listed unit/integration testing; Week 5 interfaces are exactly what integration testing checks. <b>Next:</b> system-level testing of the whole integrated product.</p>`,
  mis: M.ul(['Swapping driver and stub directions.', '“Must require stubs” → top-down and mixed; “may require drivers” → bottom-up and mixed.']),
  exam: R`<p><b>Fast method:</b> ask “what is missing, the caller or the callee?” Caller missing → driver. Callee missing → stub.</p>`
});
Q({ cp: 'integration-testing', type: 'mcq', diff: 'easy', q: 'A stub is:', opts: ['A fake caller that supplies inputs to the module under test', 'A dummy callee with the same I/O parameters but simplified behaviour', 'A complete module', 'A test report'], ans: 1,
  why: ['That is a driver.', 'Correct.', 'No.', 'No.'], sol: 'Stub = fake callee.' });
Q({ cp: 'integration-testing', type: 'msq', diff: 'moderate', q: 'Select ALL approaches that must use drivers.', opts: ['Big bang', 'Bottom-up', 'Top-down', 'Mixed'], ans: [1, 3],
  why: ['Needs neither.', 'Correct.', 'Needs stubs.', 'Correct: needs both.'], sol: 'Drivers: bottom-up and mixed.' });
Q({ cp: 'integration-testing', type: 'mcq', diff: 'moderate', q: 'Why is big-bang integration meaningful only for small systems?', opts: ['It needs too many stubs', 'With many modules a failure is very hard to trace to one module', 'It cannot be automated', 'It requires the customer'], ans: 1,
  why: ['It needs none.', 'Correct.', 'Not the reason.', 'No.'], sol: 'Localisation gets harder with size.' });
Q({ cp: 'integration-testing', type: 'short', diff: 'moderate', q: 'A system has modules A (root) calling B and C, and C calls D. Describe top-down integration step by step and the scaffolding needed at each step.',
  model: '<p>Step 1: test A with stubs for B and C. Step 2: replace the B and C stubs with the real modules; C now needs a stub for D. Step 3: replace the D stub with the real D. Only stubs are needed — never drivers — because the top is always real.</p>' });

/* ---------------- 9.5 System testing ---------------- */
C({ id: 'system-testing', week: 9, title: 'System, alpha, beta, acceptance, smoke and performance testing', pri: 'High', prereq: ['integration-testing', 'fr-nfr'],
  src: 'Study guide ch.8 §8.3.3 · End-term PYQs 2023 T1 AN Q275, 2023 T1 FN Q226, 2023 T2 AN Q6, 2023 T2 FN Q9, 2024 T1 FN Q48, 2024 T3 AN Q2, 2024 T3 FN Q2, 2025 T2 FN Q45, 2025 T3 FN Q3, 2026 T1 AN Q8',
  oneLine: 'System testing = the fully integrated system. Alpha = by the organisation’s test team; beta = by selected customers; acceptance = by the customer to decide whether to accept delivery. Smoke = a few basic checks before system testing. Performance (incl. stress) = non-functional requirements.',
  misShort: 'Calling the “does it meet non-functional requirements?” test anything but performance testing.',
  intu: R`<p>A new restaurant. The chefs taste every dish in the kitchen (<b>alpha</b>). Friends are invited for a soft opening (<b>beta</b>). The owner who commissioned the menu signs it off (<b>acceptance</b>). Before any of that, someone checks the stove lights and the taps run (<b>smoke</b>). On opening night the kitchen is flooded with three times the expected orders to see if it copes (<b>stress</b>, a kind of <b>performance</b> testing).</p>`,
  why: R`<ul><li>Ten end-term questions, almost all one-line “which type of testing is this?”.</li><li>The phrase “meets non-functional requirements” repeats word for word across papers.</li></ul>`,
  formal: M.def(M.lines([
    '<b>System testing</b> — testing the fully integrated system as a whole.',
    '<b>Alpha testing</b> — system testing by a test team within the organisation.',
    '<b>Beta testing</b> — system testing by a selected group of customers.',
    '<b>Acceptance testing</b> — by the customer, to decide whether to accept delivery.',
    '<b>Smoke testing</b> — before system testing: a few basic cases check that core functions work at all; if it fails, full testing is pointless.',
    '<b>Performance testing</b> — checks non-functional requirements (performance, reliability, robustness).',
    '<b>Stress testing</b> — a kind of performance testing: input volume, rate, processing time or memory pushed beyond designed capacity.']))
    + '<p><b>In words:</b> who tests (team / select customers / customer) and what is checked (basics / non-functional).</p>',
  vis: M.flow(['Unit', 'Integration', { t: 'Smoke' }, { t: 'System\n(alpha, beta)', hl: true }, 'Acceptance'], { cap: 'Order of testing levels; performance and stress testing happen at system level.' }),
  ex: [
    M.ex('Introductory', R`<p>Which type of testing determines whether a product meets its non-functional requirements?</p>`,
      R`<p><b>Performance testing</b> (2023 T1 AN Q275). Stress testing is one kind of it (2024 T1 FN Q48, 2023 T2 FN Q9).</p>`),
    M.ex('Standard', R`<p>The fully integrated system is tested by a selected group of customers. Type?</p>`,
      R`<p><b>Beta</b> (2024 T3 FN Q2). If it were the organisation’s own test team, <b>alpha</b> (2024 T3 AN Q2, 2023 T1 FN Q226).</p>`),
    M.ex('Exam-level', R`<p>A test engineer runs a small set of basic cases on a newly deployed application to check that core features work before deeper testing. Then the customer runs its own tests to decide whether to approve the product. Name both.</p>`,
      R`<p>First: <b>smoke testing</b> (2025 T2 FN Q45, 2023 T2 AN Q6). Second: <b>acceptance testing</b> (2025 T3 FN Q3).</p>`)],
  math: M.rule('<p><b>Alpha = internal team. Beta = select customers. Acceptance = customer decides. Smoke = basic checks first. Non-functional / beyond capacity = performance / stress.</b></p>')
    + M.why([['Beta for “test team within the organisation”', 'that is alpha.'], ['Acceptance for beta', 'acceptance is the customer’s accept/reject decision, not a sample of users.']]),
  conn: R`<p><b>Earlier:</b> non-functional requirements (Week 2) are what performance testing checks. <b>Next:</b> TDD flips the order — the test comes before the code.</p>`,
  mis: M.ul(['Smoke vs unit: smoke is a quick check of the whole build’s basics, not one module.', 'System testing means the whole integrated product, not one module (2026 T1 AN Q8).']),
  exam: R`<p><b>Fast method:</b> underline who runs the test and whether it is about basics, functions or non-functional qualities.</p>`
});
Q({ cp: 'system-testing', type: 'mcq', diff: 'easy', q: 'Stress testing is a kind of:', opts: ['Unit testing', 'Performance testing', 'Acceptance testing', 'Smoke testing'], ans: 1,
  why: ['No.', 'Correct.', 'No.', 'No.'], sol: 'Stress → performance.' });
Q({ cp: 'system-testing', type: 'mcq', diff: 'moderate', q: 'A video platform simulates ten times its expected number of simultaneous viewers to see where it breaks. Type of testing?', opts: ['Smoke', 'Beta', 'Stress', 'Acceptance'], ans: 2,
  why: ['Smoke is a few basic checks.', 'Beta is customers using it.', 'Correct: beyond designed capacity.', 'No.'], sol: 'Beyond capacity → stress.' });
Q({ cp: 'system-testing', type: 'mcq', diff: 'moderate', q: 'Which is carried out by the customer to decide whether to accept delivery?', opts: ['Alpha', 'Beta', 'Acceptance', 'Integration'], ans: 2,
  why: ['Internal team.', 'Selected customers trying it.', 'Correct.', 'No.'], sol: 'Acceptance.' });
Q({ cp: 'system-testing', type: 'short', diff: 'easy', q: 'Explain why smoke testing is run before full system testing, and distinguish alpha, beta and acceptance testing.',
  model: '<p>Smoke testing checks that the basic functions work at all; if they do not, running the full system suite wastes time. Alpha: the organisation’s own test team tests the integrated system. Beta: a selected group of customers uses it. Acceptance: the customer tests it to decide whether to accept delivery.</p>' });

/* ---------------- 9.6 TDD ---------------- */
C({ id: 'tdd', week: 9, title: 'Test-driven development: red, green, refactor', pri: 'Medium', prereq: ['agile', 'test-cases'],
  src: 'Study guide ch.8 §8.4 · End-term PYQs 2023 T3 AN Q13, 2024 T1 AN Q11',
  oneLine: 'Write a failing test first (red), write the minimum code to pass it (green), then improve the code without changing behaviour (refactor). Tests before code; especially used in Agile.',
  misShort: '“In TDD tests are written after the code” — false; they come first.',
  intu: R`<p>Before cooking, you write down exactly how the dish should taste. You taste the empty pot: it fails (<b>red</b>). You add the least you need until it matches (<b>green</b>). Then you tidy the kitchen and plating without changing the taste (<b>refactor</b>) — the written check protects you while you tidy.</p>`,
  why: R`<ul><li>Two end-term MSQs, both “choose the correct statements about TDD”. The false options are always the same three.</li></ul>`,
  formal: M.def(M.lines([
    '<b>TDD</b> — the desired functionality is first expressed as a test; the test drives the design and development. Especially used in Agile.',
    '<b>Red</b> — write a test for functionality that does not exist yet; watch it fail.',
    '<b>Green</b> — write the minimum code to make it pass.',
    '<b>Refactor</b> — improve quality and structure without changing behaviour; the passing test guards against regressions.']))
    + '<p><b>In words:</b> fail, pass, clean — and repeat for the next requirement.</p>',
  vis: M.flow([{ t: 'RED\nwrite a failing test' }, { t: 'GREEN\nminimum code to pass', hl: true }, { t: 'REFACTOR\nclean up, same behaviour' }], { loop: 'next requirement', cap: 'The TDD cycle.' }),
  ex: [
    M.ex('Introductory', R`<p>Put in TDD order: write code, refactor, write test, run test (fails).</p>`,
      R`<p>Write test → run it (fails, red) → write code (green) → refactor.</p>`),
    M.ex('Standard', R`<p>True or false: (a) TDD follows red–green–refactor; (b) in TDD tests are written after the code; (c) TDD is unsuitable for Agile.</p>`,
      R`<p>(a) True. (b) False. (c) False — it is especially used in Agile (2023 T3 AN Q13).</p>`),
    M.ex('Exam-level', R`<p>Select the true statements: (1) each requirement is expressed as a test first; (2) we write the minimum code to meet the test; (3) we derive the tests from the code implementation; (4) TDD is especially used for agile processes.</p>`,
      R`<p>(1), (2), (4) (2024 T1 AN Q11). (3) is backwards: in TDD the tests come first and the code is derived from them.</p>`)],
  math: M.rule('<p><b>Red (failing test) → Green (minimum code) → Refactor (same behaviour). Tests first. Agile.</b></p>')
    + M.why([['“Tests after code”', 'that is ordinary testing, not TDD.'], ['“Refactor adds features”', 'refactoring keeps behaviour the same.']]),
  conn: R`<p><b>Earlier:</b> Agile (Week 1) and refactoring (Week 8, design smells). <b>Next:</b> Week 10 — once the code passes its tests, how it reaches users.</p>`,
  mis: M.ul(['Thinking green means “perfect code” — it means minimum code; quality comes in refactor.']),
  exam: R`<p><b>Fast method:</b> in a TDD MSQ, reject any option that puts tests after code, removes testing, or calls TDD un-Agile.</p>`
});
Q({ cp: 'tdd', type: 'mcq', diff: 'easy', q: 'In the green step of TDD you:', opts: ['Write a failing test', 'Write the minimum code to pass the test', 'Refactor for elegance', 'Deploy to production'], ans: 1,
  why: ['That is red.', 'Correct.', 'That is refactor.', 'No.'], sol: 'Green = minimum passing code.' });
Q({ cp: 'tdd', type: 'mcq', diff: 'moderate', q: 'What protects the refactor step from breaking behaviour?', opts: ['The customer', 'The passing tests written earlier', 'Code comments', 'The compiler alone'], ans: 1,
  why: ['No.', 'Correct.', 'No.', 'Compiles ≠ correct.'], sol: 'Passing tests catch regressions.' });
Q({ cp: 'tdd', type: 'msq', diff: 'moderate', q: 'Select ALL false statements about TDD.', opts: ['Tests are written after the code', 'TDD follows red–green–refactor', 'TDD is not suitable for Agile', 'TDD encourages writing code without any testing'], ans: [0, 2, 3],
  why: ['False.', 'True.', 'False.', 'False.'], sol: 'Only red–green–refactor is true.' });
Q({ cp: 'tdd', type: 'short', diff: 'easy', q: 'Describe the three steps of TDD and what each step is for.',
  model: '<p>Red: write a test for the new behaviour and see it fail, proving the test can detect its absence. Green: write the minimum code that makes the test pass. Refactor: improve the code’s structure without changing behaviour, relying on the passing tests to catch regressions.</p>' });

/* ---------------- Variations (harder than the papers) ---------------- */
VQ({ fam: 'f-blackbox', kind: 'nearmiss', type: 'mcq', q: 'A spec says: weight ≤ 0 → error; weight &lt; 1 kg → ₹40; 1–5 kg → ₹80; &gt; 5 kg → ₹150; non-numeric input → a different error message. How many equivalence classes?', opts: ['4', '5', '6', '3'], ans: 1,
  why: ['Misses one of the two error behaviours.', 'Correct: non-numeric, ≤0, (0,1), [1,5], &gt;5.', 'Double-counts a boundary.', 'Ignores invalid inputs.'], sol: 'Two distinct invalid behaviours + three prices = 5.', trap: 'The two error rules are separate behaviours.' }, ['cs3001-ET2025T3AN-4', 'cs3001-ET2025T3FN-6', 'cs3001-ET2023T3AN-33', 'cs3001-ET2023T3FN-31']);
VQ({ fam: 'f-blackbox', kind: 'negated', type: 'mcq', q: '<code>discount(price)</code>: price ≤ 0 invalid; price &lt; 2000 → 5%; price &lt; 5000 → 10%; else 20%. Which set does <b>NOT</b> contain one value per class?', opts: ['{0, 1999, 4999, 5000}', '{−1, 100, 3000, 9000}', '{0, 1000, 2000, 4000}', '{−50, 1, 2000, 5000}'], ans: 2,
  why: ['Valid: invalid, 5%, 10%, 20%.', 'Valid.', 'Correct answer: 2000 and 4000 are both 10%; no 20% value.', 'Valid.'], sol: 'Check each value against the cut-offs, including ≤ at 0.', trap: 'Boundary values like 0 and 2000 belong to one specific class.' }, ['cs3001-ET2023T1FN-233', 'cs3001-ET2023T2AN-17', 'cs3001-ET2024T2AN-40', 'cs3001-ET2024T2FN-45']);
VQ({ fam: 'f-blackbox', kind: 'scenario', type: 'mcq', q: 'A team must (1) check every user-visible feature against the SRS and (2) make sure every condition inside <code>validate()</code> is both True and False at least once. Which pair is right?', opts: ['Blackbox for (1); whitebox multiple condition coverage for (2)', 'Whitebox for (1); blackbox for (2)', 'Blackbox for both', 'Whitebox branch coverage for both'], ans: 0,
  why: ['Correct.', 'Swapped.', '(2) needs the code.', '(1) needs no code; and (2) asks for conditions, not just branches.'], sol: 'Spec → blackbox; sub-conditions → MCC (whitebox).', trap: 'Branch coverage is tempting for (2) but it does not flip each condition.' }, ['cs3001-ET2024T1AN-3', 'cs3001-ET2024T3AN-25', 'cs3001-ET2024T3FN-28', 'cs3001-ET2026T2AN-13']);
VQ({ fam: 'f-coverage', kind: 'nearmiss', type: 'msq', q: '<pre class="code">if t &lt; 0 or t &gt; 50:\n    print("sensor error")\nelif t &gt;= 37 and humid:\n    print("alert")\nelse:\n    print("ok")</pre>Select ALL sets that give <b>multiple condition coverage</b>.', opts: ['{(−1, F), (60, F), (40, T), (40, F), (20, T)}', '{(−1, F), (40, T), (20, F)}', '{(60, T), (−1, T), (40, T), (20, T), (40, F)}', '{(−1, F), (60, F), (40, T)}'], ans: [0, 2],
  why: ['Correct: t&lt;0 T/F, t&gt;50 T/F, t≥37 T/F, humid T/F.', 'Never makes t &gt; 50 True.', 'Correct: same coverage with different humid values.', 'Never makes t≥37 False on the elif, nor humid False.'], sol: 'Tabulate each sub-condition’s T and F, remembering the elif is only reached when the first condition is False.', trap: 'Values that hit the first branch never evaluate the elif’s sub-conditions.' }, ['cs3001-ET2026T2AN-26', 'cs3001-ET2024T1FN-54', 'cs3001-ET2025T2FN-61', 'cs3001-ET2023T2FN-26']);
VQ({ fam: 'f-coverage', kind: 'counting', type: 'num', q: '<pre class="code">def f(xs):\n    total = 0\n    for x in xs:\n        if x &lt; 0:\n            continue\n        elif x % 2 == 0:\n            total += x\n        while total &gt; 100:\n            total -= 100\n    return total</pre>How many linearly independent paths?', ans: 5, tol: 0,
  sol: 'Decisions: for, if, elif, while = 4 → 4 + 1 = 5.', trap: 'Forgetting the inner while, or counting else/continue as decisions.', calc: () => 4 + 1 }, ['cs3001-ET2024T2AN-44', 'cs3001-ET2024T2FN-49', 'cs3001-ET2024T3AN-16', 'cs3001-ET2024T3FN-18']);
VQ({ fam: 'f-coverage', kind: 'negated', type: 'msq', q: '<code>if a &gt; 10 or b: X else: Y</code>. Select ALL sets that give branch coverage but <b>NOT</b> multiple condition coverage.', opts: ['{(12, F), (5, F)}', '{(12, F), (5, T), (5, F)}', '{(5, T), (5, F)}', '{(12, T), (15, F)}'], ans: [0, 2],
  why: ['Correct: X and Y both taken; b is never True.', 'This is MCC as well: a and b are each True and False.', 'Correct: X and Y both taken; a is never True.', 'Both cases take X, so not even branch coverage.'], sol: 'Branch: X and Y each taken. MCC: a and b each True and False. Options 1 and 3 meet only the first.', trap: 'Option 4 flips each sub-condition but never reaches Y.' }, ['cs3001-ET2025T3AN-2', 'cs3001-ET2025T3FN-2']);
VQ({ fam: 'f-integration', kind: 'negated', type: 'msq', q: 'Select ALL approaches for which the statement “no scaffolding (drivers or stubs) is needed” is <b>false</b>.', opts: ['Big bang', 'Top-down', 'Bottom-up', 'Mixed'], ans: [1, 2, 3],
  why: ['The statement is true for big bang.', 'False: needs stubs.', 'False: needs drivers.', 'False: needs both.'], sol: 'Only big bang needs no scaffolding.', trap: 'Negated wording.' }, ['cs3001-ET2023T2AN-23', 'cs3001-ET2023T1AN-291', 'cs3001-ET2023T1FN-244', 'cs3001-ET2023T2FN-22']);
VQ({ fam: 'f-integration', kind: 'scenario', type: 'mcq', q: 'A payments team finishes the low-level currency and tax modules first and writes small programs that call them with sample data, while the checkout UI is still being designed. Approach and scaffolding?', opts: ['Bottom-up, using drivers', 'Top-down, using stubs', 'Big bang, no scaffolding', 'Mixed, using stubs only'], ans: 0,
  why: ['Correct: low-level first, fake callers.', 'The top does not exist yet.', 'Modules are integrated gradually.', 'Mixed uses both.'], sol: 'Programs that call the modules = drivers → bottom-up.', trap: '“Sample data” tempts stubs; stubs are called, drivers call.' }, ['cs3001-ET2025T3FN-4', 'cs3001-ET2026T1AN-9', 'cs3001-ET2025T2FN-44', 'cs3001-ET2026T2AN-12', 'cs3001-ET2026T2AN-5']);
VQ({ fam: 'f-systest', kind: 'nearmiss', type: 'mcq', q: 'After a nightly build, a script opens the app, logs in, adds one item to the cart and checks out with a test card. If any step fails, the full regression suite is not run. Type of testing?', opts: ['Smoke testing', 'Acceptance testing', 'Stress testing', 'Beta testing'], ans: 0,
  why: ['Correct: a few basic checks gate deeper testing.', 'Not the customer’s decision.', 'No load beyond capacity.', 'No customers involved.'], sol: 'Basic checks first → smoke.', trap: 'It runs the whole flow, which tempts system testing; the gatekeeping purpose makes it smoke.' }, ['cs3001-ET2023T2AN-6', 'cs3001-ET2025T2FN-45', 'cs3001-ET2026T1AN-8']);
VQ({ fam: 'f-systest', kind: 'negated', type: 'mcq', q: 'Which pairing is <b>wrong</b>?', opts: ['Alpha — organisation’s own test team', 'Beta — selected group of customers', 'Acceptance — customer decides whether to accept delivery', 'Performance — checks that each function returns the right output'], ans: 3,
  why: ['Right.', 'Right.', 'Right.', 'Correct answer: performance testing checks non-functional requirements, not functional correctness.'], sol: 'Performance = non-functional.', trap: 'Every other pairing is the textbook one.' }, ['cs3001-ET2023T1AN-275', 'cs3001-ET2023T1FN-226', 'cs3001-ET2024T3AN-2', 'cs3001-ET2024T3FN-2', 'cs3001-ET2025T3FN-3', 'cs3001-ET2023T2FN-9', 'cs3001-ET2024T1FN-48']);
VQ({ fam: 'f-tdd', kind: 'chained', type: 'mcq', q: 'A developer writes <code>test_refund_over_limit()</code>, runs it and sees it pass immediately, before writing any refund code. What does this tell them in TDD terms?', opts: ['The test is not checking the new behaviour — a red step must fail first', 'They can skip to refactor', 'TDD is complete for this requirement', 'They should write more production code before testing'], ans: 0,
  why: ['Correct: a test that passes with no code proves nothing.', 'Refactor comes after a real red → green.', 'No.', 'That reverses TDD.'], sol: 'Red must fail; otherwise the test is wrong.', trap: 'A passing test feels like progress.' }, ['cs3001-ET2023T3AN-13', 'cs3001-ET2024T1AN-11']);

[['Test case', '[I, S, R]: input, state, expected result.'], ['Test suite', 'All test cases for one program.'], ['Blackbox testing', 'Cases from inputs/outputs only; no code needed.'], ['Whitebox testing', 'Cases from the code’s internal structure.'],
 ['Equivalence class', 'Inputs the program should treat the same way.'], ['Boundary value analysis', 'Testing at the edges of equivalence classes.'], ['Branch coverage', 'Every branch outcome taken at least once.'], ['Multiple condition coverage', 'Each sub-condition of a composite condition is both True and False.'], ['Path coverage', 'Every linearly independent path executed.'],
 ['Driver', 'Fake caller that supplies data and calls the module under test.'], ['Stub', 'Dummy callee with the same I/O but simplified behaviour.'], ['Big bang integration', 'All modules at once; no scaffolding; hard to localise errors.'], ['Top-down integration', 'Root first; needs stubs.'], ['Bottom-up integration', 'Lowest modules first; needs drivers.'], ['Mixed integration', 'Both directions; needs drivers and stubs.'],
 ['Alpha testing', 'System test by the organisation’s test team.'], ['Beta testing', 'System test by selected customers.'], ['Acceptance testing', 'Customer tests to decide whether to accept delivery.'], ['Smoke testing', 'Few basic checks before system testing.'], ['Performance testing', 'Checks non-functional requirements.'], ['Stress testing', 'Pushes load beyond designed capacity.'],
 ['TDD', 'Test first; red → green → refactor.']].forEach(([t, d]) => GLOSS(t, d, 9));
[['Test case triplet?', '[Input, State, expected Result].'], ['Needs no code?', 'Blackbox: equivalence classes, boundary values.'], ['Number of equivalence classes?', 'Number of distinct behaviours in the spec, invalid included.'], ['Branch vs MCC?', 'MCC: each sub-condition T and F; implies branch.'], ['Paths?', 'Decisions + 1.'],
 ['Bottom-up needs?', 'Drivers.'], ['Top-down needs?', 'Stubs.'], ['Neither stubs nor drivers?', 'Big bang only.'], ['Hard to localise errors?', 'Big bang.'], ['Organisation’s team tests system?', 'Alpha.'], ['Selected customers?', 'Beta.'], ['Customer decides to accept?', 'Acceptance.'], ['Basic checks first?', 'Smoke.'], ['Non-functional requirements?', 'Performance (stress is a kind).'], ['TDD cycle?', 'Red → green → refactor; tests first.']].forEach(([f, b]) => CARD(f, b, 9));
