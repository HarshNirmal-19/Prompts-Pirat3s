// ==========================================================================
// ABTALKS — STUDENT PROFILE PAGE INTERACTION ENGINE (src/profile.js)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('⚡ ABTalks Profile Page Initialized');

  // 1. Copy Public Profile Link
  const copyBtn = document.getElementById('btn-copy-profile-url');
  const urlInput = document.querySelector('.spc-url-input');

  if (copyBtn && urlInput) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(urlInput.value);
        const origText = copyBtn.innerText;
        copyBtn.innerText = 'COPIED! ✓';
        copyBtn.style.borderColor = 'var(--lime-bright)';
        copyBtn.style.color = 'var(--lime-bright)';

        setTimeout(() => {
          copyBtn.innerText = origText;
          copyBtn.style.borderColor = '';
          copyBtn.style.color = '';
        }, 2000);
      } catch (err) {
        console.warn('Clipboard copy fallback:', err);
      }
    });
  }

  // 2. Share Profile Button
  const shareBtn = document.getElementById('btn-share-hero');
  const shareHeaderBtn = document.getElementById('share-profile-btn');

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Alok — ABTalks Builder Profile',
          text: 'Check out my developer journey & 60-day challenge progress on ABTalks!',
          url: 'https://abtalks.in/u/alok'
        });
      } catch (e) {
        console.log('Share canceled:', e);
      }
    } else {
      if (urlInput) {
        urlInput.select();
        document.execCommand('copy');
        alert('Profile link copied to clipboard: https://abtalks.in/u/alok');
      }
    }
  };

  if (shareBtn) shareBtn.addEventListener('click', handleShare);
  if (shareHeaderBtn) shareHeaderBtn.addEventListener('click', handleShare);

  // 3. Edit Profile Action Feedback
  const editBtns = [
    document.getElementById('btn-edit-profile'),
    document.getElementById('edit-header-btn'),
    document.getElementById('edit-about-btn'),
    document.getElementById('manage-skills-btn'),
    document.getElementById('edit-online-btn')
  ];

  editBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        alert('Profile Editing Mode: Update your bio, skills, and online handles.');
      });
    }
  });

  // 4. Logout Action
  const logoutBtn = document.getElementById('btn-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to log out of ABTalks?')) {
        window.location.href = 'index.html';
      }
    });
  }
});
