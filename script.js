// ---------- LOADER ----------
const loader = document.getElementById('loader');
const loaderFill = loader ? loader.querySelector('.loader-fill') : null;
const loaderPercent = document.getElementById('loaderPercent');

function runLoader(onComplete) {
  if (!loader || !loaderFill || !loaderPercent) {
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  const duration = 3000; // 3 seconds
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1); // 0–1
    const percent = Math.floor(progress * 100);

    loaderFill.style.width = percent + '%';
    loaderPercent.textContent = percent + '%';

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      // finished: fade out loader, fade in main content
      document.body.classList.remove('loading');
      document.body.classList.add('loaded');
      loader.style.opacity = 0;

      setTimeout(() => {
        loader.style.display = 'none';
        if (typeof onComplete === 'function') onComplete();
      }, 800); // matches CSS transition on #loader
    }
  }

  requestAnimationFrame(update);
}

// --- HAMBURGER NAV FOR HOME ---
const nav = document.querySelector('.nav');
const navToggle = document.querySelector('.nav-toggle');

if (nav && navToggle) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// Start loader, then run main animation
runLoader(startMainAnimation);

// ---------- MAIN ANIMATION ----------
function startMainAnimation() {
  const mask  = document.getElementById('mask');
  const bgA   = document.getElementById('bgVideoA');
  const bgB   = document.getElementById('bgVideoB');
  const maskA = document.getElementById('maskVideoA');
  const maskB = document.getElementById('maskVideoB');
  const title = document.getElementById('portfolioTitle');

  if (!(mask && bgA && bgB && maskA && maskB && title)) return;

  // Video pairs
  const pairs = [
    { bg: "video/vid1.mp4", mask: "video/vid1.5.mp4" },
    { bg: "video/vid2.mp4", mask: "video/vid2.5.mp4" }
  ];

  // Fonts to cycle through for the title
  const titleFonts = [
    '"Audiowide", system-ui, sans-serif',
    '"Segoe UI", system-ui, sans-serif',
    '"Times New Roman", serif'
  ];
  let currentFontIndex = 0;

  // Colours for title + nav
  const accentColours = [
    "#21EBB1",
    "#f0d97a",
    "#7ad9f0"
  ];
  let currentColourIndex = 0;

  const navLinks = document.querySelectorAll(".nav-links a");

  let currentIndex = 0;
  let useA = true; // which layer (A or B) is visible

  function loadIntoA(pairIndex) {
    const p = pairs[pairIndex];
    bgA.src   = p.bg;
    maskA.src = p.mask;
    bgA.currentTime   = 0;
    maskA.currentTime = 0;
    bgA.play();
    maskA.play();
  }

  function loadIntoB(pairIndex) {
    const p = pairs[pairIndex];
    bgB.src   = p.bg;
    maskB.src = p.mask;
    bgB.currentTime   = 0;
    maskB.currentTime = 0;
    bgB.play();
    maskB.play();
  }

  // load initial pair into A before any animation
  loadIntoA(0);

  function switchPair(nextIndex) {
    const newIndex = nextIndex % pairs.length;

    if (useA) {
      loadIntoB(newIndex);
      bgB.style.opacity   = 1;
      maskB.style.opacity = 1;
      bgA.style.opacity   = 0;
      maskA.style.opacity = 0;
    } else {
      loadIntoA(newIndex);
      bgA.style.opacity   = 1;
      maskA.style.opacity = 1;
      bgB.style.opacity   = 0;
      maskB.style.opacity = 0;
    }

    useA = !useA;
    currentIndex = newIndex;
  }

  function switchTitleFont() {
    currentFontIndex = (currentFontIndex + 1) % titleFonts.length;
    title.style.fontFamily = titleFonts[currentFontIndex];
  }

  function switchAccentColour() {
    currentColourIndex = (currentColourIndex + 1) % accentColours.length;
    const c = accentColours[currentColourIndex];

    title.style.color = c;
    navLinks.forEach(link => {
      link.style.color = c;
      link.style.borderBottomColor = c;
    });
  }

  let x  = 50;
  let y  = 50;
  let vx = 3.2;
  let vy = 2.8;

  function animate() {
    const stageWidth  = window.innerWidth;
    const stageHeight = window.innerHeight;
    const w = mask.offsetWidth;
    const h = mask.offsetHeight;

    let bounced = false;

    x += vx;
    y += vy;

    if (x <= 0) {
      x = 0;
      vx *= -1;
      bounced = true;
    } else if (x + w >= stageWidth) {
      x = stageWidth - w;
      vx *= -1;
      bounced = true;
    }

    if (y <= 0) {
      y = 0;
      vy *= -1;
      bounced = true;
    } else if (y + h >= stageHeight) {
      y = stageHeight - h;
      vy *= -1;
      bounced = true;
    }

    if (bounced) {
      switchPair(currentIndex + 1);
      switchTitleFont();
      switchAccentColour();
    }

    mask.style.transform = `translate(${x}px, ${y}px)`;

    const offsetX = -x;
    const offsetY = -y;
    maskA.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    maskB.style.transform = `translate(${offsetX}px, ${offsetY}px)`;

    requestAnimationFrame(animate);
  }

  // initial font + colour
  title.style.fontFamily = titleFonts[currentFontIndex];
  title.style.color = accentColours[currentColourIndex];
  navLinks.forEach(link => {
    link.style.color = accentColours[currentColourIndex];
  });

  animate();
}

// ---------- NAV GLITCH / RANDOM TEXT EFFECT ----------
function initNavGlitch() {
  const navLinks = document.querySelectorAll('.nav-links a');
  if (!navLinks.length) return;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  navLinks.forEach(link => {
    const original = link.textContent.trim();

    link.addEventListener('mouseenter', () => {
      let frame = 0;
      const maxFrames = 15;
      const realText = original;

      if (link.__glitchInterval) {
        clearInterval(link.__glitchInterval);
      }

      link.__glitchInterval = setInterval(() => {
        frame++;

        const glitchText = realText
          .split('')
          .map(ch => {
            if (ch === ' ') return ' ';
            if (frame < maxFrames - 3) {
              return chars[Math.floor(Math.random() * chars.length)];
            }
            const lockChance = (frame - (maxFrames - 3)) / 3; // 0–1
            if (Math.random() < lockChance) return ch;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');

        link.textContent = glitchText;

        if (frame >= maxFrames) {
          clearInterval(link.__glitchInterval);
          link.textContent = realText;
        }
      }, 45); // ~675ms total (15 * 45)
    });

    link.addEventListener('mouseleave', () => {
      if (link.__glitchInterval) {
        clearInterval(link.__glitchInterval);
        link.__glitchInterval = null;
      }
      link.textContent = original;
    });
  });
}

// Initialise glitch once
initNavGlitch();