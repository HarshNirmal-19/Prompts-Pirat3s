/* ==========================================================================
   ABTALKS — CHALLENGE DAY MISSION INTERACTION LOGIC
   ========================================================================== */

import confetti from 'canvas-confetti';

const STATE = {
  githubVerified: false,
  linkedinVerified: false,
  isCompleted: false,
  completedTargets: 6,
  totalTargets: 8,
};

/* ── 1. AMBIENT CANVAS ─────────────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('day-particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    spawnParticles();
  }

  function spawnParticles() {
    particles = Array.from({ length: 32 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.3 + 0.3,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      alpha: Math.random() * 0.3 + 0.05,
      color: Math.random() > 0.5 ? '#a3e635' : '#8b5cf6',
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;

      p.x += p.vx;
      p.y += p.vy;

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

/* ── 2. SCROLL REVEAL ─────────────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );

  els.forEach((el) => observer.observe(el));
}

/* ── 3. LOW ENERGY MODE COLLAPSIBLE ──────────────────────────────── */
function initLowEnergyToggle() {
  const toggle = document.getElementById('low-energy-toggle');
  const content = document.getElementById('low-energy-content');
  const chevron = document.getElementById('dle-chevron');

  if (!toggle || !content) return;

  toggle.addEventListener('click', () => {
    const isHidden = content.style.display === 'none';

    content.style.display = isHidden ? 'block' : 'none';
    toggle.setAttribute('aria-expanded', isHidden);

    if (chevron) {
      chevron.classList.toggle('open', isHidden);
    }
  });

  const minBtn = document.getElementById('start-minimum-btn');

  if (minBtn) {
    minBtn.addEventListener('click', () => {
      alert(
        'Minimum Mode Activated: Focus on building the core UI & GitHub push in ~30 minutes!'
      );
    });
  }
}

/* ── 4. TARGET CHECKLIST ─────────────────────────────────────────── */
function initChecklist() {
  const checklist = document.getElementById('target-checklist');
  const countLabel = document.getElementById('target-count');

  if (!checklist) return;

  const items = checklist.querySelectorAll('.dcl-item');

  items.forEach((item) => {
    const input = item.querySelector('.dcl-input');
    const customCb = item.querySelector('.dcl-custom-cb');

    if (!input) return;

    input.addEventListener('change', () => {
      item.classList.toggle('done', input.checked);

      if (customCb) {
        customCb.textContent = input.checked ? '✓' : '';
      }

      updateCount();
    });
  });

  function updateCount() {
    const doneCount =
      checklist.querySelectorAll('.dcl-item.done').length;

    STATE.completedTargets = doneCount;

    if (countLabel) {
      countLabel.textContent = `${doneCount} / ${STATE.totalTargets} DONE`;
    }
  }
}

/* ── 5. PROOF VERIFICATION SIMULATION ────────────────────────────── */
function initProofVerification() {
  const verifyGithubBtn = document.getElementById('verify-github-btn');
  const githubFeedback = document.getElementById('github-feedback');
  const githubTag = document.getElementById('github-status-tag');
  const githubCb = document.getElementById('cb-github');

  const verifyLinkedinBtn =
    document.getElementById('verify-linkedin-btn');

  const linkedinFeedback =
    document.getElementById('linkedin-feedback');

  const linkedinTag =
    document.getElementById('linkedin-status-tag');

  const linkedinCb =
    document.getElementById('cb-linkedin');

  /* GitHub verification */
  if (verifyGithubBtn) {
    verifyGithubBtn.addEventListener('click', () => {
      verifyGithubBtn.disabled = true;

      const buttonText = verifyGithubBtn.querySelector('span');

      if (buttonText) {
        buttonText.textContent = 'VERIFYING...';
      }

      if (githubFeedback) {
        githubFeedback.style.display = 'flex';
      }

      setTimeout(() => {
        STATE.githubVerified = true;

        if (githubTag) {
          githubTag.textContent = 'VERIFIED ✓';
          githubTag.className = 'dpic-status text-lime';
        }

        if (githubCb) {
          githubCb.checked = true;

          const item = githubCb.closest('.dcl-item');

          if (item) {
            item.classList.add('done');

            const cbSpan =
              githubCb
                .closest('.dcl-label')
                ?.querySelector('.dcl-custom-cb');

            if (cbSpan) {
              cbSpan.textContent = '✓';
            }
          }
        }

        if (buttonText) {
          buttonText.textContent = 'VERIFIED ✓';
        }

        /* Update timeline step 4 */
        const t4 = document.getElementById('dtl-step-4');

        if (t4) {
          t4.className = 'dtl-item completed';

          const node = t4.querySelector('.dtl-node');

          if (node) {
            node.textContent = '✓';
          }
        }

        checkOverallCompletion();
      }, 1400);
    });
  }

  /* LinkedIn verification */
  if (verifyLinkedinBtn) {
    verifyLinkedinBtn.addEventListener('click', () => {
      verifyLinkedinBtn.disabled = true;

      const buttonText = verifyLinkedinBtn.querySelector('span');

      if (buttonText) {
        buttonText.textContent = 'VERIFYING...';
      }

      if (linkedinFeedback) {
        linkedinFeedback.style.display = 'flex';
      }

      setTimeout(() => {
        STATE.linkedinVerified = true;

        if (linkedinTag) {
          linkedinTag.textContent = 'SUBMITTED ✓';
          linkedinTag.className = 'dpic-status text-violet';
        }

        if (linkedinCb) {
          linkedinCb.checked = true;

          const item = linkedinCb.closest('.dcl-item');

          if (item) {
            item.classList.add('done');

            const cbSpan =
              linkedinCb
                .closest('.dcl-label')
                ?.querySelector('.dcl-custom-cb');

            if (cbSpan) {
              cbSpan.textContent = '✓';
            }
          }
        }

        if (buttonText) {
          buttonText.textContent = 'VERIFIED ✓';
        }

        /* Update timeline step 5 */
        const t5 = document.getElementById('dtl-step-5');

        if (t5) {
          t5.className = 'dtl-item completed';

          const node = t5.querySelector('.dtl-node');

          if (node) {
            node.textContent = '✓';
          }
        }

        checkOverallCompletion();
      }, 1400);
    });
  }
}

