/* ===================== SE WEEK 10 — Deployment and monitoring ===================== */
WEEK({ course: 'cs3001', n: 10, title: 'Software Deployment and Monitoring',
  blurb: 'What happens after testing: the four environments code passes through, the three deployment strategies (blue/green, canary, versioned), the three hosting options (bare metal, IaaS, PaaS), continuous integration and its seven practices, and keeping a live system fast (caching, task queues, minify/compress) and watched (monitoring, A/B testing). Deployment strategy is the most repeated single question type in the end-term papers.',
  topics: [
    { title: '10.1 Deployment environments', cs: ['environments'] },
    { title: '10.2 Deployment strategies', cs: ['deploy-strategies'] },
    { title: '10.3 Hosting: bare metal, IaaS, PaaS', cs: ['hosting'] },
    { title: '10.4 Continuous integration', cs: ['ci'] },
    { title: '10.5 Performance and monitoring', cs: ['web-perf'] }] });

/* ---------------- 10.1 Environments ---------------- */
C({ id: 'environments', week: 10, title: 'Deployment environments: development, testing, staging, production', pri: 'High', prereq: ['system-testing'],
  src: 'Study guide ch.9 §9.1 · End-term PYQs 2022 T3 AN Q138, 2023 T1 AN Q274, 2023 T2 AN Q3, 2023 T2 FN Q6, 2023 T3 AN Q22, 2023 T3 AN Q26, 2024 T1 AN Q13, 2024 T1 FN Q49, 2024 T2 AN Q25, 2024 T2 AN Q39, 2024 T2 FN Q31, 2025 T2 FN Q56, 2025 T3 AN Q20, 2026 T2 AN Q3',
  oneLine: 'Development = your machine with the IDE. Testing = integration testing with test tools. Staging = pre-production, an exact copy of production on a remote machine. Production = live, real users.',
  misShort: 'Calling staging “the live environment where all users interact” — that is production.',
  intu: R`<p>A play. Actors rehearse lines at home (<b>development</b>). The cast runs scenes together with the director checking cues (<b>testing</b>). The full dress rehearsal on the real stage, real lights, empty seats (<b>staging</b>). Opening night with a paying audience (<b>production</b>).</p>
<p>The dress rehearsal exists because mistakes there are free. A wrong configuration discovered on opening night crashes the show for real people.</p>`,
  why: R`<ul><li>Fourteen end-term questions, mostly “which environment is described?” and true/false about staging and production.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Deployment</b> — placing the software system so users can access it. <b>Monitoring</b> — capturing and analysing information about the live application’s execution.',
    '<b>Environment</b> — the system(s) that execute the application.',
    '<b>Development</b> — a developer’s local environment with an IDE and tools; run, test and build code on a working copy before committing to the shared mainline.',
    '<b>Testing</b> — integration testing with dedicated testing tools after code leaves the developer’s machine.',
    '<b>Staging (pre-production)</b> — exactly resembles production; on a remote machine; used to preview features and for performance testing.',
    '<b>Production (live)</b> — real users interact with the deployed system.']))
    + '<p><b>In words:</b> my laptop → shared tests → dress rehearsal → live.</p>',
  vis: M.flow(['Development\n(local)', 'Testing\n(integration)', { t: 'Staging\n(pre-production)', hl: true }, 'Production\n(live)'], { cap: 'The path every change takes.' }),
  ex: [
    M.ex('Introductory', R`<p>Which environment is “also known as the live environment where all users can interact with the deployed system”?</p>`,
      R`<p><b>Production</b> (2024 T2 AN Q25, 2026 T2 AN Q3).</p>`),
    M.ex('Standard', R`<p>You are testing a new feature on your laptop with a local database and have not pushed to the central repository. Environment?</p>`,
      R`<p><b>Development</b> (2025 T3 AN Q20). The moment it is pushed and run with integration test tools, it is the testing environment.</p>`),
    M.ex('Exam-level', R`<p>Benefits of a staging environment before a major release: (a) it helps identify configuration issues before going live; (b) it lets users interact with new features in a real environment; (c) it prevents performance testing before going live; (d) it helps keep the production environment stable.</p>`,
      R`<p>(a) and (d) (2025 T2 FN Q56). (b) describes production — staging has no real users; (c) is backwards — staging is where performance testing happens (2024 T2 AN Q39).</p>`)],
  math: M.rule('<p><b>Local + IDE → development. Integration test tools → testing. Exact copy of production, remote, pre-production → staging. Real users → production.</b></p>')
    + M.why([['Staging = live', 'staging only mirrors production; no real users.'], ['Testing environment = staging', 'testing runs integration tests; staging is the full production replica.']]),
  conn: R`<p><b>Earlier:</b> system and performance testing (Week 9) happen in testing and staging. <b>Next:</b> once staging passes, a deployment strategy decides how the release reaches production.</p>`,
  mis: M.ul(['“Pre-production” is staging, not testing.', 'Staging runs on a remote machine, not the developer’s laptop.']),
  exam: R`<p><b>Fast method:</b> look for “local/IDE” (dev), “integration tools” (testing), “exactly resembles production / pre-production” (staging), “live / real users” (production).</p>`
});
Q({ cp: 'environments', type: 'mcq', diff: 'easy', q: 'Which environment is also called pre-production?', opts: ['Development', 'Testing', 'Staging', 'Production'], ans: 2,
  why: ['Local.', 'Integration testing.', 'Correct.', 'Live.'], sol: 'Staging = pre-production.' });
Q({ cp: 'environments', type: 'mcq', diff: 'moderate', q: 'A team wants to measure response time under realistic load on hardware and configuration identical to the live system, without affecting customers. Where?', opts: ['Development', 'Testing', 'Staging', 'Production'], ans: 2,
  why: ['A laptop is not production-like.', 'The testing environment is for integration tests, not an exact replica.', 'Correct.', 'Would affect customers.'], sol: 'Production replica without users → staging.' });
Q({ cp: 'environments', type: 'msq', diff: 'moderate', q: 'Select ALL true statements.', opts: ['The development environment contains an IDE and tools to build, run and test code', 'Staging exactly resembles production', 'Production is where integration tests are run with test tools', 'Staging runs on a remote machine'], ans: [0, 1, 3],
  why: ['True.', 'True.', 'False: that is the testing environment.', 'True.'], sol: 'Only the production statement is false.' });
Q({ cp: 'environments', type: 'short', diff: 'easy', q: 'Name the four environments in order and explain why staging is needed when production already exists.',
  model: '<p>Development → testing → staging → production. Deployment involves many configuration changes; trying them directly on production can crash the system for real users. Staging is an exact replica where features can be previewed and performance tested safely.</p>' });

/* ---------------- 10.2 Deployment strategies ---------------- */
C({ id: 'deploy-strategies', week: 10, title: 'Deployment strategies: blue/green, canary, versioned', pri: 'High', prereq: ['environments'],
  src: 'Study guide ch.9 §9.2 · End-term PYQs 2022 T3 AN Q139, 2023 T1 FN Q227, 2023 T2 AN Q16, 2023 T2 FN Q19, 2023 T3 AN Q8, 2024 T1 AN Q9, 2024 T1 FN Q46, 2024 T2 AN Q27, 2024 T2 FN Q32, 2024 T3 AN Q4, 2024 T3 FN Q3, 2025 T2 FN Q57, 2025 T3 AN Q19, 2026 T1 AN Q5, 2026 T2 AN Q11',
  oneLine: 'Blue/green: a second full production environment, router switches traffic, instant rollback. Canary: roll out to a small subset first, then everyone. Versioned: keep all versions live and let users choose. Canary and versioned both mean maintaining multiple versions.',
  misShort: 'Picking “red/black”, “shadow” or “incremental” — not the three strategies taught.',
  intu: R`<p><b>Blue/green:</b> a theatre with two identical stages. Tonight’s show runs on blue; you build the new show on green. At curtain time you swing the audience’s doors to green. Problem? Swing them back — instantly.</p>
<p><b>Canary:</b> miners carried a canary underground; if it got sick, everyone left. Give the new version to 5% of users; if they are fine, widen it.</p>
<p><b>Versioned:</b> a library keeps every edition of a book on the shelf; each reader picks the edition they want.</p>`,
  why: R`<ul><li>Fifteen end-term questions — the guide calls it the most repeated question type in the end-term papers.</li><li>Two flavours: scenario → name the strategy, and “which have the drawback of maintaining multiple versions?” (canary and versioned).</li></ul>`,
  formal: M.def(M.lines([
    '<b>Blue/green</b> — create a new, separate production environment (green) for the new version without touching the current one (blue); a router switches traffic once green is validated. Advantage: easy rollback (switch the router back).',
    '<b>Canary</b> — phased, incremental rollout to a small subset of users (random, or by profile, demographics or region) before everyone. Drawback: multiple live instances to manage.',
    '<b>Versioned</b> — all versions stay alive; users choose; users who update are routed to the new version. Drawback: multiple versions maintained indefinitely.']))
    + '<p><b>In words:</b> switch everyone (blue/green), a few first (canary), everyone picks (versioned).</p>',
  vis: M.table(['Strategy', 'Keyword in the stem', 'Advantage', 'Drawback'], [['Blue/green', 'new separate environment; router switch; instant rollback', 'Easy rollback', 'Two full environments'], ['Canary', 'small subset / 5% first; gradually', 'Risk limited to a few users', 'Multiple live instances'], ['Versioned', 'users choose; all versions kept alive', 'User choice', 'Maintain multiple versions']], 'Spot the keyword.'),
  ex: [
    M.ex('Introductory', R`<p>A company releases a new website to 5% of users, monitors it, then rolls it out to everyone. Strategy?</p>`,
      R`<p><b>Canary</b> (2026 T1 AN Q5, 2024 T3 AN Q4).</p>`),
    M.ex('Standard', R`<p>A bank runs in production environment A. The new version is deployed to environment B without touching A; after validation, traffic is redirected to B; if problems occur, traffic goes back to A. Strategy?</p>`,
      R`<p><b>Blue/green</b> (2026 T2 AN Q11, 2025 T3 AN Q19, 2023 T2 FN Q19).</p>`),
    M.ex('Exam-level', R`<p>An e-commerce company sets up a separate environment with the new version, tests and validates it, then slowly rolls the change out to a small subset of users. Blue/green or canary?</p>`,
      R`<p>The separate environment is preparation; the <b>rollout</b> is “slowly to a small subset” → <b>canary</b> (2023 T2 AN Q16). Blue/green would switch all traffic at once.</p>`)],
  math: M.rule('<p><b>Switch all traffic, instant rollback → blue/green. Small subset first → canary. Users choose, all versions live → versioned. Multiple-versions drawback → canary and versioned.</b></p>')
    + M.why([['Blue/green for “5% of users”', 'blue/green moves everyone at once.'], ['Canary for “users choose”', 'in canary the team chooses who gets it.'], ['Red/black, shadow, incremental', 'not the course’s named strategies.']]),
  conn: R`<p><b>Earlier:</b> staging (10.1). <b>Next:</b> where the production environment physically lives — hosting. Canary pairs with A/B testing in monitoring (10.5).</p>`,
  mis: M.ul(['Forgetting that canary also maintains multiple versions (2023 T3 AN Q8).', 'Reading “separate environment” and jumping to blue/green without reading how the rollout happens.']),
  exam: R`<p><b>Fast method:</b> ignore setup sentences; read only how users are moved to the new version.</p>`
});
Q({ cp: 'deploy-strategies', type: 'mcq', diff: 'easy', q: 'Which strategy lets users choose which version to use?', opts: ['Blue/green', 'Canary', 'Versioned', 'Big bang'], ans: 2,
  why: ['Everyone is switched.', 'The team picks the subset.', 'Correct.', 'Not a deployment strategy.'], sol: 'User choice → versioned.' });
Q({ cp: 'deploy-strategies', type: 'msq', diff: 'moderate', q: 'Select ALL strategies with the drawback of maintaining multiple versions.', opts: ['Blue/green', 'Canary', 'Versioned'], ans: [1, 2],
  why: ['Two environments, but all users are on one version at a time.', 'Correct.', 'Correct.'], sol: 'Canary and versioned.' });
Q({ cp: 'deploy-strategies', type: 'mcq', diff: 'moderate', q: 'What is the headline advantage of blue/green deployment?', opts: ['Users choose their version', 'Instant rollback by switching the router back', 'No second environment is needed', 'Only 5% of users see bugs'], ans: 1,
  why: ['Versioned.', 'Correct.', 'It needs one.', 'Canary.'], sol: 'Rollback = switch back.' });
Q({ cp: 'deploy-strategies', type: 'short', diff: 'moderate', q: 'Compare blue/green and canary on how quickly a bad release can be fully undone, and on how many users a bad release affects.',
  model: '<p>Blue/green: undo is instant (switch the router back to blue), but at the moment of switching every user was on the new version. Canary: only the small subset saw the bad release, and undoing means pulling that subset back; the team manages several live instances meanwhile.</p>' });

/* ---------------- 10.3 Hosting ---------------- */
C({ id: 'hosting', week: 10, title: 'Hosting: bare metal, IaaS, PaaS', pri: 'High', prereq: ['environments'],
  src: 'Study guide ch.9 §9.3 · End-term PYQs 2023 T1 AN Q273, 2023 T1 FN Q239, 2023 T2 AN Q5, 2023 T2 FN Q4, 2023 T3 AN Q18, 2024 T1 AN Q14, 2024 T1 FN Q50, 2024 T2 FN Q30, 2024 T3 AN Q5, 2024 T3 FN Q5, 2025 T2 FN Q37, 2025 T3 FN Q20, 2026 T1 AN Q6, 2026 T2 AN Q4',
  oneLine: 'Bare metal: you buy the hardware — highest performance and control, highest cost and effort. IaaS: provider gives hardware/VMs, you install the software layer (DigitalOcean, AWS, Linode). PaaS: provider gives hardware and software layer, you deploy just the app (Heroku, Google App Engine).',
  misShort: 'Choosing SaaS — it is not one of the three hosting options taught.',
  intu: R`<p>Opening a restaurant. <b>Bare metal:</b> buy the building and install your own kitchen — total control, huge cost. <b>IaaS:</b> rent an empty unit and bring your own stoves and fridges. <b>PaaS:</b> rent a fully fitted kitchen and just cook.</p>
<p>One question decides it: <b>how much do I have to set up myself?</b></p>`,
  why: R`<ul><li>Fourteen end-term questions; a pair (2024 T1 AN Q14 vs FN Q50) differs only on whether the VMs include a software layer.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Hosting</b> — infrastructure to host applications, usually on servers; most important characteristic: no unplanned downtime.',
    '<b>Bare metal servers</b> — the client purchases the server hardware. Highest performance; most expensive; significant setup and maintenance effort.',
    '<b>IaaS</b> — the provider supplies the hardware layer (e.g. an 8-core/32 GB server sliced into eight 1-core/4 GB VMs). Cheaper, no hardware maintenance; provider-specific configuration; shared-infrastructure performance issues.',
    '<b>PaaS</b> — the provider also supplies the software layer, ready to deploy a web app. Very easy to deploy; little control over the stack.']))
    + '<p><b>In words:</b> everything yours → bare metal; hardware theirs → IaaS; hardware and software layer theirs → PaaS.</p>',
  vis: M.table(['Layer', 'Bare metal', 'IaaS', 'PaaS'], [['Web application', 'You', 'You', 'You'], ['Web server', 'You', 'You', '<b>Provider</b>'], ['Operating system', 'You', 'You', '<b>Provider</b>'], ['Server hardware', 'You (purchased)', '<b>Provider</b>', '<b>Provider</b>']], 'Who manages each layer.'),
  ex: [
    M.ex('Introductory', R`<p>Heroku and Google App Engine are examples of:</p>`,
      R`<p><b>PaaS</b> (2024 T2 FN Q30).</p>`),
    M.ex('Standard', R`<p>A startup rents a VM with 2 cores and 8 GB RAM from AWS and installs its own web server and database. Hosting option?</p>`,
      R`<p><b>IaaS</b> (2026 T1 AN Q6): hardware rented, software layer installed by the client.</p>`),
    M.ex('Exam-level', R`<p>A provider slices an 8-core, 32 GB server into eight 1-core, 4 GB VMs. Version A: the VMs include software layers for deploying web apps. Version B: they include no additional software layer. Name the option in each case.</p>`,
      R`<p>A: <b>PaaS</b> (2024 T1 AN Q14). B: <b>IaaS</b> (2024 T1 FN Q50). The only difference is who supplies the software layer.</p>`)],
  math: M.rule('<p><b>Purchase hardware / full control / highest performance / cost no object → bare metal. Hardware provided, you install the software → IaaS. Just deploy the app → PaaS.</b></p>')
    + M.why([['SaaS', 'using someone else’s finished application (e.g. Gmail); not a way to host your own.'], ['IaaS for “full control of hardware”', 'IaaS hardware belongs to the provider.']]),
  conn: R`<p><b>Earlier:</b> environments (10.1) must live somewhere. <b>Next:</b> CI automates getting code onto that host.</p>`,
  mis: M.ul(['Reading “VM” and stopping — check whether a software layer comes with it.', '“Scalability, pay-as-you-go, control of the software layer” → IaaS, not PaaS (2024 T3 AN Q5).']),
  exam: R`<p><b>Fast method:</b> ask “what does the client still install?” Everything → bare metal; OS/web server → IaaS; nothing but the app → PaaS.</p>`
});
Q({ cp: 'hosting', type: 'mcq', diff: 'easy', q: 'Which hosting option requires purchasing the entire server hardware?', opts: ['Bare metal', 'IaaS', 'PaaS', 'SaaS'], ans: 0,
  why: ['Correct.', 'Hardware is the provider’s.', 'Hardware and software are the provider’s.', 'Not a hosting option here.'], sol: 'Bare metal.' });
