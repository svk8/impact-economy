/* ==========================================================================
   3 Dignified, Restrained Hero Impact Animations — HiDPI 60fps Engine
   Modes:
     1. 'ripple'        — Резонанс влияния (Architectural concentric waves)
     2. 'guilloche'     — Изолинии / Гильош (Fine engraved harmonic field)
     3. 'constellation' — Сеть влияния (Quiet institutional graph + pulses)
   Synced dynamically with all 5 Neumorphism 2.0 color schemes, smooth pointer
   response, prefers-reduced-motion, and clean SPA mount/unmount.
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  let activeCleanup = null;

  function getPalette() {
    const pal = window.IPV.getMotionPalette && window.IPV.getMotionPalette();
    return pal || {
      accent: '198, 29, 18',
      gold:   '176, 134, 59',
      ink:    '24, 23, 22',
      isDark: false
    };
  }

  function getMode() {
    return (window.IPV.getHeroAnim && window.IPV.getHeroAnim()) || 'ripple';
  }

  function getAnimSettings() {
    const s = window.IPV.getHeroAnimSettings && window.IPV.getHeroAnimSettings();
    return s || { visibility: 1.2, speed: 1.0 };
  }

  /* ------------------------------------------------------------------------
     VARIANT 1: RESONANCE — Architectural Concentric Ripples of Influence
     ------------------------------------------------------------------------ */
  function renderRipple(ctx, t, ptr, W, H, dpr, pal, vis) {
    const isNarrow = W / dpr < 760;
    const cx = W * (isNarrow ? 0.52 : 0.64) + (ptr.x - 0.5) * 34 * dpr;
    const cy = H * (isNarrow ? 0.34 : 0.50) + (ptr.y - 0.5) * 26 * dpr;
    const maxR = Math.hypot(W, H) * (isNarrow ? 0.72 : 0.58);
    const boost = (pal.isDark ? 1.35 : 1.0) * vis;

    // Very subtle radial atmospheric glow at impact origin
    const glow = ctx.createRadialGradient(cx, cy, 4 * dpr, cx, cy, maxR * 0.52);
    glow.addColorStop(0, `rgba(${pal.accent}, ${0.095 * boost})`);
    glow.addColorStop(0.5, `rgba(${pal.gold}, ${0.035 * boost})`);
    glow.addColorStop(1, `rgba(${pal.accent}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Subtle architectural crosshair & precision axes
    ctx.save();
    ctx.strokeStyle = `rgba(${pal.ink}, ${pal.isDark ? 0.06 : 0.045})`;
    ctx.lineWidth = 1 * dpr;
    ctx.setLineDash([4 * dpr, 8 * dpr]);
    ctx.beginPath();
    ctx.moveTo(cx - maxR * 0.85, cy);
    ctx.lineTo(cx + maxR * 0.85, cy);
    ctx.moveTo(cx, cy - maxR * 0.85);
    ctx.lineTo(cx, cy + maxR * 0.85);
    ctx.stroke();
    ctx.restore();

    // 7 slow, dignified expanding concentric resonance rings
    const ringCount = 7;
    const cycle = 14.0; // calm, stately 14-second expansion
    for (let i = 0; i < ringCount; i++) {
      const p = ((t / cycle) + i / ringCount) % 1;
      const eased = 1 - Math.pow(1 - p, 1.55);
      const r = 26 * dpr + eased * maxR;
      const fade = Math.sin(p * Math.PI);
      const alpha = fade * (i % 2 === 0 ? 0.24 : 0.14) * boost;

      // Slightly elliptical perspective ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1.16, 0.88);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.strokeStyle = i % 3 === 0
        ? `rgba(${pal.gold}, ${alpha * 0.95})`
        : `rgba(${pal.accent}, ${alpha})`;
      ctx.lineWidth = (i % 2 === 0 ? 1.25 : 0.85) * dpr;
      ctx.stroke();

      // Delicate orbiting impact node along selected rings
      if (i % 2 === 0 && fade > 0.12) {
        const ang = t * (0.09 + i * 0.015) * (i % 4 === 0 ? 1 : -1) + i * 1.45;
        const nx = Math.cos(ang) * r;
        const ny = Math.sin(ang) * r;
        ctx.beginPath();
        ctx.arc(nx, ny, 3.0 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.accent}, ${fade * 0.55 * boost})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, 7.5 * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.accent}, ${fade * 0.22 * boost})`;
        ctx.lineWidth = 0.9 * dpr;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Core harmonic emblem dot at origin
    ctx.beginPath();
    ctx.arc(cx, cy, 4.2 * dpr, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${pal.accent}, ${0.52 * boost})`;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 14 * dpr + Math.sin(t * 1.2) * 2.5 * dpr, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${pal.gold}, ${0.32 * boost})`;
    ctx.lineWidth = 1.0 * dpr;
    ctx.stroke();
  }

  /* ------------------------------------------------------------------------
     VARIANT 2: GUILLOCHE — Fine Engraved Isolines / Field of Influence
     ------------------------------------------------------------------------ */
  function renderGuilloche(ctx, t, ptr, W, H, dpr, pal, vis) {
    const lines = W / dpr < 760 ? 14 : 20;
    const boost = (pal.isDark ? 1.38 : 1.0) * vis;
    const stepX = Math.max(14, Math.floor(W / 68));

    // Gentle ambient tint on right side
    const glow = ctx.createRadialGradient(W * 0.72, H * 0.44, 10, W * 0.72, H * 0.44, W * 0.45);
    glow.addColorStop(0, `rgba(${pal.accent}, ${0.075 * boost})`);
    glow.addColorStop(1, `rgba(${pal.accent}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const ptrPullY = (ptr.y - 0.5) * 44 * dpr;
    const ptrX = ptr.x;

    for (let s = 0; s < lines; s++) {
      const f = s / (lines - 1); // 0..1
      const centered = f - 0.5;
      const edgeBell = Math.sin(f * Math.PI);

      ctx.beginPath();
      for (let x = -stepX; x <= W + stepX; x += stepX) {
        const nx = x / W;
        // Diagonal stately sweep rising slightly toward the right KPI panel
        const baseY = H * (0.64 - nx * 0.24);
        // Slow harmonic guilloche weave
        const waveA = Math.sin(nx * 3.2 - t * 0.32 + f * 1.15) * (H * 0.085);
        const waveB = Math.cos(nx * 5.6 + t * 0.21 - f * 2.1) * (H * 0.032);
        const spread = centered * (H * 0.34) * (0.55 + 0.45 * Math.cos(nx * 2.5 - t * 0.18));

        // Subtle local pointer lens deflection
        const dx = nx - ptrX;
        const lens = Math.exp(-dx * dx * 9.0) * ptrPullY * (0.4 + edgeBell * 0.6);

        const y = baseY + waveA + waveB + spread + lens;
        if (x === -stepX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Horizontal gradient so left side behind headline stays ultra-quiet
      const grad = ctx.createLinearGradient(0, 0, W, 0);
      const isGold = s % 5 === 2;
      const col = isGold ? pal.gold : (s % 3 === 0 ? pal.ink : pal.accent);
      const peakA = (isGold ? 0.24 : (s % 3 === 0 ? 0.11 : 0.26)) * (0.35 + 0.65 * edgeBell) * boost;

      grad.addColorStop(0.0,  `rgba(${col}, ${peakA * 0.18})`);
      grad.addColorStop(0.32, `rgba(${col}, ${peakA * 0.45})`);
      grad.addColorStop(0.68, `rgba(${col}, ${peakA})`);
      grad.addColorStop(1.0,  `rgba(${col}, ${peakA * 0.52})`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = (edgeBell > 0.72 ? 1.25 : 0.85) * dpr;
      ctx.stroke();
    }
  }

  /* ------------------------------------------------------------------------
     VARIANT 3: CONSTELLATION — Institutional Network & Travelling Impulses
     ------------------------------------------------------------------------ */
  function createNetworkState() {
    // Deterministic well-composed node layout (normalized 0..1) biased gracefully across Hero
    const coords = [
      [0.14, 0.22], [0.26, 0.78], [0.34, 0.44], [0.42, 0.18], [0.45, 0.68],
      [0.52, 0.36], [0.56, 0.84], [0.60, 0.16], [0.62, 0.54], [0.68, 0.32],
      [0.72, 0.72], [0.76, 0.18], [0.79, 0.48], [0.84, 0.82], [0.87, 0.28],
      [0.92, 0.58], [0.94, 0.16], [0.48, 0.52], [0.66, 0.86], [0.38, 0.86],
      [0.82, 0.62], [0.55, 0.22], [0.74, 0.40], [0.22, 0.52]
    ];
    const nodes = coords.map((c, idx) => ({
      bx: c[0],
      by: c[1],
      phaseX: idx * 1.37,
      phaseY: idx * 2.11,
      amp: 0.008 + (idx % 4) * 0.0035,
      major: idx === 5 || idx === 8 || idx === 9 || idx === 12 || idx === 22
    }));

    const pulses = [
      { from: 8, to: 12, offset: 0.0, speed: 0.24 },
      { from: 5, to: 8,  offset: 0.35, speed: 0.21 },
      { from: 9, to: 14, offset: 0.62, speed: 0.23 },
      { from: 12, to: 15, offset: 0.18, speed: 0.20 },
      { from: 8, to: 10, offset: 0.78, speed: 0.22 }
    ];

    return { nodes, pulses };
  }

  function renderConstellation(ctx, t, ptr, W, H, dpr, pal, net, vis) {
    const boost = (pal.isDark ? 1.35 : 1.0) * vis;
    const pts = net.nodes.map(n => {
      const ox = Math.sin(t * 0.32 + n.phaseX) * n.amp * W;
      const oy = Math.cos(t * 0.28 + n.phaseY) * n.amp * H;
      const px = n.bx * W + ox + (ptr.x - 0.5) * (n.major ? 18 : 10) * dpr;
      const py = n.by * H + oy + (ptr.y - 0.5) * (n.major ? 14 : 8) * dpr;
      return { x: px, y: py, major: n.major, bx: n.bx };
    });

    const maxDist = Math.min(W, H) * 0.34;

    // Quiet geometric links
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const proximity = 1 - dist / maxDist;
          const rightBias = 0.32 + 0.68 * Math.min(1, (pts[i].bx + pts[j].bx) * 0.62);
          const isKeyEdge = pts[i].major && pts[j].major;
          const alpha = proximity * rightBias * (isKeyEdge ? 0.26 : 0.13) * boost;

          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = isKeyEdge
            ? `rgba(${pal.accent}, ${alpha})`
            : `rgba(${pal.ink}, ${alpha})`;
          ctx.lineWidth = (isKeyEdge ? 1.1 : 0.75) * dpr;
          ctx.stroke();
        }
      }
    }

    // Travelling restrained impulses of influence along key links
    net.pulses.forEach(p => {
      const a = pts[p.from];
      const b = pts[p.to];
      if (!a || !b) return;
      const prog = (t * p.speed + p.offset) % 1.45;
      if (prog <= 1.0) {
        const x = a.x + (b.x - a.x) * prog;
        const y = a.y + (b.y - a.y) * prog;
        const fade = Math.sin(prog * Math.PI);

        // Highlight active segment gently
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${pal.accent}, ${fade * 0.32 * boost})`;
        ctx.lineWidth = 1.3 * dpr;
        ctx.stroke();

        // Travelling luminous dot
        ctx.beginPath();
        ctx.arc(x, y, 2.8 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.accent}, ${fade * 0.85 * boost})`;
        ctx.fill();

        // Soft arrival halo near destination
        if (prog > 0.78) {
          const arrival = (prog - 0.78) / 0.22;
          ctx.beginPath();
          ctx.arc(b.x, b.y, (5 + arrival * 16) * dpr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${pal.gold}, ${(1 - arrival) * 0.42 * boost})`;
          ctx.lineWidth = 1.0 * dpr;
          ctx.stroke();
        }
      }
    });

    // Nodes (major anchor nodes get subtle double halo)
    pts.forEach(pt => {
      const rightBias = 0.35 + 0.65 * pt.bx;
      if (pt.major) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 8.5 * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.gold}, ${0.28 * rightBias * boost})`;
        ctx.lineWidth = 0.9 * dpr;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.accent}, ${0.65 * rightBias * boost})`;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.0 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.ink}, ${0.26 * rightBias * boost})`;
        ctx.fill();
      }
    });
  }

  window.IPV.unmountHeroWave = function () {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
  };

  window.IPV.mountHeroWave = function () {
    window.IPV.unmountHeroWave();

    const canvas = document.getElementById('hero-wave-canvas');
    if (!canvas) return;
    const hero = canvas.closest('.hero');
    if (!hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.setAttribute('data-engine', 'impact-2d');

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetPtr = { x: 0.65, y: 0.48 };
    const smoothPtr = { x: 0.65, y: 0.48 };
    const netState = createNetworkState();
    let rafId = null;
    let W = 1;
    let H = 1;
    let dpr = 1;

    function resize() {
      const rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      W = Math.max(1, Math.floor(rect.width * dpr));
      H = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = W;
      canvas.height = H;
    }

    function updatePointer(clientX, clientY) {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPtr.x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      targetPtr.y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    }

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onLeave = () => {
      targetPtr.x = 0.65;
      targetPtr.y = 0.48;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('touchmove', onTouchMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });

    let lastNow = performance.now();
    let simTime = reducedMotion ? 4.2 : 0;

    function frame(now) {
      const dt = Math.min(0.1, Math.max(0, (now - lastNow) * 0.001));
      lastNow = now;

      const settings = getAnimSettings();
      const vis = Math.max(0, Math.min(2.5, settings.visibility));
      const spd = Math.max(0, Math.min(3.0, settings.speed));

      if (!reducedMotion) {
        simTime += dt * spd;
      }

      smoothPtr.x += (targetPtr.x - smoothPtr.x) * 0.05;
      smoothPtr.y += (targetPtr.y - smoothPtr.y) * 0.05;

      const pal = getPalette();
      const mode = getMode();
      canvas.setAttribute('data-anim', mode);

      ctx.clearRect(0, 0, W, H);
      if (vis > 0.005) {
        if (mode === 'guilloche') {
          renderGuilloche(ctx, simTime, smoothPtr, W, H, dpr, pal, vis);
        } else if (mode === 'constellation') {
          renderConstellation(ctx, simTime, smoothPtr, W, H, dpr, pal, netState, vis);
        } else {
          renderRipple(ctx, simTime, smoothPtr, W, H, dpr, pal, vis);
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);

    activeCleanup = function () {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('touchmove', onTouchMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  };
})();
