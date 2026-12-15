# VAYU-249 — Master Hardware Design Brief (India Sub-250g 5-Inch Consumer FPV)

**Owner:** Lalit Kumar (Mechanical Product Design Engineer)  
**Target Class:** DGCA Nano Category (`≤ 249.0 g` AUW) · **Target AUW:** `244.0 g` (`+5.0 g` safety margin)  
**Architecture:** All-Polymer Sculpted `PA66-CF30` Deadcat Arms + `PC/ABS` Class-A Canopy + `PA66-GF30` Lower Hub (Walksnail HD Edition)

---

## 1. India Market Research & Competitive Landscape

### Regulatory & Import Reality (Why This Market Gap Exists)
* **DGFT Import Ban:** Importing Completely Built-Up (`CBU`), Semi-Knocked-Down (`SKD`), or Completely Knocked-Down (`CKD`) foreign drones into India is **prohibited** — causing customs seizures on direct overseas BNF purchases and inflated grey-market prices (`₹1.1L–₹1.4L+` for DJI Avata 2).
* **Parts Are Free to Import:** Individual drone components (motors, AIO flight stacks, VTXs, ELRS receivers, GPS, props, LiPos) are freely importable and stocked domestically by Robu, Quadkart, Drkstore, and AnubisRC.
* **DGCA Weight Cliff (`≤ 250 g` Nano vs. `> 250 g – 2 kg` Micro):**
  * Standard 5-inch freestyle/cinema quads weigh `550–700 g` (**Micro class**), requiring UIN registration, Type Certification for commercial OEM sales, and Remote Pilot Certificate (RPC) compliance.
  * Staying strictly **`≤ 249.0 g`** places VAYU-249 in the **Nano category** (exempt from Type Certificate and recreational RPC).

### Competitor Comparison

| Player / Solution | Category | Typical India Price | Strengths | Unresolved Gaps |
| :--- | :--- | :--- | :--- | :--- |
| **VAYU-249 (This Design)** | Sub-250g Nano 5" | `₹29,999 – ₹34,999` | Dust-sealed Class-A shell, 45°C NACA cooling, 60s solder-free arm swap, legal Nano AUW | Built around freely importable COTS internals + Indian 2-plate molding |
| **DJI Avata 2 (Grey Market)** | Consumer Cinewhoop | `₹1,10,000 – ₹1,40,000+` | Polished injection-molded UX, easy stabilization | Illegal CBU import, 3× price, proprietary repair parts, not 5" dynamics |
| **Local Custom 5" (Quadkart / Robu)** | Hobby DIY / BNF | `₹35,000 – ₹80,000+` | Legal local components, open Betaflight ecosystem | Exposed PCBs, dust/dew shorts, 45°C VTX throttling, soldering required after crashes, >550 g Micro |
| **insideFPV** | Indian FPV Pioneer | `₹35k–₹60k` / `₹3L+` | Early consumer FPV brand; domestic assembly | Heavily pivoted toward defense/tactical FPV platforms |
| **ideaForge / Garuda / IG Drones** | Enterprise / Defense | `₹3,00,000 – ₹25,00,000+` | DGCA Type-Certified scale | Zero consumer / creator 5-inch product |

### Core Indian Field Failure Modes Solved
1. **Unpaved Dust & Dew Shorts:** Interlocking perimeter labyrinth lip on the `PA66-GF30` lower hub blocks prop-wash silt from reaching the FC gyro/ESC.
2. **45°C Summer VTX Throttling:** Forward NACA ram-air scoop + `4.0 mm` internal airflow channel + rear louvers force air directly across the Walksnail VTX heatsink and AIO MOSFETs.
3. **2-Hour Soldering Crash Wall:** Molded `PA66-CF30` arms attach with `2× M2` bolts and compact `3-pin` motor disconnects (`≤ 60 sec` swap, zero soldering).

---

## 2. Engineering Pivot: From OneNote `B.A.M. Drone` (`~740 g`) → `VAYU-249` (`244.0 g`)

| Subsystem | Original Archive (`B.A.M. 6S`) | `VAYU-249` (Production Spec) | Mass Saved & Rationale |
| :--- | :--- | :--- | :--- |
| **Battery** | `CNHL 6S 1500mAh` + 3D case (`~265 g`) | `4S 750mAh` High-C LiPo (`82.0 g`) | **`-183 g`** — Original battery alone exceeded 249 g |
| **Motors (×4)** | `Xing 2207 6S` (`~130 g`) | `2004 2700–3000KV` (`67.2 g`) | **`-62.8 g`** — Matched to 5" ultralight bi-blades |
| **Camera / Video** | `GM2 Pro` gimbal (`~50 g`) + GoPro (`~150 g`) | **Walksnail Avatar Mini 1S Lite V3** (`8.5 g`) | **`-191.5 g`** — Onboard HD recording, reuses OneNote `Walksnail Avatar HD Goggles` |
| **GPS** | `Neo M8N` (`~28 g`) | `M10 Nano GPS` (`3.0 g`) | **`-25 g`** — Placed under RF-clear `PC/ABS` canopy tail |
| **Radio / RX** | `RadioMaster Pocket` + `ELRS XR1` | **Kept unchanged** (`2.0 g` RX) | 100% compatible with existing OneNote ground gear |
| **Frame & Arms** | 5" heavy ducts + carbon + SLA canopy | `PA66-CF30` sculpted arms + `PC/ABS` + `PA66-GF30` (`62.5 g`) | **`-100+ g`** — SLA is brittle for flight; `PA66-CF30` + `PC/ABS` survives crashes |

