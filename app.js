// ABTALKS FUTURISTIC 60-DAY CHALLENGE ENGINE

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. HERO 60-DAY CONSTELLATION CANVAS ENGINE
  initHeroConstellation();

  // 2. PSYCHOLOGICAL COMPRESSION SLIDER ENGINE
  initCompressionSlider();

  // 3. PROOF WALL 60-MODULE GRID GENERATOR
  initProofWall();
});

// ----------------------------------------------------
// 1. HERO 60-DAY CONSTELLATION CANVAS GRAPHICS
// ----------------------------------------------------
function initHeroConstellation() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let nodes = [];
  const TOTAL_NODES = 60;

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
    generateNodes();
  }

  function generateNodes() {
    nodes = [];
    // Generate a beautiful organic graph path across the hero background
    for (let i = 0; i < TOTAL_NODES; i++) {
      const progress = i / (TOTAL_NODES - 1);
      const angle = progress * Math.PI * 4;
      const radius = Math.min(width, height) * (0.15 + progress * 0.35);
      
      const cx = width / 2 + Math.cos(angle) * (radius * 0.8);
      const cy = height / 2 + Math.sin(angle) * (radius * 0.5) + (progress - 0.5) * 120;

      nodes.push({
        id: i + 1,
        x: cx,
        y: cy,
        baseX: cx,
        baseY: cy,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        isCompleted: i === 0, // Day 01 active
        isActive: i === 0,
        pulseAngle: Math.random() * Math.PI * 2
      });
    }
  }

  window.addEventListener('resize', resize);
  resize();

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting thin lines
    ctx.beginPath();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';

    for (let i = 0; i < nodes.length - 1; i++) {
      const n1 = nodes[i];
      const n2 = nodes[i + 1];

      if (i === 0) {
        ctx.strokeStyle = 'rgba(0, 255, 135, 0.4)';
      } else {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      }

      ctx.moveTo(n1.x, n1.y);
      ctx.lineTo(n2.x, n2.y);
      ctx.stroke();
    }

    // Draw each node
    nodes.forEach((node) => {
      // Subtle float movement
      node.x += node.vx;
      node.y += node.vy;

      if (Math.abs(node.x - node.baseX) > 15) node.vx *= -1;
      if (Math.abs(node.y - node.baseY) > 15) node.vy *= -1;

      ctx.beginPath();
      if (node.isActive) {
        // Active glowing Day 01 Node
        node.pulseAngle += 0.04;
        const pulseR = 8 + Math.sin(node.pulseAngle) * 3;

        // Outer glow
        const grad = ctx.createRadialGradient(node.x, node.y, 2, node.x, node.y, 24);
        grad.addColorStop(0, 'rgba(0, 255, 135, 0.8)');
        grad.addColorStop(1, 'rgba(0, 255, 135, 0)');

        ctx.fillStyle = grad;
        ctx.arc(node.x, node.y, 24, 0, Math.PI * 2);
        ctx.fill();

        // Inner solid core
        ctx.beginPath();
        ctx.fillStyle = '#00FF87';
        ctx.arc(node.x, node.y, pulseR, 0, Math.PI * 2);
        ctx.fill();

      } else {
        // Dim future nodes
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    requestAnimationFrame(draw);
  }

  draw();
}

// ----------------------------------------------------
// 2. PSYCHOLOGICAL COMPRESSION SLIDER ENGINE
// ----------------------------------------------------
function initCompressionSlider() {
  const slider = document.getElementById('compressionSlider');
  const valDisplay = document.getElementById('compressionVal');
  const msgDisplay = document.getElementById('compressionMsg');

  if (!slider || !valDisplay) return;

  slider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    
    if (val === 1) {
      valDisplay.textContent = '1 DAY';
      valDisplay.style.color = '#00FF87';
      valDisplay.style.textShadow = '0 0 35px rgba(0, 255, 135, 0.6)';
      msgDisplay.classList.add('visible');
    } else if (val <= 10) {
      valDisplay.textContent = `${val} DAYS`;
      valDisplay.style.color = '#8B5CF6';
      valDisplay.style.textShadow = '0 0 25px rgba(139, 92, 246, 0.4)';
      msgDisplay.classList.remove('visible');
    } else {
      valDisplay.textContent = `${val} DAYS`;
      valDisplay.style.color = '#F3F4F6';
      valDisplay.style.textShadow = 'none';
      msgDisplay.classList.remove('visible');
    }
  });
}

// ----------------------------------------------------
// 3. MILESTONE MAP SELECTION LOGIC
// ----------------------------------------------------
const milestoneData = {
  1: {
    day: 'DAY 01',
    title: '01 — THE FIRST COMMIT',
    desc: 'Break the inertia. Build a simple GitHub Profile Analyzer using public REST APIs and deploy your first live link.',
    reward: 'REWARD: DAY 01 NODE PERMANENTLY LIT'
  },
  7: {
    day: 'DAY 07',
    title: '07 — FIRST MOMENTUM 🔥',
    desc: 'One full week of continuous code. You have built 7 distinct mini-tools, master basic Git workflows, and overcome initial doubt.',
    reward: 'REWARD: UNLOCK MOMENTUM BADGE'
  },
  15: {
    day: 'DAY 15',
    title: '15 — THE BUILDER HABIT',
    desc: 'Coding is no longer an exertion—it is a daily ritual. You build REST API backends and connect database stores effortless.',
    reward: 'REWARD: UNLOCK DEVELOPER DNA METRICS'
  },
  30: {
    day: 'DAY 30',
    title: '30 — HALFWAY MILESTONE',
    desc: '30 projects completed. Your GitHub contribution graph is solid green. You possess more proof than 90% of college peers.',
    reward: 'REWARD: UNLOCK PORTFOLIO HIGHLIGHT'
  },
  45: {
    day: 'DAY 45',
    title: '45 — THE SHIPPER',
    desc: 'Deploying full stack applications with auth, state management, and public URLs is second nature. You ship without fear.',
    reward: 'REWARD: UNLOCK INTERVIEW STORY CARDS'
  },
  60: {
    day: 'DAY 60',
    title: '60 — BUILT DIFFERENT 🚀',
    desc: '60 Days of proven evidence. 60 verified builds. You enter interviews not with promises, but with a living portfolio of work.',
    reward: 'REWARD: COMPLETE PROOF CERTIFICATE'
  }
};

