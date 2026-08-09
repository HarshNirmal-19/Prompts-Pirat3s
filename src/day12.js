/* ==========================================================================
   CHALLENGE DAY 12 JAVASCRIPT MODULE (VANILLA ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Interactive 3D Holo Cards Physics Engine
  initHoloCards();

  // 2. Initialize Spotlight Cards Mouse/Touch Tracker
  initSpotlightCards();

  // 3. State Menu Dropdown Toggle
  const moreBtn = document.getElementById('more-btn');
  const stateMenu = document.getElementById('state-menu');

  if (moreBtn && stateMenu) {
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stateMenu.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      stateMenu.classList.remove('open');
    });
  }

  // 4. Target Checklist Interactive Updates
  const checklistInputs = document.querySelectorAll('.dcl-input');
  const targetCount = document.getElementById('target-count');
  const dpbFill = document.getElementById('dpb-fill');
  const dpbPctLabel = document.getElementById('dpb-pct-label');

  const updateChecklistCount = () => {
    const total = checklistInputs.length;
    let checkedCount = 0;
    checklistInputs.forEach(input => {
      const item = input.closest('.dcl-item');
      if (input.checked) {
        checkedCount++;
        if (item) item.classList.add('done');
      } else {
        if (item) item.classList.remove('done');
      }
    });

    const calculatedPct = Math.round((checkedCount / total) * 100);

    if (targetCount) targetCount.textContent = `${checkedCount} / ${total} DONE`;
    if (dpbFill) dpbFill.style.width = `${calculatedPct}%`;
    if (dpbPctLabel) dpbPctLabel.textContent = `${calculatedPct}% COMPLETE`;
  };

  checklistInputs.forEach(input => {
    input.addEventListener('change', updateChecklistCount);
  });

  // 5. Minimum Build Mode Button Handler
  const startMinimumBtn = document.getElementById('start-minimum-btn');
  if (startMinimumBtn) {
    startMinimumBtn.addEventListener('click', () => {
      startMinimumBtn.innerHTML = '<span>✓ MINIMUM MODE ACTIVE</span>';
      startMinimumBtn.style.background = 'var(--lime-bright)';
      startMinimumBtn.style.color = '#09090B';

      // Highlight target checklist items
      checklistInputs.forEach((input, idx) => {
        if (idx < 3) {
          input.checked = true;
        }
      });
      updateChecklistCount();

      const targetSection = document.getElementById('target-checklist');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 6. Proof Verification Engine
  const verifyGithubBtn = document.getElementById('verify-github-btn');
  const githubFeedback = document.getElementById('github-feedback');
  const githubStatusTag = document.getElementById('github-status-tag');
  const cbGithub = document.getElementById('cb-github');

  const verifyLinkedinBtn = document.getElementById('verify-linkedin-btn');
  const linkedinFeedback = document.getElementById('linkedin-feedback');
  const linkedinStatusTag = document.getElementById('linkedin-status-tag');
  const cbLinkedin = document.getElementById('cb-linkedin');

  const completionBannerSection = document.getElementById('completion-banner-section');
  const proofCardSection = document.getElementById('proof-card-section');
  const captionSection = document.getElementById('caption-section');

  let githubVerified = false;
  let linkedinVerified = false;

  const checkCompletion = () => {
    if (githubVerified && linkedinVerified) {
      if (completionBannerSection) completionBannerSection.style.display = 'block';
      if (proofCardSection) proofCardSection.style.display = 'block';
      if (captionSection) captionSection.style.display = 'block';

      // Scroll to completion banner smoothly
      completionBannerSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (verifyGithubBtn && githubFeedback) {
    verifyGithubBtn.addEventListener('click', () => {
      verifyGithubBtn.innerHTML = '<span>⏳ VERIFYING REPOSITORY...</span>';
      setTimeout(() => {
        githubFeedback.style.display = 'flex';
        if (githubStatusTag) {
          githubStatusTag.textContent = 'VERIFIED ✓';
          githubStatusTag.classList.remove('text-dim');
          githubStatusTag.classList.add('text-lime');
          githubStatusTag.style.fontWeight = '800';
        }
        if (cbGithub) {
          cbGithub.checked = true;
          updateChecklistCount();
        }
        verifyGithubBtn.innerHTML = '<span>RE-VERIFY →</span>';
        githubVerified = true;
        checkCompletion();
      }, 900);
    });
  }

  if (verifyLinkedinBtn && linkedinFeedback) {
    verifyLinkedinBtn.addEventListener('click', () => {
      verifyLinkedinBtn.innerHTML = '<span>⏳ VERIFYING POST...</span>';
      setTimeout(() => {
        linkedinFeedback.style.display = 'flex';
        if (linkedinStatusTag) {
          linkedinStatusTag.textContent = 'VERIFIED ✓';
          linkedinStatusTag.classList.remove('text-dim');
          linkedinStatusTag.classList.add('text-violet');
          linkedinStatusTag.style.fontWeight = '800';
        }
        if (cbLinkedin) {
          cbLinkedin.checked = true;
          updateChecklistCount();
        }
        verifyLinkedinBtn.innerHTML = '<span>RE-VERIFY →</span>';
        linkedinVerified = true;
        checkCompletion();
      }, 900);
    });
  }

  // 7. Theme Toggle for Shareable Proof Card
  const themeDarkBtn = document.getElementById('theme-dark');
  const themeLightBtn = document.getElementById('theme-light');
  const proofCard = document.getElementById('proof-card');

  if (themeDarkBtn && themeLightBtn && proofCard) {
    themeDarkBtn.addEventListener('click', () => {
      themeDarkBtn.classList.add('active');
      themeLightBtn.classList.remove('active');
      proofCard.classList.remove('light-theme');
      proofCard.classList.add('dark-theme');
    });

    themeLightBtn.addEventListener('click', () => {
      themeLightBtn.classList.add('active');
      themeDarkBtn.classList.remove('active');
      proofCard.classList.remove('dark-theme');
      proofCard.classList.add('light-theme');
    });
  }

  // 8. Copy & Download Utilities
  const copyCaptionBtn = document.getElementById('copy-caption-btn');
  const captionText = document.getElementById('caption-text');

  if (copyCaptionBtn && captionText) {
    copyCaptionBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(captionText.value).then(() => {
        copyCaptionBtn.innerHTML = '<span>✓ COPIED TO CLIPBOARD!</span>';
        setTimeout(() => {
          copyCaptionBtn.innerHTML = '<span>COPY CAPTION</span>';
        }, 2000);
      });
    });
  }

  const copyCardLinkBtn = document.getElementById('copy-card-link-btn');
  const downloadCardBtn = document.getElementById('download-card-btn');

  if (copyCardLinkBtn) {
    copyCardLinkBtn.addEventListener('click', () => {
      copyCardLinkBtn.innerHTML = '<span>✓ LINK COPIED!</span>';
      setTimeout(() => {
        copyCardLinkBtn.innerHTML = '<span>🔗 COPY LINK</span>';
      }, 2000);
    });
  }

  if (downloadCardBtn) {
    downloadCardBtn.addEventListener('click', () => {
      downloadCardBtn.innerHTML = '<span>⏳ GENERATING PNG...</span>';
      setTimeout(() => {
        downloadCardBtn.innerHTML = '<span>✓ DOWNLOADED!</span>';
        setTimeout(() => {
          downloadCardBtn.innerHTML = '<span>⬇ DOWNLOAD CARD</span>';
        }, 2000);
      }, 1000);
    });
  }

  // 9. State Menu Switcher Simulation
  const stateMenuItems = document.querySelectorAll('.menu-item');
  stateMenuItems.forEach(item => {
    item.addEventListener('click', () => {
      stateMenuItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const state = item.getAttribute('data-state');
      stateMenu.classList.remove('open');

      if (state === 'completed') {
        githubVerified = true;
        linkedinVerified = true;
        if (githubStatusTag) githubStatusTag.textContent = 'VERIFIED ✓';
        if (linkedinStatusTag) linkedinStatusTag.textContent = 'VERIFIED ✓';
        if (cbGithub) cbGithub.checked = true;
        if (cbLinkedin) cbLinkedin.checked = true;
        updateChecklistCount();
        checkCompletion();
      } else if (state === 'one-proof') {
        githubVerified = true;
        linkedinVerified = false;
        if (githubStatusTag) githubStatusTag.textContent = 'VERIFIED ✓';
        if (linkedinStatusTag) linkedinStatusTag.textContent = 'PENDING';
        if (cbGithub) cbGithub.checked = true;
        if (cbLinkedin) cbLinkedin.checked = false;
        if (githubFeedback) githubFeedback.style.display = 'flex';
        updateChecklistCount();
      } else if (state === 'not-started') {
        githubVerified = false;
        linkedinVerified = false;
        checklistInputs.forEach(i => i.checked = false);
        if (githubStatusTag) githubStatusTag.textContent = 'PENDING';
        if (linkedinStatusTag) linkedinStatusTag.textContent = 'PENDING';
        if (githubFeedback) githubFeedback.style.display = 'none';
        if (linkedinFeedback) linkedinFeedback.style.display = 'none';
        if (completionBannerSection) completionBannerSection.style.display = 'none';
        if (proofCardSection) proofCardSection.style.display = 'none';
        if (captionSection) captionSection.style.display = 'none';
        updateChecklistCount();
      } else {
        // Mission Active default
        githubVerified = false;
        linkedinVerified = false;
        checklistInputs.forEach((i, idx) => i.checked = idx < 6);
        updateChecklistCount();
      }
    });
  });
});

/* --------------------------------------------------------------------------
   REFACTORED COMPONENT TWO: 3D HOLO CARD PHYSICS ENGINE
   -------------------------------------------------------------------------- */
