(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const toastEl = document.getElementById('toast');
  const printBtn = document.getElementById('printResumeBtn');

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Theme Persistence
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem('portfolio_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  function syncThemeButton() {
    if (!themeToggle) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  syncThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio_theme', next);
      syncThemeButton();
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function closeNav() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open', !expanded);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email Actions
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'abhiramkothuri8@gmail.com';
      const label = btn.querySelector('.copy-label');
      const original = label ? label.textContent : '';

      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      if (label) {
        label.textContent = 'Copied!';
        window.setTimeout(() => {
          label.textContent = original;
        }, 1800);
      }
      showToast(`Copied ${email} to clipboard`);
    });
  });

  /* ------------------------------------------------------------------------
     Print / Save PDF
     ------------------------------------------------------------------------ */
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     Project Category Filtering
     ------------------------------------------------------------------------ */
  const projectFilterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      projectFilterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Skill Category Filtering
     ------------------------------------------------------------------------ */
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-skill-filter');

      skillTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const cats = (card.getAttribute('data-skill-cat') || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Architecture Notes Modal
     ------------------------------------------------------------------------ */
  const ARCHITECTURE_DETAILS = {
    rag: {
      eyebrow: 'RAG Pipeline & Vector Search',
      title: 'Document-Based Study Assistant (RAG System)',
      summary:
        'Built around LangChain document loaders, FAISS vector indexing, and OpenAI API generation to deliver grounded answers across large PDF study materials.',
      bullets: [
        '<strong>Ingestion & Chunking:</strong> Processed and chunked 1,200+ PDF pages using LangChain document loaders for structured embedding creation.',
        '<strong>Vector Retrieval:</strong> Indexed embeddings in FAISS, improving semantic retrieval accuracy by 27%.',
        '<strong>Latency Optimization:</strong> Tuned embedding storage and query processing to reduce end-to-end retrieval latency.',
        '<strong>Delivery Interface:</strong> Shipped an interactive Streamlit web app supporting PDF uploads and real-time grounded answer generation.'
      ]
    },
    'content-gen': {
      eyebrow: 'Prompt Engineering & API Efficiency',
      title: 'AI Content Generator',
      summary:
        'Configurable LinkedIn post generation system built with Python, LangChain, and Streamlit to balance output quality with low-latency inference.',
      repo: 'https://github.com/Abhiram99-3/Linkdin_post_Generator',
      bullets: [
        '<strong>Controlled Generation:</strong> Exposed customizable controls for tags, length, and tone to match domain-specific requirements.',
        '<strong>Consistency Evaluation:</strong> Achieved 92% topic-tone consistency across test samples through structured prompt design.',
        '<strong>Latency Reduction:</strong> Cut generation latency by 40% via prompt compression and efficient API call design.',
        '<strong>Validation:</strong> Deployed an interactive Streamlit UI validated with real-time user testing.'
      ]
    },
    'ml-pipelines': {
      eyebrow: 'Supervised ML & Automated ETL',
      title: 'Medical Cost Prediction & Stress Detection Pipelines',
      summary:
        'Dual end-to-end machine learning pipelines engineered during the Data Science Internship at Naresh IT.',
      bullets: [
        '<strong>Automated Preprocessing:</strong> Vectorized cleaning, transformation, and EDA workflows using Pandas and NumPy, reducing manual processing time by 35%.',
        '<strong>Feature Engineering & Modeling:</strong> Trained Logistic Regression and Decision Tree classifiers, lifting prediction accuracy by 18%.',
        '<strong>Evaluation:</strong> Built 2 end-to-end ML pipelines covering data ingestion, training, and evaluation using precision/recall metrics.'
      ]
    }
  };

  const modal = document.getElementById('archModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;

  function openModal(key, triggerEl) {
    const info = ARCHITECTURE_DETAILS[key];
    if (!modal || !info) return;

    lastTrigger = triggerEl || null;
    const repoHtml = info.repo
      ? `<p style="margin-top:0.9rem"><a href="${info.repo}" target="_blank" rel="noopener noreferrer" class="btn-link">View Source on GitHub &rarr;</a></p>`
      : '';

    modalEyebrow.textContent = info.eyebrow;
    modalTitle.textContent = info.title;
    modalBody.innerHTML = `<p>${info.summary}</p><ul>${info.bullets
      .map((item) => `<li>${item}</li>`)
      .join('')}</ul>${repoHtml}`;

    modal.hidden = false;
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll('.arch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-project'), btn);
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
      closeNav();
    }
  });

  /* ------------------------------------------------------------------------
     Contact Form -> Mailto Composer
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        return;
      }

      const subject = encodeURIComponent(`Opportunity / Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Abhiram,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
      );
      window.location.href = `mailto:abhiramkothuri8@gmail.com?subject=${subject}&body=${body}`;
      formStatus.textContent = 'Opening your default email client...';
    });
  }

  /* ------------------------------------------------------------------------
     Single-View Section Switching (No Vertical Scroll Between Tabs)
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll('main > .section'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const validIds = new Set(sections.map((s) => s.id));

  function showSection(rawId, pushHash = true) {
    const cleanId = rawId === 'top' || !validIds.has(rawId) ? 'about' : rawId;

    sections.forEach((section) => {
      const active = section.id === cleanId;
      section.classList.toggle('is-active', active);
      if (active) {
        section.querySelectorAll('.reveal').forEach((el) => {
          el.classList.add('is-visible');
        });
      }
    });

    navLinks.forEach((link) => {
      const target = (link.getAttribute('href') || '').replace('#', '');
      const active = target === cleanId;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (pushHash && window.location.hash !== `#${cleanId}`) {
      history.pushState(null, '', `#${cleanId}`);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href') || '';
      if (href === '#main-content') return;
      const targetId = href.slice(1);
      if (targetId === 'top' || validIds.has(targetId)) {
        e.preventDefault();
        showSection(targetId, true);
        closeNav();
      }
    });
  });

  window.addEventListener('hashchange', () => {
    const targetId = window.location.hash.slice(1);
    showSection(targetId, false);
  });

  const initialSection = window.location.hash.slice(1) || 'about';
  showSection(initialSection, false);

  /* ------------------------------------------------------------------------
     Dynamic Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
