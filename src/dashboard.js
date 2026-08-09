/* ==========================================================================
   MISSION CONTROL DASHBOARD JAVASCRIPT ENGINE (VANILLA ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Data Definitions
  const studentData = {
    name: "ALOK",
    currentDay: 12,
    totalDays: 60,
    streak: 11,
    standingRank: 184,
    totalBuilders: 4231,
    milestoneDay: 15,
    milestoneTitle: "BUILDER",
    proofBuilds: 12,
    proofCommits: 11,
    proofPosts: 10,
    proofProjects: 7
  };

  const skillProgress = [
    { skill: "DSA", progress: 72 },
    { skill: "Problem Solving", progress: 64 },
    { skill: "Core CS", progress: 48 },
    { skill: "Aptitude", progress: 81 },
    { skill: "Communication", progress: 55 },
    { skill: "Projects", progress: 70 }
  ];

  // 2. Data-Driven Calculations
  const completionPct = Math.round((studentData.currentDay / studentData.totalDays) * 100);
  const milestoneDistance = studentData.milestoneDay - studentData.currentDay;
  
  const sortedSkills = [...skillProgress].sort((a, b) => b.progress - a.progress);
  const strongestSkill = sortedSkills[0];
  const focusSkill = sortedSkills[sortedSkills.length - 1];
  const overallSkillPct = Math.round(
    skillProgress.reduce((sum, s) => sum + s.progress, 0) / skillProgress.length
  );

  // 3. Update DOM Challenge & Milestone Elements
  const dayCounter = document.getElementById('day-counter');
  const totalDaysCounter = document.getElementById('total-days-counter');
  const progressFill = document.getElementById('progress-fill');
  const progressPctLabel = document.getElementById('progress-pct-label');
  const streakCounter = document.getElementById('streak-counter');
  const milestoneChipTxt = document.getElementById('milestone-chip-txt');
  const milestoneTitle = document.getElementById('milestone-title');
  const milestoneDesc = document.getElementById('milestone-desc');

  if (dayCounter) dayCounter.textContent = studentData.currentDay;
  if (totalDaysCounter) totalDaysCounter.textContent = studentData.totalDays;
  if (streakCounter) streakCounter.textContent = studentData.streak;

  setTimeout(() => {
    if (progressFill) progressFill.style.width = `${completionPct}%`;
    if (progressPctLabel) progressPctLabel.textContent = `${completionPct}% JOURNEY COMPLETE`;
  }, 200);

  if (milestoneChipTxt) {
    milestoneChipTxt.textContent = `NEXT MILESTONE — DAY ${studentData.milestoneDay}`;
  }

  if (milestoneTitle) {
    milestoneTitle.textContent = `DAY ${studentData.milestoneDay} — ${studentData.milestoneTitle}`;
  }

  if (milestoneDesc) {
    if (milestoneDistance > 0) {
      milestoneDesc.textContent = `You are ${milestoneDistance} day${milestoneDistance > 1 ? 's' : ''} away from builder status.`;
    } else {
      milestoneDesc.textContent = `Milestone achieved! You have reached builder status.`;
    }
  }

  // 4. Update Radar Text & Render Native SVG Radar Chart
  const radarDayLbl = document.getElementById('radar-day-lbl');
  const radarOverallPct = document.getElementById('radar-overall-pct');
  const radarStrongestTxt = document.getElementById('radar-strongest-txt');
  const radarFocusTxt = document.getElementById('radar-focus-txt');

  if (radarDayLbl) radarDayLbl.textContent = studentData.currentDay;
  if (radarOverallPct) radarOverallPct.textContent = `${overallSkillPct}%`;
  if (radarStrongestTxt) radarStrongestTxt.textContent = `${strongestSkill.skill} · ${strongestSkill.progress}%`;
  if (radarFocusTxt) radarFocusTxt.textContent = `${focusSkill.skill} · ${focusSkill.progress}%`;

  renderSkillRadarChart(skillProgress, 'skill-radar-container');

  // 5. Animate Proof Inventory Numbers
  const animateVal = (id, endVal) => {
    const el = document.getElementById(id);
    if (!el) return;
    let curr = 0;
    const step = Math.max(1, Math.ceil(endVal / 15));
    const timer = setInterval(() => {
      curr += step;
      if (curr >= endVal) {
        curr = endVal;
        clearInterval(timer);
      }
      el.textContent = curr;
    }, 40);
  };

  setTimeout(() => {
    animateVal('proof-builds', studentData.proofBuilds);
    animateVal('proof-commits', studentData.proofCommits);
    animateVal('proof-posts', studentData.proofPosts);
    animateVal('proof-projects', studentData.proofProjects);
  }, 300);

  // 6. Animate Standing Progress Bars
  const standingFills = document.querySelectorAll('.db-sb-fill');
  setTimeout(() => {
    standingFills.forEach(fill => {
      const target = fill.getAttribute('data-target');
      if (target) fill.style.width = target + '%';
    });
  }, 400);

  // 7. Spotlight Card Interaction Engine
  initSpotlightCards();

  // 8. Render 60-Day Constellation Canvas
  initJourneyConstellation(studentData.currentDay);
});

/* --------------------------------------------------------------------------
   NATIVE SVG RADAR CHART RENDERER (NO THIRD-PARTY LIBRARIES)
   -------------------------------------------------------------------------- */