function initHoloCards() {
  const holoCards = document.querySelectorAll('.holo-card');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  holoCards.forEach(card => {
    const shadow = card.parentElement.querySelector('.holo-shadow');
    const maxTilt = 12; // Degrees

    let mouseX = 0;
    let mouseY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let isHovered = false;

    function handlePointerMove(clientX, clientY) {
      if (prefersReducedMotion) return;

      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const width = rect.width;
      const height = rect.height;

      // Calculate normalized coordinates (-1 to 1)
      const normX = (x / width) * 2 - 1;
      const normY = (y / height) * 2 - 1;

      // Calculate target tilt values
      const targetTiltX = -normY * maxTilt;
      const targetTiltY = normX * maxTilt;

      currentTiltX += (targetTiltX - currentTiltX) * 0.2;
      currentTiltY += (targetTiltY - currentTiltY) * 0.2;

      // Update card 3D transform
      card.style.transform = `rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      // Update specular glare hotspot position
      const glareX = `${((x / width) * 100).toFixed(1)}%`;
      const glareY = `${((y / height) * 100).toFixed(1)}%`;
      card.style.setProperty('--glare-x', glareX);
      card.style.setProperty('--glare-y', glareY);

      // Counter-movement ground shadow
      if (shadow) {
        shadow.style.transform = `translateY(${-currentTiltX * 0.8}px) scale(${(1 - Math.abs(currentTiltX) * 0.015).toFixed(2)})`;
        shadow.style.opacity = '0.8';
      }
    }

    card.addEventListener('mousemove', (e) => {
      isHovered = true;
      card.style.animation = 'none'; // Pause idle sway animation on interaction
      handlePointerMove(e.clientX, e.clientY);
    });

    card.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        isHovered = true;
        card.style.animation = 'none';
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    function resetCard() {
      isHovered = false;
      currentTiltX = 0;
      currentTiltY = 0;
      card.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.style.animation = 'idle-sway 6s infinite ease-in-out alternate';
      if (shadow) {
        shadow.style.transform = 'translateY(0) scale(1)';
        shadow.style.opacity = '0.6';
      }
    }

    card.addEventListener('mouseleave', resetCard);
    card.addEventListener('touchend', resetCard);

    // Keyboard Accessibility Controls (Arrow keys tilt, Escape resets)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        currentTiltX = -maxTilt;
        card.style.transform = `rotateX(${currentTiltX}deg) rotateY(0deg)`;
      } else if (e.key === 'ArrowDown') {
        currentTiltX = maxTilt;
        card.style.transform = `rotateX(${currentTiltX}deg) rotateY(0deg)`;
      } else if (e.key === 'ArrowLeft') {
        currentTiltY = -maxTilt;
        card.style.transform = `rotateX(0deg) rotateY(${currentTiltY}deg)`;
      } else if (e.key === 'ArrowRight') {
        currentTiltY = maxTilt;
        card.style.transform = `rotateX(0deg) rotateY(${currentTiltY}deg)`;
      } else if (e.key === 'Escape') {
        resetCard();
      }
    });
  });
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

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mouse-x', `50%`);
      card.style.setProperty('--mouse-y', `50%`);
    });
  });
}
