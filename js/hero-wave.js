/* ==========================================================================
   3D Sculptural Pleated Crimson Ribbon Wave — Native WebGL GLSL Engine
   With automatic mobile optimization (60fps), touch/pointer physics,
   SPA mount/unmount cleanup, and 2D Canvas fallback.
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  let activeCleanup = null;

  const VERT_SRC = `
    precision highp float;
    attribute vec2 aPos;
    uniform float uTime;
    uniform vec2 uPointer;
    uniform float uScroll;
    uniform float uLayer;
    uniform float uAspect;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying float vDepth;
    varying float vLayer;

    vec3 ribbonPoint(vec2 uv, float t, float layer) {
      float span = max(2.75, uAspect * 1.48);
      float x = (uv.x - 0.5) * span;
      float phase = layer * 1.75;
      float speed = 0.58 + layer * 0.09;

      // Primary sweeping sculptural S-curve across hero
      float wave1 = sin(x * 1.25 - t * speed + phase) * 0.38;
      float wave2 = cos(x * 2.35 + t * (speed * 0.68) - phase) * 0.16;
      float diag  = (uv.x - 0.5) * (0.48 - layer * 0.22);

      // Interactive pointer / touch ripple attraction
      float dx = (uv.x * 2.0 - 1.0) - uPointer.x;
      float influence = exp(-dx * dx * 2.4);
      float ptrPull = uPointer.y * 0.28 * influence;

      // Twist angle along the ribbon length (sculptural pleated silk fold)
      float twist = sin(x * 1.18 - t * 0.44 + phase) * 0.92 + (uv.x - 0.5) * 1.05 + uScroll * 0.45;
      float halfW = (0.38 + 0.09 * sin(uv.x * 3.14159)) * (1.0 - layer * 0.10);
      float v = (uv.y - 0.5) * 2.0;

      // Fine physical pleating relief across ribbon width
      float pleat = sin(uv.y * 84.0) * 0.015;

      float yCenter = wave1 + wave2 + diag - 0.04 + (layer - 1.0) * 0.22 + ptrPull;
      float y = yCenter + v * halfW * cos(twist) + pleat * sin(twist);
      float z = -0.25 - layer * 0.32 + v * halfW * sin(twist) * 0.78 + cos(x * 1.4 - t * 0.52 + phase) * 0.24 + pleat * cos(twist);

      return vec3(x, y, z);
    }

    void main() {
      vUv = aPos;
      vLayer = uLayer;
      float eps = 0.012;
      vec3 p  = ribbonPoint(aPos, uTime, uLayer);
      vec3 px = ribbonPoint(aPos + vec2(eps, 0.0), uTime, uLayer);
      vec3 py = ribbonPoint(aPos + vec2(0.0, eps), uTime, uLayer);

      vec3 norm = normalize(cross(px - p, py - p));
      vNormal = norm;
      vDepth = p.z;

      // Gentle perspective projection normalized by viewport aspect ratio
      float fov = 1.95;
      float zDist = 2.30 - p.z;
      vec2 proj = vec2(p.x / max(uAspect * 0.78, 0.65), p.y) * (fov / zDist);
      gl_Position = vec4(proj, clamp(-p.z * 0.18, -0.9, 0.9), 1.0);
    }
  `;

  const FRAG_SRC = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
    #else
      precision mediump float;
    #endif

    varying vec2 vUv;
    varying vec3 vNormal;
    varying float vDepth;
    varying float vLayer;

    uniform vec3 uColDeep;
    uniform vec3 uColCore;
    uniform vec3 uColBright;
    uniform vec3 uColRim;

    void main() {
      vec3 n = normalize(vNormal);
      if (!gl_FrontFacing) n = -n;

      // Sculptural parallel ribbing (pleated silk texture)
      float ribs = sin(vUv.y * 138.0) * 0.5 + 0.5;
      float fineRibs = sin(vUv.y * 276.0 + 0.6) * 0.5 + 0.5;
      float pleatShade = mix(0.72, 1.18, ribs * 0.74 + fineRibs * 0.26);

      // Studio 3-point lighting
      vec3 lightDir1 = normalize(vec3(0.45, 0.72, 0.88));
      vec3 lightDir2 = normalize(vec3(-0.72, -0.35, 0.58));
      vec3 viewDir   = vec3(0.0, 0.0, 1.0);

      float diff1 = max(dot(n, lightDir1), 0.0);
      float diff2 = max(dot(n, lightDir2), 0.0);
      vec3 halfVec = normalize(lightDir1 + viewDir);
      float spec = pow(max(dot(n, halfVec), 0.0), 20.0);
      float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.2);

      // Dynamic theme-synced silk palette
      vec3 col = mix(uColDeep, uColCore, clamp(diff1 * 0.86 + 0.24, 0.0, 1.0));
      col = mix(col, uColBright, pow(diff1, 1.65) * 0.62 + diff2 * 0.20);
      col *= pleatShade;
      col += uColRim * (spec * 0.42 + fresnel * 0.26);

      // Soft edge taper along ribbon width & ends
      float edgeY = smoothstep(0.0, 0.045, vUv.y) * smoothstep(1.0, 0.955, vUv.y);
      float edgeX = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.94, vUv.x);
      float layerAlpha = (vLayer < 0.5) ? 0.94 : (vLayer < 1.5 ? 0.80 : 0.64);

      gl_FragColor = vec4(col, edgeY * edgeX * layerAlpha);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function buildMesh(segX, segY) {
    const verts = [];
    const indices = [];
    for (let j = 0; j <= segY; j++) {
      const v = j / segY;
      for (let i = 0; i <= segX; i++) {
        const u = i / segX;
        verts.push(u, v);
      }
    }
    const stride = segX + 1;
    for (let j = 0; j < segY; j++) {
      for (let i = 0; i < segX; i++) {
        const a = j * stride + i;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }
    return {
      verts: new Float32Array(verts),
      indices: new Uint16Array(indices)
    };
  }

  function initWebGL(canvas) {
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' })
            || canvas.getContext('experimental-webgl', { alpha: true, antialias: true });
    if (!gl) return null;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const isMobile = window.innerWidth < 768;
    const mesh = buildMesh(isMobile ? 76 : 128, isMobile ? 22 : 34);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.verts, gl.STATIC_DRAW);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

    const loc = {
      aPos: gl.getAttribLocation(prog, 'aPos'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uPointer: gl.getUniformLocation(prog, 'uPointer'),
      uScroll: gl.getUniformLocation(prog, 'uScroll'),
      uLayer: gl.getUniformLocation(prog, 'uLayer'),
      uAspect: gl.getUniformLocation(prog, 'uAspect'),
      uColDeep: gl.getUniformLocation(prog, 'uColDeep'),
      uColCore: gl.getUniformLocation(prog, 'uColCore'),
      uColBright: gl.getUniformLocation(prog, 'uColBright'),
      uColRim: gl.getUniformLocation(prog, 'uColRim')
    };

    gl.useProgram(prog);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);

    return {
      render(time, pointer, scrollNorm, width, height) {
        gl.viewport(0, 0, width, height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.enableVertexAttribArray(loc.aPos);
        gl.vertexAttribPointer(loc.aPos, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);

        gl.uniform1f(loc.uTime, time);
        gl.uniform2f(loc.uPointer, pointer.x, pointer.y);
        gl.uniform1f(loc.uScroll, scrollNorm);
        gl.uniform1f(loc.uAspect, width / Math.max(height, 1));

        const pal = (window.IPV.getWavePalette && window.IPV.getWavePalette()) || {
          deep: [0.28, 0.025, 0.02],
          core: [0.84, 0.11, 0.065],
          bright: [0.99, 0.24, 0.12],
          rim: [0.98, 0.72, 0.44]
        };
        gl.uniform3f(loc.uColDeep, pal.deep[0], pal.deep[1], pal.deep[2]);
        gl.uniform3f(loc.uColCore, pal.core[0], pal.core[1], pal.core[2]);
        gl.uniform3f(loc.uColBright, pal.bright[0], pal.bright[1], pal.bright[2]);
        gl.uniform3f(loc.uColRim, pal.rim[0], pal.rim[1], pal.rim[2]);

        // Render 3 intertwined sculptural ribbons back-to-front
        for (let layer = 2; layer >= 0; layer--) {
          gl.uniform1f(loc.uLayer, layer);
          gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
        }
      },
      destroy() {
        gl.deleteBuffer(vbo);
        gl.deleteBuffer(ibo);
        gl.deleteProgram(prog);
      }
    };
  }

  /* Silky 2D Canvas Fallback if WebGL is unavailable */
  function initCanvas2D(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    return {
      render(time, pointer, scrollNorm, width, height) {
        ctx.clearRect(0, 0, width, height);
        const strands = 26;
        for (let layer = 0; layer < 2; layer++) {
          const baseY = height * (0.56 + layer * 0.14) + pointer.y * 28;
          for (let s = 0; s < strands; s++) {
            const frac = s / (strands - 1);
            ctx.beginPath();
            for (let x = 0; x <= width; x += 20) {
              const nx = x / width;
              const twist = Math.sin(nx * 4.2 - time * 0.7 + layer * 1.4) * (height * 0.14);
              const sway = Math.cos(nx * 2.5 + time * 0.45 + layer) * (height * 0.08);
              const ptr = Math.exp(-Math.pow((nx * 2 - 1) - pointer.x, 2) * 3) * pointer.y * 42;
              const y = baseY + twist + sway + ptr + (frac - 0.5) * (height * 0.24) * Math.cos(nx * 3.1 + time * 0.35);
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            const alpha = (0.16 + 0.38 * Math.sin(frac * Math.PI)) * (layer === 0 ? 1 : 0.65);
            ctx.strokeStyle = s % 3 === 0 ? `rgba(235, 58, 38, ${alpha})` : `rgba(182, 22, 14, ${alpha})`;
            ctx.lineWidth = layer === 0 ? 2.2 : 1.5;
            ctx.stroke();
          }
        }
      },
      destroy() {}
    };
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

    let activeCanvas = canvas;
    let renderer = initWebGL(activeCanvas);
    if (renderer) {
      activeCanvas.setAttribute('data-engine', 'webgl');
    } else {
      // Replace canvas node before acquiring 2D context (HTML5 spec locks context type per canvas)
      const fresh = activeCanvas.cloneNode(false);
      activeCanvas.parentNode.replaceChild(fresh, activeCanvas);
      activeCanvas = fresh;
      renderer = initCanvas2D(activeCanvas);
      if (!renderer) return;
      activeCanvas.setAttribute('data-engine', '2d');
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetPtr = { x: 0.25, y: 0.0 };
    const smoothPtr = { x: 0.25, y: 0.0 };
    let rafId = null;
    let width = 1;
    let height = 1;

    function resize() {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      activeCanvas.width = width;
      activeCanvas.height = height;
    }

    function updatePointer(clientX, clientY) {
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPtr.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      targetPtr.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
    }

    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onLeave = () => {
      targetPtr.x = 0.25;
      targetPtr.y = 0.0;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('touchmove', onTouchMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });

    const start = performance.now();

    function frame(now) {
      const elapsed = reducedMotion ? 1.8 : (now - start) * 0.001;
      smoothPtr.x += (targetPtr.x - smoothPtr.x) * 0.06;
      smoothPtr.y += (targetPtr.y - smoothPtr.y) * 0.06;
      const scrollNorm = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 500));

      renderer.render(elapsed, smoothPtr, scrollNorm, width, height);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(frame);
      }
    }

    rafId = requestAnimationFrame(frame);

    activeCleanup = function () {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('touchmove', onTouchMove);
      hero.removeEventListener('pointerleave', onLeave);
      renderer.destroy();
    };
  };
})();
