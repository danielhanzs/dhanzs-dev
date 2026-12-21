// Interactive mouse-driven engine, theme controller, mobile drawer, copy snippets & gallery lightbox.
// Respects prefers-reduced-motion and WCAG 2.1 AA keyboard navigation.

interface CleanupFn {
  (): void;
}

let activeCleanups: CleanupFn[] = [];

function cleanupAll() {
  for (const fn of activeCleanups) {
    try {
      fn();
    } catch {
      // Ignore cleanup error
    }
  }
  activeCleanups = [];
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function hasFinePointer(): boolean {
  return window.matchMedia('(pointer: fine)').matches;
}

// 1. Theme switcher
function initThemeToggle() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const root = document.documentElement;

  const syncAria = (theme: string) => {
    const isLight = theme === 'light';
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isLight));
      const darkIcon = btn.querySelector<HTMLElement>('[data-icon-dark]');
      const lightIcon = btn.querySelector<HTMLElement>('[data-icon-light]');
      if (darkIcon && lightIcon) {
        darkIcon.classList.toggle('hidden', isLight);
        lightIcon.classList.toggle('hidden', !isLight);
      }
    });
  };

  const current = root.dataset.theme === 'light' ? 'light' : 'dark';
  syncAria(current);

  buttons.forEach((btn) => {
    const onClick = () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem('dhanzs-theme', next);
      } catch {
        // Ignore storage error
      }
      syncAria(next);
      window.dispatchEvent(new CustomEvent('dhanzs:theme-change', { detail: { theme: next } }));
    };
    btn.addEventListener('click', onClick);
    activeCleanups.push(() => btn.removeEventListener('click', onClick));
  });
}

// 2. Mobile navigation drawer
function initMobileMenu() {
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-menu]');
  if (!toggleBtn || !drawer) return;

  const setOpen = (open: boolean) => {
    toggleBtn.setAttribute('aria-expanded', String(open));
    drawer.classList.toggle('hidden', !open);
  };

  const onToggle = () => {
    const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  };

  const links = drawer.querySelectorAll('a');
  const onLinkClick = () => setOpen(false);

  toggleBtn.addEventListener('click', onToggle);
  document.addEventListener('keydown', onKeyDown);
  links.forEach((a) => a.addEventListener('click', onLinkClick));

  activeCleanups.push(() => {
    toggleBtn.removeEventListener('click', onToggle);
    document.removeEventListener('keydown', onKeyDown);
    links.forEach((a) => a.removeEventListener('click', onLinkClick));
  });
}

