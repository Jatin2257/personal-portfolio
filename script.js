/* ================================================================
   Jatin Ahir Portfolio — Script.js
   "JatinOS — Dark Terminal Universe"
================================================================ */

/* ========================
   1. READING PROGRESS
======================== */
(function initProgress() {
  const bar = document.getElementById('reading-progress');
  window.addEventListener('scroll', () => {
    const total = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / total * 100) + '%';
  });
})();

/* ========================
   2. CUSTOM CURSOR
======================== */
(function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let ringX = 0, ringY = 0;
  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Ring lags slightly behind dot
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state on interactive elements
  const interactives = 'a, button, .stab, .hex-cell, .bento-card, .project-item, .edu-mini, .gitlog-item';
  document.querySelectorAll(interactives).forEach(el => {
    el.addEventListener('mouseenter', () => { dot.classList.add('hovered'); ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { dot.classList.remove('hovered'); ring.classList.remove('hovered'); });
  });
})();

/* ========================
   3. CANVAS BACKGROUND (Grid + Particles)
======================== */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Grid dots
  const SPACING = 40;

  // Mouse position for interactive glow
  let mx = -9999, my = -9999;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function drawGrid() {
    for (let x = 0; x < W; x += SPACING) {
      for (let y = 0; y < H; y += SPACING) {
        const dx = x - mx;
        const dy = y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const max = 150;

        if (dist < max) {
          const alpha = (1 - dist / max) * 0.6;
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 245, 212, ${alpha})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, 0.8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.07)';
          ctx.fill();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawGrid();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ========================
   4. TERMINAL HERO ANIMATION
======================== */
(function initTerminal() {
  const body = document.getElementById('terminal-body');
  if (!body) return;

  const lines = [
    { type: 'prompt', cmd: 'whoami' },
    { type: 'output', text: '<span class="t-name">Jatin Ahir</span>' },
    { type: 'blank' },
    { type: 'prompt', cmd: 'cat role.md' },
    { type: 'output', text: '<span class="t-role">Java Backend Developer &amp; Microservices Architect</span>' },
    { type: 'blank' },
    { type: 'prompt', cmd: 'cat tagline.txt' },
    { type: 'output', text: '<span class="t-highlight">Building scalable systems that don\'t just run — they think.</span>' },
    { type: 'blank' },
    { type: 'prompt', cmd: 'cat stack.json | head -4' },
    { type: 'output', text: '{ "primary": "Java + Spring Boot",' },
    { type: 'output', text: '  "infra": "Docker + K8s + AWS",' },
    { type: 'output', text: '  "msg": "Kafka + Redis",' },
    { type: 'output', text: '  "ai": "Gemini API + Langchain4j" }' },
    { type: 'blank' },
    { type: 'prompt-cursor' },
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let inTyping = false;

  function createLine(type, content = '') {
    const div = document.createElement('div');
    div.className = 't-line';

    if (type === 'blank') {
      div.className = 't-line t-blank';
    } else if (type === 'prompt' || type === 'prompt-cursor') {
      div.className = 't-line t-prompt';
      div.innerHTML = `<span class="t-cmd-prefix">jatin@portfolio:~$ </span><span class="t-cmd-text"></span>`;
    } else if (type === 'output') {
      div.className = 't-line t-output';
      div.innerHTML = content;
    }

    body.appendChild(div);
    return div;
  }

  function typeNextLine() {
    if (lineIndex >= lines.length) return;

    const curr = lines[lineIndex];

    if (curr.type === 'blank') {
      createLine('blank');
      lineIndex++;
      setTimeout(typeNextLine, 80);
      return;
    }

    if (curr.type === 'output') {
      createLine('output', curr.text);
      lineIndex++;
      setTimeout(typeNextLine, 120);
      return;
    }

    if (curr.type === 'prompt-cursor') {
      const div = createLine('prompt-cursor');
      const cursor = document.createElement('span');
      cursor.className = 't-cursor';
      div.appendChild(cursor);
      return;
    }

    // Typing a command
    if (!inTyping) {
      createLine('prompt');
      inTyping = true;
      charIndex = 0;
    }

    const promptLine = body.lastElementChild;
    const textSpan = promptLine.querySelector('.t-cmd-text');

    if (charIndex < curr.cmd.length) {
      textSpan.textContent += curr.cmd[charIndex];
      charIndex++;
      setTimeout(typeNextLine, 70);
    } else {
      inTyping = false;
      lineIndex++;
      setTimeout(typeNextLine, 350);
    }
  }

  // Start after small delay
  setTimeout(typeNextLine, 600);
})();

/* ========================
   5. NAVBAR
======================== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  const allLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    activateLink();
    toggleBackTop();
  });

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    links.classList.toggle('open');
  });

  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      links.classList.remove('open');
    });
  });

  function activateLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    allLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
})();

/* ========================
   6. BACK TO TOP
======================== */
const backTop = document.getElementById('back-top');

function toggleBackTop() {
  backTop.classList.toggle('visible', window.scrollY > 400);
}

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ========================
   7. REVEAL ON SCROLL (Intersection Observer)
======================== */
(function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
})();

/* ========================
   8. ANIMATED COUNTERS
======================== */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  let done = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !done) {
        done = true;
        counters.forEach(el => {
          const target = parseInt(el.getAttribute('data-count'));
          let val = 0;
          const step = Math.ceil(target / 50);
          const timer = setInterval(() => {
            val = Math.min(val + step, target);
            el.textContent = val;
            if (val >= target) clearInterval(timer);
          }, 28);
        });
      }
    });
  }, { threshold: 0.4 });

  const statsSection = document.querySelector('.bento-stats');
  if (statsSection) observer.observe(statsSection);
})();

/* ========================
   9. SKILL BARS ANIMATION
======================== */
(function initSkillBars() {
  const fills = document.querySelectorAll('.sbar-fill');
  let animated = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        fills.forEach(fill => {
          fill.style.width = fill.getAttribute('data-w') + '%';
        });
      }
    });
  }, { threshold: 0.3 });

  const stackCard = document.querySelector('.bento-stack');
  if (stackCard) observer.observe(stackCard);
})();

/* ========================
   10. SKILLS TABS
======================== */
(function initSkillsTabs() {
  const tabs = document.querySelectorAll('.stab');
  const panels = document.querySelectorAll('.skills-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Add to clicked
      tab.classList.add('active');
      const panelId = 'panel-' + tab.getAttribute('data-tab');
      const panel = document.getElementById(panelId);
      if (panel) panel.classList.add('active');

      // Re-trigger pop-in animation
      if (panel) {
        const cells = panel.querySelectorAll('.hex-cell');
        cells.forEach((cell, i) => {
          cell.style.animation = 'none';
          cell.offsetHeight; // reflow
          cell.style.animation = `pop-in 0.4s ease ${i * 0.05}s both`;
        });
      }
    });
  });
})();

/* ========================
   11. MAGNETIC BUTTON EFFECT
======================== */
(function initMagnetic() {
  document.querySelectorAll('.mag-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.25;
      const dy = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.4,0,0.2,1)';
      setTimeout(() => btn.style.transition = '', 400);
    });
  });
})();

/* ========================
   12. FOOTER YEAR
======================== */
const fyear = document.getElementById('fyear');
if (fyear) fyear.textContent = new Date().getFullYear();

/* ========================
   13. PAGE FADE IN
======================== */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });
});