function selectMilestone(dayNum) {
  const chips = document.querySelectorAll('.milestone-chip');
  chips.forEach(chip => chip.classList.remove('active'));

  event.target.classList.add('active');

  const data = milestoneData[dayNum] || milestoneData[1];
  const card = document.getElementById('milestoneCard');

  card.style.opacity = '0';
  card.style.transform = 'translateY(10px)';

  setTimeout(() => {
    document.querySelector('.milestone-day').textContent = data.day;
    document.getElementById('milestoneTitle').textContent = data.title;
    document.getElementById('milestoneDesc').textContent = data.desc;
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 150);
}

// ----------------------------------------------------
// 4. PROOF WALL 60-MODULE GRID GENERATOR
// ----------------------------------------------------
const sampleBuilds = [
  'GitHub Profile Analyzer',
  'JSON Schema Validator CLI',
  'JWT Auth Middleware',
  'Markdown Live Previewer',
  'Redis In-Memory Cache Sim',
  'Webhook Trigger Listener',
  'Debounced Search Component',
  'Git Commit Hook Formatter',
  'S3 Presigned Upload API',
  'Rate Limiter Middleware',
  'Docker Compose Env Generator',
  'REST API Performance Benchmark'
];

function initProofWall() {
  const grid = document.getElementById('proofGrid');
  if (!grid) return;

  grid.innerHTML = '';

  for (let i = 1; i <= 60; i++) {
    const mod = document.createElement('div');
    mod.className = 'proof-module';

    if (i <= 12) {
      mod.classList.add('completed');
      mod.innerHTML = `${i < 10 ? '0' + i : i} ✓`;
      mod.onclick = () => openProofModal(i);
    } else if (i === 13) {
      mod.classList.add('active-day');
      mod.innerHTML = `${i}`;
      mod.onclick = () => openDay01Terminal();
    } else {
      mod.innerHTML = `${i < 10 ? '0' + i : i}`;
    }

    grid.appendChild(mod);
  }
}

function openProofModal(dayNum) {
  const modal = document.getElementById('proofModal');
  const title = sampleBuilds[dayNum - 1] || `Day ${dayNum} Developer Build`;
  
  document.getElementById('pmDay').textContent = `DAY ${dayNum < 10 ? '0' + dayNum : dayNum}`;
  document.getElementById('pmTitle').textContent = title;
  document.getElementById('pmRepo').textContent = `github.com/student/day${dayNum}-${title.toLowerCase().replace(/ /g, '-')}`;
  
  modal.classList.add('active');
}

function closeProofModal() {
  document.getElementById('proofModal').classList.remove('active');
}

// ----------------------------------------------------
// 5. DAY-01 vs DAY-60 TRANSFORMATION TOGGLE
// ----------------------------------------------------
function toggleTransformTab(tab) {
  const btn01 = document.getElementById('tabDay01');
  const btn60 = document.getElementById('tabDay60');
  const content01 = document.getElementById('transformContentDay01');
  const content60 = document.getElementById('transformContentDay60');

  if (tab === '01') {
    btn01.classList.add('active');
    btn60.classList.remove('active');
    content01.style.display = 'block';
    content60.style.display = 'none';
  } else {
    btn60.classList.add('active');
    btn01.classList.remove('active');
    content60.style.display = 'block';
    content01.style.display = 'none';
  }
}

// ----------------------------------------------------
// 6. DAY 01 TERMINAL SIMULATOR MODAL
// ----------------------------------------------------
function openDay01Terminal() {
  const modal = document.getElementById('terminalModal');
  modal.classList.add('active');
}

function closeDay01Terminal() {
  document.getElementById('terminalModal').classList.remove('active');
}

function simulateDay01Build() {
  const area = document.getElementById('terminalActionArea');
  const body = document.getElementById('terminalBody');

  area.innerHTML = '<p style="color: var(--color-lime);">> Running build pipeline...</p>';

  const logs = [
    '> Fetching GitHub API metrics for public repos...',
    '> Parsing commit history & top language distributions...',
    '> [OK] Built Profile Analyzer component in 28ms.',
    '> [OK] Git commit created: "feat: day 01 profile analyzer"',
    '> [OK] Deployed live preview link!',
    '🎉 DAY 01 MISSION ACCOMPLISHED! Your first node is glowing green!'
  ];

  let delay = 300;
  logs.forEach((log, index) => {
    setTimeout(() => {
      const p = document.createElement('p');
      if (index === logs.length - 1) {
        p.style.color = '#00FF87';
        p.style.fontWeight = 'bold';
        p.style.marginTop = '12px';
      } else {
        p.style.color = '#CBD5E1';
      }
      p.textContent = log;
      body.appendChild(p);
      body.scrollTop = body.scrollHeight;
    }, delay);
    delay += 500;
  });

  setTimeout(() => {
    area.innerHTML = `
      <button class="btn-primary" style="padding: 10px 16px; font-size: 0.8rem; background: var(--color-lime); color: #040906;" onclick="closeDay01Terminal()">
        ✓ DAY 01 COMPLETED! RETURN TO DASHBOARD
      </button>
    `;
  }, delay + 200);
}
