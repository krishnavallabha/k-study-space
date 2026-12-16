/* ===================== SE WEEK 11 — Other aspects of software engineering ===================== */
WEEK({ course: 'cs3001', n: 11, title: 'Software Organisations, Team Tools and Decision Making',
  blurb: 'The people around the code: the nine roles in a software company and who does what, how teams keep conceptual integrity with knowledge-sharing, project-management and development tools, what productivity really means, and macro vs micro decisions with the five-step rational decision process. Role matching is one of the most consistent end-term question types.',
  topics: [
    { title: '11.1 Roles in a software organisation', cs: ['org-roles'] },
    { title: '11.2 Communication, tools and productivity', cs: ['team-tools'] },
    { title: '11.3 Decision making', cs: ['decisions'] }] });

/* ---------------- 11.1 Roles ---------------- */
C({ id: 'org-roles', week: 11, title: 'Roles in a software organisation', pri: 'High', prereq: ['scrum'],
  src: 'Study guide ch.10 §10.1 · End-term PYQs 2022 T3 AN Q137, 2023 T1 AN Q277, 2023 T1 FN Q229, 2023 T2 AN Q2, 2023 T2 FN Q2, 2023 T3 AN Q9, 2023 T3 AN Q31, 2023 T3 FN Q22, 2024 T1 AN Q2, 2024 T1 FN Q47, 2024 T2 AN Q19, 2024 T2 FN Q24, 2024 T3 AN Q27, 2024 T3 FN Q25, 2025 T2 FN Q35, 2025 T3 AN Q22, 2025 T3 FN Q22, 2026 T1 AN Q3, 2026 T2 AN Q2',
  oneLine: 'Marketing finds the market (research, target audience). Product managers decide what to build (business goals, ROI, tech stack). Designers prototype with users. Engineers build. Engineering (project) managers coordinate and resolve conflict. Sales sells and feeds back. Support resolves client problems. Data scientists analyse data. Ethics and policy write terms of service and privacy policy.',
  misShort: 'Swapping product manager (what and why — business) with engineering/project manager (how the team’s work is organised — coordination, conflict).',
  intu: R`<p>Follow one product from idea to customer. <b>Marketing</b> spots that small shops need a billing app. The <b>product manager</b> decides which features earn the most and are feasible. <b>Designers</b> sketch screens and test them with shopkeepers. <b>Engineers</b> build it. The <b>engineering manager</b> keeps the teams coordinated and settles disputes. <b>Sales</b> sells it to the shops marketing found. <b>Support</b> answers “my invoice won’t print”. <b>Data scientists</b> notice most users never open the reports tab. <b>Ethics and policy</b> write the privacy policy because the app stores customer phone numbers.</p>`,
  why: R`<ul><li>Nineteen end-term questions — the largest Week 11 family. A responsibility is described; you name the role. Product vs engineering manager is the classic trap.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Purpose of a software company</b> — provide value to the users of the software.',
    '<b>Marketing</b> — opportunities in the market, market research, target audiences.',
    '<b>Product managers</b> — work with marketing and sales; understand business goals and ROI; know the tech stack enough to judge effort and take decisions; care about what users want.',
    '<b>Designers</b> — UX; turn requirements into solutions; talk to users; create prototypes.',
    '<b>Software engineers</b> — write code to implement requirements; usually do not decide what is built.',
    '<b>Engineering managers</b> (project managers) — pass information between levels; organise and prioritise work; coordinate teams; resolve interpersonal conflict.',
    '<b>Sales</b> — sell to the users marketing identified; feed user feedback to marketing, product and design.',
    '<b>Support</b> — resolve clients’ problems; feed defects back to product, design and engineering.',
    '<b>Data scientists</b> — analyse data from teams and users for better decisions (usage patterns, sales targets).',
    '<b>Ethics and policy specialists</b> — law/policy background; terms of service, licences, privacy policy.']))
    + '<p><b>In words:</b> find → decide → design → build → coordinate → sell → support → analyse → keep it lawful.</p>',
  vis: M.table(['Stem says…', 'Role'], [['market research, target audience, competitors, demand', 'Marketing'], ['business goals, ROI, tech stack, important decisions', 'Product manager'], ['prototypes, wireframes, usability, talk to users', 'Designer'], ['write code', 'Software engineer'], ['coordinate teams, resolve conflict between engineers', 'Engineering / project manager'], ['sell to identified users, feed back', 'Sales'], ['client problems, FAQs, first response', 'Support'], ['usage patterns, analyse data, sales targets', 'Data scientist'], ['terms of service, privacy policy, licences', 'Ethics and policy']], 'Keyword → role.'),
  ex: [
    M.ex('Introductory', R`<p>Which team lays down the terms of service for the company’s products?</p>`,
      R`<p><b>Ethics and policy specialists</b> (2023 T2 FN Q2, 2023 T3 AN Q31).</p>`),
    M.ex('Standard', R`<p>Before any code is written for a Seller Portal, a team studies competitors, identifies what sellers need and checks market demand. Which team?</p>`,
      R`<p><b>Marketing</b> (2026 T1 AN Q3, 2025 T3 FN Q22).</p><p><b>Now suppose</b> the team instead built wireframes and ran usability tests: <b>designers</b> (2026 T2 AN Q2).</p>`),
    M.ex('Exam-level', R`<p>Select the primary responsibilities of a product manager: (a) work with marketing and sales to understand business goals; (b) talk to users and turn requirements into solutions; (c) understand the tech stack to judge effort and take decisions; (d) analyse data from teams and users.</p>`,
      R`<p>(a) and (c) (2023 T3 FN Q22). (b) is designers; (d) is data scientists. And a project manager’s tasks are coordinating teams and resolving conflict between engineers (2024 T3 FN Q25).</p>`)],
  math: M.rule('<p><b>What/why (business) → product manager. How the team runs (coordination, conflict) → engineering/project manager. First response to clients → support. Data → data scientists. Policy → ethics.</b></p>')
    + M.why([['Product manager for “resolve conflict between engineers”', 'that is the engineering/project manager.'], ['Product management for “first point of contact for a client problem”', 'that is support.']]),
  conn: R`<p><b>Earlier:</b> Scrum roles (Week 4) and users/clients (Week 1). <b>Next:</b> how these roles stay aligned — tools and communication.</p>`,
  mis: M.ul(['The 2024 T3 FN paper says “project manager” where the slides say engineering manager — same role.', 'Sales and support both feed back; sales sells, support fixes.']),
  exam: R`<p><b>Fast method:</b> find the verb — research, decide, prototype, code, coordinate, sell, resolve, analyse, regulate — and map it.</p>`
});
Q({ cp: 'org-roles', type: 'mcq', diff: 'easy', q: 'Which team analyses data generated by users and other teams to help the organisation make better decisions?', opts: ['Marketing', 'Data scientists', 'Support', 'Sales'], ans: 1,
  why: ['Market research.', 'Correct.', 'Client problems.', 'Selling.'], sol: 'Data → data scientists.' });
Q({ cp: 'org-roles', type: 'mcq', diff: 'moderate', q: 'Two senior engineers disagree bitterly about code ownership and it is slowing the sprint. Whose job is it to resolve this?', opts: ['Product manager', 'Engineering (project) manager', 'Ethics and policy', 'Designer'], ans: 1,
  why: ['Decides what to build, not interpersonal issues.', 'Correct.', 'No.', 'No.'], sol: 'Conflict between engineers → engineering manager.' });
Q({ cp: 'org-roles', type: 'msq', diff: 'moderate', q: 'Select ALL tasks of the sales team.', opts: ['Sell the product to the users marketing identified', 'Feed user feedback to marketing, product and design', 'Write the privacy policy', 'Resolve clients’ technical problems'], ans: [0, 1],
  why: ['Correct.', 'Correct.', 'Ethics and policy.', 'Support.'], sol: 'Sell + feed back.' });
Q({ cp: 'org-roles', type: 'short', diff: 'moderate', q: 'Distinguish a product manager from an engineering manager, with one scenario sentence for each.',
  model: '<p>Product manager: decides what gets built and why, using business goals, ROI and user needs, and knows the stack well enough to judge effort — “should we build offline mode or multi-currency first?”. Engineering manager: organises and coordinates the team’s work and resolves conflict — “two teams are blocked on each other’s API; who schedules the fix?”.</p>' });

/* ---------------- 11.2 Tools ---------------- */
C({ id: 'team-tools', week: 11, title: 'Conceptual integrity, knowledge-sharing and project tools, productivity', pri: 'High', prereq: ['org-roles', 'dev-tools'],
  src: 'Study guide ch.10 §10.2 · End-term PYQs 2022 T3 AN Q158, 2023 T2 AN Q10, 2023 T2 FN Q3, 2023 T3 AN Q12, 2023 T3 AN Q32, 2024 T1 AN Q8, 2024 T1 FN Q45, 2024 T2 AN Q38, 2024 T2 FN Q25, 2024 T3 AN Q7, 2024 T3 FN Q7, 2025 T2 FN Q36, 2025 T3 AN Q21, 2025 T3 AN Q23, 2026 T1 AN Q2, 2026 T2 AN Q10',
  oneLine: 'Knowledge-sharing tools (JIRA, GitHub, Slack, Stack Overflow) document and archive decisions so knowledge moves between projects and survives people leaving. Project-management tools (JIRA, Pivotal Tracker) give a big-picture and detailed view of progress. An IDE is a development tool that makes developers productive.',
  misShort: 'Choosing “big picture and detailed view of progress” as a knowledge-sharing benefit — that is project-management tools.',
  intu: R`<p>A developer leaves; six months later someone asks “why does this function retry three times?”. If the reason was written in an issue ticket, the answer takes a minute. If it lived only in her head, it left with her. That is the whole case for knowledge-sharing tools — and for cross-training, so no knowledge sits in one person.</p>`,
  why: R`<ul><li>Sixteen end-term questions. The MSQs mix three tool purposes (knowledge-sharing, project management, IDE); the trick is to sort each option into the right one.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Conceptual integrity</b> — everyone on the team shares the same understanding of what is being built and why; kept through effective communication.',
    '<b>Knowledge-sharing tools</b> — issue trackers (JIRA, Pivotal Tracker), code hosting (GitHub), chat (Slack), Q&amp;A (Stack Overflow). Main purpose: sharing documents and archiving decisions, so knowledge can be reused in other projects and survives people leaving; also eases moving developers between projects.',
    '<b>Cross-training</b> — rotating developers between projects so knowledge is not siloed.',
    '<b>Project-management tools</b> — JIRA, Pivotal Tracker: a big-picture and a detailed view of progress for the whole team.',
    '<b>Development tools</b> — IDEs (VS Code, IntelliJ IDEA) make individual developers more productive; they are not knowledge-sharing tools.',
    '<b>Productivity</b> — work per unit time; not lines of code; individually “productive” work that ignores teammates can lower team productivity.']))
    + '<p><b>In words:</b> archive decisions (knowledge-sharing), see progress (project management), write code faster (IDE).</p>',
  vis: M.table(['Purpose in the option', 'Tool type', 'Examples'], [['Share documents, archive decisions, reuse knowledge in another project, easy migration of developers', 'Knowledge-sharing', 'JIRA, GitHub, Slack, Stack Overflow'], ['Big-picture and detailed view of progress; open defects, assignees, priority', 'Project management / issue tracking', 'JIRA, Pivotal Tracker'], ['Help developers be more productive writing code', 'Development tool', 'IDE: VS Code, IntelliJ IDEA']], 'Sort each option into a row.'),
  ex: [
    M.ex('Introductory', R`<p>What type of tool is an IDE such as VS Code?</p>`,
      R`<p>A <b>development tool</b> (2025 T3 AN Q23); IDEs are useful mainly because they make developers more productive (2023 T2 FN Q3).</p>`),
    M.ex('Standard', R`<p>A project manager asks weekly: how many defects are open, who is assigned to each, which have the highest priority, and how long each has been open. Which tool?</p>`,
      R`<p>An <b>issue tracking tool</b> (2026 T2 AN Q10) such as JIRA.</p>`),
    M.ex('Exam-level', R`<p>Primary applications of knowledge-sharing tools: (a) sharing documents and archiving decisions; (b) a big-picture and detailed view of progress; (c) applying knowledge from one project in another; (d) mainly IDEs that make developers productive.</p>`,
      R`<p>(a) and (c) (2023 T3 AN Q12, 2022 T3 AN Q158). (b) is the project-management tool’s benefit; (d) describes development tools.</p>`)],
  math: M.rule('<p><b>Archive/reuse/migrate → knowledge-sharing. Progress view, defects, assignees → project management / issue tracker. Productive coding → IDE.</b></p>')
    + M.why([['“Big picture view” as a knowledge-sharing application', 'that is the project-management benefit.'], ['IDE as a knowledge-sharing tool', 'it archives nothing for the team.']]),
  conn: R`<p><b>Earlier:</b> IDEs and Git (Week 7); the personnel risk of one person holding key knowledge (Week 4) — knowledge-sharing and cross-training are its mitigations. <b>Next:</b> how engineers decide.</p>`,
  mis: M.ul(['Thinking more lines of code means more productivity.', 'Forgetting Stack Overflow is a knowledge-sharing tool for getting expert answers (2025 T2 FN Q36).']),
  exam: R`<p><b>Fast method:</b> for each option ask “does it archive knowledge, show progress, or help write code?”.</p>`
});
Q({ cp: 'team-tools', type: 'mcq', diff: 'easy', q: 'A new intern wants to know why a function exists, and no documentation is available. Which practice would have prevented this?', opts: ['Archiving code decisions in issue trackers', 'Using a faster IDE', 'Writing more lines of code', 'Blue/green deployment'], ans: 0,
  why: ['Correct.', 'No.', 'No.', 'No.'], sol: 'Archive decisions.' });
