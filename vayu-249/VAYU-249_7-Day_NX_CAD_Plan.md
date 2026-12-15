# VAYU-249 — 7-Day Siemens NX CAD Execution Plan & Day 1 Deep Dive

- **Owner:** Lalit Kumar (Mechanical Product Design Engineer)
- **Target Class:** DGCA Nano Category (`<= 249.0 g` AUW)
- **Target AUW:** `244.0 g` (`+5.0 g` safety margin)
- **Wheelbase:** `214.6 mm` Deadcat (prop-free `155°` camera FOV)
- **Sprint Budget:** 7 days x 2 hours/day = 14 focused hours

---

## 1. Quick Specs & Architecture Summary

### Mechanical Chassis (`62.5 g` Budget — All-Polymer 4-Mold, 2-Plate, Zero Side-Action)
- **Mold 01 — Central Lower Hub (`PA66-GF30`, `1.36 g/cm³`, `11.5 g`):** `1.5 mm` floor/walls, `0.85 mm` ribs, `1.5°–2.0°` draft, perimeter labyrinth dust-seal lip, `10.00 mm` keyed arm pockets, ASME Y14.5 datums `[A]`, `[B]`, `[C]`.
- **Mold 02 — Class-A Top Aero Canopy (`PC/ABS`, `1.15 g/cm³`, `10.5 g`):** `1.15 mm` uniform wall, `0.65 mm` cooling baffle ribs, `1.5°` inner / `3.0°` textured outer draft, NACA ram-air scoop, stepped shut-off rear louvers (zero sliders), rear `M10 GPS` pocket.
- **Mold 03 — Battery Cradle & Clip (`PA66-GF30`, `4.5 g` w/ pad + strap):** `1.2 mm` wall, strap slots.
- **Mold 04 — Sculpted Deadcat Aero Arms x4 (`PA66-CF30`, `1.27 g/cm³`, `6.0 g` ea / `24.0 g` total):** Tapered downward-opening inverted U-channel (`10.5 x 9.5 mm` root to `6.5 x 8.0 mm` motor pod, `1.2 mm` wall), `0.70 mm` 45° X-truss ribs (`1.5°` draft), `9.80 mm` keyed root (`+0.20 mm` nominal fit), internal wire concealment.
- **Nose Camera Pod (`TPU 95A`, `1.21 g/cm³`, `3.5 g`):** Wraps `14 x 14 x 16 mm` Walksnail cam with tilt slots and bumper.
- **Fasteners & Quick-Disconnects (`8.5 g`):** `7075-T6 Al / Ti` M2 bolts (`4.5 g`) + 4x compact 3-pin motor plugs (`4.0 g`) for `<= 60 sec` solder-free arm swaps.

### COTS Electronics, Propulsion & Battery (`181.5 g`)
- **Motors (x4):** `2004 2700–3000KV` (`Ø24.5 x 14.0 mm`, `12x12` M2) — `67.2 g` (`16.8 g` ea)
- **AIO FC + ESC:** `25.5 x 25.5 mm` F4/F7 `40A` AIO (`32.5 x 32.5 x 6.5 mm`) — `10.0 g`
- **Digital HD VTX + Cam:** `Walksnail Avatar Mini 1S Lite Kit (V3)` (`30 x 30 x 6.5 mm` VTX + `14 x 14 x 16 mm` cam) — `8.5 g`
  - **CRITICAL ELECTRICAL RULE:** Input voltage is `3.1V – 13.0V` (max 3S). Because VAYU-249 uses 4S (`16.8V` full), wire the VTX strictly to the AIO's regulated `9V` or `5V >= 2A` BEC pad — never direct `VBAT`.
- **RC Receiver:** `ELRS 2.4GHz Nano / XR1` + T-antenna (`11 x 11 x 3 mm`) — `2.0 g`
- **GPS (RTH):** `M10 Nano GPS` (`12 x 16 x 4.5 mm`) — `3.0 g`
- **Propellers (x4):** `5-inch` ultralight bi-blade (`Gemfan 5125` / `HQ 5x3x2`, `Ø127.0 mm`) — `8.8 g` (`2.2 g` ea)
- **Battery:** `4S 750mAh` High-C LiPo (`62 x 28 x 24 mm`, ~12–15 min cruise) — `82.0 g`

---

## 2. Modeling Ground Rules & Class-A Strategy

