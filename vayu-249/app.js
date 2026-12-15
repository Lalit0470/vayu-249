(() => {
  const NANO_LIMIT = 249.0;
  const BAR_MAX = 280.0;

  // 1. Hero SVG Hotspot Inspection Data
  const HERO_HOTSPOTS = {
    canopy: {
      badge: 'SUBSYSTEM 01 // TOP SHELL',
      mass: '10.5 g',
      title: 'Class-A Thin-Wall PC/ABS Canopy + NACA Scoop',
      desc: '1.15 mm nominal wall with 0.65 mm sink-free ribs. Front NACA scoop directs 45°C summer airflow straight across the Walksnail VTX heatsink and exhausts out the rear low-pressure grille.'
    },
    arm: {
      badge: 'SUBSYSTEM 02 // SCULPTED MOLDED ARMS',
      mass: '24.0 g (6.0 g ea)',
      title: '60-Second Field-Swappable PA66-CF30 X-Ribbed Aero Arms',
      desc: 'Injection-molded 30% carbon-fiber nylon arms with an inverted U-channel (10.5→6.5 mm taper) and 45° X-truss ribs. Delivers 3.8× higher bending stiffness than 3.5 mm flat carbon while hiding motor wires inside and snapping in via 2× M2 bolts + micro plug.'
    },
    hub: {
      badge: 'SUBSYSTEM 03 // CENTRAL SPINE',
      mass: '11.5 g',
      title: 'PA66-GF30 Lower Hub & Interlocking Labyrinth Dust Lip',
      desc: 'Injection-molded 30% glass-filled nylon hub houses the 25.5×25.5 mm 40A AIO stack on rubber gummies while blocking unpaved Indian field dust kicked up by prop wash.'
    },
    gps: {
      badge: 'SUBSYSTEM 04 // NAVIGATION BAY',
      mass: '3.0 g',
      title: 'RF-Transparent Rear M10 Nano GPS Pocket',
      desc: 'Positioned under the non-conductive PC/ABS rear canopy tail instead of signal-blocking carbon fiber, giving fast satellite lock and reliable Return-to-Home (RTH).'
    },
    motor: {
      badge: 'SUBSYSTEM 05 // PROPULSION',
      mass: '67.2 g (×4) + 8.8 g props',
      title: '2004 Brushless Motors + 5" Ultralight Bi-Blade Props',
      desc: '2700–3000KV 2004 stators drive Ø127 mm Gemfan 5125 / HQ 5×3×2 props on 4S LiPo — maintaining a 10.19 mm same-side tip gap and keeping front props completely out of the 155° camera FOV.'
    }
  };

  const hsPins = document.querySelectorAll('#hero-deadcat-svg .svg-hotspot');
  const hsBadge = document.getElementById('hs-badge');
  const hsMass = document.getElementById('hs-mass');
  const hsTitle = document.getElementById('hs-title');
  const hsDesc = document.getElementById('hs-desc');

  function activateHeroHotspot(key) {
    const info = HERO_HOTSPOTS[key];
    if (!info) return;
    hsPins.forEach((p) => p.classList.toggle('is-active', p.dataset.hotspot === key));
    hsBadge.textContent = info.badge;
    hsMass.textContent = info.mass;
    hsTitle.textContent = info.title;
    hsDesc.textContent = info.desc;
  }

  hsPins.forEach((pin) => {
    pin.addEventListener('click', () => activateHeroHotspot(pin.dataset.hotspot));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateHeroHotspot(pin.dataset.hotspot);
      }
    });
  });

  // 2. Interactive Weight Budget & Trade-Off Calculator
  const state = {
    vtx: { grams: 8.5, label: 'Walksnail Avatar Mini 1S Lite V3' },
    battery: { grams: 82.0, label: '4S 750mAh High-C LiPo' },
    plugs: { grams: 4.0, label: 'Compact 3-Pin Micro Plugs (4×)' },
    canopy: { grams: 10.5, label: '1.15 mm Thin-Wall PC/ABS' }
  };

  const FIXED_COTS = [
    { name: 'Motors (×4)', spec: '2004 2700–3000KV (Ø24.5×14 mm, 12×12 M2)', type: 'COTS', grams: 67.2 },
    { name: 'AIO FC + ESC', spec: '25.5×25.5 mm F4/F7 40A AIO (9V/5V ≥2A BEC)', type: 'COTS', grams: 10.0 },
    { name: 'RC Receiver', spec: 'ELRS XR1 / Nano 2.4GHz + T-antenna', type: 'COTS', grams: 2.0 },
    { name: 'GPS (RTH)', spec: 'M10 Nano GPS (12×16×4.5 mm)', type: 'COTS', grams: 3.0 },
    { name: 'Propellers (×4)', spec: '5-inch ultralight bi-blade (Ø127.0 mm)', type: 'COTS', grams: 8.8 }
  ];

  const FIXED_CHASSIS = [
    { name: 'Modular Molded Arms (×4)', spec: 'PA66-CF30 X-Ribbed U-Channel (10.5→6.5 mm taper, hidden wires)', type: 'NX CAD', grams: 24.0 },
    { name: 'Central Lower Hub', spec: 'PA66-GF30 (1.5 mm wall + dust labyrinth lip)', type: 'NX CAD', grams: 11.5 },
    { name: 'Soft Camera Pod', spec: 'TPU 95A vibration-isolated 14×14 mm mount', type: 'NX CAD', grams: 3.5 },
    { name: 'Battery Cradle + Pad', spec: 'PA66-GF30 clip + silicone pad + strap', type: 'NX CAD', grams: 4.5 },
    { name: 'Al/Ti M2 Fasteners', spec: '7075-T6 Al / Ti M2×6 & M2×10 hardware', type: 'Hardware', grams: 4.5 }
  ];

  function updateWeightBudget() {
    const cotsMass = 67.2 + 10.0 + 2.0 + 3.0 + 8.8 + state.vtx.grams + state.battery.grams;
    const chassisMass = 24.0 + 11.5 + 3.5 + 4.5 + 4.5 + state.canopy.grams + state.plugs.grams;
    const totalAuw = cotsMass + chassisMass;
    const margin = NANO_LIMIT - totalAuw;
    const isNano = totalAuw <= NANO_LIMIT;

    document.getElementById('wb-total-auw').textContent = `${totalAuw.toFixed(1)} g`;
    document.getElementById('wb-cots-mass').textContent = `${cotsMass.toFixed(1)} g`;
    document.getElementById('wb-chassis-mass').textContent = `${chassisMass.toFixed(1)} g`;

    const marginEl = document.getElementById('wb-margin');
    marginEl.textContent = `${margin >= 0 ? '+' : ''}${margin.toFixed(1)} g`;
    marginEl.className = `mk-val ${isNano ? 'accent-green' : 'accent-red'}`;

    const pill = document.getElementById('wb-status-pill');
    pill.textContent = isNano ? 'DGCA NANO EXEMPT (≤ 249g)' : 'EXCEEDS 249g — MICRO CLASS';
    pill.className = `status-pill ${isNano ? 'is-nano' : 'is-micro'}`;

    // Sync Header Pill & Hero KPI
    const navPill = document.getElementById('nav-weight-pill');
    const navText = document.getElementById('nav-weight-text');
    navText.textContent = `${totalAuw.toFixed(1)} g · ${isNano ? 'NANO EXEMPT' : 'MICRO (>249g)'}`;
    navPill.className = `weight-pill ${isNano ? 'is-nano' : 'is-micro'}`;

    const heroAuw = document.getElementById('hero-auw-val');
    const heroSub = document.getElementById('hero-auw-sub');
    heroAuw.textContent = `${totalAuw.toFixed(1)} g`;
    heroAuw.className = `kpi-value ${isNano ? 'accent-cyan' : 'accent-red'}`;
    heroSub.textContent = isNano
      ? `${margin.toFixed(1)} g Nano safety margin`
      : `${Math.abs(margin).toFixed(1)} g over 249.0 g Nano limit`;

    // Update Stacked Progress Bar
    const totalPct = Math.min(100, (totalAuw / BAR_MAX) * 100);
    document.getElementById('wb-bar-container').style.width = `${totalPct}%`;

    const elecRest = 10.0 + 2.0 + 3.0 + 8.8 + state.vtx.grams;
    document.getElementById('seg-battery').style.width = `${(state.battery.grams / totalAuw) * 100}%`;
    document.getElementById('seg-motors').style.width = `${(67.2 / totalAuw) * 100}%`;
    document.getElementById('seg-chassis').style.width = `${(chassisMass / totalAuw) * 100}%`;
    document.getElementById('seg-electronics').style.width = `${(elecRest / totalAuw) * 100}%`;

    // Insight Banner
    const insight = document.getElementById('wb-insight');
    if (isNano) {
      insight.className = 'wb-insight-bar';
      insight.innerHTML = `<strong>Nano-Compliant Configuration (${totalAuw.toFixed(1)} g):</strong> Stays ${margin.toFixed(1)} g below India’s 249.0 g DGCA Nano ceiling using <em>${state.vtx.label}</em> and <em>${state.battery.label}</em>.`;
    } else {
      insight.className = 'wb-insight-bar is-warn';
      insight.innerHTML = `<strong>Weight Warning (${totalAuw.toFixed(1)} g):</strong> Exceeds 249.0 g by ${Math.abs(margin).toFixed(1)} g, pushing the drone into DGCA Micro registration. Switch back to <em>Walksnail Mini 1S Lite</em>, <em>1.15 mm Thin-Wall Canopy</em>, or a lighter battery to recover Nano exemption.`;
    }

    // Re-render table rows
    const rows = [
      ...FIXED_COTS,
      { name: 'VTX + Camera', spec: state.vtx.label, type: 'COTS (Active)', grams: state.vtx.grams },
      { name: 'LiPo Battery', spec: state.battery.label, type: 'COTS (Active)', grams: state.battery.grams },
      ...FIXED_CHASSIS,
      { name: 'Motor Disconnects', spec: state.plugs.label, type: 'Hardware (Active)', grams: state.plugs.grams },
      { name: 'Class-A Top Canopy', spec: state.canopy.label, type: 'NX CAD (Active)', grams: state.canopy.grams }
    ];

    const tbody = document.getElementById('wb-table-body');
    tbody.innerHTML = rows
      .map((r) => `
        <tr>
          <td><strong>${r.name}</strong></td>
          <td>${r.spec}</td>
          <td><span class="mono-tag">${r.type}</span></td>
          <td class="num">${r.grams.toFixed(1)}</td>
          <td class="num">${((r.grams / totalAuw) * 100).toFixed(1)}%</td>
        </tr>
      `)
      .join('') + `
      <tr class="row-highlight">
        <td><strong>TOTAL ALL-UP WEIGHT (AUW)</strong></td>
        <td>Target ≤ 249.0 g (DGCA Nano Class)</td>
        <td><strong>${isNano ? 'PASS' : 'OVER'}</strong></td>
        <td class="num"><strong>${totalAuw.toFixed(1)}</strong></td>
        <td class="num"><strong>100.0%</strong></td>
      </tr>`;
  }

  document.querySelectorAll('.option-pills').forEach((group) => {
    const key = group.dataset.control;
    group.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state[key] = {
          grams: parseFloat(btn.dataset.grams),
          label: btn.dataset.label
        };
        updateWeightBudget();
      });
    });
  });

  updateWeightBudget();

  // 3. CAD Architecture Tabs & Cross-Section Layer Inspector
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      document.getElementById(btn.dataset.tab).classList.add('is-active');
    });
  });

  const SECTION_LAYERS = {
    canopy: {
      tag: 'Z = 25.0 – 31.0 MM',
      title: 'Class-A Thin-Wall PC/ABS Canopy + RF-Clear GPS Bay',
      body: '1.15 mm uniform wall with 0.65 mm internal ribs prevents A-surface sink marks. Tool-less cantilever snap-fit hatch opens USB-C & bind button access without hex drivers. Internal rear bay keeps the M10 Nano GPS under RF-transparent PC/ABS instead of signal-blocking carbon fiber.',
      specs: [
        ['Material', 'PC/ABS (FR-grade)'],
        ['Draft Angle', '1.5° inner / 3.0° textured outer'],
        ['Tooling', '2-Plate Open & Shut Mold']
      ]
    },
    vtx: {
      tag: 'Z = 17.0 – 23.5 MM',
      title: 'Walksnail Avatar Mini 1S Lite VTX (30×30×6.5 mm)',
      body: 'Mounted directly above the 4.0 mm ram-air channel on 25.5×25.5 mm M2 standoffs. Weighing just 8.5 g with its 14×14 mm camera, it captures onboard HD video without an external 150 g action camera.',
      specs: [
        ['Input Voltage', '3.1 – 13.0 V (Must use BEC!)'],
        ['Mounting Pattern', '25.5 × 25.5 mm M2'],
        ['Kit Mass', '8.5 g (VTX + Cam + Coax)']
      ]
    },
    cooling: {
      tag: 'Z = 13.0 – 17.0 MM',
      title: '4.0 mm Forced Ram-Air Cooling Channel',
      body: 'Forward NACA intake scoop with a molded debris grille channels high-velocity air directly across the VTX heatsink and AIO MOSFETs, exhausting through the rear low-pressure vent to survive 45°C Indian summers.',
      specs: [
        ['Channel Height', '4.0 mm clear gap'],
        ['Ambient Rating', 'Up to 45°C summer hover/cruise'],
        ['Intake Grille', 'Molded shut-off (no sliders)']
      ]
    },
    aio: {
      tag: 'Z = 6.5 – 13.0 MM',
      title: '25.5×25.5 40A AIO Stack + Regulated BEC Rail',
      body: 'Single-board F4/F7 flight controller + 40A 4-in-1 ESC isolated on M2 silicone gummies. Crucial electrical safeguard: steps down 4S LiPo (16.8 V) via an onboard 9V/5V ≥2A BEC before feeding the 13V-max Walksnail VTX.',
      specs: [
        ['Footprint', '32.5 × 32.5 × 6.5 mm'],
        ['Isolation', '1.5 mm air gap on silicone gummies'],
        ['BEC Output', '9V or 5V (≥ 2A regulated)']
      ]
    },
    carbon: {
      tag: 'Z = 1.5 – 5.0 MM',
      title: 'PA66-CF30 Sculpted X-Ribbed Arm Root',
      body: 'Injection-molded 30% carbon-fiber reinforced nylon arms drop into keyed PA66-GF30 hub pockets and clamp with dual M2 bolts. An inverted U-channel with 45° diagonal X-ribs hides motor wires internally and acts as a ₹120–₹199 sacrificial crash fuse.',
      specs: [
        ['Section Taper', '10.5×9.5 mm → 6.5×8.0 mm (1.2 mm wall)'],
        ['Swap Time', '≤ 60 seconds (2× M2 + micro plug)'],
        ['Mass (4 Arms)', '24.0 g total (6.0 g each)']
      ]
    },
    hub: {
      tag: 'Z = 0.0 – 1.5 MM',
      title: 'PA66-GF30 Lower Hub & Interlocking Labyrinth Dust Lip',
      body: '30% glass-filled nylon lower spine integrates an upturned perimeter labyrinth lip around the baseplate, blocking fine Indian field dust and wet grass spray pulled upward by prop wash.',
      specs: [
        ['Material', 'PA66-GF30 (30% Glass Nylon)'],
        ['Wall / Ribs', '1.5 mm wall + 0.85 mm ribs'],
        ['Part Mass', '11.5 g (2-plate mold)']
      ]
    }
  };

  function selectSectionLayer(layerKey) {
    const data = SECTION_LAYERS[layerKey];
    if (!data) return;
    document.querySelectorAll('#section-svg .sec-layer').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.layer === layerKey);
    });
    document.querySelectorAll('#section-layer-buttons .layer-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.layer === layerKey);
    });
    document.getElementById('sd-tag').textContent = data.tag;
    document.getElementById('sd-title').textContent = data.title;
    document.getElementById('sd-body').textContent = data.body;
    document.getElementById('sd-specs').innerHTML = data.specs
      .map(([k, v]) => `<li><span>${k}:</span> <strong>${v}</strong></li>`)
      .join('');
  }

  document.querySelectorAll('#section-svg .sec-layer, #section-layer-buttons .layer-btn').forEach((el) => {
    el.addEventListener('click', () => selectSectionLayer(el.dataset.layer));
  });

  // Deadcat Overlay Toggles
  const overlayMap = [
    ['ov-props', 'layer-ov-props'],
    ['ov-fov', 'layer-ov-fov'],
    ['ov-dims', 'layer-ov-dims']
  ];
  overlayMap.forEach(([chkId, grpId]) => {
    const chk = document.getElementById(chkId);
    const grp = document.getElementById(grpId);
    chk.addEventListener('change', () => {
      grp.style.display = chk.checked ? 'inline' : 'none';
    });
  });

  // Gallery Local Image Preview Loader
  document.querySelectorAll('.slot-file-input').forEach((input) => {
    input.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const frame = document.getElementById(input.dataset.target);
      const url = URL.createObjectURL(file);
      const existingImg = frame.querySelector('img');
      if (existingImg) {
        existingImg.src = url;
      } else {
        const svg = frame.querySelector('svg');
        if (svg) svg.style.display = 'none';
        const img = document.createElement('img');
        img.src = url;
        img.alt = file.name;
        frame.prepend(img);
      }
      const label = frame.querySelector('.slot-filename');
      if (label) label.textContent = file.name;
    });
  });

  // 4. Interactive 1D Tolerance Stack-Up Calculator
  const slotNomEl = document.getElementById('tol-slot-nom');
  const slotTolEl = document.getElementById('tol-slot-tol');
  const armNomEl = document.getElementById('tol-arm-nom');
  const armTolEl = document.getElementById('tol-arm-tol');

  function updateTolerance() {
    const sN = parseFloat(slotNomEl.value) || 0;
    const sT = Math.abs(parseFloat(slotTolEl.value) || 0);
    const aN = parseFloat(armNomEl.value) || 0;
    const aT = Math.abs(parseFloat(armTolEl.value) || 0);

    const nom = sN - aN;
    const wcMin = nom - (sT + aT);
    const wcMax = nom + (sT + aT);
    const rssTol = Math.sqrt(sT * sT + aT * aT);
    const rssMin = nom - rssTol;
    const rssMax = nom + rssTol;

    document.getElementById('tr-nom').textContent = `${nom.toFixed(2)} mm`;
    const minEl = document.getElementById('tr-min');
    minEl.textContent = `${wcMin >= 0 ? '+' : ''}${wcMin.toFixed(2)} mm`;
    minEl.className = wcMin >= 0 ? 'accent-green' : 'accent-red';

    document.getElementById('tr-max').textContent = `${wcMax >= 0 ? '+' : ''}${wcMax.toFixed(2)} mm`;
    document.getElementById('tr-rss').textContent = `${rssMin.toFixed(2)} – ${rssMax.toFixed(2)} mm`;

    const verdict = document.getElementById('tr-verdict');
    if (wcMin < 0) {
      verdict.className = 'tol-verdict is-fail';
      verdict.textContent = `INTERFERENCE RISK (${wcMin.toFixed(2)} mm min) — Arm may bind in the PA66-GF30 pocket at worst-case tolerance limits. Increase nominal pocket width or tighten molded arm tolerance.`;
    } else if (wcMax > 0.50) {
      verdict.className = 'tol-verdict is-fail';
      verdict.textContent = `EXCESSIVE PLAY (${wcMax.toFixed(2)} mm max) — Clearance exceeds 0.50 mm; rely tightly on bolt clamp torque or narrow pocket tolerance.`;
    } else {
      verdict.className = 'tol-verdict is-pass';
      verdict.textContent = `PASS — Guaranteed positive clearance (${wcMin >= 0 ? '+' : ''}${wcMin.toFixed(2)} mm min). Arm never binds during 60s field swap; rotational load is reacted by dual M2 bolts + shoulder step.`;
    }
  }

  [slotNomEl, slotTolEl, armNomEl, armTolEl].forEach((inp) => {
    inp.addEventListener('input', updateTolerance);
  });
  updateTolerance();

  // 5. Filterable India-First BOM
  const BOM_DATA = [
    { part: 'Modular Sculpted Arms (×4)', cat: 'mechanical', proc: '2-Plate Family Mold · PA66-CF30 X-Ribbed U-Channel (India)', grams: 24.0, cost: 480 },
    { part: 'Central Lower Hub', cat: 'mechanical', proc: '2-Plate Injection Mold · PA66-GF30 (India)', grams: 11.5, cost: 240 },
    { part: 'Class-A Top Aero Canopy', cat: 'mechanical', proc: '2-Plate Injection Mold · 1.15 mm PC/ABS (India)', grams: 10.5, cost: 210 },
    { part: 'Soft-Mounted Camera Pod', cat: 'mechanical', proc: 'Injection Mold / MJF · TPU 95A (India)', grams: 3.5, cost: 120 },
    { part: 'Battery Cradle + Silicone Pad', cat: 'mechanical', proc: 'Family Mold · PA66-GF30 + Silicone (India)', grams: 4.5, cost: 140 },
    { part: 'M2 Al/Ti Bolts & Micro 3-Pin Plugs', cat: 'mechanical', proc: '7075-T6 / Ti M2 + Compact Motor Disconnects', grams: 8.5, cost: 490 },
    { part: '2004 2700–3000KV Motors (×4)', cat: 'electronics', proc: 'Component Import / Robu / Drkstore (Zero CBU Ban)', grams: 67.2, cost: 4800 },
    { part: '25.5×25.5 F4/F7 40A AIO FC+ESC', cat: 'electronics', proc: 'Component Import / Quadkart (9V/5V ≥2A BEC)', grams: 10.0, cost: 3400 },
    { part: 'Walksnail Avatar Mini 1S Lite (V3)', cat: 'electronics', proc: 'Digital VTX + 14×14 Cam (3.1–13V on BEC)', grams: 8.5, cost: 4500 },
    { part: 'ELRS 2.4GHz Nano RX + Antenna', cat: 'electronics', proc: 'Local Hobby / Import (Matches RadioMaster Pocket)', grams: 2.0, cost: 950 },
    { part: 'M10 Nano GPS Module', cat: 'electronics', proc: 'Mounted in RF-Clear PC/ABS Tail Pocket', grams: 3.0, cost: 850 },
    { part: '5" Ultralight Bi-Blade Props (×4)', cat: 'electronics', proc: 'Gemfan 5125 / HQ 5×3×2 (Local Stock)', grams: 8.8, cost: 180 },
    { part: '4S 750mAh High-C LiPo Pack', cat: 'electronics', proc: 'GNB / Tattu 4S (Domestic Distribution)', grams: 82.0, cost: 1120 }
  ];

  function renderBom(filter) {
    const list = filter === 'all' ? BOM_DATA : BOM_DATA.filter((i) => i.cat === filter);
    const totalG = list.reduce((s, i) => s + i.grams, 0);
    const totalC = list.reduce((s, i) => s + i.cost, 0);
    const tbody = document.getElementById('bom-table-body');
    tbody.innerHTML = list
      .map((i) => `
        <tr>
          <td><strong>${i.part}</strong></td>
          <td><span class="mono-tag ${i.cat === 'mechanical' ? 'cyan' : ''}">${i.cat.toUpperCase()}</span></td>
          <td>${i.proc}</td>
          <td class="num">${i.grams.toFixed(1)}</td>
          <td class="num">₹${i.cost.toLocaleString('en-IN')}</td>
        </tr>
      `)
      .join('') + `
      <tr class="row-highlight">
        <td><strong>FILTERED SUBTOTAL (${list.length} items)</strong></td>
        <td>—</td>
        <td>5,000-unit landed manufacturing estimate (excl. assembly/GST)</td>
        <td class="num"><strong>${totalG.toFixed(1)} g</strong></td>
        <td class="num"><strong>₹${totalC.toLocaleString('en-IN')}</strong></td>
      </tr>`;
  }

  document.querySelectorAll('#bom-filters .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#bom-filters .filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderBom(btn.dataset.filter);
    });
  });

  renderBom('all');
})();