---

## 3. Locked `244.0 g` Weight Budget & Electrical Safeguard

### A. COTS Electronics, Propulsion & Battery (`181.5 g`)
* **Motors (×4):** `2004 2700–3000KV` (`Ø24.5 × 14.0 mm`, `12×12` M2) — **`67.2 g`**
* **AIO FC + ESC:** `25.5×25.5 mm` F4/F7 `40A` AIO (`32.5 × 32.5 × 6.5 mm`, **must have regulated `9V` or `5V ≥ 2A` BEC**) — **`10.0 g`**
* **Digital HD VTX + Cam:** `Walksnail Avatar Mini 1S Lite Kit (V3)` (`30 × 30 × 6.5 mm` VTX + `14 × 14 × 16 mm` cam) — **`8.5 g`**
  * **CRITICAL ELECTRICAL RULE:** Input voltage is **`3.1V – 13.0V` (max 3S)**. Because VAYU-249 uses **4S (`16.8V` full)**, wire VTX strictly to the AIO’s regulated **`9V` or `5V ≥ 2A` BEC pad** — never direct `VBAT`.
* **RC Receiver:** `ELRS 2.4GHz Nano / XR1` + T-antenna (`11 × 11 × 3 mm`) — **`2.0 g`**
* **GPS (RTH):** `M10 Nano GPS` (`12 × 16 × 4.5 mm`) — **`3.0 g`**
* **Propellers (×4):** `5-inch` ultralight bi-blade (`Gemfan 5125` / `HQ 5×3×2`, `Ø127.0 mm`) — **`8.8 g`**
* **Battery:** `4S 750mAh` High-C LiPo (`62 × 28 × 24 mm`, ~12–15 min cruise) — **`82.0 g`**

### B. Mechanical Chassis (`62.5 g`) — Total AUW = **`244.0 g`**
* **Modular Sculpted Aero Arms (×4):** `PA66-CF30` — **`24.0 g`** (`6.0 g` ea)
* **Central Lower Hub:** `PA66-GF30` — **`11.5 g`**
* **Class-A Top Aero Canopy:** `PC/ABS` (`1.15 mm` wall) — **`10.5 g`**
* **Front Nose Camera Pod:** `TPU 95A` — **`3.5 g`**
* **Battery Cradle + Pad + Strap:** `PA66-GF30` + Silicone — **`4.5 g`**
* **Fasteners & Quick-Disconnects:** `7075-T6 Al / Ti` M2 bolts (`4.5 g`) + 4× compact 3-pin motor plugs (`4.0 g`) — **`8.5 g`**

---

## 4. Verified Siemens NX Coordinates & Vertical Stack-Up

Origin `(0, 0)` = central AIO/VTX stack axis (`+Y` = Forward Nose, `+X` = Right):
* **Front Motors (`FL / FR`):** `X = ±92.0 mm, Y = +64.0 mm` (`57.0 mm` front prop-to-prop corridor → `155°` FOV completely prop-free)
* **Rear Motors (`RL / RR`):** `X = ±74.0 mm, Y = -72.0 mm` (`21.0 mm` rear prop-to-prop gap)
* **Diagonal Wheelbase:** `214.6 mm`
* **Same-Side Prop-Tip Clearance:** `137.19 - 127.0 = 10.19 mm`
* **Central Canopy Envelope:** Width tapers from `44 mm` (`|X| ≤ 22 mm`) around the `32.5×32.5` stack to `36 mm` (`|X| ≤ 18 mm`) at `Y = -28 mm` → **`≥ 7.72 mm`** rear canopy clearance and **`≥ 16.12 mm`** front canopy clearance.

**Vertical Stack (`Z = 0.0` to `31.0 mm`):**
* `0.0 – 1.5 mm`: `PA66-GF30` Lower Hub floor + perimeter labyrinth dust lip
* `1.5 – 5.0 mm`: `PA66-CF30` Arm keyed root pocket (dual M2 bolts)
* `6.5 – 13.0 mm`: `25.5×25.5` 40A AIO on M2 silicone gummies (`1.5 mm` bottom air gap)
* `13.0 – 17.0 mm`: `4.0 mm` forced ram-air cooling tunnel (NACA scoop → VTX heatsink → rear louvers)
* `17.0 – 23.5 mm`: `Walksnail Mini 1S Lite` VTX (`30×30×6.5 mm`)
* `25.0 – 31.0 mm`: `1.15 mm` Class-A `PC/ABS` Canopy + rear `M10 GPS` pocket + battery cradle

---