1. **Top-Down WAVE Architecture:** Keep one master assembly (`VAYU249_ASM.prt`) driven by one skeleton (`VAYU249_SKELETON.prt`) and one shared exterior skin (`VAYU249_CLASSA_MASTER.prt`).
2. **Half-Model Everything:** Build only the `+X` half of the canopy, hub, and cradle, then **Mirror Geometry** across `X = 0` at the end. For the 4 arms, model only **2 parts** (Front + Rear) and mirror left/right in the assembly.
3. **Strict Mold-Feature Order:** Always follow **A-Surface -> Thicken/Shell -> Draft -> Ribs/Bosses -> Fillets** (filleting too early is the #1 time killer in NX).
4. **Canopy A-Surface Approach:** Do not auto-generate surfaces from an `.stl` or concept image. Build the A-surface directly over your hard-point skeleton using **NX Realize Shape** (fastest native G2 B-surfaces) or **Studio Splines + Through Curve Mesh**, then verify **Reflection (Zebra)** and **Draft Analysis** (`>= 3.0°` outer) before splitting into parts.

---

## 3. 7-Day Siemens NX Execution Plan (2 Hours / Day)

| Day | Focus | Exact Deliverables & NX Milestones | Exit Gate (Done When...) |
| :--- | :--- | :--- | :--- |
| **Day 1 (2h)** | **Master Skeleton & COTS Dummies** | Lock master planes & sketches in `Layout.prt` / `VAYU249_SKELETON.prt`: origin `(0,0,0)` at stack center, `+Y` forward, motors at `FL/FR (±92, +64)` and `RL/RR (±74, -72)`, `Ø127 mm` prop discs, `155°` FOV cone, `Z = 0–31 mm` stack planes. Build fast block dummies (or reuse `Flight Controller.step`): `32.5x32.5x6.5` AIO, `30x30x6.5` Walksnail VTX, `14x14x16` Cam, `2004` motors, `M10 GPS`, `ELRS RX`, `62x28x24` 4S LiPo, and 3-pin plugs. | Zero clashes between prop cylinders, `155°` FOV cone, `4.0 mm` cooling gap, and internal electronics. |
| **Day 2 (2h)** | **Class-A Outer Master Skin** | Create `VAYU249_CLASSA_MASTER.prt` WAVE-linked to the skeleton. Drop `vayu-249-plastic-arms-hero.png` as a Raster Image (Top/Side). Sculpt the `+X` outer canopy/hub envelope (`\|X\| <= 22 mm` at stack -> `<= 18 mm` at `Y = -28 mm`) using **NX Realize Shape** (fastest) or **Through Curve Mesh**. Add a `3.0°` drafted **Law Extension** skirt along the `Z` parting line and mirror `G2` across `X = 0`. | **Reflection (Zebra)** is smooth across `X = 0`, and **Draft Analysis** is 100% green (`>= 3.0°` outer) before you split anything. |
| **Day 3 (2h)** | **Mold 01: Central Lower Hub (`PA66-GF30`)** | WAVE-link the lower skin into `VAYU249_LOWER_HUB.prt`. Thicken to `1.5 mm` floor/walls. Cut the 4 keyed arm pockets (`10.00 mm` nominal width, `Z = 1.5–5.0 mm`, `1.5°` draft) + dual M2 mounting bosses. Add perimeter **labyrinth dust-seal lip** (`0.85 mm` ribs, `1.5°–2.0°` draft), `25.5x25.5` AIO standoffs (`1.5 mm` air gap), and rear datum pin `[C]`. | Density set to `1.36 g/cm³` (`PA66-GF30`); NX mass `<= 11.5 g`; clean 2-plate pull (`±Z`). |
| **Day 4 (2h)** | **Mold 04: Sculpted Deadcat Arms (`PA66-CF30`)** | Model `VAYU249_ARM_FRONT.prt` & `VAYU249_ARM_REAR.prt`. Build the downward-opening tapered inverted **U-channel** (`10.5x9.5 mm` root -> `6.5x8.0 mm` motor pod, `1.2 mm` wall), `9.80 mm` keyed root (`+0.20 mm` nominal fit), and `Ø24.5 mm` (`12x12` M2) motor pad. Add `0.70 mm` **45° X-truss ribs** (`1.5°` draft) + internal wire-clip bosses so all 3 motor wires sit concealed inside the channel. | Density `1.27 g/cm³` (`PA66-CF30`); NX mass `<= 6.0 g/arm` (`24.0 g` x4); zero undercuts in `-Z` pull. |
| **Day 5 (2h)** | **Mold 02: Class-A Top Canopy (`PC/ABS`)** | WAVE-link the upper skin into `VAYU249_TOP_CANOPY.prt` and thicken inward to `1.15 mm`. Trim the lower rim to interlock with the hub's labyrinth lip. Model the forward **NACA ram-air scoop**, internal `0.65 mm` cooling baffle ribs (`1.5°` draft) preserving the `4.0 mm` VTX airflow tunnel, **stepped shut-off rear louvers** (zero sliders!), rear `M10 GPS` pocket, and snap/M2 bosses. | Density `1.15 g/cm³` (`PC/ABS`); NX mass `<= 10.5 g`; **Draft Analysis** passes (`1.5°` inner / `3.0°` outer) with zero side-actions. |
| **Day 6 (2h)** | **Mold 03 (Cradle) + TPU Nose Pod + Assembly Check** | Model `VAYU249_BATT_CRADLE.prt` (`PA66-GF30`, `1.2 mm` wall, strap slots, target `<= 4.5 g` w/ pad+strap) and `VAYU249_NOSE_POD.prt` (`TPU 95A`, `1.21 g/cm³`, wraps `14x14x16` Walksnail cam with tilt slots & bumper, target `<= 3.5 g`). Assemble everything + M2 hardware, gummies, and props in `VAYU249_ASM.prt`. Run **Assembly Clearance Analysis**. | Zero hard interferences; prop-tip clearance `~10.19 mm`; rear canopy clearance `>= 7.72 mm`; `155°` camera FOV completely clear. |
| **Day 7 (2h)** | **Mass Tuning, DFM Audit & Portfolio Exports** | Run full **Mass Properties** roll-up vs the `62.5 g` mechanical budget (`244.0 g` total AUW) and trim excess rib/boss mass if needed. Re-run **Draft Analysis** across all 4 molded parts. Export the 3 portfolio visuals into `vayu-249/assets/` + export STL/STEP files for prototyping. | Saved `nx-hero-render.png`, `nx-master-section.png` (centerline `X=0` cut), and `nx-draft-analysis.png` into `vayu-249/assets/`. |

### 3 Time-Saving Watchouts
- **Rear Louvers without Sliders (Day 5):** Model the louver vents as vertical core/cavity kiss-off (shut-off) steps (`>= 3°` shut-off angle) rather than angled side-punched slots—this keeps Mold 02 strictly a 2-plate tool.
- **Arm Root Fit (Days 3 & 4):** Model nominal dimensions (`10.00 mm` hub pocket vs `9.80 mm` arm root) directly in CAD so your `0.20 mm` clearance shows clearly in the assembly section view and matches the 1D tolerance stack-up (`+0.04 mm` worst-case minimum).
- **Canopy Mass Margin (Day 5):** `1.15 mm` walls can creep up to `12–13 g` quickly if you over-build internal bosses—check **Measure Bodies** right after `Thicken` before detailing ribs so you know your exact remaining gram budget.

---

## 4. Day 1 Deep Dive — 5 Time-Boxed Subparts (120 Mins Total)

### Subpart 1.1 — Folder, Assembly & Layer Setup (10 mins)
Create a clean folder structure next to your existing `Layout.prt`:
- `VAYU249_ASM.prt` (Top-level master assembly, units = **mm**)
- `00_Skeleton/VAYU249_SKELETON.prt` (Save a clean copy of `Layout.prt`, add to `VAYU249_ASM` at `(0,0,0)` with a **Fix** constraint)
- `01_COTS_Dummies/` (All off-the-shelf electronics & propulsion models)
- `02_Molded_Parts/` (Empty today — Days 2–6 will live here)

**NX Layer Discipline inside `VAYU249_SKELETON.prt`:**
- **Layer `10`:** Master CSYS & Horizontal `Z`-Stack Datum Planes
- **Layer `20`:** Top-Down Deadcat Motor Axes, Prop Discs & `155°` FOV Cone
- **Layer `30`:** Body Envelope, Cooling Tunnel & Side-Section Guidelines
- **Layer `40`:** Fastener / Stack Bolt Patterns

### Subpart 1.2 — Master Coordinate System & Z-Stack Datum Planes (15 mins)
Inside `VAYU249_SKELETON.prt` (**Layer `10`**):
- Lock origin `(0, 0, 0)` = Central AIO/VTX stack axis (`+Y` = Forward Nose, `+X` = Right, `+Z` = Up / Mold Pull Direction).
- Create **9 named Datum Planes** parallel to `XY` driven by NX **Expressions** (`Ctrl+E`) so any stack tweak cascades cleanly:

| Datum Plane Name | Z Height | Engineering Role |
| :--- | :--- | :--- |
| `Z_00_HUB_BOT` | `0.0 mm` | Lower Hub bottom face |
| `Z_01_ARM_BOT` | `1.5 mm` | Lower Hub floor top / Arm pocket seat |
| `Z_02_ARM_TOP` | `5.0 mm` | Arm root pocket ceiling (`3.5 mm` pocket height) |
| `Z_03_AIO_BOT` | `6.5 mm` | AIO bottom (`1.5 mm` air gap on M2 gummies) |
| `Z_04_AIO_TOP` | `13.0 mm` | Top of `40A` AIO (`6.5 mm` thick) |
| `Z_05_VTX_BOT` | `17.0 mm` | Bottom of Walksnail VTX (**`4.0 mm` ram-air tunnel**) |
| `Z_06_VTX_TOP` | `23.5 mm` | Top of Walksnail Mini 1S Lite (`6.5 mm` thick) |
| `Z_07_CANOPY_IN` | `25.0 mm` | Minimum inner canopy roof clearance (`+1.5 mm`) |
| `Z_08_CANOPY_OUT` | `31.0 mm` | Canopy peak / GPS bay / Battery cradle base |

### Subpart 1.3 — Top-Down Master 2D Sketches (25 mins)
Inside `VAYU249_SKELETON.prt` (**Layers `20` & `30`**), build **3 clean master sketches** (draw `+X` half and mirror/symmetrize):

1. **`SK_DEADCAT_TOP` on `XY` (`Z = 0`):**
   - **Front Motors (`FR / FL`):** `X = ±92.0 mm, Y = +64.0 mm`
   - **Rear Motors (`RR / RL`):** `X = ±74.0 mm, Y = -72.0 mm`
   - **Prop Sweep Circles (`Ø127.0 mm`, `R = 63.5 mm`):** Add reference dimensions to confirm:
     - Front prop-to-prop corridor = `57.0 mm`
     - Rear prop-to-prop gap = `21.0 mm`
     - Same-side prop-tip clearance = `10.19 mm`
     - Diagonal wheelbase = `214.6 mm`
   - **Motor Footprint & Arm Centerlines:** `Ø24.5 mm` bell circles, `12 x 12 mm` M2 bolt pattern, and lines connecting motor centers into the hub (`10.00 mm` pocket width guidelines).
   - **`155°` Camera FOV Cone:** Apex at `(0, +36.0 mm)` with symmetric `±77.5°` rays extending toward `+Y` — verify zero intersection with front `Ø127 mm` prop circles.

2. **`SK_BODY_ENVELOPE` on `XY` (`Z = 0`):**
   - Central AIO square (`32.5 x 32.5 mm`) + `25.5 x 25.5 mm` M2 mounting holes (confirm `45°` diamond vs `0°` square orientation against `Flight Controller.step` in Subpart 1.4).
   - Outer canopy keep-out boundary: `|X| <= 22.0 mm` (`44 mm` wide) around the central stack, tapering to `|X| <= 18.0 mm` (`36 mm` wide) at `Y = -28.0 mm` (guarantees `>= 7.72 mm` rear canopy clearance and `>= 16.12 mm` front clearance).

3. **`SK_SIDE_PROFILE` on `YZ` (`X = 0`):**
   - Side-view packaging guide tying together: Nose camera (`14x14x16 mm` pitched at `20°` cruise tilt), front NACA scoop entry (`Z ≈ 13–17 mm`), `4.0 mm` cooling duct, rear `M10 GPS` pocket (`12x16x4.5 mm`), and top battery footprint (`62x28x24 mm`).

### Subpart 1.4 — Fast COTS Packaging Dummies (50 mins)
Build simple, low-feature solid dummies in `01_COTS_Dummies/` capturing exact outer envelopes, mounting holes, connector keep-outs, and **override each part's mass** (`Properties -> Mass`) so Day 7's assembly weight sums automatically:

| Part File | Dimensions & Must-Include Keep-Outs | Assigned Mass | Time |
| :--- | :--- | :--- | :--- |
| `COTS_AIO_40A.prt` | First inspect `Flight Controller.step`. If `32.5x32.5x6.5 mm` (`25.5x25.5` M2), reuse it; otherwise model a clean `32.5x32.5x6.5 mm` block + a **red USB-C / Bind-Button access keep-out block** on one side (aligns Day 5's tool-less hatch). | `10.0 g` | 10 min |
| `COTS_WALKSNAIL_VTX.prt` & `COTS_WALKSNAIL_CAM.prt` | VTX: `30.0x30.0x6.5 mm` (`25.5x25.5` M2) + rear U.FL pigtail clearance + front coax exit. Cam: `14x14x16 mm` + `Ø11x6 mm` lens barrel + translucent green `155°` FOV cone solid body. | `8.5 g` (total) | 10 min |
| `COTS_MOTOR_2004.prt` & `COTS_PROP_5IN.prt` | Motor: `Ø24.5x14.0 mm` bell, `12x12` M2 holes, `Ø5x6 mm` shaft, inward wire-exit stub. Prop: translucent cyan `Ø127x8 mm` sweep disc. | `16.8 g` ea / `2.2 g` ea | 10 min |
| `COTS_BATT_4S_750.prt` | `62.0x28.0x24.0 mm` chamfered pack + `15 mm` XT30 lead bend-radius keep-out at rear. | `82.0 g` | 5 min |
| `COTS_GPS_M10.prt`, `COTS_RX_ELRS.prt`, `COTS_PLUG_3PIN.prt` | GPS: `12x16x4.5 mm` (mark `+Z` ceramic patch top face). RX: `11x11x3 mm` + `60 mm` T-antenna bar. Plug: `9x6x4 mm` block (4x placed near arm roots to reserve unplugging finger/tweezer space). | `3.0 g`, `2.0 g`, `1.0 g` ea | 15 min |

### Subpart 1.5 — Assemble COTS Package & Run 4 Exit Checks (20 mins)
Inside `VAYU249_ASM.prt`:
1. **Constrain every COTS part directly to `VAYU249_SKELETON.prt`** (never chain Component A -> Component B -> Component C).
2. **Run these 4 Exit Checks before closing NX:**
   - **Prop & FOV Check:** Confirm none of the 4 translucent `Ø127 mm` prop discs intersect the `155°` camera FOV cone, battery pack, or the `|X| <= 22 -> 18 mm` body envelope.
   - **Thermal Tunnel Check:** View directly along `-Y` (front-on) and confirm a clean, unobstructed `4.0 mm` corridor (`Z = 13.0 -> 17.0 mm`) straight over the AIO and under the VTX.
   - **Deadcat CG Check:** Because front motors sit at `Y = +64` and rear motors at `Y = -72`, the geometric thrust center is around `Y = -4.0 mm`. Slide the `82 g` battery dummy along `Y` until the COTS assembly Center of Mass lands within `±3 mm` of `(0, -4.0)` and lock that `Y` coordinate in `SK_SIDE_PROFILE`.
   - **Reference Set Cleanup:** Put the prop sweep discs and FOV cone into a separate Reference Set (`CLEARANCE_VOLUMES`) so you can toggle them on/off with one click during Day 2 surfacing.

---

## 5. Day-Wise Siemens NX Video Reference Playlist (Days 1–7)

### Day 1 — Top-Down Skeleton & WAVE Geometry Linker
- [Using WAVE Geometry Linker in Siemens NX (Design Visionaries)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFEIuJruWb1jJZ8726diNlYCCwTVgenrxArXyJ6J2KfDx0EFYGTIBO_EgOdNAL279EhlwiaUrtGm9iNeaIf8hUktfFSRCiKKNVlxubXuwZATB-4vvqcLxESfI8bJfcBQy8=) — Linking `Layout.prt` / skeleton hard points to child parts without broken links.
- [Siemens NX WAVE Geometry Linker: Top-Down Design Guide](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEKvq3lQilzXyhlKCZHAEi8uKVrwClvjkRwEqy03q-bmke9T2weuPd1qeZVLQsJlg1veX0srS2UjwNMmKW5j2L7KakBYE6Os9R-hNIzd6CbWORk9E-Hm9nWyaqujPNj8qw=) — Parent-assembly inter-part coordination so skeleton edits auto-update downstream parts.

### Day 2 — Class-A Outer Master Skin (`Realize Shape` / `Through Curve Mesh` + Zebra)
- [Surfacing a Controller Quickly Using NX Realize Shape (Design Visionaries)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFdCDXqax6KRsut_Ug8BOspljMSmX9GZgNwevAM-mtuvzH_tHsNJrp5kBJb6RCdn1wtsoTds23cPVa_qZnZaMdlsLHAm_D4ZU7D2-koIMxEbHS5POVMgPz_EE-typyYLmAY) — Sculpting a compact consumer-electronics Class-A shell fast with native G2 surfaces.
- [NX Surface Modeling of a Drone (Body Surfacing Walkthrough)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH4hnA7eywdztgVILtsimIAWsn52wJrTJziydFEhalIzTcCnOkf5lvEpq_hI1GIocz6ji09L4cnZ0LX1lJBWE-FJA327IglPd1Ul_NW8Ntw306SlKnykpZDpfcwe6shz_Jg) — Organic drone fuselage surfacing workflow inside NX.
- [Siemens NX Class-A Curve & Reflection (Zebra) Analysis](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEu9Jb-zViBTQ3OyqHovGXr51S691rASufUoK5awmTOU9xwIq-h9MyT9TNuuqURTPIIh9fgX6hLVmNtnM6N5AJz9c5G6UEXLySVDM4yQprG6dfcfOn7ASWzZQiBfDZkpMAX) — Verifying G2 continuity and reflection lines.
- [Through Curve Mesh Continuity Setup](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGIWmYJxEH1tbGKnH-PkhHvmkScLoQ3kzPp8pUPpZ19-Gcd_ru2RgbwpJCQSt7spvUl81W8FLPUn-2sovOn1Ey3uGPnnorKZvBRwmNKTtmBVc_HIC8ZJOc1JtLM-p9bmfOW) — Parametric primary/cross curve network setup.

### Day 3 — Mold 01: Central Lower Hub (`PA66-GF30`, Shell & Labyrinth Lip)
- [NX Perfect Lip and Groove](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQH4ebPB69fXVFvPDJUqMoAhrQ617s9dSLysTP6_XjawFL0josY6wB1sdFqIa9gl5EPLHrgCZt-fiFsbNRSf-uEn6yOQ1F1BxaQqEB0uExWFluWmCRciHhDxFMzOSbFPJXo3) — Interlocking perimeter labyrinth dust-seal lip between Lower Hub and Top Canopy.
- [Plastic Enclosure Design Using NX: Shell, Ribs & Bosses](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF4FxKngahWPr1-W7jyrRrsajwCtHLiIfxcqeMFdig97O6q8h5KM-zhpP1eh1ea6FlOpECCGHaC-S8A3cZEPGz0OKTxirSTR2jNPAQDg8czsRDaWy2jJwpfj-MAuxIOCA==) — Uniform shelling, M2 mounting bosses, and anti-sink rib proportions.

### Day 4 — Mold 04: Sculpted Deadcat Arms (`PA66-CF30`, U-Channel & 45° X-Ribs)
- [Siemens NX Plastic Part Design: Draft & Ribs Guide](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEJIw1a2F3hFlMdwd5g5u2BYk545KWkxgSo3ISxDgONbfkdazAfHTPz7q_UJwljTVRmVnOF5t_wyQGFs2Y97CZCE6U4ji7EpLHsukOJMfbGf3Z6crGH4qg53Sq0xiZGoPH4PTwPQttqlGgq) — Adding `1.5°` drafted ribs (`0.70 mm` X-truss) and clearing zero-draft faces.
- [How to Design Injection Molded Components Using NX](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQExucdcmKidVxVqvhOmBaRUo59yAMhjQSA9WHETfklNS0-vbaQNKMPyycGV11_0SXA7YyJ6_Ax4PBCnhn97Qt0Yb0R3yaBUZMhefNp5c0CgVnyXFWQbSyHDDIhH7Y_02JQU) — Practical DFM patterns for thin-wall structural plastic housings.

### Day 5 — Mold 02: Class-A Top Canopy (`PC/ABS`, 2-Plate Draft & Shut-Offs)
- [Siemens NX Draft Analysis Tutorial](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGNx2k61RZ8fOib-hrBKwvTJcdGxuS3qrv72ow53oXQ8CU3-OwsBLv_w5od5y9MPhsJTgaFG-1XlcvYmjlbdUFfzk_8DWmL9YQ9aPR7aixUIHUQBU4waDnRaHTl2sScxa5_) — Setting up `±Z` tooling pull vector and diagnosing undercuts around NACA scoop & rear louvers.
- [NX Mold Design: Parting Line & Core/Cavity Split](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEhjSy6YXTgfeIqEvA1giXY_E0Xe7HmUn1AkOVHjHPhQMxLIvJmLvECBc5oVrx4c4g2lefukc3Na_AypF-DAp8g079oNUc-FEF_ZiEdbtZzoDI7AWGDHPrpFG60qwQd6kOw) — Proving canopy and rear louver kiss-offs split cleanly in a 2-plate mold (zero sliders).

### Day 6 — Battery Cradle, TPU Nose Pod & Assembly Clearance Audit
- [NX Clearance Analysis (Rick Hebert)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEb0B6u0_OFb0yoE6x61jSKZgQMKRM4E4mwQvNRvM76rF1IX4cQeHZn0cStBvSAqmz5VoU1DRl10mvugKTpTp4fAWeUmeFEHu3Dpkv1khs6uEtGMIYIKdE2_F3YzKqtMJuk) — Automated clash and minimum-clearance checks (`10.19 mm` prop-tip gap, `>= 7.72 mm` canopy clearance).
- [Assembly Clearance Analysis (Siemens PLM Official)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFEc_own3NGEC184QYhSdDmCwotl6tmOUOlKe39H4dzvgk46vAn8hhEOmBwDopx1lZhkGy5t-RMWx1aeUnjuFHUvYrYuxDaT2M2V87eDF1zqB_UmlSZeV7l8bzlaciJNsJi) — Isolating component interferences in multi-part assemblies.

### Day 7 — Mass Roll-Up (`244.0 g` Target) & Portfolio Renders
- [NX Assembly Mass Properties Management](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFTkq6ee9wdGYP3ntI_CB_2hHAdbbrmvgdjkmMoeVZ3GzkyqcRDcGVtGdpBn_fRegqKLp4HLayQP0qaxieoINcKZJwqE5BrRagxCx_jnJV5vuNjwQntA_hS2iht8MfmWwEi) — Assembly weight roll-up and CG tracking.
- [Assigning Materials & Calculating Weight in NX](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQG2sEzXypO1WcTVqxT-bcdTvs3uQuimN0UuLpTP7aZ0b5ZZ7n_57vA9UfnkUuxH3m7gUEO1lx6x0lCQNAuVtcJF1jXXwdlWqJUfvRdiaQ-slY72PZ9vgYApxxOAXPeOHv6m) — Setting `PA66-CF30`, `PA66-GF30`, `PC/ABS`, and `TPU 95A` densities.
- [How to Use NX Ray Traced Studio and Rendering (Jive Engineering)](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEfHJZo7JljBnJVv2baNznaStXnHpo-Pp9bCC-XePtLkJEi7om8KBvo0Enkn4jy6uIIc7oac68u7o-4G_CkxoSOJ4Rp-jVmk4wBJSB4jZe-RTJLPhZkuIFcsSyRbMRPc7cm) — Studio lighting and materials for `nx-hero-render.png`.

---

## 6. Portfolio Visual Deliverables Checklist (`vayu-249/assets/`)
- `nx-hero-render.png` — Isometric Class-A & all-polymer assembly render from Siemens NX.
- `nx-master-section.png` — Centerline longitudinal Master Cross-Section (`1.15 mm` canopy wall, `4.0 mm` ram-air tunnel, `25.5x25.5` AIO, labyrinth dust lip, snap-fit hatch).
- `nx-draft-analysis.png` — Siemens NX Draft Analysis screenshot confirming `1.5°–2.0°` smooth (`3.0°` textured) draft angles and zero side-action 2-plate moldability.
- `prototype-scale-244g.jpg` — Assembled SLA/MJF physical prototype on a digital scale reading `<= 249.0 g`.
