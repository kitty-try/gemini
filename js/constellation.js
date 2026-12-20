/**
 * INTERACTIVE 3D RESEARCH CONSTELLATION ENGINE
 * ==============================================
 * Pure high-DPI Canvas 3D wireframe & constellation visualization
 * representing all 7 research domains with zero external CDN dependencies:
 *  - Artificial Intelligence
 *  - Machine Learning
 *  - Neural Networks
 *  - Robotics
 *  - AI in Healthcare
 *  - Data Science
 *  - Knowledge Engineering
 *
 * Interactions:
 *  - Drag to orbit in 3D space
 *  - Hover any domain node to inspect connections & description
 *  - Click anywhere to trigger a radial shockwave, energy pulse cascade & spark burst
 *  - Legend buttons focus & pulse specific research domains
 */

(function initConstellation() {
  const canvas = document.getElementById("constellationCanvas");
  if (!canvas || !window.PORTFOLIO_DATA) return;

  const ctx = canvas.getContext("2d");
  const domains = window.PORTFOLIO_DATA.domains || [];
  const spotlight = document.getElementById("domainSpotlight");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightDesc = document.getElementById("spotlightDesc");
  const legendWrap = document.getElementById("constellationLegend");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Camera state
  let rotX = 0.28;
  let rotY = 0;
  let targetRotX = 0.28;
  let targetRotY = 0;
  let autoRotate = !prefersReducedMotion;
  let isDragging = false;
  let lastPointer = { x: 0, y: 0 };
  let hoveredNode = null;
  let selectedDomainId = null;

  // Build 3D wireframe hub nodes evenly on a sphere using a Fibonacci-like layout
  const hubNodes = domains.map((d, i) => {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / domains.length);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = i === 0 ? 0.32 : 1.0; // Place AI closer to center
    return {
      ...d,
      x: r * Math.sin(phi) * Math.cos(theta),
      y: r * Math.cos(phi) * 0.85,
      z: r * Math.sin(phi) * Math.sin(theta),
      baseRadius: i === 0 ? 13 : 10,
      pulse: 0,
      sx: 0, sy: 0, depth: 0, scale: 1
    };
  });

  // Secondary ambient neural particles orbiting each domain
  const ambientNodes = [];
  const AMBIENT_COUNT = 54;
  for (let i = 0; i < AMBIENT_COUNT; i++) {
    const hub = hubNodes[i % hubNodes.length];
    const spread = 0.42 + Math.random() * 0.45;
    const a = Math.random() * Math.PI * 2;
    const b = (Math.random() - 0.5) * Math.PI;
    ambientNodes.push({
      x: hub.x + Math.cos(a) * Math.cos(b) * spread,
      y: hub.y + Math.sin(b) * spread * 0.8,
      z: hub.z + Math.sin(a) * Math.cos(b) * spread,
      hubIdx: i % hubNodes.length,
      size: 1.5 + Math.random() * 2.2,
      color: hub.color,
      phase: Math.random() * Math.PI * 2
    });
  }

  // Edges connecting all hubs into a dynamic research wireframe
  const edges = [];
  for (let i = 0; i < hubNodes.length; i++) {
    for (let j = i + 1; j < hubNodes.length; j++) {
      edges.push({ a: i, b: j, isHub: true });
    }
  }
  ambientNodes.forEach((n, idx) => {
    edges.push({ a: n.hubIdx, b: idx, isHub: false });
  });

  // Traveling energy pulses along hub edges
  const pulses = [];
  function spawnPulse(edgeIdx, speed = 0.012, color = null) {
    const e = edges[edgeIdx];
    if (!e || !e.isHub) return;
    pulses.push({
      a: e.a,
      b: e.b,
      t: 0,
      speed,
      color: color || hubNodes[e.a].color
    });
  }

  // Click-triggered shockwaves & sparks
  const shockwaves = [];
  const sparks = [];

  function triggerBurst(cx, cy, color = "#22d3ee") {
    shockwaves.push({ x: cx, y: cy, r: 10, maxR: 230, alpha: 0.9, color });
    shockwaves.push({ x: cx, y: cy, r: 4, maxR: 150, alpha: 0.75, color: "#f472b6" });

    for (let i = 0; i < 26; i++) {
      const ang = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.2;
      const spd = 1.6 + Math.random() * 4.2;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        alpha: 1,
        size: 1.8 + Math.random() * 2.4,
        color: i % 3 === 0 ? "#ffffff" : (i % 2 === 0 ? color : "#818cf8")
      });
    }

    // Cascade energy pulses across hub edges
    hubNodes.forEach((n) => { n.pulse = 1; });
    for (let i = 0; i < edges.length; i++) {
      if (edges[i].isHub && Math.random() > 0.35) {
        spawnPulse(i, 0.015 + Math.random() * 0.015, color);
      }
    }
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project(x, y, z) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);

    const x1 = x * cosY - z * sinY;
    const z1 = z * cosY + x * sinY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = z1 * cosX + y * cosX * 0 + z1 * 0;
    const finalZ = z1 * cosX + y * sinX;

    const fov = Math.min(width, height) * 0.56;
    const camDist = 3.2;
    const scale = fov / (camDist + finalZ);
    return {
      sx: width / 2 + x1 * scale,
      sy: height / 2 + y2 * scale,
      depth: finalZ,
      scale
    };
  }

  function updateSpotlight(node) {
    if (!spotlight) return;
    if (!node) {
      spotlight.classList.remove("show");
      return;
    }
    spotlightTitle.textContent = node.label;
    spotlightTitle.style.color = node.color;
    spotlightDesc.textContent = node.description;
    spotlight.classList.add("show");
  }

  // Build interactive legend pills
  if (legendWrap) {
    legendWrap.innerHTML = "";
    domains.forEach((d) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "legend-btn";
      btn.style.setProperty("--node-color", d.color);
      btn.innerHTML = `<span class="legend-dot"></span>${d.label}`;
      btn.addEventListener("click", () => {
        selectedDomainId = selectedDomainId === d.id ? null : d.id;
        legendWrap.querySelectorAll(".legend-btn").forEach((el) => el.classList.remove("active"));
        const node = hubNodes.find((h) => h.id === d.id);
        if (selectedDomainId && node) {
          btn.classList.add("active");
          updateSpotlight(node);
          triggerBurst(node.sx, node.sy, node.color);
        } else {
          updateSpotlight(null);
        }
      });
      legendWrap.appendChild(btn);
    });
  }

  function findHovered(mx, my) {
    let best = null;
    let bestDist = 36;
    for (const node of hubNodes) {
      const dx = node.sx - mx;
      const dy = node.sy - my;
      const dist = Math.hypot(dx, dy);
      if (dist < bestDist) {
        bestDist = dist;
        best = node;
      }
    }
    return best;
  }

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    autoRotate = false;
    lastPointer = { x: e.clientX, y: e.clientY };
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const hit = findHovered(mx, my);
    if (hit) {
      selectedDomainId = hit.id;
      updateSpotlight(hit);
      triggerBurst(hit.sx, hit.sy, hit.color);
    } else {
      triggerBurst(mx, my, "#22d3ee");
    }
  });

  window.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (isDragging) {
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX + dy * 0.006));
      lastPointer = { x: e.clientX, y: e.clientY };
    } else if (mx >= 0 && my >= 0 && mx <= rect.width && my <= rect.height) {
      const hit = findHovered(mx, my);
      if (hit !== hoveredNode) {
        hoveredNode = hit;
        canvas.style.cursor = hit ? "pointer" : "grab";
        if (hit) updateSpotlight(hit);
        else if (!selectedDomainId) updateSpotlight(null);
      }
    }
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
    if (!prefersReducedMotion) autoRotate = true;
  });

  let frame = 0;
  function render() {
    frame++;
    ctx.clearRect(0, 0, width, height);

    if (autoRotate && !isDragging) {
      targetRotY += 0.0034;
    }
    rotX += (targetRotX - rotX) * 0.08;
    rotY += (targetRotY - rotY) * 0.08;

    // Subtle orbital wireframe rings in background
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.strokeStyle = "rgba(129, 140, 248, 0.09)";
    ctx.lineWidth = 1;
    const ringR = Math.min(width, height) * 0.36;
    ctx.beginPath();
    ctx.ellipse(0, 0, ringR * 1.28, ringR * 0.56, Math.sin(frame * 0.003) * 0.12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, ringR * 0.92, ringR * 1.05, -0.3 + Math.cos(frame * 0.002) * 0.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Project all nodes
    const projHubs = hubNodes.map((n) => {
      const p = project(n.x, n.y, n.z);
      n.sx = p.sx; n.sy = p.sy; n.depth = p.depth; n.scale = p.scale;
      n.pulse *= 0.94;
      return n;
    });

    const projAmbient = ambientNodes.map((n) => {
      const wobble = Math.sin(frame * 0.015 + n.phase) * 0.03;
      const p = project(n.x + wobble, n.y - wobble, n.z);
      return { ...n, ...p };
    });

    // Draw edges
    for (const e of edges) {
      if (e.isHub) {
        const na = projHubs[e.a];
        const nb = projHubs[e.b];
        const isActive =
          selectedDomainId === na.id ||
          selectedDomainId === nb.id ||
          hoveredNode === na ||
          hoveredNode === nb;

        const grad = ctx.createLinearGradient(na.sx, na.sy, nb.sx, nb.sy);
        grad.addColorStop(0, na.color);
        grad.addColorStop(1, nb.color);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = isActive ? 0.62 : 0.18;
        ctx.lineWidth = isActive ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(na.sx, na.sy);
        ctx.lineTo(nb.sx, nb.sy);
        ctx.stroke();
      } else {
        const hub = projHubs[e.a];
        const amb = projAmbient[e.b];
        ctx.strokeStyle = amb.color;
        ctx.globalAlpha = 0.11;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(hub.sx, hub.sy);
        ctx.lineTo(amb.sx, amb.sy);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // Periodic ambient pulses
    if (!prefersReducedMotion && frame % 38 === 0 && pulses.length < 18) {
      spawnPulse(Math.floor(Math.random() * 21), 0.01 + Math.random() * 0.008);
    }

    // Draw traveling energy pulses
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.speed;
      if (p.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }
      const na = projHubs[p.a];
      const nb = projHubs[p.b];
      const px = na.sx + (nb.sx - na.sx) * p.t;
      const py = na.sy + (nb.sy - na.sy) * p.t;
      ctx.beginPath();
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      ctx.arc(px, py, 2.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Draw ambient particles
    for (const amb of projAmbient) {
      const alpha = Math.max(0.18, Math.min(0.8, 0.75 - amb.depth * 0.25));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = amb.color;
      ctx.beginPath();
      ctx.arc(amb.sx, amb.sy, amb.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Sort hub nodes back-to-front
    const sorted = [...projHubs].sort((a, b) => b.depth - a.depth);
    for (const n of sorted) {
      const depthBoost = Math.max(0.75, Math.min(1.25, 1.05 - n.depth * 0.18));
      const isFocused = hoveredNode === n || selectedDomainId === n.id;
      const r = (n.baseRadius * depthBoost) + n.pulse * 8 + (isFocused ? 4 : 0);

      // Outer halo
      const halo = ctx.createRadialGradient(n.sx, n.sy, 0, n.sx, n.sy, r * 3.1);
      halo.addColorStop(0, n.color + "55");
      halo.addColorStop(1, "transparent");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(n.sx, n.sy, r * 3.1, 0, Math.PI * 2);
      ctx.fill();

      // Core node
      ctx.beginPath();
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = isFocused ? 26 : 16;
      ctx.arc(n.sx, n.sy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Specular inner dot
      ctx.beginPath();
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.85;
      ctx.arc(n.sx - r * 0.26, n.sy - r * 0.26, r * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Domain label
      ctx.font = `${isFocused ? "700" : "600"} ${isFocused ? 13 : 12}px "Space Grotesk", system-ui, sans-serif`;
      const textWidth = ctx.measureText(n.short).width;
      const lx = n.sx;
      const ly = n.sy + r + 17;

      ctx.fillStyle = "rgba(5, 8, 22, 0.72)";
      ctx.beginPath();
      ctx.roundRect(lx - textWidth / 2 - 7, ly - 11, textWidth + 14, 20, 10);
      ctx.fill();

      ctx.fillStyle = isFocused ? "#ffffff" : "#e2e8f0";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.short, lx, ly - 1);
    }

    // Shockwaves
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const s = shockwaves[i];
      s.r += 5.5;
      s.alpha *= 0.93;
      if (s.alpha < 0.03 || s.r > s.maxR) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.globalAlpha = s.alpha;
      ctx.lineWidth = 2;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.96;
      sp.vy *= 0.96;
      sp.alpha *= 0.94;
      if (sp.alpha < 0.04) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = sp.alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    requestAnimationFrame(render);
  }

  resize();
  window.addEventListener("resize", resize);
  render();
})();
