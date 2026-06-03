/* ============================================================
   script.js — Apology Page Logic
   Pages: 1 (envelope) → 2 (letter) → 3 (forgive me?)
   No-button runs away; Yes shows Thank You ❤️
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── References ── */
  const pages       = document.querySelectorAll('.page');
  const openBtn     = document.getElementById('openLetterBtn');
  const nextBtn     = document.getElementById('nextBtn');
  const yesBtn      = document.getElementById('yesBtn');
  const noBtn       = document.getElementById('noBtn');
  const thankYou    = document.getElementById('thankYouMsg');
  const btnGroup    = document.getElementById('btnGroup');
  const forgiveCard = document.getElementById('forgiveCard');

  /* ── Page navigation ── */
  function goToPage(index) {
    pages.forEach((p, i) => {
      if (i === index) {
        p.classList.remove('exit');
        p.classList.add('active');
      } else {
        if (p.classList.contains('active')) {
          p.classList.add('exit');
          setTimeout(() => p.classList.remove('exit'), 600);
        }
        p.classList.remove('active');
      }
    });
  }

  openBtn.addEventListener('click', () => goToPage(1));
  nextBtn.addEventListener('click', () => {
    goToPage(2);
    /* Position No button centrally inside btn-group on first load */
    positionNoCentre();
  });

  /* ── Position "No" in the centre of btn-group initially ── */
  function positionNoCentre() {
    /* Reset to normal flow first time */
    noBtn.style.position = 'relative';
    noBtn.style.left = '';
    noBtn.style.top  = '';
    noBtn.style.transform = '';
  }

  /* ── "No" runs away on hover / touchstart ── */
  let noEscapeMode = false; // becomes true after first dodge

  function runAwayNo(e) {
    /* Switch to absolute positioning inside the card */
    if (!noEscapeMode) {
      noEscapeMode = true;
      /* Capture current position relative to forgiveCard */
      const cardRect = forgiveCard.getBoundingClientRect();
      const noBtnRect = noBtn.getBoundingClientRect();
      const startLeft = noBtnRect.left - cardRect.left;
      const startTop  = noBtnRect.top  - cardRect.top;

      noBtn.style.position = 'absolute';
      noBtn.style.left = startLeft + 'px';
      noBtn.style.top  = startTop  + 'px';
      noBtn.style.margin = '0';
      forgiveCard.style.position = 'relative'; // ensure anchor
    }

    dodge();
  }

  function dodge() {
    const card = forgiveCard.getBoundingClientRect();
    const btn  = noBtn.getBoundingClientRect();

    const btnW = btn.width;
    const btnH = btn.height;
    const padding = 20;

    /* Available area within the card */
    const maxLeft = card.width  - btnW - padding;
    const maxTop  = card.height - btnH - padding;

    /* Random safe position */
    let newLeft = Math.random() * maxLeft;
    let newTop  = Math.random() * maxTop;

    /* Clamp */
    newLeft = Math.max(padding, newLeft);
    newTop  = Math.max(padding, newTop);

    noBtn.style.transition = 'left 0.12s ease, top 0.12s ease';
    noBtn.style.left = newLeft + 'px';
    noBtn.style.top  = newTop  + 'px';
  }

  /* Desktop: dodge on mouseenter */
  noBtn.addEventListener('mouseenter', runAwayNo);

  /* Mobile: dodge on touchstart */
  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    runAwayNo(e);
  }, { passive: false });

  /* Clicking No also dodges (safety net) */
  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dodge();
  });

  /* ── Yes button ── */
  yesBtn.addEventListener('click', () => {
    /* Hide buttons, show thank-you */
    btnGroup.style.display = 'none';
    thankYou.classList.add('show');

    /* Confetti-style petal burst */
    burstPetals(18);
  });

  /* ── Floating background petals ── */
  const PETALS = ['🌸', '🌺', '💮', '🌷'];

  function spawnPetal() {
    const el = document.createElement('span');
    el.classList.add('petal');
    el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];

    const startX = Math.random() * 100;
    const duration = 7 + Math.random() * 8;
    const delay = Math.random() * 6;
    const size = 0.9 + Math.random() * 0.8;

    el.style.cssText = `
      left: ${startX}%;
      top: -40px;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay) * 1000);
  }

  /* Spawn petals periodically */
  setInterval(spawnPetal, 1400);
  /* Seed a few immediately */
  for (let i = 0; i < 6; i++) setTimeout(spawnPetal, i * 300);

  /* ── Burst petals on Yes ── */
  function burstPetals(count) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('span');
        el.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
        const startX = 30 + Math.random() * 40; // centre-ish
        el.style.cssText = `
          position: fixed;
          left: ${startX}%;
          top: 40%;
          font-size: ${1 + Math.random() * 1.5}rem;
          opacity: 0;
          pointer-events: none;
          z-index: 999;
          animation: petalFall ${2 + Math.random() * 3}s ease forwards;
        `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 5000);
      }, i * 80);
    }
  }

});
