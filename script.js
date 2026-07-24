document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // Elements
  const btnOpenInvitation = document.getElementById('btn-open-invitation');
  const mainContent = document.getElementById('main-content');
  const audioWidget = document.getElementById('audio-widget');
  const bgAudio = document.getElementById('bg-audio');
  const btnToggleAudio = document.getElementById('btn-toggle-audio');

  // CMS Elements
  const btnOpenCms = document.getElementById('btn-open-cms');
  const btnCloseCms = document.getElementById('btn-close-cms');
  const cmsDrawer = document.getElementById('cms-drawer');

  // Open Invitation Click Event
  btnOpenInvitation.addEventListener('click', () => {
    mainContent.classList.remove('hidden');
    audioWidget.classList.remove('hidden');
    audioWidget.style.display = 'flex';
    
    // Play background audio
    bgAudio.play().catch((err) => console.log("Audio autoplay prevented:", err));

    // Smooth Scroll to Main Content
    mainContent.scrollIntoView({ behavior: 'smooth' });
  });

  // Audio Toggle (Play/Pause)
  let isPlaying = true;
  btnToggleAudio.addEventListener('click', () => {
    if (isPlaying) {
      bgAudio.pause();
    } else {
      bgAudio.play();
    }
    isPlaying = !isPlaying;
  });

  // CMS Drawer Toggle
  btnOpenCms.addEventListener('click', () => cmsDrawer.classList.remove('hidden'));
  btnCloseCms.addEventListener('click', () => cmsDrawer.classList.add('hidden'));

  // Visual CMS Real-Time Binding
  const bindInputToText = (inputId, targetId) => {
    const inputEl = document.getElementById(inputId);
    const targetEl = document.getElementById(targetId);
    if (inputEl && targetEl) {
      inputEl.addEventListener('input', (e) => {
        targetEl.innerText = e.target.value;
      });
    }
  };

  bindInputToText('edit-title', 'display-title');
  bindInputToText('edit-subtitle', 'display-subtitle');
  bindInputToText('edit-date', 'display-date');
  bindInputToText('edit-venue', 'display-venue');
  bindInputToText('edit-sp1-name', 'sp1-name');
  bindInputToText('edit-sp2-name', 'sp2-name');

  // RSVP Form Submission
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpSuccess = document.getElementById('rsvp-success');

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpForm.classList.add('hidden');
    rsvpSuccess.classList.remove('hidden');
  });

  // Guestbook Wish Submission
  const wishForm = document.getElementById('wish-form');
  const wishesList = document.getElementById('wishes-list');

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('input-wish-name');
    const textInput = document.getElementById('input-wish-text');

    if (!nameInput.value || !textInput.value) return;

    // Create new wish element
    const wishItem = document.createElement('div');
    wishItem.className = 'wish-item';
    wishItem.innerHTML = `
      <div class="wish-header">
        <span class="wish-author">${nameInput.value}</span>
        <span class="wish-time">Baru saja</span>
      </div>
      <p class="wish-text">"${textInput.value}"</p>
    `;

    wishesList.prepend(wishItem);

    // Reset inputs
    nameInput.value = '';
    textInput.value = '';
  });

  // Countdown Timer Logic
  const targetDate = new Date('2026-08-15T08:00:00').getTime();

  const updateCountdown = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      document.getElementById('cd-days').innerText = String(days).padStart(2, '0');
      document.getElementById('cd-hours').innerText = String(hours).padStart(2, '0');
      document.getElementById('cd-minutes').innerText = String(minutes).padStart(2, '0');
      document.getElementById('cd-seconds').innerText = String(seconds).padStart(2, '0');
    }
  };

  setInterval(updateCountdown, 1000);
  updateCountdown();
});