// 3. Page-wide subtle cursor aura
function initCursorAura() {
  if (prefersReducedMotion() || !hasFinePointer()) return;
  const root = document.documentElement;
  let rafId = 0;
  let x = -999;
  let y = -999;

  const update = () => {
    rafId = 0;
    root.style.setProperty('--page-mouse-x', `${x}px`);
    root.style.setProperty('--page-mouse-y', `${y}px`);
  };

  const onMove = (e: PointerEvent) => {
    x = e.clientX;
    y = e.clientY;
    if (!rafId) {
      rafId = requestAnimationFrame(update);
    }
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  activeCleanups.push(() => {
    window.removeEventListener('pointermove', onMove);
    if (rafId) cancelAnimationFrame(rafId);
  });
}

// 4. Card spotlight glow
function initGlowCards() {
  if (prefersReducedMotion() || !hasFinePointer()) return;
  const cards = document.querySelectorAll<HTMLElement>('[data-glow-card]');

  cards.forEach((card) => {
    let rafId = 0;
    let clientX = 0;
    let clientY = 0;

    const update = () => {
      rafId = 0;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
    };

    const onMove = (e: PointerEvent) => {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    activeCleanups.push(() => {
      card.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    });
  });
}

// 5. 3D Tilt + glare on cards
function initTiltCards() {
  if (prefersReducedMotion() || !hasFinePointer()) return;
  const cards = document.querySelectorAll<HTMLElement>('[data-tilt-card]');

  cards.forEach((card) => {
    const maxTilt = Number(card.dataset.tiltMax || 6);
    let rafId = 0;
    let clientX = 0;
    let clientY = 0;

    const update = () => {
      rafId = 0;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0)`;
      card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    };

    const onMove = (e: PointerEvent) => {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onLeave = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      card.style.transform = '';
    };

    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    activeCleanups.push(() => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    });
  });
}

// 6. Magnetic buttons
function initMagneticButtons() {
  if (prefersReducedMotion() || !hasFinePointer()) return;
  const buttons = document.querySelectorAll<HTMLElement>('[data-magnetic]');

  buttons.forEach((btn) => {
    const strength = Number(btn.dataset.magneticStrength || 8);
    let rafId = 0;
    let clientX = 0;
    let clientY = 0;

    const update = () => {
      rafId = 0;
      const rect = btn.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      btn.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onLeave = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      btn.style.transform = '';
    };

    btn.addEventListener('pointermove', onMove, { passive: true });
    btn.addEventListener('pointerleave', onLeave);
    activeCleanups.push(() => {
      btn.removeEventListener('pointermove', onMove);
      btn.removeEventListener('pointerleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    });
  });
}

// 7. Scroll reveal animations
function initScrollReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!els.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-ready');
  const vh = window.innerHeight || 900;

  const revealEl = (el: HTMLElement) => {
    const delay = el.dataset.revealDelay;
    if (delay) {
      el.style.transitionDelay = `${Math.min(Number(delay), 120)}ms`;
    }
    el.classList.add('is-visible');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealEl(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '140px 0px 140px 0px' }
  );

  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 1.15) {
      revealEl(el);
    } else {
      observer.observe(el);
    }
  });
  activeCleanups.push(() => observer.disconnect());
}

// 8. Interactive Orbital Canvas in Hero
function initOrbitalCanvas() {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-orbital-canvas]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = prefersReducedMotion();
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = 0;
  let isVisible = true;

  const pointer = { x: -9999, y: -9999, active: false, smoothX: 0, smoothY: 0 };

  interface OrbitalNode {
    ringIndex: number;
    angle: number;
    speed: number;
    size: number;
    hueOffset: number;
  }

  interface StarParticle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    alpha: number;
  }

  const rings = [
    { rxRatio: 0.24, ryRatio: 0.13, tilt: -0.32 },
    { rxRatio: 0.36, ryRatio: 0.19, tilt: 0.24 },
    { rxRatio: 0.48, ryRatio: 0.25, tilt: -0.14 },
  ];

  const nodes: OrbitalNode[] = Array.from({ length: 14 }, (_, i) => ({
    ringIndex: i % rings.length,
    angle: (i / 14) * Math.PI * 2,
    speed: (0.0022 + (i % 3) * 0.0011) * (i % 2 === 0 ? 1 : -1),
    size: 2.4 + (i % 3) * 1.1,
    hueOffset: i * 12,
  }));

  const particles: StarParticle[] = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00025,
    vy: (Math.random() - 0.5) * 0.00025,
    r: 1.1 + Math.random() * 1.8,
    alpha: 0.2 + Math.random() * 0.45,
  }));

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const getPalette = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    // Ctrl Space's pages: phosphor green.
    if (document.documentElement.dataset.page === 'ctrl-space') {
      return isLight
        ? {
            ring: 'rgba(18, 138, 0, 0.16)',
            ringHighlight: 'rgba(18, 138, 0, 0.36)',
            node: 'rgba(15, 122, 0, 0.85)',
            tether: 'rgba(18, 138, 0, 0.28)',
            particle: 'rgba(18, 138, 0, ',
            glow: 'rgba(47, 196, 20, 0.14)',
          }
        : {
            ring: 'rgba(76, 245, 42, 0.16)',
            ringHighlight: 'rgba(93, 247, 54, 0.45)',
            node: 'rgba(93, 247, 54, 0.92)',
            tether: 'rgba(76, 245, 42, 0.35)',
            particle: 'rgba(160, 255, 140, ',
            glow: 'rgba(76, 245, 42, 0.22)',
          };
    }
    return isLight
      ? {
          ring: 'rgba(126, 34, 206, 0.16)',
          ringHighlight: 'rgba(147, 51, 234, 0.36)',
          node: 'rgba(107, 33, 168, 0.85)',
          tether: 'rgba(126, 34, 206, 0.28)',
          particle: 'rgba(126, 34, 206, ',
          glow: 'rgba(168, 85, 247, 0.14)',
        }
      : {
          ring: 'rgba(192, 132, 252, 0.16)',
          ringHighlight: 'rgba(232, 121, 249, 0.45)',
          node: 'rgba(232, 121, 249, 0.92)',
          tether: 'rgba(192, 132, 252, 0.35)',
          particle: 'rgba(216, 180, 254, ',
          glow: 'rgba(168, 85, 247, 0.22)',
        };
  };

  const drawFrame = () => {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const palette = getPalette();

    const targetParallaxX = pointer.active ? (pointer.x - width / 2) * 0.035 : 0;
    const targetParallaxY = pointer.active ? (pointer.y - height / 2) * 0.035 : 0;
    pointer.smoothX += (targetParallaxX - pointer.smoothX) * 0.08;
    pointer.smoothY += (targetParallaxY - pointer.smoothY) * 0.08;

    const cx = width * 0.64 + pointer.smoothX;
    const cy = height * 0.48 + pointer.smoothY;
    const baseScale = Math.min(width * 1.05, height * 1.5);

    // Ambient center glow
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseScale * 0.45);
    grad.addColorStop(0, palette.glow);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, baseScale * 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Floating background particles with mouse repulsion/attraction
    for (const p of particles) {
      if (!reduced) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
      }
      const px = p.x * width + pointer.smoothX * 0.4;
      const py = p.y * height + pointer.smoothY * 0.4;

      if (pointer.active) {
        const dist = Math.hypot(pointer.x - px, pointer.y - py);
        if (dist < 150) {
          ctx.strokeStyle = palette.tether;
          ctx.lineWidth = (1 - dist / 150) * 1.1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `${palette.particle}${p.alpha})`;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw orbital rings
    rings.forEach((ring, idx) => {
      const rx = baseScale * ring.rxRatio;
      const ry = baseScale * ring.ryRatio;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ring.tilt);
      ctx.strokeStyle = idx === 1 ? palette.ringHighlight : palette.ring;
      ctx.lineWidth = idx === 1 ? 1.4 : 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // Draw orbital nodes + mouse tether lines
    const nodePositions: { x: number; y: number; size: number }[] = [];
    for (const n of nodes) {
      if (!reduced) {
        n.angle += n.speed;
      }
      const ring = rings[n.ringIndex];
      const rx = baseScale * ring.rxRatio;
      const ry = baseScale * ring.ryRatio;
      const lx = Math.cos(n.angle) * rx;
      const ly = Math.sin(n.angle) * ry;
      const cosT = Math.cos(ring.tilt);
      const sinT = Math.sin(ring.tilt);
      const nx = cx + lx * cosT - ly * sinT;
      const ny = cy + lx * sinT + ly * cosT;
      nodePositions.push({ x: nx, y: ny, size: n.size });

      if (pointer.active) {
        const dist = Math.hypot(pointer.x - nx, pointer.y - ny);
        if (dist < 210) {
          ctx.strokeStyle = palette.tether;
          ctx.lineWidth = (1 - dist / 210) * 1.8;
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = palette.node;
      ctx.beginPath();
      ctx.arc(nx, ny, n.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle node-to-node constellations when close
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const d = Math.hypot(
          nodePositions[i].x - nodePositions[j].x,
          nodePositions[i].y - nodePositions[j].y
        );
        if (d < 110) {
          ctx.strokeStyle = palette.ring;
          ctx.lineWidth = (1 - d / 110) * 0.9;
          ctx.beginPath();
          ctx.moveTo(nodePositions[i].x, nodePositions[i].y);
          ctx.lineTo(nodePositions[j].x, nodePositions[j].y);
          ctx.stroke();
        }
      }
    }
  };

  const loop = () => {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }
    drawFrame();
    if (!reduced) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const start = () => {
    if (!rafId && isVisible && !document.hidden) {
      if (reduced) {
        drawFrame();
      } else {
        rafId = requestAnimationFrame(loop);
      }
    }
  };

  const stop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const heroSection = canvas.closest('section') || canvas.parentElement;
  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  };
  const onPointerLeave = () => {
    pointer.active = false;
  };

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };

  const onThemeChange = () => {
    if (reduced) drawFrame();
  };

  resize();
  start();

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('dhanzs:theme-change', onThemeChange);
  if (heroSection && hasFinePointer()) {
    heroSection.addEventListener('pointermove', onPointerMove as EventListener, { passive: true });
    heroSection.addEventListener('pointerleave', onPointerLeave);
  }

  let io: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) start();
      else stop();
    });
    io.observe(canvas);
  }

  activeCleanups.push(() => {
    stop();
    io?.disconnect();
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('dhanzs:theme-change', onThemeChange);
    if (heroSection && hasFinePointer()) {
      heroSection.removeEventListener('pointermove', onPointerMove as EventListener);
      heroSection.removeEventListener('pointerleave', onPointerLeave);
    }
  });
}

// 9. Copy-to-clipboard code blocks
function initCopyButtons() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy-target]');
  buttons.forEach((btn) => {
    const defaultLabel = btn.dataset.copyLabel || 'Copy';
    const copiedLabel = btn.dataset.copiedLabel || 'Copied!';
    const targetId = btn.dataset.copyTarget;
    if (!targetId) return;

    const onClick = async () => {
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent?.trim() || '');
        const labelSpan = btn.querySelector<HTMLElement>('[data-copy-text]');
        if (labelSpan) labelSpan.textContent = copiedLabel;
        btn.setAttribute('data-copied', 'true');
        window.setTimeout(() => {
          if (labelSpan) labelSpan.textContent = defaultLabel;
          btn.removeAttribute('data-copied');
        }, 2000);
      } catch {
        // Fallback ignore
      }
    };

    btn.addEventListener('click', onClick);
    activeCleanups.push(() => btn.removeEventListener('click', onClick));
  });
}

// 10. Accessible Ctrl Space Gallery Lightbox
function initLightbox() {
  const dialog = document.querySelector<HTMLElement>('[data-lightbox]');
  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lightbox-trigger]'));
  if (!dialog || !triggers.length) return;

  const imgEl = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const captionEl = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const counterEl = dialog.querySelector<HTMLElement>('[data-lightbox-counter]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const backdrop = dialog.querySelector<HTMLElement>('[data-lightbox-backdrop]');

  let currentIndex = 0;
  let lastFocused: HTMLElement | null = null;

  const render = (index: number) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const item = triggers[currentIndex];
    const src = item.dataset.src || '';
    const alt = item.dataset.alt || '';
    const caption = item.dataset.caption || '';

    if (imgEl) {
      imgEl.src = src;
      imgEl.alt = alt;
    }
    if (captionEl) captionEl.textContent = caption;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${triggers.length}`;
  };

  const open = (index: number, triggerEl: HTMLElement) => {
    lastFocused = triggerEl;
    render(index);
    dialog.classList.remove('hidden');
    dialog.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const close = () => {
    dialog.classList.add('hidden');
    dialog.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocused?.focus();
  };

  triggers.forEach((btn, idx) => {
    const onClick = () => open(idx, btn);
    btn.addEventListener('click', onClick);
    activeCleanups.push(() => btn.removeEventListener('click', onClick));
  });

  const onClose = () => close();
  const onPrev = () => render(currentIndex - 1);
  const onNext = () => render(currentIndex + 1);
  const onKeyDown = (e: KeyboardEvent) => {
    if (dialog.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      render(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      render(currentIndex + 1);
    }
  };

  closeBtn?.addEventListener('click', onClose);
  backdrop?.addEventListener('click', onClose);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);
  document.addEventListener('keydown', onKeyDown);

  activeCleanups.push(() => {
    closeBtn?.removeEventListener('click', onClose);
    backdrop?.removeEventListener('click', onClose);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    document.removeEventListener('keydown', onKeyDown);
    document.body.style.overflow = '';
  });
}

// 11. Animated demo category filter
function initDemoFilters() {
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-demo-filter]'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-demo-card]'));
  if (!filterBtns.length || !cards.length) return;

  const setCategory = (category: string) => {
    filterBtns.forEach((btn) => {
      const active = btn.dataset.demoFilter === category;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-[var(--accent-solid)]', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('border-transparent', active);
      btn.classList.toggle('bg-[var(--bg-elevated)]', !active);
      btn.classList.toggle('text-[var(--text-secondary)]', !active);
      btn.classList.toggle('border-[var(--border-subtle)]', !active);
    });

    cards.forEach((card) => {
      const match = category === 'all' || card.dataset.demoCategory === category;
      card.classList.toggle('hidden', !match);
    });
  };

  filterBtns.forEach((btn) => {
    const onClick = () => {
      const cat = btn.dataset.demoFilter || 'all';
      setCategory(cat);
    };
    btn.addEventListener('click', onClick);
    activeCleanups.push(() => btn.removeEventListener('click', onClick));
  });
}

