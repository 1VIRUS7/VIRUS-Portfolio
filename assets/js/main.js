/* =====================================================================
   Abdelrahman Mohamed (VIRUS) | Portfolio script
   Plain JavaScript, no dependencies.

   Contents
   1.  Config            edit contact details and the form endpoint here
   2.  Project data      edit, add or remove projects here
   3.  Helpers
   4.  Theme toggle
   5.  Header and mobile navigation
   6.  Scroll spy (highlights the current section in the nav)
   7.  Interactive terminal
   8.  Projects: cards, filters and modal
   9.  Animated skill bars
   10. Contact form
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

    // Leave empty to send messages through the visitor's email app (mailto).
    // To receive messages directly, create a free form at https://formspree.io
    // and paste its endpoint, e.g. 'https://formspree.io/f/abcdwxyz'.
    formEndpoint: ''
  };

  // Sections the terminal and the scroll spy know about (must match section ids)
  const SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];


  /* -------------------------------------------------------------------
     2. Project data
     Each project becomes a card and a details modal.
       category: 'security' | 'development' | 'ai'  (matches the filter buttons)
       links:    optional, e.g. [{ label: 'View on GitHub', href: 'https://github.com/...' }]
     ------------------------------------------------------------------- */
  const CATEGORY_LABELS = {
    security: 'Security',
    development: 'Development',
    ai: 'AI & data'
  };

  const PROJECTS = [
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

  // Escape text before putting it into HTML strings (never trust content blindly)
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  // localStorage can throw (private mode, blocked cookies), so wrap it
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
  };

  const statusClass = (status) => (/progress|ongoing/i.test(status) ? 'badge--progress' : 'badge--done');

  /**
   * Scroll to a section and move keyboard focus to it, so screen reader
   * and keyboard users land where the page scrolled to.
   */
  function goToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    closeMenu();
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.replaceState(null, '', '#' + id);
  }


  /* -------------------------------------------------------------------
     4. Theme toggle (dark is the default; the choice is remembered)
     ------------------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = $('#theme-toggle');

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    storage.set('theme', theme);
    const next = theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    $$('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', theme === 'dark' ? '#0C1726' : '#EDF1F6');
    });
  }

  const currentTheme = () => root.getAttribute('data-theme') || 'dark';

  function initTheme() {
    setTheme(currentTheme());
    themeToggle.addEventListener('click', () => {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
  }


  /* -------------------------------------------------------------------
     5. Header and mobile navigation
     ------------------------------------------------------------------- */
  const header = $('#site-header');
  const nav = $('#primary-nav');
  const navToggle = $('#nav-toggle');

  function openMenu() {
    nav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
  }

  function closeMenu() {
    if (!nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
  }

  function initHeader() {
    // Show a border under the header once the page has scrolled
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    navToggle.addEventListener('click', () => {
      nav.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    // Close the menu after choosing a link, pressing Esc, or widening the window
    $$('.nav__link').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
    window.matchMedia('(min-width: 961px)').addEventListener('change', (mq) => {
      if (mq.matches) closeMenu();
    });
  }


  /* -------------------------------------------------------------------
     6. Scroll spy
     Marks the nav link of the section in the middle of the viewport.
     ------------------------------------------------------------------- */
  function initScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const links = $$('.nav__link');
    const setCurrent = (id) => {
      links.forEach((link) => {
        if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    ['home'].concat(SECTIONS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }


  /* -------------------------------------------------------------------
     7. Interactive terminal
     Plays an nmap-style "scan" of the portfolio on load. Each open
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
    { port: '25/tcp', service: 'contact', version: 'accepting mail' },
    { port: '80/tcp', service: 'experience', version: 'President, ERU CyberSec Club' },
    { port: '443/tcp', service: 'projects', version: PROJECTS.length + ' projects with details' },
    { port: '1337/tcp', service: 'skills', version: 'Burp, Nmap, Metasploit, Python' },
    { port: '8080/tcp', service: 'education', version: 'B.Sc. 2027, CNSP, CPTS path' }
  ];

  const COMMANDS = ['help', 'whoami', 'ls', 'cd', 'nmap', 'cv', 'theme', 'clear', 'email', 'echo', 'date'];

  /** Print one line. parts: a string, or an array of [text, className] pairs. */
  function print(parts, className) {
    const line = document.createElement('div');
    if (className) line.className = className;
    (Array.isArray(parts) ? parts : [[parts]]).forEach(([text, cls]) => {
      const span = document.createElement('span');
      span.textContent = text;            // textContent: user input can never inject HTML
      if (cls) span.className = cls;
      line.appendChild(span);
    });
    terminal.output.appendChild(line);
    scrollTerminal();
    return line;
  }

  const blank = () => print(' ');

  function scrollTerminal() {
    terminal.body.scrollTop = terminal.body.scrollHeight;
  }

  /** Echo a command after the prompt, optionally typed out character by character. */
  async function echoCommand(command, typed) {
    const line = print([['virus@eru', 't-user'], [':'], ['~', 't-path'], ['$ ', 't-dim']]);
    const cmd = document.createElement('span');
    cmd.className = 't-cmd';
    line.appendChild(cmd);

    if (!typed || reducedMotion.matches) {
      cmd.textContent = command;
      return;
    }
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
    const rows = [
      ['help', 'show this list'],
      ['whoami', 'who is behind the handle'],
      ['ls', 'list the sections of this site'],
      ['cd <section>', 'jump to a section, e.g. cd projects'],
      ['nmap', 'run the scan again'],
      ['cv', 'download my CV (PDF)'],
      ['email', 'show my email address'],
      ['theme [dark|light]', 'switch the colour theme'],
      ['clear', 'clear the screen']
    ];
    rows.forEach(([cmd, desc]) => print([[cmd.padEnd(20, ' '), 't-ok'], [desc, 't-dim']]));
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
        print([['Email: '], [CONFIG.email, 't-ok']]);
        print('Or use the contact form: cd contact', 't-dim');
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
      const pool = COMMANDS.concat(SECTIONS);
      const matches = pool.filter((word) => word.startsWith(parts[0].toLowerCase()));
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

    // Clicking anywhere in the terminal focuses the prompt (but not when selecting text)
    terminal.body.addEventListener('click', (event) => {
      const row = event.target.closest('.t-row');
      if (row) {
        goToSection(row.dataset.target);
        return;
      }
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

    // History (arrow keys), tab completion, Ctrl+L to clear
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
        event.preventDefault();      // only hijack Tab when there is something to complete
        terminal.input.value = complete(terminal.input.value);
      } else if (event.key === 'l' && event.ctrlKey) {
        event.preventDefault();
        terminal.output.textContent = '';
      }
    });

    runScan(true);
  }


  /* -------------------------------------------------------------------
     8. Projects: cards, filters and modal
     ------------------------------------------------------------------- */
  const grid = $('#project-grid');
  const countLabel = $('#project-count');
  const modal = $('#project-modal');
  let lastOpener = null;

  function renderProjects() {
    grid.innerHTML = PROJECTS.map((p) => `
      <article class="project" data-category="${escapeHTML(p.category)}">
        <div class="project__top">
          <span>${escapeHTML(CATEGORY_LABELS[p.category] || p.category)}</span>
          <span class="badge ${statusClass(p.status)}">${escapeHTML(p.status)}</span>
        </div>
        <h3 class="project__title">
          <button class="project__open" type="button" data-id="${escapeHTML(p.id)}" aria-haspopup="dialog">${escapeHTML(p.title)}</button>
        </h3>
        <p class="project__summary">${escapeHTML(p.summary)}</p>
        <ul class="tags" aria-label="Topics">${p.tags.map((t) => `<li>${escapeHTML(t)}</li>`).join('')}</ul>
        <span class="project__more" aria-hidden="true">View details</span>
      </article>`).join('');
    updateCount(PROJECTS.length);
  }

  function updateCount(visible) {
    countLabel.textContent = visible === PROJECTS.length
      ? 'Showing all ' + PROJECTS.length + ' projects'
      : 'Showing ' + visible + ' of ' + PROJECTS.length + ' projects';
  }

  function applyFilter(filter) {
    let visible = 0;
    $$('.project', grid).forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      card.classList.remove('is-entering');
      if (show) {
        visible += 1;
        void card.offsetWidth;            // restart the entrance animation
        card.classList.add('is-entering');
      }
    });
    updateCount(visible);
  }

  function openProject(id, opener) {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p) return;
    lastOpener = opener || null;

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
        <h4>What I did</h4>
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
    else modal.setAttribute('open', '');   // very old browsers
    document.body.classList.add('is-locked');
    $('.modal__body', modal).scrollTop = 0;
  }

  function closeProject() {
    if (typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
  }

  function initProjects() {
    renderProjects();

    // Filters
    $$('.filter').forEach((button) => {
      button.addEventListener('click', () => {
        $$('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        applyFilter(button.dataset.filter);
      });
    });

    // Open from a card (event delegation: one listener for all cards)
    grid.addEventListener('click', (event) => {
      const card = event.target.closest('.project');
      if (!card) return;
      const button = $('.project__open', card);
      openProject(button.dataset.id, button);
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
     9. Animated skill bars
     Each bar fills to its data-level when it first scrolls into view.
     ------------------------------------------------------------------- */
  function initSkillBars() {
    const bars = $$('.bar');
    bars.forEach((bar) => {
      const level = Math.max(0, Math.min(100, Number(bar.dataset.level) || 0));
      bar.style.setProperty('--level', level + '%');
      const track = $('.bar__track', bar);
      track.setAttribute('role', 'img');
      track.setAttribute('aria-label', $('.bar__value', bar).textContent);
    });

    if (!('IntersectionObserver' in window) || reducedMotion.matches) {
      bars.forEach((bar) => bar.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        const index = bars.indexOf(bar) % 8;              // small stagger within a group
        bar.querySelector('.bar__fill').style.transitionDelay = (index * 70) + 'ms';
        bar.classList.add('is-visible');
        obs.unobserve(bar);
      });
    }, { threshold: 0.6 });

    bars.forEach((bar) => observer.observe(bar));
  }


  /* -------------------------------------------------------------------
     10. Contact form
     Client-side validation with inline messages. Sends to
     CONFIG.formEndpoint if set; otherwise opens the visitor's email app.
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

  function setStatus(text, type) {
    const status = $('#cf-status');
    status.textContent = text;
    status.className = 'form__status' + (type ? ' is-' + type : '');
  }

  function initContactForm() {
    if (!form) return;
    const fields = $$('input[name], select[name], textarea[name]', form).filter((f) => RULES[f.name]);
    const message = $('#cf-message');
    const counter = $('#cf-message-count');
    const submit = $('#cf-submit');

    // Live character counter
    const updateCounter = () => {
      const length = message.value.length;
      counter.textContent = length + ' / 2000';
      counter.classList.toggle('is-over', length > 2000);
    };
    message.addEventListener('input', updateCounter);
    updateCounter();

    // Validate on blur once the visitor has typed; re-check live after an error
    fields.forEach((field) => {
      field.addEventListener('blur', () => { if (field.value.trim()) validateField(field); });
      field.addEventListener('input', () => { if (field.getAttribute('aria-invalid')) validateField(field); });
      field.addEventListener('change', () => { if (field.tagName === 'SELECT') validateField(field); });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      setStatus('');

      // Honeypot filled in: almost certainly a bot. Pretend it worked.
      if ($('#cf-company').value) {
        form.reset();
        updateCounter();
        setStatus('Message sent.', 'success');
        return;
      }

      const invalid = fields.filter((field) => !validateField(field));
      if (invalid.length) {
        invalid[0].focus();
        setStatus('Fix the highlighted ' + (invalid.length === 1 ? 'field' : 'fields') + ' and send again.', 'error');
        return;
      }

      const data = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));

      // Option A: post to a form service such as Formspree
      if (CONFIG.formEndpoint) {
        submit.disabled = true;
        submit.textContent = 'Sending…';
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
          submit.textContent = 'Send message';
        }
        return;
      }

      // Option B (default): open the visitor's email app with everything filled in
      const subject = '[Portfolio] ' + data.topic + ' from ' + data.name;
      const body = data.message + '\n\n' + data.name + '\n' + data.email;
      window.location.href = 'mailto:' + CONFIG.email +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      setStatus('Your email app should open with the message ready. Press send there to deliver it.', 'success');
    });
  }


  /* -------------------------------------------------------------------
     11. Start-up
     ------------------------------------------------------------------- */
  function init() {
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    initTheme();
    initHeader();
    initScrollSpy();
    initProjects();
    initSkillBars();
    initContactForm();
    initTerminal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
