/* =====================================================================
   Abdelrahman Mohamed (VIRUS) | Portfolio script
   Plain JavaScript, no dependencies.

   Contents
   1.  Config            contact details, Gmail and the form endpoint
   2.  Project data      edit, add or remove projects here
   3.  Helpers
   4.  Theme toggle
   5.  Side rail (mobile drawer) and Cairo clock
   6.  Scroll spy (highlights the current section in the rail)
   7.  Interactive terminal
   8.  Projects: list, filters and modal
   9.  Animated skill meters
   10. Contact form (opens Gmail)
   11. Start-up
   ===================================================================== */
(function () {
  'use strict';

  /* -------------------------------------------------------------------
     1. Config
     ------------------------------------------------------------------- */
  const CONFIG = {
    name: 'Abdelrahman Mohamed',
    handle: 'VIRUS',
    email: 'abdelrahmanmalashhiccap71@gmail.com',
    cvPath: 'assets/cv/Abdelrahman-Mohamed-CV.pdf',
    timeZone: 'Africa/Cairo',

    // Leave empty: "Send with Gmail" opens Gmail with the message ready.
    // To receive messages directly instead, create a free form at
    // https://formspree.io and paste its endpoint here.
    formEndpoint: ''
  };

  /**
   * Build a Gmail "compose" link. Opens Gmail in the browser (or the
   * Gmail app on phones) with the recipient, subject and body filled in.
   */
  function gmailLink({ to = CONFIG.email, subject = '', body = '' } = {}) {
    // encodeURIComponent (not URLSearchParams) so spaces become %20, not "+"
    let url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to);
    if (subject) url += '&su=' + encodeURIComponent(subject);
    if (body) url += '&body=' + encodeURIComponent(body);
    return url;
  }

  // Sections the terminal and the scroll spy know about (must match section ids)
  const SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];


  /* -------------------------------------------------------------------
     2. Project data
     Each project becomes a row in the list and a details modal.
       category: 'security' | 'forensics' | 'development' | 'ai'  (matches the filter buttons)
       links:    optional, e.g. [{ label: 'View on GitHub', href: 'https://github.com/...' }]
       highlightsTitle: optional heading for the highlights list (default 'What I did')
     Digital Forensics course activities: files live in assets/coursework/digital-forensics/.
     To finish a 'Coming soon' activity, write its overview and highlights, set its
     status to 'Completed', remove highlightsTitle and add links to its files.
     ------------------------------------------------------------------- */
  const CATEGORY_LABELS = {
    security: 'Security',
    forensics: 'Digital forensics',
    development: 'Development',
    ai: 'AI & data'
  };

  const PROJECTS = [
    {
      id: 'df-nice',
      title: 'Digital forensics workforce analysis (NICE Framework)',
      category: 'forensics',
      status: 'Completed',
      role: 'Digital Forensics course, Activity 1 (20%)',
      summary: 'Mapped three NICE work roles to 277 official Knowledge, Skill and Task statements, with a competency gap analysis.',
      overview: 'An analysis of the NIST NICE Workforce Framework (Components v2.2.0) to find which official work roles cover digital forensics and what they require. I selected Digital Forensics (PD-WRL-002), Digital Evidence Analysis (IN-WRL-002) and Cybercrime Investigation (IN-WRL-001), and checked Incident Response (PD-WRL-003) before excluding it.',
      highlights: [
        'Extracted the actual KST statements for each role from NIST\u2019s official data, 277 statements in total, all quoted verbatim with their IDs.',
        'Built a KST competency mapping matrix that links each role to eight forensic duties, from seizure and imaging to court testimony.',
        'Found that Digital Forensics and Digital Evidence Analysis share 135 statements, and that 46 are common to all three roles: the entry-level core.',
        'Wrote a gap analysis answering which competencies are essential at entry level, which need lab practice, which protect evidence integrity and admissibility, and which certifications help.',
        'Delivered a themed 7-page technical report, a 10-slide presentation and the full matrix as a spreadsheet.'
      ],
      tags: ['NICE Framework', 'NIST SP 800-181', 'KST mapping', 'Competency analysis', 'Chain of custody'],
      links: [
        { label: 'Read the report (PDF)', href: 'assets/coursework/digital-forensics/activity-1/report.pdf' },
        { label: 'View the slides (PDF)', href: 'assets/coursework/digital-forensics/activity-1/slides.pdf' },
        { label: 'Slides (PPTX)', href: 'assets/coursework/digital-forensics/activity-1/slides.pptx' },
        { label: 'Report (DOCX)', href: 'assets/coursework/digital-forensics/activity-1/report.docx' },
        { label: 'KST matrix (XLSX)', href: 'assets/coursework/digital-forensics/activity-1/kst-matrix.xlsx' }
      ]
    },
    {
      id: 'df-lab',
      title: 'Digital forensics laboratory instruction',
      category: 'forensics',
      status: 'Coming soon',
      role: 'Digital Forensics course, Activity 2 (25%)',
      summary: 'Designing a complete lab instruction for a forensic investigation, from environment setup to verified results.',
      overview: 'Design and develop a comprehensive laboratory instruction for a selected digital forensics investigation, including the laboratory environment, required tools, evidence handling procedures, step-by-step implementation and verification of results.',
      highlightsTitle: 'Planned deliverables',
      highlights: [
        'Laboratory instruction manual with scenario and investigation objectives.',
        'Hardware and software requirements, and a lab architecture or workflow diagram.',
        'Step-by-step technical procedures with screenshots and command outputs.',
        'Forensic examination results, verification and troubleshooting notes.',
        'Evidence of peer testing and a short demonstration of the lab.'
      ],
      tags: ['Forensic lab design', 'Evidence handling'],
      links: []
    },
    {
      id: 'df-investigation',
      title: 'Investigation of the 6th of October District advertising incident',
      category: 'forensics',
      status: 'Coming soon',
      role: 'Digital Forensics course, Activity 3 (30%)',
      summary: 'A case-based forensic investigation of the advertisements displayed in the 6th of October District.',
      overview: 'Investigate the reported incident involving advertisements displayed in the 6th of October District from the perspective of a digital forensics investigator: gather available information, identify potential digital evidence, reconstruct the incident timeline and prepare an evidence-based investigation report.',
      highlightsTitle: 'Planned deliverables',
      highlights: [
        'Incident background, source register and reliability assessment.',
        'Incident classification and a digital evidence identification matrix.',
        'Evidence collection and preservation plan with a chain-of-custody template.',
        'Chronological incident timeline and technical hypothesis analysis.',
        'Digital forensic investigation report and team presentation.'
      ],
      tags: ['Incident investigation', 'Timeline reconstruction'],
      links: []
    },
    {
      id: 'df-sanitization',
      title: 'Storage media sanitization (NIST SP 800-88)',
      category: 'forensics',
      status: 'Coming soon',
      role: 'Digital Forensics course, Activity 4 (25%)',
      summary: 'Selecting, performing and verifying a sanitization method for a storage device under NIST SP 800-88.',
      overview: 'Analyze and apply the media sanitization principles in NIST SP 800-88 by selecting an appropriate sanitization method for a storage device, performing a controlled sanitization exercise, verifying the result and preparing a formal sanitization report.',
      highlightsTitle: 'Planned deliverables',
      highlights: [
        'NIST SP 800-88 technical review and a comparison of Clear, Purge and Destroy.',
        'Storage media classification matrix and method selection with justification.',
        'Implementation procedure with screenshots and technical logs.',
        'Verification and validation results and a completed Media Sanitization Certificate.',
        'Final technical report.'
      ],
      tags: ['NIST SP 800-88', 'Media sanitization'],
      links: []
    },
    {
      id: 'juice-shop',
      title: 'OWASP Juice Shop security assessment',
      category: 'security',
      status: 'Completed',
      role: 'Lead, ERU Cyber Security Club',
      summary: 'One combined assessment of OWASP Juice Shop, merged from five club members’ vulnerability research.',
      overview: 'Five members of the club each researched a different class of vulnerability in OWASP Juice Shop, an intentionally insecure web application built for security training. I led the work of combining their separate reports into a single, consistently formatted assessment.',
      highlights: [
        'Brought five research reports together into one document covering CAPTCHA bypass, SQL injection, broken access control and CSRF, cross-site scripting, and server-side JavaScript injection.',
        'Gave every finding the same structure and visual style, so the result reads as one assessment rather than five.',
        'Produced the final compendium as a single themed document for the club.'
      ],
      tags: ['OWASP Top 10', 'SQL injection', 'XSS', 'CSRF', 'Access control'],
      links: []
    },
    {
      id: 'writeups',
      title: 'Vulnerability write-ups: XXE and SSTI',
      category: 'security',
      status: 'Ongoing series',
      role: 'Author',
      summary: 'A series of web vulnerability write-ups, each walking through the issue step by step with screenshots.',
      overview: 'A write-up series documenting web vulnerabilities in the format of bug bounty reports. Every write-up follows the same professional layout and visual theme, with screenshots embedded at each stage.',
      highlights: [
        'Wrote up XML External Entity (XXE) injection and Server-Side Template Injection (SSTI).',
        'Kept one report-style design across the series, so each write-up is quick to scan.',
        'Backed each step with embedded screenshots of the testing process.'
      ],
      tags: ['XXE', 'SSTI', 'Web exploitation', 'Technical writing'],
      links: []
    },
    {
      id: 'research',
      title: 'Hardware, IoT and network security research',
      category: 'security',
      status: 'Completed',
      role: 'Author, ERU coursework',
      summary: 'Technical reports on wireless and IoT security, VPN security and fault injection attacks.',
      overview: 'A set of research reports written for ERU security courses, covering attack surfaces from wireless links and embedded devices down to the hardware itself.',
      highlights: [
        'Researched and wrote reports on Wireless Network Security and on Embedded Systems and IoT Security.',
        'Covered Fault Injection Attacks and VPN Security in depth, with CVE references.',
        'Studied physical attacks, microprobing, reverse engineering and fault injection in the Hardware Security course.'
      ],
      tags: ['IoT security', 'Wireless', 'VPN', 'Fault injection', 'CVE research'],
      links: []
    },
    {
      id: 'bidora',
      title: 'Bidora',
      category: 'development',
      status: 'Completed',
      role: 'Developer, course project',
      summary: 'An eBay-inspired online shopping and auction platform built with PHP and MySQL.',
      overview: 'Bidora is an online marketplace inspired by eBay that combines regular shopping with auctions. It was built as a course project on a PHP and MySQL stack.',
      highlights: [
        'Built the shopping and auction platform in PHP, backed by a MySQL database.',
        'Developed and tested the full application locally on an XAMPP stack.'
      ],
      tags: ['PHP', 'MySQL', 'XAMPP', 'Web development'],
      links: []
    },
    {
      id: 'sign-language',
      title: 'Arabic sign language dataset',
      category: 'ai',
      status: 'In progress',
      role: 'Team member',
      summary: 'A team project building a video dataset of Arabic words performed in sign language.',
      overview: 'An ongoing team project to build a sign language dataset by filming Arabic words performed as signs.',
      highlights: [
        'Filming Arabic words as signs with the team to grow the dataset.'
      ],
      tags: ['Dataset', 'Sign language', 'Video', 'Arabic'],
      links: []
    },
    {
      id: 'segmentation',
      title: 'Mall customer segmentation',
      category: 'ai',
      status: 'Completed',
      role: 'Data Mining course project',
      summary: 'Clustering, classification and association rules on the Mall Customers dataset.',
      overview: 'A data mining project that analyzes the Mall Customers dataset with three different techniques, delivered as a report with a full walkthrough of the code.',
      highlights: [
        'Grouped customers into segments with K-Means clustering.',
        'Trained a Support Vector Machine (SVM) classifier on the data.',
        'Mined association rules with the Apriori algorithm.',
        'Documented the full code walkthrough in a styled report.'
      ],
      tags: ['K-Means', 'SVM', 'Apriori', 'Data mining'],
      links: []
    }
  ];


  /* -------------------------------------------------------------------
     3. Helpers
     ------------------------------------------------------------------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reducedMotion.matches ? 0 : ms));

  // Escape text before putting it into HTML strings
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  // localStorage can throw (private mode, blocked cookies), so wrap it
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
  };

  const statusClass = (status) => (/soon|planned/i.test(status) ? 'badge--planned'
    : /progress|ongoing/i.test(status) ? 'badge--progress' : 'badge--done');

  /** Open a URL in a new tab. Returns false if the browser blocked it. */
  function openInNewTab(url) {
    // ('noopener' as a window feature would make window.open return null,
    //  so cut the opener link by hand instead)
    const win = window.open(url, '_blank');
    if (!win) return false;
    try { win.opener = null; } catch (e) { /* ignore */ }
    return true;
  }

  /**
   * Scroll to a section and move keyboard focus to it, so keyboard and
   * screen reader users land where the page scrolled to.
   */
  function goToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    closeRail();
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.replaceState(null, '', '#' + id);
  }


  /* -------------------------------------------------------------------
     4. Theme toggle (dark by default; the choice is remembered)
     There are two toggles: one in the rail, one in the mobile top bar.
     ------------------------------------------------------------------- */
  const root = document.documentElement;
  const currentTheme = () => root.getAttribute('data-theme') || 'dark';

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    storage.set('theme', theme);
    const next = theme === 'dark' ? 'light' : 'dark';
    $$('[data-theme-toggle]').forEach((btn) => btn.setAttribute('aria-label', 'Switch to ' + next + ' theme'));
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A1220' : '#F2F5F9');
  }

  function initTheme() {
    setTheme(currentTheme());
    $$('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
    });
  }


  /* -------------------------------------------------------------------
     5. Side rail: fixed on desktop, slide-in drawer on smaller screens
     ------------------------------------------------------------------- */
  const rail = $('#rail');
  const railToggle = $('#rail-toggle');
  const scrim = $('#scrim');
  const desktop = window.matchMedia('(min-width: 1100px)');

  function openRail() {
    rail.classList.add('is-open');
    scrim.hidden = false;
    railToggle.setAttribute('aria-expanded', 'true');
    railToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
    const first = $('.port', rail);
    if (first) first.focus({ preventScroll: true });
  }

  function closeRail() {
    if (!rail.classList.contains('is-open')) return;
    rail.classList.remove('is-open');
    scrim.hidden = true;
    railToggle.setAttribute('aria-expanded', 'false');
    railToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
  }

  function initRail() {
    railToggle.addEventListener('click', () => {
      rail.classList.contains('is-open') ? closeRail() : openRail();
    });
    scrim.addEventListener('click', closeRail);
    $$('a[href^="#"]', rail).forEach((link) => link.addEventListener('click', closeRail));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && rail.classList.contains('is-open')) {
        closeRail();
        railToggle.focus();
      }
    });
    desktop.addEventListener('change', (mq) => { if (mq.matches) closeRail(); });
  }

  // Live local time in Cairo, so visitors in other time zones know when to expect a reply
  function initClock() {
    const el = $('#local-time');
    if (!el) return;
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: CONFIG.timeZone });
    const tick = () => { el.textContent = format.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }


  /* -------------------------------------------------------------------
     6. Scroll spy: marks the rail link of the section mid-screen
     ------------------------------------------------------------------- */
  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const links = $$('.port');
    const setCurrent = (id) => {
      links.forEach((link) => {
        if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setCurrent(entry.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });

    ['home'].concat(SECTIONS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }


  /* -------------------------------------------------------------------
     7. Interactive terminal
     Plays an nmap-style scan of the portfolio on load. Each open
     "service" is a section; selecting it scrolls there. Afterwards the
     prompt accepts commands (type help).
     ------------------------------------------------------------------- */
  const terminal = {
    body: $('#terminal-body'),
    output: $('#terminal-output'),
    form: $('#terminal-form'),
    input: $('#terminal-input'),
    history: [],
    historyIndex: 0,
    busy: false
  };

  // Port map shown in the scan (sorted by port, like real nmap output)
  const SERVICES = [
    { port: '22/tcp', service: 'about', version: 'CS & Cybersecurity, ERU' },
    { port: '25/tcp', service: 'contact', version: 'accepting mail (Gmail)' },
    { port: '80/tcp', service: 'experience', version: 'President, ERU CyberSec Club' },
    { port: '443/tcp', service: 'projects', version: PROJECTS.length + ' projects with details' },
    { port: '1337/tcp', service: 'skills', version: 'Burp, Nmap, Metasploit, Python' },
    { port: '8080/tcp', service: 'education', version: 'B.Sc. 2027, CNSP, CPTS path' }
  ];

  const COMMANDS = ['help', 'whoami', 'ls', 'cd', 'nmap', 'cv', 'email', 'theme', 'clear', 'echo', 'date'];

  /** Print one line. parts: a string, or an array of [text, className] pairs. */
  function print(parts, className) {
    const line = document.createElement('div');
    if (className) line.className = className;
    (Array.isArray(parts) ? parts : [[parts]]).forEach(([text, cls]) => {
      const span = document.createElement('span');
      span.textContent = text;            // textContent: typed input can never inject HTML
      if (cls) span.className = cls;
      line.appendChild(span);
    });
    terminal.output.appendChild(line);
    scrollTerminal();
    return line;
  }
  const blank = () => print(' ');
  function scrollTerminal() { terminal.body.scrollTop = terminal.body.scrollHeight; }

  /** Echo a command after the prompt, optionally typed out character by character. */
  async function echoCommand(command, typed) {
    const line = print([['virus@eru', 't-user'], [':'], ['~', 't-path'], ['$ ', 't-dim']]);
    const cmd = document.createElement('span');
    cmd.className = 't-cmd';
    line.appendChild(cmd);
    if (!typed || reducedMotion.matches) { cmd.textContent = command; return; }
    const caret = document.createElement('span');
    caret.className = 't-caret';
    line.appendChild(caret);
    for (const ch of command) {
      cmd.textContent += ch;
      await wait(32 + Math.random() * 40);
    }
    await wait(250);
    caret.remove();
  }

  /** The nmap-style scan. animate=true types the command and staggers the rows. */
  async function runScan(animate) {
    terminal.busy = true;
    terminal.form.hidden = true;

    await echoCommand('nmap -sV --open abdelrahman', animate);
    await wait(200);
    print('Starting Nmap 7.95 ( https://nmap.org )', 't-dim');
    await wait(350);
    print('Nmap scan report for abdelrahman (127.0.0.1)');
    print('Host is up (0.0012s latency).');
    await wait(250);
    blank();

    const head = document.createElement('div');
    head.className = 't-table-head';
    head.setAttribute('aria-hidden', 'true');
    ['PORT', 'STATE', 'SERVICE', 'VERSION'].forEach((label) => {
      const span = document.createElement('span');
      span.textContent = label;
      head.appendChild(span);
    });
    terminal.output.appendChild(head);

    for (const svc of SERVICES) {
      await wait(130);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 't-row';
      row.dataset.target = svc.service;
      row.setAttribute('aria-label', 'Go to ' + svc.service + ' section');
      [[svc.port], ['open', 't-ok'], [svc.service, 't-service'], [svc.version, 't-version']].forEach(([text, cls]) => {
        const span = document.createElement('span');
        span.textContent = text;
        if (cls) span.className = cls;
        row.appendChild(span);
      });
      terminal.output.appendChild(row);
      scrollTerminal();
    }

    await wait(250);
    blank();
    print('Nmap done: 1 IP address (1 host up) scanned in 1.37 seconds', 't-dim');
    print([['Select a service to jump to it, or type '], ['help', 't-ok'], ['.']]);

    terminal.form.hidden = false;
    terminal.busy = false;
    scrollTerminal();
  }

  function printHelp() {
    [
      ['help', 'show this list'],
      ['whoami', 'who is behind the handle'],
      ['ls', 'list the sections of this site'],
      ['cd <section>', 'jump to a section, e.g. cd projects'],
      ['nmap', 'run the scan again'],
      ['cv', 'download my CV (PDF)'],
      ['email', 'write to me in Gmail'],
      ['theme [dark|light]', 'switch the colour theme'],
      ['clear', 'clear the screen']
    ].forEach(([cmd, desc]) => print([[cmd.padEnd(20, ' '), 't-ok'], [desc, 't-dim']]));
  }

  function downloadCV() {
    const link = document.createElement('a');
    link.href = CONFIG.cvPath;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /** Parse and run one command line. */
  async function runCommand(raw) {
    const input = raw.trim();
    await echoCommand(input, false);
    if (!input) return;

    terminal.history.push(input);
    terminal.historyIndex = terminal.history.length;

    const [cmd, ...args] = input.split(/\s+/);
    const name = cmd.toLowerCase();
    const arg = (args[0] || '').toLowerCase().replace(/^~?\/?/, '').replace(/\/$/, '');

    // Typing a section name on its own also works ("projects")
    if (SECTIONS.includes(name)) {
      print('Opening ' + name + '/ ...', 't-dim');
      goToSection(name);
      return;
    }

    switch (name) {
      case 'help':
      case '?':
        printHelp();
        break;

      case 'whoami':
        print([[CONFIG.name, 't-ok'], [', also known as '], [CONFIG.handle, 't-user']]);
        print('Computer Science and Cybersecurity student at ERU, Cairo.');
        print('Offensive security, web application and network penetration testing.');
        break;

      case 'ls':
        print([[SECTIONS.map((s) => s + '/').join('  ') + '  ', 't-path'], ['cv.pdf']]);
        break;

      case 'cd':
      case 'open':
        if (!arg || arg === '~' || arg === 'home') {
          goToSection('home');
        } else if (SECTIONS.includes(arg)) {
          print('Opening ' + arg + '/ ...', 't-dim');
          goToSection(arg);
        } else {
          print([['cd: no such section: ' + args[0], 't-err']]);
          print('Sections: ' + SECTIONS.join(', '), 't-dim');
        }
        break;

      case 'nmap':
      case 'scan':
        terminal.output.textContent = '';
        await runScan(true);
        break;

      case 'cv':
      case 'resume':
        print('Downloading cv.pdf ...', 't-dim');
        downloadCV();
        break;

      case 'cat':
        if (arg === 'cv.pdf') { print('Binary file. Downloading cv.pdf instead ...', 't-dim'); downloadCV(); }
        else print([['cat: ' + (args[0] || '') + ': No such file', 't-err']]);
        break;

      case 'email':
      case 'mail':
        print([['To: '], [CONFIG.email, 't-ok']]);
        if (openInNewTab(gmailLink())) print('Opened Gmail in a new tab.', 't-dim');
        else print('Your browser blocked the new tab. Use the Gmail link in the Contact section.', 't-dim');
        break;

      case 'theme': {
        const wanted = arg === 'dark' || arg === 'light' ? arg : (currentTheme() === 'dark' ? 'light' : 'dark');
        setTheme(wanted);
        print('Theme set to ' + wanted + '.', 't-dim');
        break;
      }

      case 'clear':
        terminal.output.textContent = '';
        break;

      case 'echo':
        print(args.join(' '));
        break;

      case 'date':
        print(new Date().toString());
        break;

      case 'sudo':
        print([['virus is not in the sudoers file. This incident will be reported.', 't-err']]);
        break;

      case 'rm':
        print([['rm: permission denied. Nice try.', 't-err']]);
        break;

      default:
        print([['zsh: command not found: ' + cmd, 't-err']]);
        print([['Type '], ['help', 't-ok'], [' for a list of commands.']]);
    }
  }

  /** Tab completion for commands and section names. */
  function complete(value) {
    const parts = value.split(/\s+/);
    if (parts.length === 1) {
      const matches = COMMANDS.concat(SECTIONS).filter((word) => word.startsWith(parts[0].toLowerCase()));
      return matches.length === 1 ? matches[0] + ' ' : value;
    }
    if (parts.length === 2 && /^(cd|open)$/i.test(parts[0])) {
      const matches = SECTIONS.filter((s) => s.startsWith(parts[1].toLowerCase()));
      return matches.length === 1 ? parts[0] + ' ' + matches[0] : value;
    }
    return value;
  }

  function initTerminal() {
    if (!terminal.body) return;

    // Clicking a scan row jumps to its section; anywhere else focuses the prompt
    terminal.body.addEventListener('click', (event) => {
      const row = event.target.closest('.t-row');
      if (row) { goToSection(row.dataset.target); return; }
      if (!terminal.busy && !window.getSelection().toString()) {
        terminal.input.focus({ preventScroll: true });
      }
    });

    terminal.form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (terminal.busy) return;
      const value = terminal.input.value;
      terminal.input.value = '';
      terminal.busy = true;
      await runCommand(value);
      terminal.busy = false;
      scrollTerminal();
    });

    // History (arrow keys), Tab completion, Ctrl+L to clear
    terminal.input.addEventListener('keydown', (event) => {
      const { history } = terminal;
      if (event.key === 'ArrowUp' && history.length) {
        event.preventDefault();
        terminal.historyIndex = Math.max(0, terminal.historyIndex - 1);
        terminal.input.value = history[terminal.historyIndex];
      } else if (event.key === 'ArrowDown' && history.length) {
        event.preventDefault();
        terminal.historyIndex = Math.min(history.length, terminal.historyIndex + 1);
        terminal.input.value = history[terminal.historyIndex] || '';
      } else if (event.key === 'Tab' && terminal.input.value.trim()) {
        event.preventDefault();      // only take over Tab when there is something to complete
        terminal.input.value = complete(terminal.input.value);
      } else if (event.key === 'l' && event.ctrlKey) {
        event.preventDefault();
        terminal.output.textContent = '';
      }
    });

    runScan(true);
  }


  /* -------------------------------------------------------------------
     8. Projects: list, filters and modal
     ------------------------------------------------------------------- */
  const list = $('#project-list');
  const countLabel = $('#project-count');
  const modal = $('#project-modal');
  let lastOpener = null;

  function renderProjects() {
    list.innerHTML = PROJECTS.map((p) => `
      <li data-category="${escapeHTML(p.category)}">
        <button class="finding" type="button" data-id="${escapeHTML(p.id)}" data-cat="${escapeHTML(p.category)}" aria-haspopup="dialog">
          <span class="finding__main">
            <span class="finding__title">${escapeHTML(p.title)}</span>
            <span class="finding__summary">${escapeHTML(p.summary)}</span>
          </span>
          <span class="finding__meta">
            <span class="finding__type">${escapeHTML(CATEGORY_LABELS[p.category] || p.category)}</span>
            <span class="badge ${statusClass(p.status)}">${escapeHTML(p.status)}</span>
          </span>
          <svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg>
        </button>
      </li>`).join('');
    updateCount(PROJECTS.length);
  }

  function updateCount(visible) {
    countLabel.textContent = visible === PROJECTS.length
      ? PROJECTS.length + ' projects'
      : visible + ' of ' + PROJECTS.length + ' projects';
  }

  function applyFilter(filter) {
    let visible = 0;
    $$('li[data-category]', list).forEach((row) => {
      const show = filter === 'all' || row.dataset.category === filter;
      row.hidden = !show;
      row.classList.remove('is-entering');
      if (show) {
        visible += 1;
        void row.offsetWidth;            // restart the entrance animation
        row.classList.add('is-entering');
      }
    });
    updateCount(visible);
  }

  function openProject(id, opener) {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    lastOpener = opener || null;

    modal.dataset.cat = p.category;     // colours the modal's top strip by category
    $('#modal-meta').innerHTML = `
      <span>${escapeHTML(CATEGORY_LABELS[p.category] || p.category)}</span>
      <span>${escapeHTML(p.role)}</span>
      <span class="badge ${statusClass(p.status)}">${escapeHTML(p.status)}</span>`;
    $('#modal-title').textContent = p.title;

    const links = (p.links || []).filter((l) => l && l.href);
    $('#modal-body').innerHTML = `
      <section>
        <h4>Overview</h4>
        <p>${escapeHTML(p.overview)}</p>
      </section>
      <section>
        <h4>${escapeHTML(p.highlightsTitle || 'What I did')}</h4>
        <ul class="modal__list">${p.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join('')}</ul>
      </section>
      <section>
        <h4>Tools and topics</h4>
        <ul class="tags">${p.tags.map((t) => `<li>${escapeHTML(t)}</li>`).join('')}</ul>
      </section>
      ${links.length ? `
      <section class="modal__links">
        ${links.map((l) => `
          <a class="btn btn--ghost" href="${escapeHTML(l.href)}" target="_blank" rel="noopener noreferrer">
            ${escapeHTML(l.label)}
            <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg>
          </a>`).join('')}
      </section>` : ''}`;

    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    document.body.classList.add('is-locked');
    $('.modal__body', modal).scrollTop = 0;
  }

  function closeProject() {
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  }

  function initProjects() {
    renderProjects();

    $$('.filter').forEach((button) => {
      button.addEventListener('click', () => {
        $$('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        applyFilter(button.dataset.filter);
      });
    });

    list.addEventListener('click', (event) => {
      const button = event.target.closest('.finding');
      if (button) openProject(button.dataset.id, button);
    });

    // Close: the X button, a click on the backdrop, or Esc (native)
    modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-close]') || event.target === modal) closeProject();
    });
    modal.addEventListener('close', () => {
      document.body.classList.remove('is-locked');
      if (lastOpener) lastOpener.focus({ preventScroll: true });
    });
  }


  /* -------------------------------------------------------------------
     9. Animated skill meters
     Builds 10 cells per meter; data-level of them light up, one after
     another, when the meter first scrolls into view.
     ------------------------------------------------------------------- */
  function initMeters() {
    const meters = $$('.meter');
    meters.forEach((meter) => {
      const level = Math.max(0, Math.min(10, Number(meter.dataset.level) || 0));
      const cells = document.createElement('span');
      cells.className = 'meter__cells';
      cells.setAttribute('role', 'img');
      cells.setAttribute('aria-label', $('.meter__value', meter).textContent + ', ' + level + ' out of 10');
      for (let i = 0; i < 10; i += 1) {
        const cell = document.createElement('i');
        cell.style.setProperty('--i', i);
        if (i < level) cell.className = 'is-on';
        cells.appendChild(cell);
      }
      meter.appendChild(cells);
    });

    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      meters.forEach((m) => m.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    meters.forEach((m) => observer.observe(m));
  }


  /* -------------------------------------------------------------------
     10. Contact form
     Validates inline, then opens Gmail in a new tab with the message
     already written (or posts to CONFIG.formEndpoint if one is set).
     ------------------------------------------------------------------- */
  const form = $('#contact-form');

  const RULES = {
    name(value) {
      if (!value) return 'Enter your name.';
      if (value.length < 2) return 'Your name needs at least 2 characters.';
      return '';
    },
    email(value) {
      if (!value) return 'Enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Enter an email address like name@example.com.';
      return '';
    },
    topic(value) {
      return value ? '' : 'Choose a topic.';
    },
    message(value) {
      if (!value) return 'Write a message.';
      if (value.length < 20) return 'Add a little more detail (at least 20 characters).';
      if (value.length > 2000) return 'Keep the message under 2000 characters.';
      return '';
    }
  };

  function validateField(field) {
    const rule = RULES[field.name];
    if (!rule) return true;
    const message = rule(field.value.trim());
    const errorEl = document.getElementById(field.id + '-error');
    if (errorEl) errorEl.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  }

  /** Show a status line. html=true only for trusted, built-in markup. */
  function setStatus(text, type, html) {
    const status = $('#cf-status');
    if (html) status.innerHTML = text; else status.textContent = text;
    status.className = 'form__status' + (type ? ' is-' + type : '');
  }

  function initContactForm() {
    if (!form) return;
    const fields = $$('input[name], select[name], textarea[name]', form).filter((f) => RULES[f.name]);
    const message = $('#cf-message');
    const counter = $('#cf-message-count');
    const submit = $('#cf-submit');
    const submitLabel = $('span', submit);

    const updateCounter = () => {
      const length = message.value.length;
      counter.textContent = length + ' / 2000';
      counter.classList.toggle('is-over', length > 2000);
    };
    message.addEventListener('input', updateCounter);
    updateCounter();

    fields.forEach((field) => {
      field.addEventListener('blur', () => { if (field.value.trim()) validateField(field); });
      field.addEventListener('input', () => { if (field.getAttribute('aria-invalid')) validateField(field); });
      field.addEventListener('change', () => { if (field.tagName === 'SELECT') validateField(field); });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      setStatus('');

      // Honeypot filled in: almost certainly a bot. Pretend it worked.
      if ($('#cf-company').value) { form.reset(); updateCounter(); return; }

      const invalid = fields.filter((field) => !validateField(field));
      if (invalid.length) {
        invalid[0].focus();
        setStatus('Fix the highlighted ' + (invalid.length === 1 ? 'field' : 'fields') + ' and send again.', 'error');
        return;
      }

      const data = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));

      // Default: open Gmail with everything filled in. This runs before any
      // await, so the browser treats the new tab as a response to the click.
      if (!CONFIG.formEndpoint) {
        const url = gmailLink({
          subject: '[Portfolio] ' + data.topic + ' from ' + data.name,
          body: data.message + '\n\n' + data.name + '\n' + data.email
        });
        if (openInNewTab(url)) {
          setStatus('Gmail opened in a new tab with your message ready. Press Send there to deliver it.', 'success');
        } else {
          setStatus('Your browser blocked the new tab. <a href="' + escapeHTML(url) + '" target="_blank" rel="noopener noreferrer">Open Gmail with your message</a>.', 'error', true);
        }
        return;
      }

      // Optional: post to a form service such as Formspree
      submit.disabled = true;
      submitLabel.textContent = 'Sending…';
      try {
        const response = await fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        form.reset();
        updateCounter();
        setStatus('Message sent. I’ll reply to ' + data.email + ' soon.', 'success');
      } catch (error) {
        setStatus('Your message wasn’t sent. Check your connection and try again, or email ' + CONFIG.email + '.', 'error');
      } finally {
        submit.disabled = false;
        submitLabel.textContent = 'Send with Gmail';
      }
    });
  }


  /* -------------------------------------------------------------------
     11. Start-up
     ------------------------------------------------------------------- */
  function init() {
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    // Every [data-gmail] link opens Gmail compose addressed to me
    $$('[data-gmail]').forEach((a) => { a.href = gmailLink(); });

    initTheme();
    initRail();
    initClock();
    initScrollSpy();
    initProjects();
    initMeters();
    initContactForm();
    initTerminal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
