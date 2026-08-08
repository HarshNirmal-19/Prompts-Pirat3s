import { createIcons, Clock, Code2, Hammer, GitBranch, Box, Share2, ShieldCheck, Terminal } from 'lucide';
import confetti from 'canvas-confetti';

// Initialize Lucide Icons
createIcons({
  icons: {
    Clock,
    Code2,
    Hammer,
    GitBranch,
    Box,
    Share2,
    ShieldCheck,
    Terminal
  }
});

/* ==========================================================================
   01. HERO CONSTELLATION CANVAS ANIMATION
   ========================================================================== */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-constellation-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  let nodes = [];
  const TOTAL_NODES = 60;
  let animId;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createNodes();
  }

  function createNodes() {
    nodes = [];
    // Generate a stylized constellation path across the screen
    for (let i = 0; i < TOTAL_NODES; i++) {
      const progress = i / TOTAL_NODES;
      const x = (width * 0.1) + (progress * width * 0.8) + (Math.sin(i * 0.5) * 30);
      const y = (height * 0.2) + (progress * height * 0.6) + (Math.cos(i * 0.8) * 40);
      
      nodes.push({
        id: i + 1,
        x,
        y,
        baseX: x,
        baseY: y,
        active: i === 0, // Day 01 is active!
        completed: i === 0,
        radius: i === 0 ? 6 : 2.5,
        angle: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.02
      });
    }
  }

  let lightPulsePos = 0;

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw thin connecting constellation lines
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length - 1; i++) {
      ctx.moveTo(nodes[i].x, nodes[i].y);
      ctx.lineTo(nodes[i + 1].x, nodes[i + 1].y);
    }
    ctx.stroke();

    // Draw active light beam pulse along nodes
    lightPulsePos = (lightPulsePos + 0.3) % nodes.length;
    const currIdx = Math.floor(lightPulsePos);
    const nextIdx = (currIdx + 1) % nodes.length;
    if (nodes[currIdx] && nodes[nextIdx]) {
      const interpX = nodes[currIdx].x + (nodes[nextIdx].x - nodes[currIdx].x) * (lightPulsePos - currIdx);
      const interpY = nodes[currIdx].y + (nodes[nextIdx].y - nodes[currIdx].y) * (lightPulsePos - currIdx);
      
      ctx.beginPath();
      ctx.arc(interpX, interpY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#a3e635';
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#a3e635';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Render each node point
    nodes.forEach((node, i) => {
      // Subtle float motion
      node.angle += node.speed;
      node.y = node.baseY + Math.sin(node.angle) * 4;

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

      if (i === 0) {
        // Day 01 glowing electric lime
        ctx.fillStyle = '#a3e635';
        ctx.shadowBlur = 16;
        ctx.shadowColor = '#a3e635';
        ctx.fill();
        ctx.shadowBlur = 0;
      } else if (i < 14) {
        // Completed days glow lime
        ctx.fillStyle = 'rgba(163, 230, 53, 0.6)';
        ctx.fill();
      } else {
        // Future days dim stroke
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

/* ==========================================================================
   02. MOBILE DRAWER NAVIGATION
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-menu-drawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('active');
  });

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('active');
    });
  });
}

/* ==========================================================================
   03. INTERACTION 01 — 60 -> 1 COMPRESSION SLIDER
   ========================================================================== */
function initCompressionSlider() {
  const counterEl = document.getElementById('compression-counter');
  const buttons = document.querySelectorAll('.compression-controls .step-btn');
  const revealHeadline = document.getElementById('compression-reveal-headline');

  const messages = {
    '60': {
      text: '60 DAYS',
      headline: 'SOUNDS LIKE A HUGE COMMITMENT.',
      class: 'text-gradient-purple'
    },
    '30': {
      text: '30 DAYS',
      headline: 'HALF A MONTH OF BUILDING.',
      class: 'text-gradient-purple'
    },
    '10': {
      text: '10 DAYS',
      headline: 'JUST A SHORT 10-DAY SPRINT.',
      class: 'text-gradient-lime'
    },
    '1': {
      text: '1 DAY',
      headline: 'YOU ONLY HAVE TO DO TODAY.',
      class: 'text-lime'
    }
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (messages[target]) {
        counterEl.textContent = messages[target].text;
        revealHeadline.textContent = messages[target].headline;
      }
    });
  });
}

/* ==========================================================================
   04. KINETIC TYPOGRAPHY SCROLL OBSERVER
   ========================================================================== */
function initKineticScroll() {
  const rows = document.querySelectorAll('.kinetic-word-row');
  const cards = document.querySelectorAll('.protocol-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.5 });

  rows.forEach(row => observer.observe(row));

  // Interactive Card Selection
  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });
}

/* ==========================================================================
   05. PROOF WALL 60 MODULES GENERATOR & POPOVER MODAL
   ========================================================================== */
const DAY_PROJECTS = {
  1: { title: "GitHub Profile Analyzer", code: "const user = await fetch('https://api.github.com/users/octocat');\nconsole.log('Repos:', user.public_repos);" },
  2: { title: "REST API Rate Limiter", code: "const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });" },
  3: { title: "JWT Auth Scaffold", code: "const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '24h' });" },
  4: { title: "Markdown Blog Engine", code: "const html = marked.parse('# Hello Day 04 Builder');" },
  5: { title: "CLI File Encrypter", code: "const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);" },
  6: { title: "Redis Cache Wrapper", code: "await redis.set('user:101', JSON.stringify(data), 'EX', 3600);" },
  7: { title: "API Gateway Router 🔥", code: "app.use('/v1/users', proxy('https://user-service.internal'));" },
  8: { title: "PostgreSQL Migration Tool", code: "await db.query('ALTER TABLE users ADD COLUMN bio TEXT');" },
  9: { title: "Cron Task Scheduler", code: "cron.schedule('0 0 * * *', () => backupDatabase());" },
  10: { title: "GraphQL Schema Builder", code: "const typeDefs = gql` type Query { hero: Developer } `;" },
  11: { title: "S3 Image Uploader", code: "const upload = await s3.upload({ Bucket: 'proof', Key: filename }).promise();" },
  12: { title: "WebSocket Live Dashboard", code: "ws.on('message', (msg) => broadcastToClients(msg));" },
  13: { title: "Docker Container Health Monitor", code: "const container = docker.getContainer(id); await container.inspect();" },
  14: { title: "SQL Query Profiler", code: "console.time('DB Query'); await db.select(); console.timeEnd('DB Query');" }
};

function initProofWall() {
  const grid = document.getElementById('proof-wall-grid');
  const popover = document.getElementById('proof-day-popover');
  const popoverDayTitle = document.getElementById('popover-day-title');
  const popoverProjectTitle = document.getElementById('popover-project-name');
  const popoverCode = document.getElementById('popover-code');
  const closeBtn = document.getElementById('close-popover');

  if (!grid) return;

  grid.innerHTML = '';

  for (let day = 1; day <= 60; day++) {
    const mod = document.createElement('div');
    mod.className = `proof-module ${day <= 14 ? 'completed' : ''}`;
    mod.textContent = day < 10 ? `0${day}` : `${day}`;
    mod.title = `Day ${day}`;

    mod.addEventListener('click', () => {
      const proj = DAY_PROJECTS[day] || {
        title: `Day ${day}: Advanced Project`,
        code: `// Day ${day} Proof Code\nconsole.log('Project Day ${day} Shipped!');`
      };

      popoverDayTitle.textContent = `DAY ${day < 10 ? '0' + day : day}`;
      popoverProjectTitle.textContent = proj.title;
      popoverCode.textContent = proj.code;

      popover.classList.remove('hidden');
    });

    grid.appendChild(mod);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      popover.classList.add('hidden');
    });
  }
}

