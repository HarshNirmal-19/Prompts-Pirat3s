/* ==========================================================================
   ABTALKS LANDING PAGE INTERACTIVE ENGINE (MOBILE-FIRST VANILLA JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initNavDropdown();
  initConstellationCanvas();
  initSpotlightCards();
  initCircularCarousel();
  initMetricsCounter();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   1. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileNavigation() {
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');

  if (!menuToggle || !mobileDrawer) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close drawer when tapping links
  const drawerLinks = mobileDrawer.querySelectorAll('.drawer-link, a');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   2. NAVBAR DROPDOWN MENU ENGINE
   -------------------------------------------------------------------------- */
function initNavDropdown() {
  const toggleBtn = document.getElementById('nav-dropdown-toggle');
  const dropdownWrapper = document.querySelector('.nav-dropdown-wrapper');
  const dropdownMenu = document.getElementById('nav-dropdown-menu');

  if (!toggleBtn || !dropdownWrapper || !dropdownMenu) return;

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdownWrapper.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  // Close when clicking any link inside dropdown
  const dropdownItems = dropdownMenu.querySelectorAll('.dropdown-item');
  dropdownItems.forEach(item => {
    item.addEventListener('click', () => {
      dropdownWrapper.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdownWrapper.contains(e.target)) {
      dropdownWrapper.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdownWrapper.classList.contains('open')) {
      dropdownWrapper.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. SPOTLIGHT CARD ENGINE (MOUSE & TOUCH DRIVEN)
   -------------------------------------------------------------------------- */
function initSpotlightCards() {
  const spotlightCards = document.querySelectorAll('.spotlight-card');

  spotlightCards.forEach(card => {
    // Mouse movement
    card.addEventListener('mousemove', (e) => {
      updateSpotlight(card, e.clientX, e.clientY);
    });

    // Touch movement (Mobile 390px)
    card.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        updateSpotlight(card, e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    card.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        updateSpotlight(card, e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mouse-x', `50%`);
      card.style.setProperty('--mouse-y', `50%`);
    });
  });

  function updateSpotlight(card, clientX, clientY) {
    const rect = card.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }
}

/* --------------------------------------------------------------------------
   4. CIRCULAR CAROUSEL ENGINE (WITH 390px TOUCH SWIPE & KEYBOARD ACCESSIBILITY)
   -------------------------------------------------------------------------- */
function initCircularCarousel() {
  const container = document.querySelector('.carousel-container');
  const cards = document.querySelectorAll('.carousel-card');
  const prevBtn = document.querySelector('.carousel-nav-btn.prev');
  const nextBtn = document.querySelector('.carousel-nav-btn.next');
  const dotsContainer = document.querySelector('.carousel-dots');
  const wrapper = document.querySelector('.carousel-wrapper');

  if (!container || cards.length === 0) return;

  const total = cards.length;
  let activeIndex = 0;
  let autoplayTimer = null;
  let isHovered = false;

  // Touch Swipe State
  let touchStartX = 0;
  let touchEndX = 0;

  // Create dot indicators
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    cards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function updateCarousel() {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;
    
    // 390px Mobile Arc Geometry Parameters
    const stepX = isMobile ? 115 : isTablet ? 190 : 270;
    const stepY = isMobile ? 8 : 16;

    cards.forEach((card, idx) => {
      let offset = (idx - activeIndex + total) % total;
      if (offset > total / 2) offset -= total;

      const absOffset = Math.abs(offset);
      const sign = Math.sign(offset);

      let translateX = sign * stepX * (absOffset === 2 ? 1.65 : absOffset);
      let translateY = absOffset * stepY;
      let scale = isMobile ? (absOffset === 0 ? 1 : 0.82) : (1 - absOffset * 0.15);
      let opacity = absOffset === 0 ? 1 : absOffset === 1 ? (isMobile ? 0.55 : 0.7) : 0.25;
      let zIndex = 10 - absOffset * 2;
      let blur = absOffset === 2 ? 1 : 0;

      card.style.transform = `translate3d(${translateX}px, ${translateY}px, 0px) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = zIndex;
      card.style.filter = blur > 0 ? `blur(${blur}px)` : 'none';
      card.classList.toggle('active', offset === 0);

      // Tap non-active card on 390px screen to rotate into view
      card.onclick = () => {
        if (offset !== 0) {
          goToSlide(idx);
          resetAutoplay();
        }
      };
    });

    // Update dot states
    const dots = dotsContainer?.querySelectorAll('.carousel-dot');
    if (dots) {
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeIndex);
      });
    }
  }

  function goToSlide(idx) {
    activeIndex = (idx + total) % total;
    updateCarousel();
  }

  function nextSlide() {
    goToSlide(activeIndex + 1);
  }

  function prevSlide() {
    goToSlide(activeIndex - 1);
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });
  }

  // Mobile Touch Swipe Handlers (390px)
  if (wrapper) {
    wrapper.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    wrapper.addEventListener('touchend', (e) => {
      if (e.changedTouches && e.changedTouches[0]) {
        touchEndX = e.changedTouches[0].clientX;
        handleSwipe();
      }
    }, { passive: true });
  }

  function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;
    if (Math.abs(swipeDistance) > 40) {
      if (swipeDistance < 0) {
        nextSlide(); // Swipe left
      } else {
        prevSlide(); // Swipe right
      }
      resetAutoplay();
    }
  }

  // Autoplay Logic
  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      if (!isHovered) {
        nextSlide();
      }
    }, 4000);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  if (wrapper) {
    wrapper.addEventListener('mouseenter', () => { isHovered = true; });
    wrapper.addEventListener('mouseleave', () => { isHovered = false; });
    wrapper.addEventListener('focusin', () => { isHovered = true; });
    wrapper.addEventListener('focusout', () => { isHovered = false; });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const isVisible = wrapper && wrapper.getBoundingClientRect().top < window.innerHeight && wrapper.getBoundingClientRect().bottom > 0;
    if (isVisible) {
      if (e.key === 'ArrowRight') {
        nextSlide();
        resetAutoplay();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
        resetAutoplay();
      }
    }
  });

  window.addEventListener('resize', updateCarousel);

  // Initial render & timer launch
  updateCarousel();
  startAutoplay();
}

/* --------------------------------------------------------------------------
   5. METRICS COUNT-UP COUNTER ANIMATION
   -------------------------------------------------------------------------- */
function initMetricsCounter() {
  const metricsSection = document.querySelector('.metrics-panel');
  const numbers = document.querySelectorAll('.metric-number');

  if (!metricsSection || numbers.length === 0) return;

  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        animateNumbers();
      }
    });
  }, { threshold: 0.2 });

  observer.observe(metricsSection);

  function animateNumbers() {
    numbers.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;

      const duration = 1500;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.floor(ease * target);

        el.textContent = current.toLocaleString('en-US') + '+';

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toLocaleString('en-US') + '+';
        }
      }

      requestAnimationFrame(update);
    });
  }
}

/* --------------------------------------------------------------------------
   6. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   7. HERO CONSTELLATION CANVAS (390px LIGHTWEIGHT)
   -------------------------------------------------------------------------- */
function initConstellationCanvas() {
  const canvas = document.getElementById('hero-constellation-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = width < 768 ? 20 : 35;
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    radius: Math.random() * 1.8 + 1
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'rgba(132, 204, 22, 0.4)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animate);
  }

  animate();
}