## 5. `PA66-CF30` Molded Plastic Arm Blueprint & 4-Mold DFM Strategy

* **Arm Section & Stiffness Proof:**
  * Tapered inverted **U-channel** (`10.5 × 9.5 mm` at hub root → `6.5 × 8.0 mm` at motor pod, `1.2 mm` wall) with **`0.70 mm` 45° diagonal X-truss ribs** (`1.5°` draft).
  * Increasing height to `10.5 mm` ($I \propto h^3$) yields $I \approx 340\text{ mm}^4$. With `PA66-CF30` ($E \approx 18\text{ GPa}$), $E \cdot I \approx \mathbf{6,120\text{ GPa}\cdot\text{mm}^4}$ — **~3.8× stiffer in bending than `3.5 mm` flat carbon** (`~1,600 GPa·mm⁴`) at the exact same `6.0 g/arm` weight.
  * Downward-opening U-channel pulls in a **2-plate mold (zero side-actions)**, hides all 3 motor wires internally, and acts as a `₹120–₹199` sacrificial crash fuse.
* **4 Strictly 2-Plate Injection Molds (`~₹8–10 Lakh` Total India Tooling Capex):**
  1. `Mold 01`: Central Lower Hub (`PA66-GF30`, `1.5 mm` wall / `0.85 mm` ribs, `1.5°–2.0°` draft)
  2. `Mold 02`: Class-A Top Aero Canopy (`PC/ABS`, `1.15 mm` wall / `0.65 mm` ribs, `1.5°` inner / `3.0°` outer draft, louver shut-offs)
  3. `Mold 03`: Battery Cradle & Clip (`PA66-GF30`, `1.2 mm` wall)
  4. `Mold 04`: 4× Sculpted X-Ribbed Aero Arms (`PA66-CF30`, Front + Rear family mold)
* **1D Tolerance Stack-Up (Arm Root to Hub Pocket):**
  * Hub Pocket Width (`PA66-GF30`): `10.00 ± 0.08 mm` vs. Arm Root Width (`PA66-CF30`): `9.80 ± 0.08 mm`
  * Nominal Gap: `0.20 mm` · **Worst-Case Min: `+0.04 mm` (`PASS — No Binding`)** · Worst-Case Max: `+0.36 mm` · **RSS Range:** `0.09 – 0.31 mm`
* **ASME Y14.5 Datums (Lower Hub):** `[A]` Central Stack Plane (`flatness 0.08 mm`), `[B]` Front-Right M2 Stack Boss, `[C]` Rear Centerline Pin → Arm Pockets held to `⌖ Ø0.10 | A | B | C`.

---

## 6. Costing & Benchmarks

### Cost Summary
* **5,000-Unit Production BOM:** **`~₹17,480`** (`₹1,680` Mechanical + `₹15,800` Electronics; excl. assembly, packaging, GST & tooling amortization)
* **Target Consumer Retail (India):** **`₹29,999 – ₹34,999`** (Walksnail HD BNF/RTF)
* **Prototype #1 India Build Estimate:** **`~₹30,100`** (Walksnail HD) / **`~₹23,600`** (Analog Nano test build) + Ground Gear (`~₹32,000`: RadioMaster Pocket `₹6,500`, Walksnail Goggles L `₹21,000`, Hota T6 `₹4,000`, Smoke Stopper `₹500`)

### Verified Benchmark Drone References
* **iFlight Nazgul Evoque F5 V3** (Injection-molded Class-A canopy & cooling fins): https://www.iflight.com/en-Evoque%20F5%20V3-Upgraded-Drone-Blending-Freestyle-Cinematic
* **SpeedyBee Mario 5** (Molded NACA/ram-air intake aesthetic): https://www.speedybee.com/speedybee-mario5-drone/
* **Flywoo Explorer LR 4 V2** (Sub-250g Deadcat mass discipline): https://flywoo.net/products/explorer-lr-4-o4-pro-v2-sub250-micro-long-range
* **HGLRC Rekon5 Lite** (Ultralight 5-inch Deadcat arm taper): https://www.hglrc.com/products/rekon5-lite-5-inch-long-range-fpv-drone
* **GEPRC Vapor-D5** (Deadcat nose & side-skirt wire concealment): https://geprc.com/product/geprc-vapor-d5-hd-o4-pro-fpv-drone/

### Portfolio & Case Study References
* **Thanh Tran — Apple Product Design Engineering Portfolio:** https://thanhvtran.com/portfolio/apple-internship/
* **Hardware Is Hard — Curated ME Portfolio Database:** https://hardwareishard.com/portfolio-database
* **Lumafield — Over-Ear Headphones CT Teardown:** https://www.lumafield.com/scan-of-the-month/headphones
* **Lumafield — AirPods Evolution CT Teardown:** https://www.lumafield.com/scan-of-the-month/airpods-evolution
* **Hardware FYI — FCC Mechanical Teardowns Archive:** https://www.hardwarefyi.com/fcc-teardowns/
* **Moldinno — Injection Molding DFM Case Studies:** https://moldinno.com/case-studies/