/* ── 6. CHECK OVERALL COMPLETION ────────────────────────────────── */
function checkOverallCompletion() {
  if (
    STATE.githubVerified &&
    STATE.linkedinVerified &&
    !STATE.isCompleted
  ) {
    STATE.isCompleted = true;
    triggerCompletionMoment();
  }
}

function triggerCompletionMoment() {
  /* Update Hero status badge */
  const heroBadge =
    document.getElementById('hero-status-badge');

  if (heroBadge) {
    heroBadge.textContent = 'CHALLENGE DAY COMPLETE ✓';
    heroBadge.className =
      'day-status-badge badge-complete';
  }

  /* Reveal Completion Banner, Proof Card & Caption Generator */
  const bannerSection =
    document.getElementById('completion-banner-section');

  const proofSection =
    document.getElementById('proof-card-section');

  const captionSection =
    document.getElementById('caption-section');

  if (bannerSection) {
    bannerSection.style.display = 'block';
    bannerSection.classList.add('visible');
  }

  if (proofSection) {
    proofSection.style.display = 'block';
    proofSection.classList.add('visible');
  }

  if (captionSection) {
    captionSection.style.display = 'block';
    captionSection.classList.add('visible');
  }

  /* Animate completion progress ring */
  initCompletionRing();

  /* Scroll to completion banner */
  if (bannerSection) {
    bannerSection.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }

  /* Celebration confetti */
  try {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
      colors: [
        '#a3e635',
        '#8b5cf6',
        '#f97316',
        '#ffffff',
      ],
    });
  } catch (e) {
    console.log('Confetti triggered');
  }
}

/* ── 7. COMPLETION RING CANVAS ───────────────────────────────────── */
function initCompletionRing() {
  const canvas =
    document.getElementById('completion-ring-canvas');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const cx = 50;
  const cy = 50;
  const r = 40;

  let currentPct = 0;

  function draw() {
    ctx.clearRect(0, 0, 100, 100);

    /* Track */
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 6;
    ctx.stroke();

    /* Fill arc */
    const startA = -Math.PI / 2;
    const endA =
      startA +
      (currentPct / 100) * Math.PI * 2;

    ctx.beginPath();
    ctx.arc(cx, cy, r, startA, endA);

    ctx.strokeStyle = '#a3e635';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';

    ctx.shadowBlur = 10;
    ctx.shadowColor = '#a3e635';

    ctx.stroke();

    ctx.shadowBlur = 0;

    if (currentPct < 100) {
      currentPct += 3;
      requestAnimationFrame(draw);
    }
  }

  draw();
}