Q({ cp: 'hosting', type: 'mcq', diff: 'moderate', q: 'A team wants the fastest deployment with minimal operations work and does not care about fine-grained server control. Option?', opts: ['Bare metal', 'IaaS', 'PaaS', 'Buying a rack'], ans: 2,
  why: ['Most work.', 'Still installs the software layer.', 'Correct.', 'That is bare metal.'], sol: 'Least to set up → PaaS.' });
Q({ cp: 'hosting', type: 'mcq', diff: 'moderate', q: 'A disadvantage of IaaS is:', opts: ['Highest upfront cost', 'Provider-specific configuration and shared-infrastructure performance issues', 'No control over anything', 'Hardware maintenance'], ans: 1,
  why: ['Bare metal.', 'Correct.', 'You control the software layer.', 'The provider maintains it.'], sol: 'IaaS trade-offs.' });
Q({ cp: 'hosting', type: 'short', diff: 'moderate', q: 'For each of bare metal, IaaS and PaaS, state who manages the hardware, OS and web server, and give one advantage and one disadvantage.',
  model: '<p>Bare metal: client manages all; highest performance; most expensive and effortful. IaaS: provider manages hardware, client manages OS and web server; cheaper, no hardware upkeep; provider quirks and shared performance. PaaS: provider manages hardware, OS and web server; very easy to deploy; little control.</p>' });

