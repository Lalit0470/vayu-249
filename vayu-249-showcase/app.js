(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress, Glass Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
    if (header) header.classList.toggle("is-scrolled", scrollTop > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
    });
    drawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Scroll Reveal & Manifesto Illumination
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  const manifestoLines = document.querySelectorAll(".manifesto-line");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const lineObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-lit", entry.isIntersecting);
        });
      },
      { threshold: 0.55, rootMargin: "-10% 0px -15% 0px" }
    );
    manifestoLines.forEach((line) => lineObs.observe(line));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    manifestoLines.forEach((line) => line.classList.add("is-lit"));
  }

  /* ------------------------------------------------------------------------
     3. Subtle Hero Parallax & Bento Sheen Tracking
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById("hero-stage");
  const heroParallax = document.getElementById("hero-parallax");

  if (heroStage && heroParallax && !prefersReducedMotion) {
    heroStage.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = heroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroParallax.style.transform = `translate3d(${(x * 16).toFixed(1)}px, ${(y * 10).toFixed(1)}px, 0) rotateX(${(-y * 3.2).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
    });
    heroStage.addEventListener("pointerleave", () => {
      heroParallax.style.transform = "translate3d(0,0,0) rotateX(0) rotateY(0)";
    });
  }

  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
  });

  /* ------------------------------------------------------------------------
     4. Interactive Exploded Anatomy Explorer
     ------------------------------------------------------------------------ */
  const anatomyData = [
    {
      id: "canopy",
      num: 1,
      cat: "AERO SHELL · MOLD 02",
      title: "Class-A PC/ABS Aero Canopy",
      mass: "10.5 g",
      desc: "A 1.15 mm injection-molded outer shell with an integrated NACA hood scoop guides cool intake air directly into the internal electronics bay while keeping the M10 GPS radio-transparent.",
      specs: ["1.15 mm wall", "PC/ABS Class-A", "NACA Scoop"],
      coords: {
        polymer: { x: 50, y: 24 },
        carbon: { x: 47, y: 31 },
        assembled: { x: 48, y: 38 }
      }
    },
    {
      id: "camera",
      num: 2,
      cat: "OPTICS & PROTECTION",
      title: "Walksnail HD Camera & TPU Nose",
      mass: "8.5 g kit",
      desc: "A shock-absorbing TPU 95A bumper cradles the Walksnail Avatar Mini 1S Lite V3 lens, delivering crisp digital HD video across a completely prop-free 155° field of view.",
      specs: ["155° Clean FOV", "TPU 95A Pod", "Walksnail V3 HD"],
      coords: {
        polymer: { x: 23, y: 84 },
        carbon: { x: 39, y: 39.5 },
        assembled: { x: 39.5, y: 56 }
      }
    },
    {
      id: "core",
      num: 3,
      cat: "ELECTRONICS & COOLING",
      title: "Ram-Air Cooled Flight Core",
      mass: "10.0 g AIO",
      desc: "Stacked with a 4.0 mm forced airflow tunnel between the 40A AIO flight stack and Walksnail VTX heatsink. Regulated 9V/5V BEC safely powers the VTX off a 4S pack.",
      specs: ["25.5×25.5 AIO", "4.0 mm Duct", "Regulated BEC"],
      coords: {
        polymer: { x: 50, y: 51 },
        carbon: { x: 50, y: 58 },
        assembled: { x: 45, y: 46 }
      }
    },
    {
      id: "hub",
      num: 4,
      cat: "CHASSIS CORE · MOLD 01",
      title: "Labyrinth Dust-Sealed Hub",
      mass: "11.5 g",
      desc: "Injection-molded in PA66-GF30 with an interlocking perimeter labyrinth lip that blocks unpaved Indian silt, dust, and morning dew from reaching sensitive gyro and ESC traces.",
      specs: ["PA66-GF30", "1.5 mm floor", "Dust Labyrinth"],
      coords: {
        polymer: { x: 47, y: 69 },
        carbon: { x: 50, y: 78 },
        assembled: { x: 52, y: 53 }
      }
    },
    {
      id: "arms",
      num: 5,
      cat: "MODULAR ARMS · MOLD 04",
      title: "60-Second PA66-CF30 Aero Arms",
      mass: "6.0 g ea",
      desc: "Inverted U-channel X-ribbed arms achieve ~3.8× higher bending stiffness than 3.5 mm flat carbon at the same weight. Concealed wires, 2× M2 bolts, and 3-pin plugs make ₹199 spares a 60-second swap.",
      specs: ["3.8× Stiffness", "Hidden Wiring", "₹199 Spare"],
      coords: {
        polymer: { x: 72, y: 59 },
        carbon: { x: 70, y: 56 },
        assembled: { x: 58, y: 60 }
      }
    },
    {
      id: "battery",
      num: 6,
      cat: "POWER & NAVIGATION · MOLD 03",
      title: "4S 750mAh Power + M10 GPS",
      mass: "82.0 g pack",
      desc: "Low-profile rear PA66-GF30 cradle locks the 4S high-C LiPo cleanly for 12–15 minutes of cruise time, while the M10 Nano GPS sits under the RF-clear tail canopy for reliable Return-to-Home.",
      specs: ["12–15 min cruise", "M10 Nano GPS", "PA66-GF30 Cradle"],
      coords: {
        polymer: { x: 66, y: 34 },
        carbon: { x: 49, y: 17 },
        assembled: { x: 58, y: 34 }
      }
    }
  ];

  const modeLabels = {
    polymer: "EXPLODED · 4-MOLD ARCHITECTURE",
    carbon: "CONCEPT · CARBON PROTOTYPE",
    assembled: "ASSEMBLED · PRODUCTION SILHOUETTE"
  };

  let activeMode = "polymer";
  let activePartIdx = 0;

  const hotspotLayer = document.getElementById("hotspot-layer");
  const dotsWrap = document.getElementById("insp-dots");
  const viewTag = document.getElementById("anatomy-view-tag");
  const inspIndex = document.getElementById("insp-index");
  const inspMass = document.getElementById("insp-mass");
  const inspCat = document.getElementById("insp-cat");
  const inspTitle = document.getElementById("insp-title");
  const inspDesc = document.getElementById("insp-desc");
  const inspSpecs = document.getElementById("insp-specs");
  const prevBtn = document.getElementById("insp-prev");
  const nextBtn = document.getElementById("insp-next");

  const pinElements = [];
  const dotElements = [];

  if (hotspotLayer && dotsWrap) {
    anatomyData.forEach((part, idx) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "hotspot-pin";
      pin.textContent = String(part.num);
      pin.setAttribute("aria-label", `Inspect ${part.title}`);
      pin.addEventListener("click", () => selectPart(idx));
      pin.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover: hover)").matches) selectPart(idx);
      });
      hotspotLayer.appendChild(pin);
      pinElements.push(pin);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "insp-dot";
      dot.setAttribute("aria-label", `Jump to ${part.title}`);
      dot.addEventListener("click", () => selectPart(idx));
      dotsWrap.appendChild(dot);
      dotElements.push(dot);
    });
  }

  function positionPins() {
    anatomyData.forEach((part, idx) => {
      const pin = pinElements[idx];
      if (!pin) return;
      const pos = part.coords[activeMode];
      pin.style.left = `${pos.x}%`;
      pin.style.top = `${pos.y}%`;
    });
  }

  function selectPart(idx) {
    activePartIdx = (idx + anatomyData.length) % anatomyData.length;
    const part = anatomyData[activePartIdx];
    if (inspIndex) inspIndex.textContent = `0${part.num} / 0${anatomyData.length}`;
    if (inspMass) inspMass.textContent = part.mass;
    if (inspCat) inspCat.textContent = part.cat;
    if (inspTitle) inspTitle.textContent = part.title;
    if (inspDesc) inspDesc.textContent = part.desc;
    if (inspSpecs) {
      inspSpecs.innerHTML = part.specs.map((s) => `<span class="spec-chip">${s}</span>`).join("");
    }
    pinElements.forEach((p, i) => p.classList.toggle("is-active", i === activePartIdx));
    dotElements.forEach((d, i) => d.classList.toggle("is-active", i === activePartIdx));
  }

  document.querySelectorAll("[data-anatomy-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMode = btn.getAttribute("data-anatomy-mode");
      document.querySelectorAll("[data-anatomy-mode]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      ["polymer", "carbon", "assembled"].forEach((m) => {
        const img = document.getElementById(`anatomy-img-${m}`);
        if (img) img.classList.toggle("is-active", m === activeMode);
      });
      if (viewTag) viewTag.textContent = modeLabels[activeMode];
      positionPins();
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => selectPart(activePartIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => selectPart(activePartIdx + 1));

  positionPins();
  selectPart(0);

  /* ------------------------------------------------------------------------
     5. 45°C Thermal Ram-Air Tunnel HTML5 Canvas Animation
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("airflow-canvas");
  const simAmbient = document.getElementById("sim-ambient");
  const simVtx = document.getElementById("sim-vtx");
  const simStatus = document.getElementById("sim-status");
  let ambientTemp = 45;

  document.querySelectorAll("[data-temp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ambientTemp = Number(btn.getAttribute("data-temp"));
      document.querySelectorAll("[data-temp]").forEach((b) => b.classList.toggle("is-active", b === btn));
      if (simAmbient) simAmbient.textContent = `${ambientTemp}°C`;
      if (simVtx) simVtx.textContent = ambientTemp === 45 ? "64°C" : "51°C";
      if (simStatus) simStatus.textContent = ambientTemp === 45 ? "NO THROTTLE" : "OPTIMAL COOLING";
    });
  });

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let cw = 0;
    let ch = 0;
    const particles = Array.from({ length: 46 }, (_, i) => ({
      x: Math.random(),
      lane: (i % 5) - 2,
      speed: 0.0042 + Math.random() * 0.0032,
      len: 26 + Math.random() * 34
    }));

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.max(1, Math.floor(cw * dpr));
      canvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawTunnel(time) {
      if (cw === 0 || ch === 0) return;
      ctx.clearRect(0, 0, cw, ch);

      // Subtle background grid
      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < cw; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, ch);
        ctx.stroke();
      }

      const cx = cw * 0.5;
      const cy = ch * 0.53;
      const shellL = cw * 0.17;
      const shellR = cw * 0.83;
      const topY = cy - 48;
      const botY = cy + 48;

      // Cross-section shell silhouette
      ctx.save();
      ctx.fillStyle = "rgba(22, 31, 44, 0.9)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(shellL, cy - 10);
      ctx.quadraticCurveTo(shellL + 34, topY - 12, shellL + 95, topY);
      ctx.lineTo(shellR - 55, topY + 6);
      ctx.lineTo(shellR, cy - 16);
      ctx.lineTo(shellR, cy + 28);
      ctx.lineTo(shellR - 38, botY);
      ctx.lineTo(shellL + 40, botY);
      ctx.lineTo(shellL, cy + 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // NACA scoop intake highlight
      ctx.strokeStyle = "rgba(34, 199, 240, 0.65)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(shellL - 6, cy - 2);
      ctx.lineTo(shellL + 28, cy - 2);
      ctx.stroke();

      // Internal VTX & AIO blocks
      const vtxW = Math.min(120, cw * 0.19);
      const aioW = Math.min(140, cw * 0.22);
      ctx.fillStyle = ambientTemp === 45 ? "rgba(245, 158, 11, 0.2)" : "rgba(34, 199, 240, 0.14)";
      ctx.strokeStyle = ambientTemp === 45 ? "rgba(245, 158, 11, 0.7)" : "rgba(34, 199, 240, 0.6)";
      ctx.lineWidth = 1.2;
      ctx.fillRect(cx - vtxW / 2, topY + 14, vtxW, 18);
      ctx.strokeRect(cx - vtxW / 2, topY + 14, vtxW, 18);

      ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
      ctx.strokeStyle = "rgba(16, 185, 129, 0.65)";
      ctx.fillRect(cx - aioW / 2, botY - 26, aioW, 16);
      ctx.strokeRect(cx - aioW / 2, botY - 26, aioW, 16);

      // Component labels
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillStyle = "#E2E8F0";
      ctx.fillText("VTX HEATSINK", cx, topY + 26);
      ctx.fillText("40A AIO MOSFETs", cx, botY - 15);
      ctx.fillStyle = "#22C7F0";
      ctx.textAlign = "left";
      ctx.fillText("NACA INTAKE", Math.max(10, shellL - 10), topY + 2);
      ctx.textAlign = "right";
      ctx.fillStyle = ambientTemp === 45 ? "#FBBF24" : "#34D399";
      ctx.fillText("REAR LOUVERS", Math.min(cw - 10, shellR + 10), topY + 2);

      // Rear louver slots
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 4; i++) {
        const ly = cy - 10 + i * 9;
        ctx.beginPath();
        ctx.moveTo(shellR - 8, ly);
        ctx.lineTo(shellR + 4, ly + 3);
        ctx.stroke();
      }

      // Flowing airflow particles
      const flowSpeedBoost = ambientTemp === 45 ? 1.2 : 0.92;
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.x += p.speed * flowSpeedBoost;
          if (p.x > 1.08) p.x = -0.08;
        }
        const px = p.x * cw;
        const t = Math.max(0, Math.min(1, (px - shellL) / Math.max(1, shellR - shellL)));
        const inside = px > shellL && px < shellR;
        const spread = inside ? 9 : 17;
        const wave = Math.sin(p.x * 11 + time * 0.002 + p.lane) * 2.5;
        const py = cy + p.lane * spread + wave;

        const r = Math.round(34 + t * (ambientTemp === 45 ? 211 : 20));
        const g = Math.round(199 - t * (ambientTemp === 45 ? 48 : 0));
        const b = Math.round(240 - t * (ambientTemp === 45 ? 195 : 85));

        const grad = ctx.createLinearGradient(px - p.len, py, px, py);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(1, `rgba(${r},${g},${b},${inside ? 0.92 : 0.48})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = inside ? 2.1 : 1.4;
        ctx.beginPath();
        ctx.moveTo(px - p.len, py);
        ctx.lineTo(px, py);
        ctx.stroke();
      });

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawTunnel);
      }
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(drawTunnel);
  }

  /* ------------------------------------------------------------------------
     6. 60-Second Arm Swap Interactive Stepper
     ------------------------------------------------------------------------ */
  const swapTimes = ["00:18", "00:36", "00:58"];
  const swapTimer = document.getElementById("swap-timer");
  const swapSteps = document.querySelectorAll(".swap-step");

  swapSteps.forEach((step, idx) => {
    step.addEventListener("click", () => {
      swapSteps.forEach((s, i) => {
        const active = i === idx;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-selected", String(active));
      });
      if (swapTimer) swapTimer.textContent = swapTimes[idx];
    });
  });

  /* ------------------------------------------------------------------------
     7. Animated 244.0 g Scale Counter
     ------------------------------------------------------------------------ */
  const scaleEl = document.getElementById("scale-counter");
  let scaleAnimated = false;

  if (scaleEl && "IntersectionObserver" in window && !prefersReducedMotion) {
    const scaleObs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !scaleAnimated) {
          scaleAnimated = true;
          const target = 244.0;
          const start = 212.0;
          const duration = 1150;
          const t0 = performance.now();
          function tick(now) {
            const p = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            scaleEl.textContent = (start + (target - start) * eased).toFixed(1);
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          scaleObs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    scaleObs.observe(scaleEl);
  }

  /* ------------------------------------------------------------------------
     8. Expandable Specs Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".acc-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".acc-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     9. Interactive Reserve & Configure Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("reserve-modal");
  const modalClose = document.getElementById("modal-close");
  const modalFormView = document.getElementById("modal-form-view");
  const modalConfirmView = document.getElementById("modal-confirm-view");
  const modalTotal = document.getElementById("modal-total");
  const finishSelectedName = document.getElementById("finish-selected-name");
  const finishPreviewSwatch = document.getElementById("finish-preview-swatch");
  const reserveForm = document.getElementById("reserve-form");
  const confirmIdEl = document.getElementById("confirm-id");
  const confirmSummaryEl = document.getElementById("confirm-summary");
  const confirmDone = document.getElementById("confirm-done");

  const editionPrices = { bnf: 29999, combo: 59999 };
  const editionNames = { bnf: "VAYU-249 BNF", combo: "VAYU-249 Creator Combo (RTF)" };
  let selectedEdition = "bnf";
  let selectedFinish = "Stealth Slate";

  function formatINR(num) {
    return "₹" + num.toLocaleString("en-IN");
  }

  function updateTotal() {
    let total = editionPrices[selectedEdition];
    document.querySelectorAll(".addon-item input:checked").forEach((cb) => {
      total += Number(cb.value);
    });
    if (modalTotal) modalTotal.textContent = formatINR(total);
    return total;
  }

  function selectEdition(ed) {
    selectedEdition = editionPrices[ed] ? ed : "bnf";
    document.querySelectorAll("[data-edition]").forEach((btn) => {
      btn.classList.toggle("is-selected", btn.getAttribute("data-edition") === selectedEdition);
    });
    updateTotal();
  }

  function openModal(edition) {
    if (!modal) return;
    selectEdition(edition || "bnf");
    if (modalFormView) modalFormView.hidden = false;
    if (modalConfirmView) modalConfirmView.hidden = true;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-modal")));
  });

  document.querySelectorAll("[data-edition]").forEach((btn) => {
    btn.addEventListener("click", () => selectEdition(btn.getAttribute("data-edition")));
  });

  document.querySelectorAll("[data-finish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedFinish = btn.getAttribute("data-finish");
      const hex = btn.getAttribute("data-swatch");
      document.querySelectorAll("[data-finish]").forEach((b) => b.classList.toggle("is-selected", b === btn));
      if (finishSelectedName) finishSelectedName.textContent = selectedFinish;
      if (finishPreviewSwatch && hex) finishPreviewSwatch.style.background = hex;
    });
  });

  document.querySelectorAll(".addon-item input").forEach((cb) => {
    cb.addEventListener("change", updateTotal);
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (confirmDone) confirmDone.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  if (reserveForm) {
    reserveForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const total = updateTotal();
      const name = (document.getElementById("res-name")?.value || "Pilot").trim();
      const addons = Array.from(document.querySelectorAll(".addon-item input:checked")).map((cb) =>
        cb.getAttribute("data-addon-name")
      );
      const rand = Math.floor(1000 + Math.random() * 9000);
      if (confirmIdEl) confirmIdEl.textContent = `V249-IN-${rand}`;
      if (confirmSummaryEl) {
        confirmSummaryEl.innerHTML =
          `<strong>Pilot:</strong> ${name.replace(/[<>&"]/g, "")}<br>` +
          `<strong>Edition:</strong> ${editionNames[selectedEdition]}<br>` +
          `<strong>Finish:</strong> ${selectedFinish}<br>` +
          `<strong>Add-Ons:</strong> ${addons.length ? addons.join(", ") : "None"}<br>` +
          `<strong>Estimated Total:</strong> <span class="text-cyan">${formatINR(total)}</span> (244.0 g &middot; DGCA Nano Exempt)`;
      }
      if (modalFormView) modalFormView.hidden = true;
      if (modalConfirmView) modalConfirmView.hidden = false;
    });
  }
})();