/* ── 8. PROOF CARD THEME TOGGLE ─────────────────────────────────── */
function initCardThemeToggle() {
  const darkBtn =
    document.getElementById('theme-dark');

  const lightBtn =
    document.getElementById('theme-light');

  const card =
    document.getElementById('proof-card');

  if (darkBtn && lightBtn && card) {
    darkBtn.addEventListener('click', () => {
      darkBtn.classList.add('active');
      lightBtn.classList.remove('active');

      card.className =
        'proof-card-container dark-theme';
    });

    lightBtn.addEventListener('click', () => {
      lightBtn.classList.add('active');
      darkBtn.classList.remove('active');

      card.className =
        'proof-card-container light-theme';
    });
  }

  /* Download button */
  const dlBtn =
    document.getElementById('download-card-btn');

  if (dlBtn) {
    dlBtn.addEventListener('click', () => {
      alert(
        'Proof Card ready for download! Perfect 4:5 ratio for LinkedIn & Instagram.'
      );
    });
  }

  /* Copy verification link */
  const copyBtn =
    document.getElementById('copy-card-link-btn');

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard
        .writeText(
          'https://abtalks.dev/proof/AB-12-2026-0184'
        )
        .then(() => {
          alert(
            'Proof verification link copied to clipboard!'
          );
        })
        .catch(() => {
          alert(
            'Unable to copy the verification link.'
          );
        });
    });
  }
}

/* ── 9. LINKEDIN CAPTION GENERATOR ──────────────────────────────── */
function initCaptionGenerator() {
  const copyCapBtn =
    document.getElementById('copy-caption-btn');

  const editCapBtn =
    document.getElementById('edit-caption-btn');

  const textarea =
    document.getElementById('caption-text');

  if (copyCapBtn && textarea) {
    copyCapBtn.addEventListener('click', () => {
      navigator.clipboard
        .writeText(textarea.value)
        .then(() => {
          const span =
            copyCapBtn.querySelector('span');

          if (span) {
            span.textContent = 'COPIED ✓';
          }

          setTimeout(() => {
            if (span) {
              span.textContent = 'COPY CAPTION';
            }
          }, 2000);
        })
        .catch(() => {
          alert(
            'Unable to copy the caption.'
          );
        });
    });
  }

  if (editCapBtn && textarea) {
    editCapBtn.addEventListener('click', () => {
      const isReadOnly =
        textarea.hasAttribute('readonly');

      if (isReadOnly) {
        textarea.removeAttribute('readonly');
        textarea.focus();

        editCapBtn.textContent = 'DONE';
        editCapBtn.style.color = '#a3e635';
      } else {
        textarea.setAttribute('readonly', 'true');

        editCapBtn.textContent = 'EDIT';
        editCapBtn.style.color =
          'var(--lime-bright)';
      }
    });
  }
}

/* ── 10. EDGE STATE SWITCHER MENU ───────────────────────────────── */
function initEdgeStateSwitcher() {
  const moreBtn =
    document.getElementById('more-btn');

  const stateMenu =
    document.getElementById('state-menu');

  if (!moreBtn || !stateMenu) return;

  moreBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    stateMenu.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    stateMenu.classList.remove('open');
  });

  const menuItems =
    stateMenu.querySelectorAll('.menu-item');

  menuItems.forEach((item) => {
    item.addEventListener('click', () => {
      menuItems.forEach((m) =>
        m.classList.remove('active')
      );

      item.classList.add('active');

      const state = item.dataset.state;

      applyState(state);
    });
  });
}

function applyState(state) {
  const heroBadge =
    document.getElementById('hero-status-badge');

  if (state === 'completed') {
    STATE.githubVerified = true;
    STATE.linkedinVerified = true;

    const vG =
      document.getElementById('verify-github-btn');

    const vL =
      document.getElementById('verify-linkedin-btn');

    if (vG) vG.click();
    if (vL) vL.click();
  }

  else if (state === 'one-proof') {
    STATE.githubVerified = true;
    STATE.linkedinVerified = false;
    STATE.isCompleted = false;

    const vG =
      document.getElementById('verify-github-btn');

    if (vG) vG.click();

    if (heroBadge) {
      heroBadge.textContent =
        '1 / 2 PROOFS COMPLETE';

      heroBadge.className =
        'day-status-badge badge-active';
    }
  }

  else if (state === 'not-started') {
    window.location.reload();
  }

  else if (state === 'paused') {
    if (heroBadge) {
      heroBadge.textContent =
        'CHALLENGE DAY PAUSED';

      heroBadge.style.background =
        'rgba(245,158,11,0.15)';

      heroBadge.style.color =
        '#fbbf24';

      heroBadge.style.borderColor =
        'rgba(245,158,11,0.4)';
    }

    alert(
      'Challenge Day Paused: You can return and complete it at any time. Your past builds remain intact!'
    );
  }

  else {
    /* Mission Active */
    window.location.reload();
  }
}

/* ── INIT ────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initReveal();
  initLowEnergyToggle();
  initChecklist();
  initProofVerification();
  initCardThemeToggle();
  initCaptionGenerator();
  initEdgeStateSwitcher();
});