/* ---------------- 10.4 CI ---------------- */
C({ id: 'ci', week: 10, title: 'Continuous integration: the CI server and seven practices', pri: 'Medium', prereq: ['vcs', 'tdd'],
  src: 'Study guide ch.9 §9.4 · End-term PYQs 2023 T1 FN Q245, 2023 T2 AN Q24, 2023 T3 AN Q14, 2023 T3 FN Q19, 2023 T3 FN Q25, 2024 T3 AN Q26, 2024 T3 FN Q4',
  oneLine: 'Developers commit to one repository; a CI server (Jenkins, Travis CI, CruiseControl) pulls, builds, tests and deploys to staging. Practices: single repo, automated build, self-testing build, commit to mainline daily, every commit builds on the server, fix broken builds immediately, automate deployment. Drawback: setup effort.',
  misShort: '“Maintain multiple repositories per version” or “commit only for major updates” — both are the opposite of CI.',
  intu: R`<p>Ten cooks add ingredients to one pot. If each waits a week and then dumps everything in at once, the soup is ruined and nobody knows whose ingredient did it. If every addition is tasted immediately by an automatic taster, a bad ingredient is caught the moment it goes in. The automatic taster is the CI server.</p>`,
  why: R`<ul><li>Seven end-term questions, usually MSQs: benefits, best practices, what the CI server does, the drawback.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Continuous integration</b> — automating integration and deployment: commit to version control → CI server pulls → builds and tests → deploys to staging if tests pass.',
    '<b>Seven practices</b> — (1) single source repository; (2) automate the build (Ant, Gradle); (3) make the build self-testing and notify on failure; (4) commit to the mainline every day; (5) every commit builds the mainline on an integration server; (6) fix broken builds immediately (revert if needed); (7) automate deployment with scripts.',
    '<b>Benefits</b> — less deployment time, no last-minute rush; users and sales see an early prototype; pushes developers to modular code.',
    '<b>Drawback</b> — significant initial effort to set up.',
    '<b>DevOps</b> — cultural movement joining development and IT operations; CI is one practice of it. CD (continuous deployment) is related but not the same as CI.']))
    + '<p><b>In words:</b> one repo, small daily commits, every commit built and tested automatically.</p>',
  vis: M.flow(['Developer\ncommits', 'Version control', { t: 'CI server\npulls, builds, tests', hl: true }, 'Staging /\ndeployment server'], { cap: 'The CI pipeline.' }),
  ex: [
    M.ex('Introductory', R`<p>What is the major drawback of CI?</p>`,
      R`<p>The <b>initial effort to set up</b> the process (2024 T3 FN Q4).</p>`),
    M.ex('Standard', R`<p>Benefits of CI: (a) reduces deployment time; (b) initially, less effort is required to set up processes; (c) users can see an initial prototype; (d) it pushes developers to create modular code.</p>`,
      R`<p>(a), (c), (d) (2023 T2 AN Q24). (b) is the opposite of the truth — setup effort is CI’s drawback.</p>`),
    M.ex('Exam-level', R`<p>Which are CI best practices: (1) maintain multiple source repositories for each version; (2) automate the build with tools like Ant and Builder; (3) make the build self-testing; (4) avoid frequent commits, committing only for major updates; (5) fix broken builds immediately?</p>`,
      R`<p>(2), (3), (5) (2023 T3 FN Q19). (1) should be a single repository; (4) should be daily commits.</p>`)],
  math: M.rule('<p><b>Single repo · automated, self-testing build · daily mainline commits · every commit built on the CI server · fix broken builds now · automated deployment. Drawback: setup effort.</b></p>')
    + M.why([['Multiple repositories', 'CI needs one source of truth.'], ['Infrequent commits', 'big merges cause conflicts; small daily commits are the point.'], ['CD = CI', 'related, not synonymous.']]),
  conn: R`<p><b>Earlier:</b> Git and the mainline (Week 7); TDD’s automated tests (Week 9) make a self-testing build possible. <b>Next:</b> keeping the deployed system fast.</p>`,
  mis: M.ul(['Thinking CI has no drawbacks.', 'Forgetting that the CI server pulls from version control after each commit (2024 T3 AN Q26).']),
  exam: R`<p><b>Fast method:</b> in CI MSQs reject anything with “multiple repositories”, “avoid frequent commits”, “no setup effort” or “discourages modular code”.</p>`
});
Q({ cp: 'ci', type: 'mcq', diff: 'easy', q: 'Which of these is a CI tool?', opts: ['Jenkins', 'Heroku', 'Redis', 'JIRA'], ans: 0,
  why: ['Correct.', 'PaaS.', 'Cache.', 'Issue tracker.'], sol: 'Jenkins, Travis CI, CruiseControl.' });
Q({ cp: 'ci', type: 'mcq', diff: 'moderate', q: 'A build breaks on the CI server at 11 a.m. What does CI practice say?', opts: ['Fix it before the release date', 'Fix it immediately, reverting to the last good build if needed', 'Ignore it until the weekly merge', 'Create a new repository'], ans: 1,
  why: ['Too late.', 'Correct.', 'No.', 'No.'], sol: 'Fix broken builds immediately.' });
Q({ cp: 'ci', type: 'msq', diff: 'moderate', q: 'Select ALL false statements about CI.', opts: ['Commit to the mainline every day', 'Maintain multiple source repositories, one per version', 'Continuous deployment is synonymous with continuous integration', 'Automate deployment using scripts'], ans: [1, 2],
  why: ['True.', 'False.', 'False.', 'True.'], sol: 'Single repo; CD ≠ CI.' });
Q({ cp: 'ci', type: 'short', diff: 'moderate', q: 'List the seven CI best practices and explain why daily commits matter.',
  model: '<p>Single source repository; automate the build; make the build self-testing; commit to the mainline every day; every commit builds the mainline on an integration server; fix broken builds immediately; automate deployment. Daily commits keep changes small, so conflicts are fewer and a failure points to a small change.</p>' });

/* ---------------- 10.5 Performance and monitoring ---------------- */
C({ id: 'web-perf', week: 10, title: 'Performance (caching, task queues, minify/compress) and monitoring', pri: 'High', prereq: ['hosting'],
  src: 'Study guide ch.9 §9.5 · End-term PYQs 2023 T1 AN Q284, 2023 T1 FN Q228, 2023 T2 FN Q5, 2023 T3 AN Q25, 2024 T1 AN Q15, 2024 T1 FN Q51, 2024 T2 AN Q26, 2024 T2 FN Q44, 2024 T3 AN Q6, 2024 T3 FN Q6, 2025 T2 FN Q58, 2025 T3 AN Q18, 2026 T1 AN Q7, 2026 T2 AN Q24',
  oneLine: 'Caching: serve repeat requests from memory (Memcached, Redis). Task queues: run slow bulk jobs asynchronously outside the request–response cycle with workers. Loading and rendering: minify code, compress static pages (Gzip, Brotli). Monitoring: resources, clickstreams, dwell time, abandonment, A/B testing.',
  misShort: '“Minifying increases efficiency by fetching pages from memory” — that is caching; minify/compress shrinks the page.',
  intu: R`<p>A busy café. <b>Caching:</b> the most-ordered coffee is pre-made and handed over instantly. <b>Task queue:</b> a catering order for 500 is written on a ticket and handled by kitchen staff in the back, so the counter keeps serving walk-ins. <b>Minify/compress:</b> the menu is printed small and folded so it is quick to hand out. <b>Monitoring:</b> the manager watches which items people look at, how long they hesitate, and who walks out without ordering.</p>`,
  why: R`<ul><li>Fourteen end-term questions: match technique to description, “which strategy uses Memcached/Redis / Gzip/Brotli?”, and which tasks suit a task queue.</li></ul>`,
  formal: M.def(M.lines([
    '<b>Caching</b> — store results of common operations in memory so repeat requests skip the database. Tools: Memcached, Redis. Levels: browser, web server (page cache), database query cache.',
    '<b>Task queue</b> — for time-consuming work (bulk emails, bulk DB updates): an asynchronous queue of jobs and a pool of workers, outside the HTTP request–response cycle.',
    '<b>Loading and rendering</b> — quick page loads matter for business; minify code (strip unnecessary characters) and compress static pages (Gzip, Brotli).',
    '<b>Monitoring</b> — CPU, memory, storage, network; tools like Lighthouse analyse page resources, suggest optimisations, check SEO/accessibility.',
    '<b>Customer behaviour</b> — clickstreams, think/dwell time, abandonment in multi-step flows; analytics via JavaScript on each page.',
    '<b>A/B testing</b> — version A to some users, B to others, compare metrics; pairs naturally with canary deployment.']))
    + '<p><b>In words:</b> remember results (cache), defer bulk work (queue), shrink pages (minify/compress), watch everything (monitor).</p>',
  vis: M.table(['Technique', 'Stem keywords', 'Tools'], [['Caching', 'served from memory; same page requested repeatedly', 'Memcached, Redis'], ['Task queue', 'thousands of emails; outside request–response; workers; asynchronous', 'job queue + workers'], ['Loading & rendering', 'compress static pages; minify', 'Gzip, Brotli'], ['Monitoring', 'customer behaviour; page resources; SEO', 'Lighthouse, analytics']]),
  ex: [
    M.ex('Introductory', R`<p>Which strategy uses Memcached and Redis?</p>`,
      R`<p><b>Caching</b> (2024 T3 AN Q6).</p>`),
    M.ex('Standard', R`<p>An app must email thousands of customers daily and is built so this runs outside the HTTP request–response cycle. Technique?</p>`,
      R`<p><b>Task queue</b> (2024 T1 FN Q51).</p><p><b>Now suppose</b> the same product page is requested thousands of times and the query result is kept in memory: <b>caching</b> (2026 T1 AN Q7).</p>`),
    M.ex('Exam-level', R`<p>A company must send promotional emails to 5 million customers. Which reasons justify a task queue: (a) users need not wait until every email is sent; (b) multiple workers can process jobs simultaneously; (c) email sending becomes part of the HTTP response; (d) the worker pool can be enlarged during heavy load?</p>`,
      R`<p>(a), (b), (d) (2026 T2 AN Q24). (c) is the opposite: the whole point is to take the work out of the request–response cycle.</p>`)],
  math: M.rule('<p><b>Repeat reads from memory → caching. Slow bulk job, asynchronous, workers → task queue. Smaller pages (Gzip/Brotli, minify) → loading & rendering. Watching users and resources → monitoring.</b></p>')
    + M.why([['Caching for bulk emails', 'nothing is being re-read; work is being deferred.'], ['Task queue for repeated page requests', 'nothing slow is deferred; results are reused.']]),
  conn: R`<p><b>Earlier:</b> non-functional requirements (Week 2), performance testing (Week 9). Canary (10.2) + A/B testing go together. <b>Next:</b> Week 11 — the people and organisation around the software.</p>`,
  mis: M.ul(['“Brotil” in some papers is Brotli.', 'Monitoring tools both analyse page resources and help understand customer behaviour (2024 T2 FN Q44).']),
  exam: R`<p><b>Fast method:</b> memory → cache; asynchronous/workers → queue; compress/minify → loading; behaviour/metrics → monitoring.</p>`
});
Q({ cp: 'web-perf', type: 'mcq', diff: 'easy', q: 'Compressing static pages with Gzip belongs to which strategy?', opts: ['Caching', 'Task queues', 'Quick loading and rendering', 'Monitoring'], ans: 2,
  why: ['Memory reuse.', 'Deferred work.', 'Correct.', 'Watching.'], sol: 'Compress → loading & rendering.' });
Q({ cp: 'web-perf', type: 'msq', diff: 'moderate', q: 'Select ALL tasks suited to a task queue.', opts: ['Sending bulk notifications', 'Serving a cached home page', 'Large asynchronous database updates', 'Generating monthly reports for 50,000 users overnight'], ans: [0, 2, 3],
  why: ['Correct.', 'Caching.', 'Correct.', 'Correct: slow, bulk, asynchronous.'], sol: 'Slow bulk work → queue.' });
Q({ cp: 'web-perf', type: 'mcq', diff: 'moderate', q: 'In a checkout flow, 40% of users leave at “Add payment”. Which monitoring measure is this?', opts: ['Clickstream', 'Dwell time', 'Abandonment', 'CPU utilisation'], ans: 2,
  why: ['Sequence of pages visited.', 'Time on a page.', 'Correct.', 'Server resource.'], sol: 'Leaving mid-flow → abandonment.' });
Q({ cp: 'web-perf', type: 'short', diff: 'moderate', q: 'Explain the difference between caching and a task queue with one example each that is not from the slides.',
  model: '<p>Caching keeps already-computed results in memory so repeated requests are fast — e.g. a weather site keeps the current forecast for each city for 10 minutes. A task queue defers slow bulk work to background workers so requests return immediately — e.g. a photo app queues thumbnail generation for 10,000 uploaded images.</p>' });

/* ---------------- Variations ---------------- */
VQ({ fam: 'f-env', kind: 'negated', type: 'msq', q: 'Select ALL statements that are <b>false</b> about environments.', opts: ['Staging is the live environment where all users interact', 'The development environment contains the IDE', 'Integration tests are run in the testing environment', 'Production exactly resembles staging and is also called pre-production'], ans: [0, 3],
  why: ['False: that is production.', 'True.', 'True.', 'False: staging is pre-production.'], sol: 'Staging ≠ live; pre-production = staging.', trap: 'Each false option is a real definition attached to the wrong name.' }, ['cs3001-ET2023T1AN-274', 'cs3001-ET2024T1AN-13', 'cs3001-ET2024T1FN-49', 'cs3001-ET2024T2AN-25', 'cs3001-ET2024T2AN-39', 'cs3001-ET2024T2FN-31', 'cs3001-ET2026T2AN-3']);
VQ({ fam: 'f-env', kind: 'scenario', type: 'mcq', q: 'A developer’s feature passes on her laptop and in the shared integration tests, but crashes in an environment that mirrors the live servers exactly, because a configuration file differs. No customer was affected. Where did it crash?', opts: ['Staging', 'Production', 'Testing', 'Development'], ans: 0,
  why: ['Correct: production replica, no real users.', 'Customers would have been affected.', 'It already passed there.', 'It passed there.'], sol: 'Mirrors live, no users → staging.', trap: '“Mirrors the live servers” tempts production.' }, ['cs3001-ET2023T2AN-3', 'cs3001-ET2023T2FN-6', 'cs3001-ET2025T2FN-56', 'cs3001-ET2025T3AN-20', 'cs3001-ET2022T3AN-138']);
VQ({ fam: 'f-deploy', kind: 'nearmiss', type: 'mcq', q: 'A streaming service builds the new player in a separate production environment, validates it, then routes all viewers to it at midnight. Two hours later it fails and the router sends everyone back to the old environment within seconds. Strategy?', opts: ['Blue/green', 'Canary', 'Versioned', 'Rolling'], ans: 0,
  why: ['Correct: separate environment, full switch, instant rollback.', 'Not a subset first.', 'Users did not choose.', 'Not a taught strategy.'], sol: 'All traffic switched + instant rollback → blue/green.', trap: '“Validates it” can tempt canary; nobody got it in stages.' }, ['cs3001-ET2023T2FN-19', 'cs3001-ET2025T3AN-19', 'cs3001-ET2026T2AN-11']);
VQ({ fam: 'f-deploy', kind: 'nearmiss', type: 'mcq', q: 'A banking app keeps v3, v4 and v5 running. Customers who have not updated stay on their version; those who update are routed to v5. Strategy and its drawback?', opts: ['Versioned — multiple versions must be maintained', 'Canary — only a subset gets v5', 'Blue/green — needs two environments', 'Versioned — rollback is impossible'], ans: 0,
  why: ['Correct.', 'The users, not the team, decide.', 'Not a single switch.', 'Wrong drawback.'], sol: 'User choice + all versions alive → versioned.', trap: 'Option 4 names the right strategy with the wrong drawback.' }, ['cs3001-ET2022T3AN-139', 'cs3001-ET2023T1FN-227', 'cs3001-ET2024T1AN-9', 'cs3001-ET2024T2AN-27', 'cs3001-ET2024T3FN-3', 'cs3001-ET2025T2FN-57', 'cs3001-ET2023T3AN-8']);
VQ({ fam: 'f-deploy', kind: 'scenario', type: 'mcq', q: 'A food app first releases a redesigned menu to users in one city, compares their order rate with other cities for a week, then releases it everywhere. Strategy, and what monitoring practice pairs with it?', opts: ['Canary, with A/B testing', 'Blue/green, with A/B testing', 'Versioned, with clickstreams only', 'Canary, with stress testing'], ans: 0,
  why: ['Correct.', 'Not everyone at once.', 'Users did not choose.', 'Stress testing is pre-release.'], sol: 'Subset by region → canary; comparing versions → A/B.', trap: 'Region-based subsets are still canary.' }, ['cs3001-ET2026T1AN-5', 'cs3001-ET2024T3AN-4', 'cs3001-ET2024T2FN-32', 'cs3001-ET2024T1FN-46', 'cs3001-ET2023T2AN-16']);
VQ({ fam: 'f-hosting', kind: 'nearmiss', type: 'mcq', q: 'A provider rents VMs with Ubuntu, Nginx and a Python runtime preinstalled; clients only push their app code with <code>git push</code>. Another provider rents bare VMs on which clients install everything. Which is which?', opts: ['First PaaS, second IaaS', 'First IaaS, second PaaS', 'Both IaaS', 'First SaaS, second bare metal'], ans: 0,
  why: ['Correct.', 'Swapped.', 'The first supplies the software layer.', 'SaaS is not hosting; renting VMs is not bare metal.'], sol: 'Software layer included → PaaS; only hardware/VM → IaaS.', trap: 'Both involve VMs.' }, ['cs3001-ET2024T1AN-14', 'cs3001-ET2024T1FN-50', 'cs3001-ET2026T1AN-6', 'cs3001-ET2024T2FN-30', 'cs3001-ET2023T1AN-273', 'cs3001-ET2023T2AN-5', 'cs3001-ET2024T3AN-5']);
VQ({ fam: 'f-hosting', kind: 'negated', type: 'mcq', q: 'A trading firm needs microsecond latency, full control of hardware and kernel, and accepts high upfront cost. Which option is <b>NOT</b> suitable and why?', opts: ['PaaS — no control over the underlying stack', 'Bare metal — too expensive', 'IaaS — it requires buying hardware', 'Bare metal — no control'], ans: 0,
  why: ['Correct.', 'Cost is accepted; bare metal is the suitable one.', 'IaaS does not require buying hardware.', 'Bare metal gives full control.'], sol: 'Full control + highest performance → bare metal; PaaS is the least suitable.', trap: 'Negated.' }, ['cs3001-ET2023T1FN-239', 'cs3001-ET2023T2FN-4', 'cs3001-ET2024T3FN-5', 'cs3001-ET2025T2FN-37', 'cs3001-ET2025T3FN-20', 'cs3001-ET2026T2AN-4']);
VQ({ fam: 'f-ci', kind: 'negated', type: 'msq', q: 'A team says it “does CI”. Select ALL of its habits that <b>violate</b> CI practice.', opts: ['Each release has its own repository', 'Developers merge to mainline once a month', 'Every commit triggers a build and tests on Jenkins', 'A broken build is left until the next sprint'], ans: [0, 1, 3],
  why: ['Violates single repository.', 'Violates daily commits.', 'Follows CI.', 'Violates fix-immediately.'], sol: 'Three violations.', trap: 'Negated MSQ.' }, ['cs3001-ET2023T3FN-19', 'cs3001-ET2023T3AN-14', 'cs3001-ET2024T3AN-26']);
VQ({ fam: 'f-ci', kind: 'nearmiss', type: 'msq', q: 'Select ALL true statements about CI benefits and costs.', opts: ['It reduces deployment time and last-minute rush', 'It needs no initial setup effort', 'Sales can demo an early prototype', 'It pushes developers toward modular code'], ans: [0, 2, 3],
  why: ['True.', 'False: setup effort is the drawback.', 'True.', 'True.'], sol: 'Only “no setup effort” is false.', trap: 'The drawback is phrased as a benefit.' }, ['cs3001-ET2023T1FN-245', 'cs3001-ET2023T2AN-24', 'cs3001-ET2023T3FN-25', 'cs3001-ET2024T3FN-4']);
VQ({ fam: 'f-perf', kind: 'nearmiss', type: 'mcq', q: 'A news site’s home page is slow because its 2 MB JavaScript bundle and HTML are sent uncompressed; the database is fast. Which technique fixes the cause?', opts: ['Minify and compress (Gzip/Brotli)', 'Caching in Redis', 'Task queue', 'Blue/green deployment'], ans: 0,
  why: ['Correct: the payload is the problem.', 'The database is not the bottleneck.', 'Nothing is bulk or deferrable.', 'Not performance.'], sol: 'Large payload → minify/compress.', trap: 'Caching is the reflex answer for “slow page”.' }, ['cs3001-ET2023T1FN-228', 'cs3001-ET2023T2FN-5', 'cs3001-ET2024T1AN-15', 'cs3001-ET2024T3FN-6', 'cs3001-ET2023T1AN-284', 'cs3001-ET2023T3AN-25']);
VQ({ fam: 'f-perf', kind: 'scenario', type: 'msq', q: 'An exam portal: (1) the same question paper is fetched by 40,000 students at 10:00; (2) after the exam, 40,000 result emails must be sent; (3) the team wants to know at which step students give up on the registration form. Select ALL correct pairings.', opts: ['(1) caching', '(2) task queue', '(3) abandonment monitoring', '(1) task queue'], ans: [0, 1, 2],
  why: ['Correct.', 'Correct.', 'Correct.', 'Nothing to defer; it is repeated reads.'], sol: 'Repeat reads → cache; bulk work → queue; drop-off → abandonment.', trap: 'Large numbers appear in both (1) and (2).' }, ['cs3001-ET2024T1FN-51', 'cs3001-ET2024T2AN-26', 'cs3001-ET2024T3AN-6', 'cs3001-ET2025T2FN-58', 'cs3001-ET2025T3AN-18', 'cs3001-ET2026T1AN-7', 'cs3001-ET2026T2AN-24', 'cs3001-ET2024T2FN-44']);

[['Deployment', 'Placing the software so users can access it.'], ['Monitoring', 'Capturing and analysing a live application’s execution.'], ['Development environment', 'Local machine with IDE and tools.'], ['Testing environment', 'Integration testing with test tools.'], ['Staging', 'Pre-production; exact replica of production on a remote machine.'], ['Production', 'Live environment with real users.'],
 ['Blue/green deployment', 'New separate environment; router switch; instant rollback.'], ['Canary deployment', 'Roll out to a small subset first.'], ['Versioned deployment', 'All versions live; users choose.'],
 ['Bare metal', 'Client buys the hardware; highest performance and cost.'], ['IaaS', 'Provider supplies hardware/VMs; client installs the software layer.'], ['PaaS', 'Provider supplies hardware and software layer; client deploys the app.'],
 ['Continuous integration', 'Automated build, test and deploy on every commit.'], ['DevOps', 'Movement joining development and IT operations.'],
 ['Caching', 'Serve repeat requests from memory (Memcached, Redis).'], ['Task queue', 'Asynchronous bulk jobs with workers, outside request–response.'], ['Minify', 'Strip unnecessary characters from code.'], ['Clickstream', 'Sequence of pages users visit.'], ['Dwell time', 'How long a user stays on a page.'], ['Abandonment', 'Users leaving a multi-step flow before finishing.'], ['A/B testing', 'Compare two versions on real users; pairs with canary.']].forEach(([t, d]) => GLOSS(t, d, 10));
[['Pre-production?', 'Staging.'], ['Live, real users?', 'Production.'], ['Local + IDE?', 'Development.'], ['Instant rollback?', 'Blue/green.'], ['5% first?', 'Canary.'], ['Users choose?', 'Versioned.'], ['Multiple-versions drawback?', 'Canary and versioned.'],
 ['Buy hardware?', 'Bare metal.'], ['VM, you install the software?', 'IaaS.'], ['Heroku / App Engine?', 'PaaS.'], ['SaaS?', 'Not a hosting option taught.'], ['CI drawback?', 'Initial setup effort.'], ['Memcached / Redis?', 'Caching.'], ['Gzip / Brotli?', 'Loading and rendering.'], ['Bulk emails outside request cycle?', 'Task queue.']].forEach(([f, b]) => CARD(f, b, 10));