/* ==========================================================================
   06. DEVELOPER DNA TRACK SWITCHER
   ========================================================================== */
function initDeveloperDNA() {
  const buttons = document.querySelectorAll('.track-btn');
  const fills = document.querySelectorAll('.bar-fill');
  const vals = document.querySelectorAll('.bar-header .mono-val');

  const tracks = {
    fullstack: [
      { name: '80%', width: '80%' },
      { name: '60%', width: '60%' },
      { name: '90%', width: '90%' },
      { name: '100%', width: '100%' },
      { name: '70%', width: '70%' }
    ],
    systems: [
      { name: '50%', width: '50%' },
      { name: '95%', width: '95%' },
      { name: '100%', width: '100%' },
      { name: '100%', width: '100%' },
      { name: '85%', width: '85%' }
    ]
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const trackKey = btn.dataset.track;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const data = tracks[trackKey];
      if (data) {
        fills.forEach((fill, idx) => {
          fill.style.width = data[idx].width;
        });
        vals.forEach((val, idx) => {
          val.textContent = data[idx].name;
        });
      }
    });
  });
}

/* ==========================================================================
   07. FINAL CTA HOVER BEAM EFFECT
   ========================================================================== */
function initFinalCtaBeam() {
  const btn = document.getElementById('final-cta-btn');
  const beam = document.getElementById('beam-line');

  if (!btn || !beam) return;

  btn.addEventListener('mouseenter', () => {
    beam.style.width = '100%';
  });

  btn.addEventListener('mouseleave', () => {
    beam.style.width = '0%';
  });
}

/* ==========================================================================
   08. INTERACTIVE DAY 01 MISSION CONTROL MODAL & SIMULATOR
   ========================================================================== */
function initMissionModal() {
  const modal = document.getElementById('mission-modal');
  const closeBtn = document.getElementById('close-modal');
  const openBtns = document.querySelectorAll('.btn-open-modal');
  const runCodeBtn = document.getElementById('btn-run-code');
  const textarea = document.getElementById('sandbox-input');
  const outputLog = document.getElementById('sandbox-output');
  const completeBtn = document.getElementById('btn-complete-day01');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.remove('hidden');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
  }

  // Code Demo Output Simulation
  if (runCodeBtn && textarea && outputLog) {
    runCodeBtn.addEventListener('click', () => {
      outputLog.textContent = "Running test output...";
      setTimeout(() => {
        outputLog.textContent = `[SUCCESS] Output: "Prashant has 18 public repos! 🚀"`;
      }, 500);
    });
  }

  // Complete Day 01 & Confetti Celebration
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      completeBtn.textContent = "DAY 01 PROOF UNLOCKED! 🔥";
      completeBtn.style.background = "#22c55e";

      setTimeout(() => {
        modal.classList.add('hidden');
        completeBtn.textContent = "SIMULATE COMMIT & UNLOCK DAY 01 →";
        completeBtn.style.background = "";
      }, 1800);
    });
  }
}

/* ==========================================================================
   DOM CONTENT LOADED INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeroCanvas();
  initMobileMenu();
  initCompressionSlider();
  initKineticScroll();
  initProofWall();
  initDeveloperDNA();
  initFinalCtaBeam();
  initMissionModal();
});
