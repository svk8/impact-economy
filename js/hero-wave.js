/* ==========================================================================
   7 Curated Hero Background Modes — HiDPI 60fps Engine
   1. 'ripple'        — Резонанс влияния (Concentric architectural orbits)
   2. 'guilloche'     — Изолинии / Гильош (Fine engraved harmonic field)
   3. 'constellation' — Сеть влияния (Institutional graph + travelling pulses)
   4. 'meridian'      — Глобус / Меридианы (3D orthographic rotating sphere)
   5. 'aurora'        — Световые сферы (Soft ambient atmospheric light mesh)
   6. 'ribbon3d'      — Шёлковая лента (Calm sculpted pleated silk wave)
   7. 'livephoto'     — Живое фото (Cinematic Ken Burns architecture + dust)
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  let activeCleanup = null;

  // Lazy-preloaded architectural live photo
  const heroPhoto = new Image();
  let heroPhotoReady = false;
  heroPhoto.onload = function () { heroPhotoReady = true; };
  heroPhoto.src = 'assets/hero-photo.jpg';

  function getPalette() {
    const pal = window.IPV.getMotionPalette && window.IPV.getMotionPalette();
    return pal || {
      accent: '198, 29, 18',
      gold:   '176, 134, 59',
      ink:    '24, 23, 22',
      bgRgb:  '236, 232, 225',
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
     1. RESONANCE — Concentric Orbits of Influence
     ------------------------------------------------------------------------ */
  function renderRipple(ctx, t, ptr, W, H, dpr, pal, vis) {
    const isNarrow = W / dpr < 760;
    const cx = W * (isNarrow ? 0.52 : 0.64) + (ptr.x - 0.5) * 34 * dpr;
    const cy = H * (isNarrow ? 0.34 : 0.50) + (ptr.y - 0.5) * 26 * dpr;
    const maxR = Math.hypot(W, H) * (isNarrow ? 0.72 : 0.58);
    const boost = (pal.isDark ? 1.35 : 1.0) * vis;

    const glow = ctx.createRadialGradient(cx, cy, 4 * dpr, cx, cy, maxR * 0.52);
    glow.addColorStop(0, `rgba(${pal.accent}, ${Math.min(0.45, 0.095 * boost)})`);
    glow.addColorStop(0.5, `rgba(${pal.gold}, ${Math.min(0.25, 0.035 * boost)})`);
    glow.addColorStop(1, `rgba(${pal.accent}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = `rgba(${pal.ink}, ${Math.min(0.25, (pal.isDark ? 0.06 : 0.045) * vis)})`;
    ctx.lineWidth = 1 * dpr;
    ctx.setLineDash([4 * dpr, 8 * dpr]);
    ctx.beginPath();
    ctx.moveTo(cx - maxR * 0.85, cy);
    ctx.lineTo(cx + maxR * 0.85, cy);
    ctx.moveTo(cx, cy - maxR * 0.85);
    ctx.lineTo(cx, cy + maxR * 0.85);
    ctx.stroke();
    ctx.restore();

    const ringCount = 7;
    const cycle = 14.0;
    for (let i = 0; i < ringCount; i++) {
      const p = ((t / cycle) + i / ringCount) % 1;
      const eased = 1 - Math.pow(1 - p, 1.55);
      const r = 26 * dpr + eased * maxR;
      const fade = Math.sin(p * Math.PI);
      const alpha = Math.min(0.85, fade * (i % 2 === 0 ? 0.24 : 0.14) * boost);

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

      if (i % 2 === 0 && fade > 0.12) {
        const ang = t * (0.09 + i * 0.015) * (i % 4 === 0 ? 1 : -1) + i * 1.45;
        const nx = Math.cos(ang) * r;
        const ny = Math.sin(ang) * r;
        ctx.beginPath();
        ctx.arc(nx, ny, 3.0 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.accent}, ${Math.min(0.95, fade * 0.55 * boost)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, 7.5 * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.accent}, ${Math.min(0.65, fade * 0.22 * boost)})`;
        ctx.lineWidth = 0.9 * dpr;
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 4.2 * dpr, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${pal.accent}, ${Math.min(0.9, 0.52 * boost)})`;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, 14 * dpr + Math.sin(t * 1.2) * 2.5 * dpr, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${pal.gold}, ${Math.min(0.75, 0.32 * boost)})`;
    ctx.lineWidth = 1.0 * dpr;
    ctx.stroke();
  }

  /* ------------------------------------------------------------------------
     2. GUILLOCHE — Fine Engraved Isolines / Field of Influence
     ------------------------------------------------------------------------ */
  function renderGuilloche(ctx, t, ptr, W, H, dpr, pal, vis) {
    const lines = W / dpr < 760 ? 14 : 20;
    const boost = (pal.isDark ? 1.38 : 1.0) * vis;
    const stepX = Math.max(14, Math.floor(W / 68));

    const glow = ctx.createRadialGradient(W * 0.72, H * 0.44, 10, W * 0.72, H * 0.44, W * 0.45);
    glow.addColorStop(0, `rgba(${pal.accent}, ${Math.min(0.35, 0.075 * boost)})`);
    glow.addColorStop(1, `rgba(${pal.accent}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    const ptrPullY = (ptr.y - 0.5) * 44 * dpr;
    const ptrX = ptr.x;

    for (let s = 0; s < lines; s++) {
      const f = s / (lines - 1);
      const centered = f - 0.5;
      const edgeBell = Math.sin(f * Math.PI);

      ctx.beginPath();
      for (let x = -stepX; x <= W + stepX; x += stepX) {
        const nx = x / W;
        const baseY = H * (0.64 - nx * 0.24);
        const waveA = Math.sin(nx * 3.2 - t * 0.32 + f * 1.15) * (H * 0.085);
        const waveB = Math.cos(nx * 5.6 + t * 0.21 - f * 2.1) * (H * 0.032);
        const spread = centered * (H * 0.34) * (0.55 + 0.45 * Math.cos(nx * 2.5 - t * 0.18));
        const dx = nx - ptrX;
        const lens = Math.exp(-dx * dx * 9.0) * ptrPullY * (0.4 + edgeBell * 0.6);
        const y = baseY + waveA + waveB + spread + lens;
        if (x === -stepX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      const grad = ctx.createLinearGradient(0, 0, W, 0);
      const isGold = s % 5 === 2;
      const col = isGold ? pal.gold : (s % 3 === 0 ? pal.ink : pal.accent);
      const peakA = Math.min(0.85, (isGold ? 0.24 : (s % 3 === 0 ? 0.11 : 0.26)) * (0.35 + 0.65 * edgeBell) * boost);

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
     3. CONSTELLATION — Institutional Network & Travelling Impulses
     ------------------------------------------------------------------------ */
  function createNetworkState() {
    const coords = [
      [0.14, 0.22], [0.26, 0.78], [0.34, 0.44], [0.42, 0.18], [0.45, 0.68],
      [0.52, 0.36], [0.56, 0.84], [0.60, 0.16], [0.62, 0.54], [0.68, 0.32],
      [0.72, 0.72], [0.76, 0.18], [0.79, 0.48], [0.84, 0.82], [0.87, 0.28],
      [0.92, 0.58], [0.94, 0.16], [0.48, 0.52], [0.66, 0.86], [0.38, 0.86],
      [0.82, 0.62], [0.55, 0.22], [0.74, 0.40], [0.22, 0.52]
    ];
    const nodes = coords.map((c, idx) => ({
      bx: c[0], by: c[1],
      phaseX: idx * 1.37, phaseY: idx * 2.11,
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
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (dist < maxDist) {
          const proximity = 1 - dist / maxDist;
          const rightBias = 0.32 + 0.68 * Math.min(1, (pts[i].bx + pts[j].bx) * 0.62);
          const isKeyEdge = pts[i].major && pts[j].major;
          const alpha = Math.min(0.75, proximity * rightBias * (isKeyEdge ? 0.26 : 0.13) * boost);
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = isKeyEdge ? `rgba(${pal.accent}, ${alpha})` : `rgba(${pal.ink}, ${alpha})`;
          ctx.lineWidth = (isKeyEdge ? 1.1 : 0.75) * dpr;
          ctx.stroke();
        }
      }
    }

    net.pulses.forEach(p => {
      const a = pts[p.from], b = pts[p.to];
      if (!a || !b) return;
      const prog = (t * p.speed + p.offset) % 1.45;
      if (prog <= 1.0) {
        const x = a.x + (b.x - a.x) * prog;
        const y = a.y + (b.y - a.y) * prog;
        const fade = Math.sin(prog * Math.PI);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(${pal.accent}, ${Math.min(0.8, fade * 0.32 * boost)})`;
        ctx.lineWidth = 1.3 * dpr;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, 2.8 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.accent}, ${Math.min(0.95, fade * 0.85 * boost)})`;
        ctx.fill();

        if (prog > 0.78) {
          const arrival = (prog - 0.78) / 0.22;
          ctx.beginPath();
          ctx.arc(b.x, b.y, (5 + arrival * 16) * dpr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${pal.gold}, ${Math.min(0.8, (1 - arrival) * 0.42 * boost)})`;
          ctx.lineWidth = 1.0 * dpr;
          ctx.stroke();
        }
      }
    });

    pts.forEach(pt => {
      const rightBias = 0.35 + 0.65 * pt.bx;
      if (pt.major) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 8.5 * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.gold}, ${Math.min(0.7, 0.28 * rightBias * boost)})`;
        ctx.lineWidth = 0.9 * dpr;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.accent}, ${Math.min(0.92, 0.65 * rightBias * boost)})`;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.0 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pal.ink}, ${Math.min(0.65, 0.26 * rightBias * boost)})`;
        ctx.fill();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. MERIDIAN — Slowly Rotating 3D Diplomatic Globe Sphere
     ------------------------------------------------------------------------ */
  function renderMeridian(ctx, t, ptr, W, H, dpr, pal, vis) {
    const isNarrow = W / dpr < 760;
    const cx = W * (isNarrow ? 0.50 : 0.60) + (ptr.x - 0.5) * 24 * dpr;
    const cy = H * (isNarrow ? 0.38 : 0.52) + (ptr.y - 0.5) * 18 * dpr;
    const R = Math.min(W, H) * (isNarrow ? 0.44 : 0.56);
    const boost = (pal.isDark ? 1.4 : 1.0) * vis;
    const tilt = 0.36 + (ptr.y - 0.5) * 0.14;
    const rotY = t * 0.14 + (ptr.x - 0.5) * 0.4;

    const sinT = Math.sin(tilt), cosT = Math.cos(tilt);

    function project(lat, lon) {
      const x0 = Math.cos(lat) * Math.sin(lon + rotY);
      const y0 = Math.sin(lat);
      const z0 = Math.cos(lat) * Math.cos(lon + rotY);
      const y1 = y0 * cosT - z0 * sinT;
      const z1 = y0 * sinT + z0 * cosT;
      return { x: cx + x0 * R, y: cy - y1 * R, z: z1 };
    }

    // Soft spherical halo
    const glow = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.15);
    glow.addColorStop(0, `rgba(${pal.accent}, ${Math.min(0.32, 0.065 * boost)})`);
    glow.addColorStop(0.7, `rgba(${pal.gold}, ${Math.min(0.18, 0.03 * boost)})`);
    glow.addColorStop(1, `rgba(${pal.accent}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Outer meridian horizon circle
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${pal.ink}, ${Math.min(0.45, 0.12 * boost)})`;
    ctx.lineWidth = 1.0 * dpr;
    ctx.stroke();

    // Longitudes (12 meridians)
    for (let m = 0; m < 12; m++) {
      const lon = (m / 12) * Math.PI * 2;
      ctx.beginPath();
      let started = false;
      for (let step = 0; step <= 48; step++) {
        const lat = -Math.PI / 2 + (step / 48) * Math.PI;
        const p = project(lat, lon);
        if (p.z > -0.05) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = m % 3 === 0
        ? `rgba(${pal.accent}, ${Math.min(0.65, 0.16 * boost)})`
        : `rgba(${pal.ink}, ${Math.min(0.4, 0.09 * boost)})`;
      ctx.lineWidth = (m % 3 === 0 ? 1.05 : 0.7) * dpr;
      ctx.stroke();
    }

    // Latitudes (7 parallels including equator)
    const lats = [-1.05, -0.7, -0.35, 0, 0.35, 0.7, 1.05];
    lats.forEach(lat => {
      ctx.beginPath();
      let started = false;
      for (let step = 0; step <= 64; step++) {
        const lon = (step / 64) * Math.PI * 2;
        const p = project(lat, lon);
        if (p.z > -0.05) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else {
          started = false;
        }
      }
      const isEq = lat === 0;
      ctx.strokeStyle = isEq
        ? `rgba(${pal.gold}, ${Math.min(0.75, 0.28 * boost)})`
        : `rgba(${pal.ink}, ${Math.min(0.4, 0.095 * boost)})`;
      ctx.lineWidth = (isEq ? 1.2 : 0.75) * dpr;
      ctx.stroke();
    });

    // Global diplomatic hub markers (Moscow, Geneva, Beijing, New Delhi, Sao Paulo, Dubai, Astana)
    const hubs = [
      [0.97, 0.65], [0.80, 0.11], [0.69, 2.03], [0.49, 1.35],
      [-0.41, -0.81], [0.44, 0.96], [0.89, 1.24], [0.62, 2.44]
    ];
    hubs.forEach((h, idx) => {
      const p = project(h[0], h[1]);
      if (p.z > 0.08) {
        const depth = Math.min(1, p.z * 1.15);
        const pulse = (Math.sin(t * 1.8 + idx) * 0.5 + 0.5);
        ctx.beginPath();
        ctx.arc(p.x, p.y, (5 + pulse * 5) * dpr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${pal.accent}, ${Math.min(0.65, depth * 0.28 * boost)})`;
        ctx.lineWidth = 0.9 * dpr;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.0 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${idx === 0 ? pal.accent : pal.gold}, ${Math.min(0.95, depth * 0.75 * boost)})`;
        ctx.fill();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. AURORA — Calm Editorial Ambient Light Orbs (Zero-line Atmospheric Mesh)
     ------------------------------------------------------------------------ */
  function renderAurora(ctx, t, ptr, W, H, dpr, pal, vis) {
    const boost = (pal.isDark ? 1.45 : 1.0) * vis;
    const orbs = [
      {
        x: W * (0.72 + Math.sin(t * 0.28) * 0.08) + (ptr.x - 0.5) * 55 * dpr,
        y: H * (0.36 + Math.cos(t * 0.22) * 0.09) + (ptr.y - 0.5) * 40 * dpr,
        r: Math.max(W, H) * 0.42,
        col: pal.accent,
        a: 0.22
      },
      {
        x: W * (0.48 + Math.cos(t * 0.24) * 0.10),
        y: H * (0.68 + Math.sin(t * 0.20) * 0.08),
        r: Math.max(W, H) * 0.36,
        col: pal.gold,
        a: 0.20
      },
      {
        x: W * (0.24 + Math.sin(t * 0.19 + 1.4) * 0.06),
        y: H * (0.26 + Math.cos(t * 0.25 + 0.8) * 0.07),
        r: Math.max(W, H) * 0.30,
        col: pal.accent,
        a: 0.11
      }
    ];

    orbs.forEach(o => {
      const g = ctx.createRadialGradient(o.x, o.y, 6, o.x, o.y, o.r);
      g.addColorStop(0, `rgba(${o.col}, ${Math.min(0.62, o.a * boost)})`);
      g.addColorStop(0.55, `rgba(${o.col}, ${Math.min(0.28, o.a * 0.36 * boost)})`);
      g.addColorStop(1, `rgba(${o.col}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });
  }

  /* ------------------------------------------------------------------------
     6. RIBBON 3D — Restrained Sculpted Pleated Silk Ribbon
     ------------------------------------------------------------------------ */
  function renderRibbon3D(ctx, t, ptr, W, H, dpr, pal, vis) {
    const strands = W / dpr < 760 ? 22 : 34;
    const boost = (pal.isDark ? 1.25 : 0.95) * vis;
    const stepX = Math.max(14, Math.floor(W / 64));

    for (let layer = 1; layer >= 0; layer--) {
      const baseY = H * (0.56 + layer * 0.08) + (ptr.y - 0.5) * 32 * dpr;
      for (let s = 0; s < strands; s++) {
        const f = s / (strands - 1);
        const edgeFade = Math.sin(f * Math.PI);
        ctx.beginPath();
        for (let x = -stepX; x <= W + stepX; x += stepX) {
          const nx = x / W;
          const diag = (0.52 - nx) * H * (0.28 - layer * 0.10);
          const wave = Math.sin(nx * 3.8 - t * (0.48 + layer * 0.1) + layer * 1.6) * (H * 0.095);
          const twist = Math.cos(nx * 2.8 + t * 0.34 + layer) * (H * 0.15) * (f - 0.5);
          const pull = Math.exp(-Math.pow(nx - ptr.x, 2) * 5.0) * (ptr.y - 0.5) * 36 * dpr;
          const y = baseY + diag + wave + twist + pull;
          if (x === -stepX) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const a = Math.min(0.85, (0.06 + 0.36 * edgeFade) * (layer === 0 ? 1 : 0.55) * boost);
        const col = (s % 6 === 0) ? pal.gold : pal.accent;
        ctx.strokeStyle = `rgba(${col}, ${a})`;
        ctx.lineWidth = (layer === 0 ? 2.1 : 1.3) * dpr;
        ctx.stroke();
      }
    }
  }

  /* ------------------------------------------------------------------------
     7. LIVE PHOTO — Cinematic Architectural Photo (Ken Burns + Light Motes)
     ------------------------------------------------------------------------ */
  function renderLivePhoto(ctx, t, ptr, W, H, dpr, pal, vis) {
    // Photo opacity smoothly controlled by Visibility slider (0..220%)
    const photoAlpha = Math.max(0, Math.min(0.88, 0.42 * vis));

    if (heroPhotoReady && heroPhoto.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = photoAlpha;

      // Smooth breathing Ken Burns cinema zoom & gentle drift
      const zoom = 1.06 + (Math.sin(t * 0.16) * 0.5 + 0.5) * 0.085;
      const panX = Math.sin(t * 0.11) * (W * 0.026) - (ptr.x - 0.5) * 26 * dpr;
      const panY = Math.cos(t * 0.09) * (H * 0.022) - (ptr.y - 0.5) * 18 * dpr;

      const imgRatio = heroPhoto.naturalWidth / heroPhoto.naturalHeight;
      const viewRatio = W / H;
      let drawW, drawH;
      if (viewRatio > imgRatio) {
        drawW = W * zoom;
        drawH = drawW / imgRatio;
      } else {
        drawH = H * zoom;
        drawW = drawH * imgRatio;
      }
      const dx = (W - drawW) / 2 + panX;
      const dy = (H - drawH) / 2 + panY;

      ctx.drawImage(heroPhoto, dx, dy, drawW, drawH);
      ctx.restore();

      // Theme-aware architectural tint & soft readability veil
      const veil = ctx.createLinearGradient(0, 0, W, 0);
      const darkVeil = pal.isDark ? 0.78 : 0.74;
      veil.addColorStop(0.0,  `rgba(${pal.bgRgb}, ${darkVeil})`);
      veil.addColorStop(0.48, `rgba(${pal.bgRgb}, ${pal.isDark ? 0.56 : 0.44})`);
      veil.addColorStop(1.0,  `rgba(${pal.bgRgb}, ${pal.isDark ? 0.42 : 0.22})`);
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, W, H);
    } else {
      // Graceful architectural light-shafts shimmer while image finishes loading
      renderAurora(ctx, t, ptr, W, H, dpr, pal, vis * 0.8);
    }

    // Subtle floating sunlight dust motes across the sunlit atrium
    const motes = 16;
    for (let i = 0; i < motes; i++) {
      const mx = ((i * 0.067 + t * (0.008 + (i % 3) * 0.003)) % 1.0) * W;
      const my = ((i * 0.173 + Math.sin(t * 0.4 + i) * 0.04 + 1) % 1.0) * H;
      const twinkle = 0.35 + 0.65 * (Math.sin(t * 1.4 + i * 2.1) * 0.5 + 0.5);
      ctx.beginPath();
      ctx.arc(mx, my, (1.4 + (i % 3) * 0.7) * dpr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pal.gold}, ${Math.min(0.65, twinkle * 0.32 * vis)})`;
      ctx.fill();
    }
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
    let W = 1, H = 1, dpr = 1;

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
      if (e.touches && e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onLeave = () => { targetPtr.x = 0.65; targetPtr.y = 0.48; };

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
        switch (mode) {
          case 'guilloche':     renderGuilloche(ctx, simTime, smoothPtr, W, H, dpr, pal, vis); break;
          case 'constellation': renderConstellation(ctx, simTime, smoothPtr, W, H, dpr, pal, netState, vis); break;
          case 'meridian':      renderMeridian(ctx, simTime, smoothPtr, W, H, dpr, pal, vis); break;
          case 'aurora':        renderAurora(ctx, simTime, smoothPtr, W, H, dpr, pal, vis); break;
          case 'ribbon3d':      renderRibbon3D(ctx, simTime, smoothPtr, W, H, dpr, pal, vis); break;
          case 'livephoto':     renderLivePhoto(ctx, simTime, smoothPtr, W, H, dpr, pal, vis); break;
          default:              renderRipple(ctx, simTime, smoothPtr, W, H, dpr, pal, vis); break;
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
