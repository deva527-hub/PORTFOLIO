/* ==========================================================================
   Devasenapathi S — Portfolio Interactive Logic
   Zero dependencies, progressive enhancement, accessible controls
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const root = document.documentElement;
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('ds-theme', next);
      } catch (err) {
        /* ignore storage restrictions */
      }
      showToast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 780) closeMobileNav();
    });
  }

  /* ------------------------------------------------------------------------
     Print Resume Trigger
     ------------------------------------------------------------------------ */
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     Active Navigation Link Scroll Spy
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((l) => {
              l.classList.toggle('active', l.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Skill Category Filtering
     ------------------------------------------------------------------------ */
  const skillButtons = document.querySelectorAll('[data-skill-filter]');
  const skillCards = document.querySelectorAll('[data-skill-category]');

  skillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-skill-filter');
      skillButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const match = target === 'all' || card.getAttribute('data-skill-category') === target;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Fisherman Geofence Alert Simulator
     (Illustrative concept simulation of the GPS/Arduino alert states)
     ------------------------------------------------------------------------ */
  const geoStates = {
    safe: {
      x: 112,
      y: 100,
      label: 'SAFE ZONE',
      coords: '11.94°N, 79.88°E',
      led: 'GREEN',
      buzzer: 'OFF',
      relay: 'NORMAL',
    },
    warning: {
      x: 222,
      y: 94,
      label: 'WARNING ZONE',
      coords: '11.94°N, 79.96°E',
      led: 'AMBER BLINK',
      buzzer: 'INTERMITTENT',
      relay: 'STANDBY',
    },
    restricted: {
      x: 298,
      y: 86,
      label: 'BOUNDARY ALERT',
      coords: '11.94°N, 80.03°E',
      led: 'RED ALERT',
      buzzer: 'ACTIVE ALARM',
      relay: 'TRIGGERED',
    },
  };

  const radarPreview = document.querySelector('.radar-preview');
  const vesselMarker = document.getElementById('vessel-marker');
  const vesselTrail = document.getElementById('vessel-trail');
  const statusPill = document.getElementById('geo-status-pill');
  const coordsEl = document.getElementById('geo-coords');
  const ledEl = document.getElementById('geo-led');
  const buzzerEl = document.getElementById('geo-buzzer');
  const relayEl = document.getElementById('geo-relay');
  const geoButtons = document.querySelectorAll('[data-geo]');

  if (radarPreview && vesselMarker) {
    radarPreview.setAttribute('data-zone', 'safe');
    geoButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-geo');
        const state = geoStates[key];
        if (!state) return;

        geoButtons.forEach((b) => b.classList.toggle('active', b === btn));
        radarPreview.setAttribute('data-zone', key);
        statusPill.setAttribute('data-zone', key);
        statusPill.textContent = state.label;
        vesselMarker.setAttribute('transform', `translate(${state.x}, ${state.y})`);
        if (vesselTrail) {
          vesselTrail.setAttribute('x2', String(state.x));
          vesselTrail.setAttribute('y2', String(state.y));
        }
        coordsEl.textContent = state.coords;
        ledEl.textContent = state.led;
        buzzerEl.textContent = state.buzzer;
        relayEl.textContent = state.relay;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Mini CRUD Task Board Demo
     (Client-side preview illustrating React/MERN task workflows)
     ------------------------------------------------------------------------ */
  let demoTasks = [
    { id: 1, text: 'Design reusable React task card', done: true },
    { id: 2, text: 'Test REST API endpoints in Postman', done: false },
    { id: 3, text: 'Prepare Vercel deployment checklist', done: false },
  ];
  let nextTaskId = 4;
  let activeTaskFilter = 'all';

  const taskForm = document.getElementById('mini-task-form');
  const taskInput = document.getElementById('mini-task-input');
  const taskList = document.getElementById('mini-task-list');
  const taskCounter = document.getElementById('task-counter');
  const taskFilterBtns = document.querySelectorAll('[data-task-filter]');

  function renderTasks() {
    if (!taskList || !taskCounter) return;
    const activeCount = demoTasks.filter((t) => !t.done).length;
    taskCounter.textContent = `${activeCount} active`;

    const visible = demoTasks.filter((t) => {
      if (activeTaskFilter === 'active') return !t.done;
      if (activeTaskFilter === 'done') return t.done;
      return true;
    });

    taskList.innerHTML = '';

    if (visible.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'mini-empty';
      empty.textContent = 'No tasks in this view.';
      taskList.appendChild(empty);
      return;
    }

    visible.forEach((task) => {
      const li = document.createElement('li');
      li.className = 'mini-task-item' + (task.done ? ' done' : '');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.done;
      checkbox.setAttribute('aria-label', `Mark "${task.text}" complete`);
      checkbox.addEventListener('change', () => {
        task.done = checkbox.checked;
        renderTasks();
      });

      const span = document.createElement('span');
      span.className = 'mini-task-text';
      span.textContent = task.text;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-del-btn';
      delBtn.setAttribute('aria-label', `Delete "${task.text}"`);
      delBtn.textContent = '×';
      delBtn.addEventListener('click', () => {
        demoTasks = demoTasks.filter((item) => item.id !== task.id);
        renderTasks();
      });

      li.append(checkbox, span, delBtn);
      taskList.appendChild(li);
    });
  }

  if (taskForm && taskInput) {
    taskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = taskInput.value.trim();
      if (!value) {
        taskInput.focus();
        return;
      }
      demoTasks.unshift({ id: nextTaskId++, text: value, done: false });
      taskInput.value = '';
      if (activeTaskFilter === 'done') {
        activeTaskFilter = 'all';
        taskFilterBtns.forEach((b) =>
          b.classList.toggle('active', b.getAttribute('data-task-filter') === 'all')
        );
      }
      renderTasks();
    });
  }

  taskFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTaskFilter = btn.getAttribute('data-task-filter');
      taskFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderTasks();
    });
  });

  renderTasks();

  /* ------------------------------------------------------------------------
     Project Architecture Modal
     ------------------------------------------------------------------------ */
  const modalDetails = {
    geofence: {
      eyebrow: 'Hardware & Web Architecture · 2025–2026',
      title: 'Fisherman Geofence Alert System',
      html: `
        <p>
          Designed and implemented by a three-member team to help small-scale fishermen avoid
          accidental maritime border crossings through real-time GPS tracking and progressive alerts.
        </p>
        <div class="arch-flow">
          <div class="arch-node">
            <strong>1. GPS Acquisition</strong>
            <span>Reads live vessel latitude &amp; longitude</span>
          </div>
          <div class="arch-node">
            <strong>2. Arduino (C++)</strong>
            <span>Compares coordinates against geofence zones</span>
          </div>
          <div class="arch-node">
            <strong>3. Progressive Alert</strong>
            <span>LED, buzzer &amp; automated relay control</span>
          </div>
          <div class="arch-node">
            <strong>4. Web Dashboard</strong>
            <span>HTML/CSS view for status &amp; proximity</span>
          </div>
        </div>
        <ul class="modal-list">
          <li><strong>Hardware layer:</strong> Arduino microcontroller paired with GPS and GSM modules, LEDs, buzzer, and relay circuitry.</li>
          <li><strong>Web interface:</strong> Displays vessel tracking status, live coordinates, and proximity relative to restricted boundaries.</li>
          <li><strong>Goal:</strong> Provide clear, tiered warnings before a vessel drifts into a restricted maritime zone.</li>
        </ul>
      `,
    },
    mern: {
      eyebrow: 'Internship Project · SHA Innovative Technologies',
      title: 'Task Management Web Application (MERN)',
      html: `
        <p>
          Built during the Full-Stack Development Internship in Puducherry (Dec 2025 – Jan 2026)
          with end-to-end CRUD workflows across React, Node/Express, and MongoDB.
        </p>
        <div class="arch-flow">
          <div class="arch-node">
            <strong>1. React.js UI</strong>
            <span>Reusable components powered by React Hooks</span>
          </div>
          <div class="arch-node">
            <strong>2. REST APIs</strong>
            <span>Node.js &amp; Express.js CRUD endpoints</span>
          </div>
          <div class="arch-node">
            <strong>3. MongoDB</strong>
            <span>Persistent task document storage</span>
          </div>
          <div class="arch-node">
            <strong>4. QA &amp; Workflow</strong>
            <span>Git version control, Postman &amp; deployment</span>
          </div>
        </div>
        <ul class="modal-list">
          <li><strong>Frontend:</strong> Component-driven task list supporting creation, completion updates, filtering, and deletion.</li>
          <li><strong>Backend:</strong> Express REST routes structured for predictable CRUD request/response handling.</li>
          <li><strong>Testing &amp; Delivery:</strong> Verified endpoints using Postman and managed iterations through Git workflows.</li>
        </ul>
      `,
    },
  };

  const modal = document.getElementById('project-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  let lastTrigger = null;

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll('[data-modal-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-modal-open');
      const data = modalDetails[key];
      if (!data || !modal) return;

      lastTrigger = btn;
      modalEyebrow.textContent = data.eyebrow;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = data.html;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileNav();
    }
  });

  /* ------------------------------------------------------------------------
     Copy Email / Phone Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        const orig = btn.textContent;
        btn.textContent = 'Copied!';
        showToast(`Copied: ${value}`);
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch (err) {
        showToast(`Select and copy: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form -> Opens pre-filled Mailto Draft
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill in all fields before sending.');
        return;
      }

      const body = `Hi Devasenapathi,\n\n${message}\n\nBest regards,\n${name}\n${email}`;
      const mailto = `mailto:devasenapathi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Opening your email client with the draft...');
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