function renderSkillRadarChart(skills, containerId) {
  const container = document.getElementById(containerId);
  if (!container || skills.length === 0) return;

  const width = 320;
  const height = 290;
  const cx = width / 2;
  const cy = height / 2 - 5;
  const radius = 95;
  const total = skills.length;

  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
  let svg = `<svg width="100%" height="100%" viewBox="0 0 ${width} ${height}" class="radar-svg" style="overflow: visible;">`;

  // Draw Grid Polygons
  levels.forEach(level => {
    let points = [];
    for (let i = 0; i < total; i++) {
      const angle = (i * 2 * Math.PI / total) - (Math.PI / 2);
      const x = cx + radius * level * Math.cos(angle);
      const y = cy + radius * level * Math.sin(angle);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    svg += `<polygon points="${points.join(' ')}" fill="none" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />`;
  });

  // Draw Axes and Labels
  for (let i = 0; i < total; i++) {
    const angle = (i * 2 * Math.PI / total) - (Math.PI / 2);
    const ax = cx + radius * Math.cos(angle);
    const ay = cy + radius * Math.sin(angle);

    svg += `<line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />`;

    const labelRadius = radius + 22;
    const lx = cx + labelRadius * Math.cos(angle);
    const ly = cy + labelRadius * Math.sin(angle);
    const anchor = Math.abs(Math.cos(angle)) < 0.1 ? 'middle' : (Math.cos(angle) > 0 ? 'start' : 'end');

    svg += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" fill="#9CA3AF" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="600" text-anchor="${anchor}">${skills[i].skill}</text>`;
  }

  // Draw Skill Data Polygon
  let dataPoints = [];
  skills.forEach((s, i) => {
    const angle = (i * 2 * Math.PI / total) - (Math.PI / 2);
    const r = (s.progress / 100) * radius;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    dataPoints.push({ x, y, val: s.progress });
  });

  const polyString = dataPoints.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  // Filled Polygon Area with Neon Glow
  svg += `<polygon points="${polyString}" fill="rgba(163, 230, 53, 0.18)" stroke="#A3E635" stroke-width="2.5" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px rgba(163, 230, 53, 0.5));" />`;

  // Vertices Dots
  dataPoints.forEach(p => {
    svg += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#A3E635" stroke="#09090B" stroke-width="1.5" />`;
  });

  svg += `</svg>`;
  container.innerHTML = svg;
}

/* --------------------------------------------------------------------------
   SPOTLIGHT CARDS MOUSE & TOUCH TRACKER
   -------------------------------------------------------------------------- */
function initSpotlightCards() {
  const spotlightCards = document.querySelectorAll('.spotlight-card');

  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        const rect = card.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        const y = e.touches[0].clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      }
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mouse-x', `50%`);
      card.style.setProperty('--mouse-y', `50%`);
    });
  });
}

/* --------------------------------------------------------------------------
   60-DAY JOURNEY CONSTELLATION CANVAS
   -------------------------------------------------------------------------- */
function initJourneyConstellation(currentDay) {
  const journeyCanvas = document.getElementById('journey-canvas');
  if (!journeyCanvas) return;

  const ctx = journeyCanvas.getContext('2d');
  let w = journeyCanvas.width = journeyCanvas.offsetWidth || 500;
  let h = journeyCanvas.height = journeyCanvas.offsetHeight || 140;

  window.addEventListener('resize', () => {
    if (!journeyCanvas) return;
    w = journeyCanvas.width = journeyCanvas.offsetWidth;
    h = journeyCanvas.height = journeyCanvas.offsetHeight;
    drawConstellation();
  });

  const drawConstellation = () => {
    ctx.clearRect(0, 0, w, h);

    const nodes = [
      { day: 1, x: 0.08, y: 0.65, label: "START" },
      { day: 7, x: 0.24, y: 0.35, label: "MOMENTUM" },
      { day: 12, x: 0.40, y: 0.55, label: "DAY 12", current: true },
      { day: 15, x: 0.56, y: 0.30, label: "BUILDER" },
      { day: 30, x: 0.72, y: 0.60, label: "HALFWAY" },
      { day: 60, x: 0.92, y: 0.25, label: "COMPLETE" }
    ];

    // Background connection line
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 2;
    nodes.forEach((n, idx) => {
      const nx = n.x * w;
      const ny = n.y * h;
      if (idx === 0) ctx.moveTo(nx, ny);
      else ctx.lineTo(nx, ny);
    });
    ctx.stroke();

    // Active connection line up to Day 12
    ctx.beginPath();
    ctx.strokeStyle = '#a3e635';
    ctx.lineWidth = 3;
    const activeNodes = nodes.filter(n => n.day <= currentDay);
    activeNodes.forEach((n, idx) => {
      const nx = n.x * w;
      const ny = n.y * h;
      if (idx === 0) ctx.moveTo(nx, ny);
      else ctx.lineTo(nx, ny);
    });
    ctx.stroke();

    // Draw node dots
    nodes.forEach(n => {
      const nx = n.x * w;
      const ny = n.y * h;
      const isActive = n.day <= currentDay;

      ctx.beginPath();
      ctx.arc(nx, ny, n.current ? 8 : (isActive ? 6 : 4.5), 0, Math.PI * 2);

      if (n.current) {
        ctx.fillStyle = '#a3e635';
        ctx.shadowColor = '#a3e635';
        ctx.shadowBlur = 14;
      } else if (isActive) {
        ctx.fillStyle = '#a3e635';
        ctx.shadowBlur = 0;
      } else {
        ctx.fillStyle = '#4b5563';
        ctx.shadowBlur = 0;
      }
      ctx.fill();

      // Label text
      ctx.fillStyle = n.current ? '#a3e635' : (isActive ? '#f3f4f6' : '#6b7280');
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillText(`D${n.day}`, nx - 10, ny + 18);
    });
  };

  drawConstellation();
}