Q({ cp: 'team-tools', type: 'mcq', diff: 'moderate', q: 'A team lead wants every member to see both the overall progress and the detailed status of each task. Which kind of tool?', opts: ['Project-management tool', 'IDE', 'Compiler', 'CI server'], ans: 0,
  why: ['Correct.', 'No.', 'No.', 'Builds, not progress.'], sol: 'Big-picture + detail → project management.' });
Q({ cp: 'team-tools', type: 'msq', diff: 'moderate', q: 'Select ALL benefits of knowledge-sharing tools.', opts: ['Knowledge from one project can be reused in another', 'Easier migration of developers between projects', 'A big-picture and detailed view of progress', 'Developers type code faster with autocomplete'], ans: [0, 1],
  why: ['Correct.', 'Correct.', 'Project-management tools.', 'IDE.'], sol: 'Archive and reuse.' });
Q({ cp: 'team-tools', type: 'short', diff: 'moderate', q: 'Explain conceptual integrity and how knowledge-sharing tools and cross-training protect a team when a key developer leaves.',
  model: '<p>Conceptual integrity is the shared understanding of what is being built and why, kept through communication. If decisions are archived in issue trackers, documents and chat, a newcomer can recover the reasoning after the developer leaves; cross-training spreads the knowledge across people in advance so it never lived in one head.</p>' });