// 12. Infinite screenshot carousel controls & lightbox clone proxy
function initGalleryCarousel() {
  const viewport = document.querySelector<HTMLElement>('[data-carousel-viewport]');
  const track = document.querySelector<HTMLElement>('[data-carousel-track]');
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-carousel-toggle]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!viewport || !track) return;

  const pauseIcon = toggleBtn?.querySelector<HTMLElement>('[data-carousel-icon-pause]');
  const playIcon = toggleBtn?.querySelector<HTMLElement>('[data-carousel-icon-play]');

  const setPaused = (paused: boolean) => {
    track.dataset.carouselPaused = String(paused);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(paused));
      const label = paused
        ? toggleBtn.dataset.labelPlay || 'Play carousel'
        : toggleBtn.dataset.labelPause || 'Pause carousel';
      toggleBtn.setAttribute('aria-label', label);
    }
    pauseIcon?.classList.toggle('hidden', paused);
    playIcon?.classList.toggle('hidden', !paused);
  };

  const onToggle = () => {
    const isPaused = track.dataset.carouselPaused === 'true';
    setPaused(!isPaused);
  };

  const stepCarousel = (dir: 1 | -1) => {
    const anim = track.getAnimations?.()[0];
    if (anim && typeof anim.currentTime === 'number') {
      const duration = 38000;
      const step = duration / 5;
      const nextTime = ((anim.currentTime + dir * step) % duration + duration) % duration;
      anim.currentTime = nextTime;
    } else {
      viewport.scrollBy({ left: dir * 390, behavior: 'smooth' });
    }
  };

  const onPrev = () => stepCarousel(-1);
  const onNext = () => stepCarousel(1);

  toggleBtn?.addEventListener('click', onToggle);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);

  const primaryTriggers = Array.from(
    track.querySelectorAll<HTMLButtonElement>('[data-lightbox-trigger]')
  );
  const proxyButtons = Array.from(
    track.querySelectorAll<HTMLButtonElement>('[data-lightbox-proxy]')
  );
  proxyButtons.forEach((btn) => {
    const onProxyClick = () => {
      const idx = Number(btn.dataset.lightboxProxy || 0);
      primaryTriggers[idx]?.click();
    };
    btn.addEventListener('click', onProxyClick);
    activeCleanups.push(() => btn.removeEventListener('click', onProxyClick));
  });

  activeCleanups.push(() => {
    toggleBtn?.removeEventListener('click', onToggle);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
  });
}

function boot() {
  cleanupAll();
  initThemeToggle();
  initMobileMenu();
  initCursorAura();
  initGlowCards();
  initTiltCards();
  initMagneticButtons();
  initScrollReveal();
  initOrbitalCanvas();
  initCopyButtons();
  initLightbox();
  initDemoFilters();
  initGalleryCarousel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', cleanupAll);
