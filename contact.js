document.addEventListener('DOMContentLoaded', () => {
  // ----------------- EYE TRACKING -----------------
  const eyeLeft  = document.getElementById('eyeLeft');
  const eyeRight = document.getElementById('eyeRight');
  const irisLeft = document.getElementById('irisLeft');
  const irisRight = document.getElementById('irisRight');

  if (eyeLeft && eyeRight && irisLeft && irisRight) {
    const maxOffset = 30; // how far iris can move from centre

    function updateEyeFor(eyeEl, irisEl, e) {
      const rect = eyeEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      const angle = Math.atan2(dy, dx);
      const distance = Math.min(maxOffset, Math.hypot(dx, dy) / 3);

      const offsetX = Math.cos(angle) * distance;
      const offsetY = Math.sin(angle) * distance;

      irisEl.style.transform =
        `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px)`;
    }

    function onMove(e) {
      updateEyeFor(eyeLeft, irisLeft, e);
      updateEyeFor(eyeRight, irisRight, e);
    }

    window.addEventListener('mousemove', onMove);
  }

  // ----------------- HAMBURGER NAV -----------------
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');

  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });

    // close menu when clicking a link (mobile)
    nav.querySelectorAll('.nav-center a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
      });
    });
  }

  // ----------------- MATRIX / GLITCH LINKS -----------------
  const matrixLinks = document.querySelectorAll('.matrix-link');
  if (!matrixLinks.length) return;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  matrixLinks.forEach(link => {
    const original = (link.dataset.text || link.textContent).trim();

    let glitchInterval = null;

    link.addEventListener('mouseenter', () => {
      if (glitchInterval) return; // already running

      let frame = 0;
      const maxFrames = 20; // total frames (~800ms if interval 40ms)

      glitchInterval = setInterval(() => {
        frame++;

        const glitchText = original
          .split('')
          .map(ch => {
            if (ch === ' ') return ' ';
            // first frames: fully random
            if (frame < maxFrames - 4) {
              return chars[Math.floor(Math.random() * chars.length)];
            }
            // last frames: gradually settle back to real text
            const lockChance = (frame - (maxFrames - 4)) / 4; // 0–1
            if (Math.random() < lockChance) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');

        link.textContent = glitchText;

        if (frame >= maxFrames) {
          clearInterval(glitchInterval);
          glitchInterval = null;
          link.textContent = original;
        }
      }, 40);
    });

    link.addEventListener('mouseleave', () => {
      if (glitchInterval) {
        clearInterval(glitchInterval);
        glitchInterval = null;
      }
      link.textContent = original;
    });
  });
});