/* ---------------- 11.3 Decisions ---------------- */
C({ id: 'decisions', week: 11, title: 'Macro vs micro decisions and the rational process', pri: 'Medium', prereq: ['arch-styles'],
  src: 'Study guide ch.10 §10.3 · End-term PYQ 2023 T3 AN Q27',
  oneLine: 'Macro decisions are architecture/design level and affect the whole system (architecture, frameworks). Micro decisions affect one module (algorithm, data structure). Rational process: identify the decision → identify alternatives → think through outcomes → evaluate → decide.',
  misShort: 'Calling a data-structure choice for one module a macro decision.',
  intu: R`<p>Building a house: choosing concrete vs timber frame changes everything — a macro decision. Choosing which tiles go in the guest bathroom changes one room — a micro decision. You still think both through the same way; only the stakes differ.</p>`,
  why: R`<ul><li>One end-term question so far, but it is easy marks and appears in the guide’s quick-revision list.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Macro decision</b> — at design and architecture level, e.g. which architecture or framework for the whole system.',
    '<b>Micro decision</b> — at a small scale, e.g. which algorithm or data structure for one module.',
    '<b>Rational decision-making</b> — (1) identify the decision; (2) systematically identify alternatives; (3) think through potential outcomes; (4) evaluate which outcome is best in context; (5) make the decision.']))
    + '<p><b>In words:</b> whole system → macro; one module → micro; same five steps for both.</p>',
  vis: M.flow(['Identify', 'Alternatives', 'Outcomes', 'Evaluate', { t: 'Decide', hl: true }], { cap: 'The five-step rational decision process.' }),
  ex: [
    M.ex('Introductory', R`<p>Choosing the sorting algorithm inside one reporting module: macro or micro?</p>`,
      R`<p><b>Micro</b> — one module.</p>`),
    M.ex('Standard', R`<p>Situation 1: choosing the architecture for a system. Situation 2: choosing a data structure for a specific module. Classify.</p>`,
      R`<p>1 is <b>macro</b>, 2 is <b>micro</b> (2023 T3 AN Q27).</p>`),
    M.ex('Exam-level', R`<p>A team must choose between PostgreSQL and MongoDB for a new platform. Apply the five steps.</p>`,
      R`<ol><li>Identify: which database for the whole platform (macro).</li><li>Alternatives: PostgreSQL, MongoDB (and perhaps others).</li><li>Outcomes: schema flexibility, transactions, team skills, hosting cost.</li><li>Evaluate against this project’s needs (e.g. payments need strong transactions).</li><li>Decide, and record the reasoning in the issue tracker.</li></ol>`)],
  math: M.rule('<p><b>Affects the whole system’s structure → macro. Affects one module’s internals → micro. Identify → Alternatives → Outcomes → Evaluate → Decide.</b></p>')
    + M.why([['Macro for a module’s data structure', 'it does not change how modules interact.']]),
  conn: R`<p><b>Earlier:</b> architecture styles and design patterns (Week 8) are macro choices; algorithms inside a function are micro. <b>Next:</b> Week 12 has no new content — revise.</p>`,
  mis: M.ul(['Thinking micro decisions need no process; the same five steps apply.']),
  exam: R`<p><b>Fast method:</b> “architecture / framework / whole system” → macro; “algorithm / data structure / one module” → micro.</p>`
});
Q({ cp: 'decisions', type: 'mcq', diff: 'easy', q: 'Choosing between a mobile app and a web app for a new product is a:', opts: ['Macro decision', 'Micro decision', 'Neither', 'Support decision'], ans: 0,
  why: ['Correct: shapes the whole system.', 'It is not one module.', 'No.', 'No.'], sol: 'Whole system → macro.' });
Q({ cp: 'decisions', type: 'mcq', diff: 'moderate', q: 'What is the third step of rational decision-making?', opts: ['Identify alternatives', 'Think through potential outcomes', 'Evaluate', 'Decide'], ans: 1,
  why: ['Second.', 'Correct.', 'Fourth.', 'Fifth.'], sol: 'Identify → Alternatives → Outcomes → Evaluate → Decide.' });
Q({ cp: 'decisions', type: 'mcq', diff: 'moderate', q: 'Using a hash map instead of a list for lookups inside the cart module is a:', opts: ['Macro decision', 'Micro decision', 'Architecture decision', 'Deployment decision'], ans: 1,
  why: ['Does not affect the whole system.', 'Correct.', 'No.', 'No.'], sol: 'One module → micro.' });
Q({ cp: 'decisions', type: 'short', diff: 'easy', q: 'Define macro and micro decisions with one example each, and list the five steps of rational decision-making.',
  model: '<p>Macro: architecture/design level affecting the whole system, e.g. choosing MVC and Django. Micro: within one module, e.g. choosing binary search for a lookup. Steps: identify the decision, identify alternatives, think through outcomes, evaluate, decide.</p>' });

/* ---------------- Variations ---------------- */
VQ({ fam: 'f-roles', kind: 'nearmiss', type: 'mcq', q: 'A fintech company is choosing between building UPI autopay and a rewards programme next quarter. Someone estimates the revenue impact of each, checks with engineering how hard each is, and makes the call. Role?', opts: ['Product manager', 'Engineering manager', 'Marketing team', 'Data scientist'], ans: 0,
  why: ['Correct: business value + technical effort → decision on what to build.', 'Organises work; does not pick the product direction.', 'Finds opportunities; does not decide the build.', 'Supplies analysis, not the decision.'], sol: 'What to build, from ROI and effort → product manager.', trap: 'Revenue analysis tempts data scientist; the decision makes it product.' }, ['cs3001-ET2023T3FN-22', 'cs3001-ET2024T3FN-25', 'cs3001-ET2022T3AN-137']);
VQ({ fam: 'f-roles', kind: 'scenario', type: 'msq', q: 'A health app is about to launch. Select ALL correct role assignments.', opts: ['Writing the policy on how patient data is stored and shared — ethics and policy', 'Answering “I can’t log in” tickets with FAQs before escalating — support', 'Finding which features patients actually use — data scientists', 'Running interviews with hospitals to estimate market size — designers'], ans: [0, 1, 2],
  why: ['Correct.', 'Correct.', 'Correct.', 'Market size research is marketing.'], sol: 'Policy → ethics; tickets → support; usage → data; market → marketing.', trap: '“Interviews” tempts designers.' }, ['cs3001-ET2025T2FN-35', 'cs3001-ET2025T3AN-22', 'cs3001-ET2023T1FN-229', 'cs3001-ET2024T1AN-2', 'cs3001-ET2024T2FN-24', 'cs3001-ET2024T1FN-47', 'cs3001-ET2024T2AN-19']);
VQ({ fam: 'f-roles', kind: 'negated', type: 'msq', q: 'Select ALL statements that are <b>false</b>.', opts: ['In a flat organisation there are fewer levels of hierarchy', 'DevOps aims to improve collaboration between development and IT operations', 'Software engineers usually decide what product is built', 'Designers are responsible for resolving conflict between engineers'], ans: [2, 3],
  why: ['True.', 'True.', 'False: product managers decide; engineers implement.', 'False: engineering managers do.'], sol: 'Two false statements.', trap: 'Negated.' }, ['cs3001-ET2023T3AN-9', 'cs3001-ET2023T2AN-2', 'cs3001-ET2023T2FN-2', 'cs3001-ET2023T3AN-31', 'cs3001-ET2023T1AN-277', 'cs3001-ET2024T3AN-27', 'cs3001-ET2025T3FN-22', 'cs3001-ET2026T1AN-3', 'cs3001-ET2026T2AN-2']);
VQ({ fam: 'f-ktools', kind: 'nearmiss', type: 'msq', q: 'Sort the claims. Select ALL that describe <b>knowledge-sharing</b> tools specifically.', opts: ['They archive why a design decision was taken', 'They give every member a big-picture and detailed view of progress', 'They help a developer moved to a new project pick up its history', 'They highlight syntax errors while typing'], ans: [0, 2],
  why: ['Correct.', 'Project-management tools.', 'Correct: easier migration between projects.', 'IDE.'], sol: 'Archive and transfer knowledge.', trap: 'JIRA does both jobs, but the question asks about the knowledge-sharing purpose.' }, ['cs3001-ET2022T3AN-158', 'cs3001-ET2023T3AN-12', 'cs3001-ET2024T2AN-38', 'cs3001-ET2023T2AN-10', 'cs3001-ET2024T3FN-7', 'cs3001-ET2025T3AN-21', 'cs3001-ET2026T1AN-2']);
VQ({ fam: 'f-ktools', kind: 'scenario', type: 'mcq', q: 'A release manager needs a dashboard of open bugs by priority and assignee, plus burndown for the sprint; a junior wants expert answers to a Python error; a developer wants refactoring shortcuts. Which tools, in order?', opts: ['JIRA, Stack Overflow, IDE', 'IDE, JIRA, Slack', 'Stack Overflow, JIRA, IDE', 'Slack, IDE, JIRA'], ans: 0,
  why: ['Correct.', 'Order wrong.', 'Order wrong.', 'Order wrong.'], sol: 'Tracker; Q&amp;A community; development tool.', trap: 'Three tool purposes in one stem.' }, ['cs3001-ET2026T2AN-10', 'cs3001-ET2025T2FN-36', 'cs3001-ET2025T3AN-23', 'cs3001-ET2023T2FN-3', 'cs3001-ET2023T3AN-32', 'cs3001-ET2024T1AN-8', 'cs3001-ET2024T1FN-45', 'cs3001-ET2024T2FN-25', 'cs3001-ET2024T3AN-7']);
VQ({ fam: 'f-decision', kind: 'chained', type: 'mcq', q: 'Decision 1: move the whole platform from a monolith to microservices. Decision 2: inside the search service, switch from linear search to a trie. Which is correct?', opts: ['1 macro, 2 micro; both should follow the same five-step process', '1 micro, 2 macro', 'Both macro because both change code', '1 macro, 2 micro; micro decisions need no process'], ans: 0,
  why: ['Correct.', 'Swapped.', 'Scale, not “changing code”, decides.', 'The process applies to both.'], sol: 'Architecture → macro; one module’s data structure → micro.', trap: 'Option 4 has the right labels and a wrong claim.' }, ['cs3001-ET2023T3AN-27']);

/* An end-term family from Week 7 (clean code) that had no variation yet. */
VQ({ fam: 'f-clean', kind: 'negated', type: 'msq', q: 'Select ALL practices that are code smells to remove.', opts: ['<code>def export(data, as_pdf):</code> where <code>as_pdf</code> switches between two behaviours', 'A function <code>save_and_email_and_log()</code>', 'A function with two well-named parameters', 'Forty lines of commented-out old code “just in case”'], ans: [0, 1, 3],
  why: ['Flag argument — split into two functions.', 'Does several things — one job per function.', 'Fine: ≤ 3 arguments.', 'Commented-out code — delete it; Git keeps history.'], sol: 'Flag arguments, multi-purpose functions and commented-out code are smells.', trap: '“Just in case” sounds prudent; version control is the safety net.' }, ['cs3001-ET2023T3FN-17']);

[['Marketing team', 'Market research; finds target audiences.'], ['Product manager', 'Decides what to build from business goals, ROI and effort.'], ['Designer', 'UX; prototypes; talks to users.'], ['Engineering manager', 'Also project manager: coordinates teams, resolves conflict.'], ['Sales team', 'Sells to identified users; feeds back.'], ['Support team', 'Resolves client problems; feeds back defects.'], ['Data scientist', 'Analyses data for better decisions.'], ['Ethics and policy specialist', 'Terms of service, licences, privacy policy.'],
 ['Conceptual integrity', 'Shared team understanding of what is built and why.'], ['Knowledge-sharing tool', 'Shares documents and archives decisions (JIRA, GitHub, Slack, Stack Overflow).'], ['Project-management tool', 'Big-picture and detailed progress view (JIRA, Pivotal Tracker).'], ['Cross-training', 'Rotating developers so knowledge is not siloed.'], ['Productivity', 'Work per unit time; not lines of code.'],
 ['Macro decision', 'Architecture/design level; whole system.'], ['Micro decision', 'One module: algorithm or data structure.'], ['Rational decision-making', 'Identify, alternatives, outcomes, evaluate, decide.']].forEach(([t, d]) => GLOSS(t, d, 11));
[['Market research?', 'Marketing.'], ['ROI, what to build?', 'Product manager.'], ['Resolve conflict between engineers?', 'Engineering / project manager.'], ['Prototypes, usability tests?', 'Designers.'], ['First response to client problem?', 'Support.'], ['Terms of service / privacy?', 'Ethics and policy.'], ['Usage patterns?', 'Data scientists.'],
 ['Archive decisions, reuse knowledge?', 'Knowledge-sharing tools.'], ['Big-picture + detailed progress?', 'Project-management tools.'], ['IDE is a…?', 'Development tool.'], ['Open defects by assignee?', 'Issue tracker.'], ['Architecture choice?', 'Macro.'], ['Data structure for one module?', 'Micro.']].forEach(([f, b]) => CARD(f, b, 11));
