document.addEventListener('DOMContentLoaded', () => {
  const items = Array.from(document.querySelectorAll('.work-item'));
  const viewToggle = document.querySelector('.view-toggle');
  const gridContainer = document.querySelector('.work-grid');
  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav-toggle');

  const overlay = document.getElementById('detailOverlay');
  const backdrop = document.getElementById('detailBackdrop');
  const detailImage = document.getElementById('detailImage');
  const detailLines = document.getElementById('detailLines');
  const detailClose = document.getElementById('detailClose');
  const detailInfo = document.getElementById('detailInfo');
  const detailToggle = document.getElementById('detailToggle');

  let activeSourceImage = null;

  if (!gridContainer) return;

  /* ---------------- NAV ---------------- */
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

  /* ---------------- SCROLL REVEAL ---------------- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add('is-visible'));
  }

  /* ---------------- IMAGE METADATA ---------------- */
  const imageMeta = new Map([
    ['img/1.png', [
      { label: 'Title', value: 'Ong Do' },
      { label: 'Date', value: '2026' },
      { label: 'Software', value: 'VSC, Figma' },
      { label: 'Duration', value: '1 months' }
    ]],
    ['img/2.png', [
      { label: 'Title', value: 'Gundam: TWFM' },
      { label: 'Date', value: '2024' },
      { label: 'Software', value: 'Illustrator' },
      { label: 'Duration', value: '2 days' }
    ]],
    ['img/3.png', [
      { label: 'Title', value: 'Fantasy Room' },
      { label: 'Date', value: '2021' },
      { label: 'Software', value: 'Blender' },
      { label: 'Duration', value: '1 week' }
    ]],
    ['img/4.png', [
      { label: 'Title', value: 'Garo' },
      { label: 'Date', value: '2024' },
      { label: 'Software', value: 'Illustrator' },
      { label: 'Duration', value: '2 days' }
    ]],
    ['img/5.png', [
      { label: 'Title', value: 'How to make a candle?' },
      { label: 'Date', value: '2023' },
      { label: 'Software', value: 'Figma' },
      { label: 'Duration', value: '1 month' }
    ]],
    ['img/6.png', [
      { label: 'Title', value: 'Giai Dieu Anh Sao' },
      { label: 'Date', value: '2025' },
      { label: 'Software', value: 'Illustrator' },
      { label: 'Duration', value: '2 weeks' }
    ]],
   ['img/7.png', [
      { label: 'Title', value: 'okcupid creative marketing' },
      { label: 'Date', value: '2024' },
      { label: 'Software', value: 'Illustrator, After Effects' },
      { label: 'Duration', value: '2 weeks' }
    ]],
    ['img/8.png', [
      { label: 'Title', value: 'Horse detector' },
      { label: 'Date', value: '2023' },
      { label: 'Software', value: 'P5.js, VSC, Illustrator' },
      { label: 'Duration', value: '3 weeks' }
    ]],
  ]);

  function setDetailToggleLabel(text) {
    if (!detailToggle) return;
    const label = detailToggle.querySelector('.label');
    if (label) {
      label.textContent = text;
    } else {
      detailToggle.textContent = text;
    }
  }

  function resetDetailPanelState() {
    if (detailInfo) {
      detailInfo.classList.remove('is-open');
    }
    if (detailToggle) {
      detailToggle.classList.remove('is-open');
      setDetailToggleLabel('Details');
    }
  }

  function getMetaFromItem(imgEl) {
    const src = imgEl.getAttribute('src');
    const mapped = imageMeta.get(src);
    if (mapped) return mapped;

    const item = imgEl.closest('.work-item');
    const titleEl = item ? item.querySelector('.work-meta h2') : null;
    const descEl = item ? item.querySelector('.work-meta p') : null;

    return [
      { label: 'Title', value: titleEl ? titleEl.textContent : (imgEl.alt || 'Untitled') },
      { label: 'Description', value: descEl ? descEl.textContent : 'No description available.' }
    ];
  }

  /* ---------------- DETAIL OVERLAY ---------------- */
  function openDetailWithAnimation(imgEl) {
    if (!overlay || !detailImage || !detailLines) return;

    activeSourceImage = imgEl;
    resetDetailPanelState();

    const src = imgEl.getAttribute('src');
    detailImage.src = src;
    detailImage.alt = imgEl.alt || '';

    const lines = getMetaFromItem(imgEl);
    detailLines.innerHTML = '';

    lines.forEach((entry, index) => {
      const line = document.createElement('div');
      line.className = 'detail-line';
      line.innerHTML = `
        <div class="detail-label">${entry.label}</div>
        <div class="detail-value">${entry.value}</div>
      `;
      detailLines.appendChild(line);

      setTimeout(() => {
        line.classList.add('is-visible');
      }, 180 * index);
    });

    const startRect = imgEl.getBoundingClientRect();
    const clone = imgEl.cloneNode(true);

    clone.style.position = 'fixed';
    clone.style.left = `${startRect.left}px`;
    clone.style.top = `${startRect.top}px`;
    clone.style.width = `${startRect.width}px`;
    clone.style.height = `${startRect.height}px`;
    clone.style.objectFit = 'cover';
    clone.style.borderRadius = getComputedStyle(imgEl).borderRadius || '16px';
    clone.style.boxShadow = '0 18px 40px rgba(0,0,0,0.8)';
    clone.style.zIndex = '9999';
    clone.style.transition = 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    clone.style.transformOrigin = 'center center';
    clone.style.pointerEvents = 'none';

    document.body.appendChild(clone);

    overlay.classList.add('is-open');
    overlay.style.visibility = 'hidden';

    requestAnimationFrame(() => {
      const targetWrap = document.querySelector('.detail-image-wrap');
      if (!targetWrap) {
        overlay.style.visibility = '';
        return;
      }

      const endRect = targetWrap.getBoundingClientRect();

      clone.style.left = `${endRect.left}px`;
      clone.style.top = `${endRect.top}px`;
      clone.style.width = `${endRect.width}px`;
      clone.style.height = `${endRect.height}px`;
      clone.style.borderRadius = getComputedStyle(targetWrap).borderRadius || '16px';

      setTimeout(() => {
        overlay.style.visibility = '';

        if (window.innerWidth <= 900 && detailInfo && detailToggle) {
          detailInfo.classList.add('is-open');
          detailToggle.classList.add('is-open');
          setDetailToggleLabel('Hide');
        }

        if (document.body.contains(clone)) {
          document.body.removeChild(clone);
        }
      }, 450);
    });
  }

  function closeDetail() {
    if (!overlay || !detailImage) return;

    const targetWrap = document.querySelector('.detail-image-wrap');
    const sourceImg = activeSourceImage;

    if (!targetWrap || !sourceImg) {
      overlay.classList.remove('is-open');
      detailImage.src = '';
      detailImage.alt = '';
      detailLines.innerHTML = '';
      resetDetailPanelState();
      activeSourceImage = null;
      return;
    }

    const startRect = targetWrap.getBoundingClientRect();
    const endRect = sourceImg.getBoundingClientRect();
    const clone = detailImage.cloneNode(true);

    clone.style.position = 'fixed';
    clone.style.left = `${startRect.left}px`;
    clone.style.top = `${startRect.top}px`;
    clone.style.width = `${startRect.width}px`;
    clone.style.height = `${startRect.height}px`;
    clone.style.objectFit = 'cover';
    clone.style.borderRadius = getComputedStyle(targetWrap).borderRadius || '16px';
    clone.style.boxShadow = '0 18px 40px rgba(0,0,0,0.8)';
    clone.style.zIndex = '9999';
    clone.style.transition = 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    clone.style.transformOrigin = 'center center';
    clone.style.pointerEvents = 'none';

    document.body.appendChild(clone);
    overlay.style.visibility = 'hidden';

    requestAnimationFrame(() => {
      clone.style.left = `${endRect.left}px`;
      clone.style.top = `${endRect.top}px`;
      clone.style.width = `${endRect.width}px`;
      clone.style.height = `${endRect.height}px`;
      clone.style.borderRadius = getComputedStyle(sourceImg).borderRadius || '16px';
    });

    setTimeout(() => {
      overlay.classList.remove('is-open');
      overlay.style.visibility = '';

      detailImage.src = '';
      detailImage.alt = '';
      detailLines.innerHTML = '';

      resetDetailPanelState();
      activeSourceImage = null;

      if (document.body.contains(clone)) {
        document.body.removeChild(clone);
      }
    }, 450);
  }

  function bindImageClicks(scope = document) {
    scope.querySelectorAll('.work-thumb').forEach(link => {
      if (link.dataset.bound === 'true') return;
      link.dataset.bound = 'true';

      link.addEventListener('click', (e) => {
        e.preventDefault();
        const img = link.querySelector('img');
        if (img) openDetailWithAnimation(img);
      });
    });
  }

  bindImageClicks();

  if (backdrop) {
    backdrop.addEventListener('click', closeDetail);
  }

  if (detailClose) {
    detailClose.addEventListener('click', closeDetail);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetail();
    }
  });

  if (detailToggle && detailInfo) {
    detailToggle.addEventListener('click', () => {
      const open = detailInfo.classList.toggle('is-open');
      detailToggle.classList.toggle('is-open', open);
      setDetailToggleLabel(open ? 'Hide' : 'Details');
    });
  }

  /* ---------------- VIEW TOGGLE ---------------- */
  if (!viewToggle) return;

  const buttons = viewToggle.querySelectorAll('button');
  let infiniteSetupDone = false;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');

      buttons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      if (view === 'flow') {
        document.body.classList.add('has-flow-view');
        setupInfiniteFlow();
      } else {
        document.body.classList.remove('has-flow-view');
        gridContainer.querySelectorAll('.work-item').forEach(item => {
          item.style.transform = '';
        });
      }
    });
  });

  function setupInfiniteFlow() {
    if (infiniteSetupDone) return;

    const fragment = document.createDocumentFragment();
    items.forEach(item => {
      const clone = item.cloneNode(true);
      fragment.appendChild(clone);
    });

    gridContainer.appendChild(fragment);
    bindImageClicks(gridContainer);
    infiniteSetupDone = true;
  }

  function ensureInfiniteScroll() {
    const maxScroll = gridContainer.scrollWidth;
    const visible = gridContainer.clientWidth;
    const half = maxScroll / 2;

    if (gridContainer.scrollLeft >= half + visible) {
      gridContainer.scrollLeft -= half;
    } else if (gridContainer.scrollLeft <= 0) {
      gridContainer.scrollLeft += half;
    }
  }

  const isFlowMode = () => document.body.classList.contains('has-flow-view');
  let ticking = false;

  function applyParallax() {
    const width = gridContainer.clientWidth;
    const allItems = gridContainer.querySelectorAll('.work-item');

    allItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const offset = (centerX - width / 2) / width;
      const translateY = offset * 20;
      const rotateZ = offset * -4;

      item.style.transform = `translateY(${translateY}px) rotateZ(${rotateZ}deg)`;
    });

    ticking = false;
  }

  window.addEventListener('wheel', (e) => {
    if (!isFlowMode()) return;
    e.preventDefault();

    gridContainer.scrollLeft -= e.deltaY * 1.1;
    ensureInfiniteScroll();

    if (!ticking) {
      window.requestAnimationFrame(applyParallax);
      ticking = true;
    }
  }, { passive: false });

  let isDown = false;
  let startX = 0;
  let scrollLeftStart = 0;

  gridContainer.addEventListener('mousedown', (e) => {
    if (!isFlowMode()) return;
    isDown = true;
    gridContainer.classList.add('is-dragging');
    startX = e.pageX - gridContainer.offsetLeft;
    scrollLeftStart = gridContainer.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDown = false;
    gridContainer.classList.remove('is-dragging');
  });

  window.addEventListener('mouseleave', () => {
    isDown = false;
    gridContainer.classList.remove('is-dragging');
  });

  gridContainer.addEventListener('mousemove', (e) => {
    if (!isDown || !isFlowMode()) return;
    e.preventDefault();

    const x = e.pageX - gridContainer.offsetLeft;
    const walk = x - startX;
    gridContainer.scrollLeft = scrollLeftStart - walk;
    ensureInfiniteScroll();

    if (!ticking) {
      window.requestAnimationFrame(applyParallax);
      ticking = true;
    }
  });

  let touchStartX = 0;
  let touchScrollLeftStart = 0;

  gridContainer.addEventListener('touchstart', (e) => {
    if (!isFlowMode()) return;
    const touch = e.touches[0];
    touchStartX = touch.pageX;
    touchScrollLeftStart = gridContainer.scrollLeft;
  }, { passive: true });

  gridContainer.addEventListener('touchmove', (e) => {
    if (!isFlowMode()) return;
    const touch = e.touches[0];
    const dx = touch.pageX - touchStartX;
    gridContainer.scrollLeft = touchScrollLeftStart - dx;
    ensureInfiniteScroll();

    if (!ticking) {
      window.requestAnimationFrame(applyParallax);
      ticking = true;
    }
  }, { passive: true });
});