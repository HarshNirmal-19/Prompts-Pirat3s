/* ==========================================================================
   ABTALKS — MISSION CONTROL DASHBOARD JS
   All interactive animations, canvas, counters, journey map
   ========================================================================== */

/* ── MOCK DATA ──────────────────────────────────────────────────── */
const STUDENT = {
  name: 'Alok',
  initials: 'AL',
  currentDay: 12,
  totalDays: 60,
  momentum: 11,
  completion: 20,        // percent
  builds: 12,
  commits: 11,
  posts: 10,
  projects: 7,
  standing: 184,
  totalStudents: 2431,
  standingDelta: 23,
  nextMilestoneDay: 15,
  nextMilestoneName: 'BUILDER STATUS',
};

const MILESTONES = [
  { day: 1,  label: 'START',    color: '#a3e635' },
  { day: 7,  label: 'MOMENTUM', color: '#f97316' },
  { day: 15, label: 'BUILDER',  color: '#a3e635' },
  { day: 30, label: 'HALFWAY',  color: '#8b5cf6' },
  { day: 45, label: 'SHIPPER',  color: '#a3e635' },
  { day: 60, label: 'COMPLETE', color: '#fbbf24' },
];

/* ── 1. AMBIENT PARTICLE CANVAS ─────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('db-particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    spawnParticles();
  }

  function spawnParticles() {
    particles = Array.from({ length: 38 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.3 + 0.05,
      color: Math.random() > 0.5 ? '#a3e635' : '#8b5cf6',
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;

      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* ── 2. PROGRESS BAR + COUNTER ANIMATIONS ──────────────────────── */
function animateProgress() {
  // Main progress bar → 20%
  const fill   = document.getElementById('progress-fill');
  const label  = document.getElementById('progress-pct-label');
  const streak = document.getElementById('streak-counter');

  setTimeout(() => {
    if (fill)  fill.style.width  = `${STUDENT.completion}%`;
    if (label) label.textContent = `${STUDENT.completion}% JOURNEY COMPLETE`;
  }, 400);

  // Streak count-up
  if (streak) {
    let val = 0;
    const target = STUDENT.momentum;
    const step = Math.ceil(target / 30);
    const interval = setInterval(() => {
      val = Math.min(val + step, target);
      streak.textContent = val;
      if (val >= target) clearInterval(interval);
    }, 40);
  }

  // Milestone bar → day 12 of 15
  const mFill = document.getElementById('milestone-fill');
  setTimeout(() => {
    if (mFill) mFill.style.width = `${(12 / 15) * 100}%`;
  }, 600);
}

