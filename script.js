/* ==========================================================================
   ADITYA SEMWAL PORTFOLIO - CLIENT-SIDE INTERACTIVITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Typing Effect
  initTypewriter();

  // 2. Initialize Theme Toggle
  initThemeToggle();

  // 3. Initialize Mobile Navigation
  initMobileNav();

  // 4. Initialize Active Navigation on Scroll
  initScrollSpy();

  // 5. Initialize Project Filtering
  initProjectFilter();

  // 6. Initialize Copy to Clipboard
  initCopyButtons();

  // 7. Initialize Contact Form
  initContactForm();

  // 8. Interactive Polish (Progress Bar, Card Spotlight, Scroll Reveal, Counters, Mini-Lab)
  initScrollProgress();
  initCardSpotlight();
  initScrollReveal();
  initStatCounters();
  initVibeGuardMiniLab();
});

/* --------------------------------------------------------------------------
   1. Dynamic Typewriter Animation
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const typewriterElem = document.getElementById('typewriter');
  if (!typewriterElem) return;

  const roles = [
    'Software Engineer',
    'Java & Spring Boot Developer',
    'Node.js Backend Engineer',
    'Distributed Systems Builder',
    'REST API & Cloud Architect'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 90;
  const deletingSpeed = 45;
  const pauseEnd = 1600;
  const pauseStart = 400;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typewriterElem.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typewriterElem.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = pauseEnd;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = pauseStart;
    }

    setTimeout(type, delay);
  }

  type();
}

/* --------------------------------------------------------------------------
   2. Dark / Light Theme Toggle
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Retrieve saved theme or default to comfortable warm light mode
  const savedTheme = localStorage.getItem('aditya_portfolio_theme_v2') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('aditya_portfolio_theme_v2', newTheme);
  });
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (!mobileToggle || !navLinks) return;

  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close menu when clicking on any nav link
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

/* --------------------------------------------------------------------------
   4. Scroll Spy (Highlight Active Nav Link)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Project Category Filtering
   -------------------------------------------------------------------------- */
function initProjectFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Copy to Clipboard with Toast Notification
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied "${textToCopy}" to clipboard!`);
      }).catch(err => {
        console.error('Clipboard copy failed:', err);
      });
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }
}

/* --------------------------------------------------------------------------
   7. Contact Form Handler (Opens Mail Client with Prefilled Details)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    const recipient = 'adityasemwal04@gmail.com';
    const emailSubject = encodeURIComponent(subject || `Message from ${name}`);
    const emailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailtoUrl = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
    window.location.href = mailtoUrl;
  });
}

/* --------------------------------------------------------------------------
   8. Top Scroll Progress Bar
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   9. Cursor-Tracking Spotlight Glow on Cards
   -------------------------------------------------------------------------- */
function initCardSpotlight() {
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

/* --------------------------------------------------------------------------
   10. Scroll-Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.project-card, .skill-card, .timeline-item, .education-card, .mini-lab');
  if (!('IntersectionObserver' in window)) return;

  items.forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   11. Animated Stat Counters
   -------------------------------------------------------------------------- */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute('data-count')) || 0;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 18));
      const timer = setInterval(() => {
        current = Math.min(target, current + step);
        el.textContent = String(current);
        if (current >= target) clearInterval(timer);
      }, 45);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   12. Interactive Client-Side VibeGuard Mini-Scan Preview
   -------------------------------------------------------------------------- */
function initVibeGuardMiniLab() {
  const input = document.getElementById('miniCode');
  const scanBtn = document.getElementById('miniScanBtn');
  const resetBtn = document.getElementById('miniResetBtn');
  const output = document.getElementById('miniOutput');
  if (!input || !scanBtn || !resetBtn || !output) return;

  const rules = [
    { sev: 'CRITICAL', pts: 25, label: 'Supabase service_role key exposed to browser', re: /\b(NEXT_PUBLIC|VITE|REACT_APP)_[A-Z0-9_]*SERVICE_ROLE/ },
    { sev: 'CRITICAL', pts: 25, label: 'Hardcoded API secret key pattern', re: /\b(sk-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{20,}|ghp_[A-Za-z0-9]{20,})\b/ },
    { sev: 'HIGH', pts: 15, label: 'SQL template string interpolation risk', re: /`[^`]*\b(SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{/i },
    { sev: 'HIGH', pts: 12, label: 'Wildcard / open CORS configuration', re: /cors\(\s*\)|Access-Control-Allow-Origin['"]?\s*[:=,]\s*['"]\*['"]/ },
    { sev: 'HIGH', pts: 12, label: 'Potential XSS sink (innerHTML / dangerouslySetInnerHTML)', re: /(dangerouslySetInnerHTML|\.innerHTML\s*=)/ }, // vibeguard-ignore
  ];

  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function runScan() {
    const text = input.value || '';
    const hits = rules.filter(r => r.re.test(text));
    const penalty = hits.reduce((sum, h) => sum + h.pts, 0);
    const score = Math.max(0, 100 - penalty);
    const cls = score < 60 ? 'mini-score-bad' : (score < 85 ? 'mini-score-mid' : 'mini-score-good');

    clearEl(output);
    const header = document.createElement('div');
    const scoreSpan = document.createElement('span');
    scoreSpan.className = cls;
    scoreSpan.textContent = `Score: ${score} / 100`;
    header.appendChild(scoreSpan);
    header.appendChild(document.createTextNode(`  (${hits.length} finding${hits.length === 1 ? '' : 's'})`));
    output.appendChild(header);

    if (!hits.length) {
      const ok = document.createElement('div');
      ok.className = 'mini-hit';
      ok.textContent = 'Clean baseline! No risky patterns detected in this snippet.';
      output.appendChild(ok);
      return;
    }

    hits.forEach(h => {
      const row = document.createElement('div');
      row.className = 'mini-hit';
      row.textContent = `[${h.sev}] ${h.label}`;
      output.appendChild(row);
    });
  }

  scanBtn.addEventListener('click', runScan);
  resetBtn.addEventListener('click', () => {
    input.value = 'import express from "express";\nconst app = express();\napp.use(rateLimit());\napp.get("/health", (req, res) => res.json({ ok: true }));';
    runScan();
  });
}