/* ── 3. 60-DAY JOURNEY CONSTELLATION CANVAS ─────────────────────── */
function initJourneyCanvas() {
  const canvas = document.getElementById('journey-canvas');
  if (!canvas) return;
  const ctx    = canvas.getContext('2d');
  const infoEl = document.getElementById('milestone-info');

  let W, H;
  let pulseAngle = 0;
  let selectedMilestone = null;

  function resize() {
    W = canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
    H = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }

  const logW = () => canvas.offsetWidth;
  const logH = () => canvas.offsetHeight;

  function getNodeX(day) {
    const pct = (day - 1) / 59;
    const margin = 24;
    return margin + pct * (logW() - margin * 2);
  }

  function getNodeY(day) {
    // Sinusoidal wave to create constellation feel
    const pct = (day - 1) / 59;
    const midY = logH() * 0.5;
    return midY + Math.sin(pct * Math.PI * 2.5) * (logH() * 0.28);
  }

  function draw() {
    const lW = logW();
    const lH = logH();
    ctx.clearRect(0, 0, lW * window.devicePixelRatio, lH * window.devicePixelRatio);
    ctx.save();

    // ─ Draw connecting path ─
    ctx.beginPath();
    for (let d = 1; d <= 60; d++) {
      const x = getNodeX(d);
      const y = getNodeY(d);
      d === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // ─ Completed path (lime) ─
    ctx.beginPath();
    for (let d = 1; d <= STUDENT.currentDay; d++) {
      const x = getNodeX(d);
      const y = getNodeY(d);
      d === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#84cc16';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 6;
    ctx.shadowColor = '#a3e635';
    ctx.stroke();
    ctx.shadowBlur = 0;

    // ─ Draw all day nodes ─
    for (let d = 1; d <= 60; d++) {
      const x = getNodeX(d);
      const y = getNodeY(d);
      const isCurrent   = d === STUDENT.currentDay;
      const isCompleted = d < STUDENT.currentDay;
      const isMilestone = MILESTONES.find(m => m.day === d);

      if (isCurrent) {
        // Pulse ring
        const pulse = Math.abs(Math.sin(pulseAngle)) * 5 + 7;
        ctx.beginPath();
        ctx.arc(x, y, pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(163,230,53,0.12)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#a3e635';
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#a3e635';
        ctx.fill();
        ctx.shadowBlur = 0;

      } else if (isCompleted) {
        ctx.beginPath();
        ctx.arc(x, y, isMilestone ? 5 : 3, 0, Math.PI * 2);
        ctx.fillStyle = isMilestone ? (isMilestone.color || '#a3e635') : '#84cc16';
        ctx.shadowBlur = isMilestone ? 8 : 4;
        ctx.shadowColor = '#a3e635';
        ctx.fill();
        ctx.shadowBlur = 0;

      } else {
        ctx.beginPath();
        ctx.arc(x, y, isMilestone ? 4 : 2, 0, Math.PI * 2);
        ctx.strokeStyle = isMilestone ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Milestone label
      if (isMilestone) {
        ctx.font = `600 9px "JetBrains Mono", monospace`;
        ctx.fillStyle = isCompleted ? '#a3e635' : 'rgba(255,255,255,0.3)';
        ctx.textAlign = 'center';
        const labelY = y > lH * 0.55 ? y - 12 : y + 18;
        ctx.fillText(isMilestone.label, x, labelY);
      }
    }

    ctx.restore();
    pulseAngle += 0.06;
    requestAnimationFrame(draw);
  }

  // Tap/click interaction
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    for (const m of MILESTONES) {
      const nx = getNodeX(m.day);
      const ny = getNodeY(m.day);
      const dist = Math.hypot(mx - nx, my - ny);
      if (dist < 20) {
        selectedMilestone = m;
        if (infoEl) {
          document.getElementById('milestone-title').textContent = `DAY ${m.day} — ${m.label}`;
          const daysAway = m.day - STUDENT.currentDay;
          document.getElementById('milestone-desc').textContent =
            daysAway > 0
              ? `You are ${daysAway} day${daysAway !== 1 ? 's' : ''} away from ${m.label} status.`
              : `Milestone achieved! You unlocked ${m.label}.`;
        }
        break;
      }
    }
  });

  window.addEventListener('resize', () => { resize(); });
  resize();
  draw();
}

/* ── 4. PROOF INVENTORY NUMBER COUNT-UP ─────────────────────────── */
function initProofCounters() {
  const counters = document.querySelectorAll('.db-proof-val[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let val = 0;
        const step = Math.max(1, Math.ceil(target / 20));
        const interval = setInterval(() => {
          val = Math.min(val + step, target);
          el.textContent = val;
          if (val >= target) clearInterval(interval);
        }, 50);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ── 5. STANDING BARS ANIMATE ON SCROLL ─────────────────────────── */
function initStandingBars() {
  const fills = document.querySelectorAll('.db-sb-fill[data-target]');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        setTimeout(() => { el.style.width = `${target}%`; }, 200);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(f => observer.observe(f));
}

/* ── 6. SCROLL REVEAL ─────────────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach(el => observer.observe(el));
}

/* ── 7. GREETING TIME-OF-DAY ─────────────────────────────────────── */
function setGreeting() {
  const el   = document.querySelector('.db-greeting-name');
  if (!el) return;
  const hour = new Date().getHours();
  let greet  = 'GOOD MORNING';
  if (hour >= 12 && hour < 17) greet = 'GOOD AFTERNOON';
  else if (hour >= 17)         greet = 'GOOD EVENING';
  el.textContent = `${greet}, ${STUDENT.name.toUpperCase()}`;
}

/* ── INIT ────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setGreeting();
  initReveal();
  initParticles();
  animateProgress();
  initJourneyCanvas();
  initProofCounters();
  initStandingBars();
});
