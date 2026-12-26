# AETHER-X — Modular Design Studio

**Created by Abhishek** · Conceptual Aerospace Modular Design & Physics Simulation Platform

> **Engineering Integrity Notice:** AETHER-X is an **educational digital twin and conceptual research simulator** ONLY. It intentionally contains **no** build-ready aircraft dimensions, structural layup/construction instructions, propulsion sizing, wiring schematics, flight-control algorithms, or physical flight-testing procedures. All values distinguish published typical ranges from conceptual/illustrative estimates.

---

## 7-Point Architectural Blueprint

### 1. Existing Architecture Analysis
- Environment inspection confirmed **no pre-existing AETHER-X directory or repository** locally or on GitHub (`coder0010-cmd`).
- Built as a **completely independent, standalone Vite + React 19 + TypeScript + Three.js application** at `/home/antigravity/aether-x` so zero existing repositories (`nexora`, `helix`, `silicon-universe`, `tokamak-fusion-reactor`, `cosmos`, `project-mirror`, `abhishek-jha-portfolio`) are modified.

### 2. New Module Hierarchy
```text
src/
├── types/aether.ts                  # Unified schema contracts
├── data/
│   ├── materials.ts                 # 12 materials across 5 categories (sourced/estimated/conceptual)
│   ├── modules.ts                   # 45 conceptual modules across 9 aerospace slots (5/slot)
│   └── presets.ts                   # 4 built-in comparison presets
├── engine/
│   ├── designEngine.ts              # Pure live cost, mass, material, missing-data & feasibility engine
│   └── energyPhysicsEngine.ts       # Pure 24h Euler solar-battery-thermal & dimensionless drag-polar engine
├── three/
│   ├── buildAircraftAssembly.ts     # Dynamic CAD geometry builder with procedural PBR textures
│   └── AetherViewport3D.tsx         # Responsive OrbitControls, explode, isolate, X-ray, direct-DOM labels
└── components/
    ├── TopBar.tsx                   # Aerospace Titanium Monograph header + live KPI strip
    ├── LibraryPanel.tsx             # Searchable 45-module catalog, preset selector, layer visibility
    ├── InspectorPanel.tsx           # Editorial inspection dossier + data provenance
    ├── MaterialLabView.tsx          # Ashby E/ρ vs σ/ρ scatter plot + filterable 12-material table
    ├── EnergyPhysicsView.tsx        # 24h Solar/Demand/SOC curves + thermal node + L/D polar
    ├── DashboardView.tsx            # Live breakdowns, feasibility audit, saved snapshots & comparison
    └── ViewErrorBoundary.tsx        # Safe module recovery
```

### 3. Database Schema
- `MaterialRecord`: density (`kg/m³`), elastic modulus (`GPa`), yield/tensile strength (`MPa`), max service temp (`°C`), relative cost (`$/kg`), sustainability index (`0–100`), `valueBasis`, `sourceCitation`.
- `AircraftModule`: `id`, `code`, `slot` (9 categories), `materialId` foreign key, `estimatedCostUsd`, `estimatedMassKg`, `geometryVariant`, `multiAllowed`, optional `missingDataFlag`, `engineeringProps`, `dataSource`, `confidence`.
- `DesignPreset`: `id`, `name`, `tagline`, `moduleIds[]`, `createdByUser`.

### 4. Cost & Mass Calculation Architecture
- `evaluateConfiguration(moduleIds)` runs purely in memory whenever any module is added, swapped, cloned, or removed.
- Computes: total cost, total mass, estimated raw-material cost share (`mass × $/kg`), category & material breakdowns, parallel effective thermal resistance (`1/R_eff = 0.75 + Σ 1/R_i`), weighted solar efficiency, circularity index, missing required slots, explicit `missingDataFlag` warnings, confidence mix, and conceptual readiness score.
- **Zero hardcoded totals** anywhere in UI components.

### 5. 3D Component Interaction Design
- Dynamic Three.js assembly swaps genuine procedural geometry variants per slot (`pod-sleek`/`monocoque-aero`/`hybrid-bay`/`truss-frame`/`slim-boom`, extruded beveled airfoil wings, 5 tail styles, 5 landing systems, solar arrays, batteries, electronics enclosures, payload pods, thermal fins/plates/pipes/louvres).
- Supports orbit/zoom/pan, hover/click raycasting, explode slider, component isolate, X-ray transparency, hide/show slot layers, direct-DOM 3D callout labels, and automatic portrait mobile camera pull-back.

### 6. Energy & Pure Physics Simulation Architecture
- **24-Hour Euler Solar-Battery Balance:**
  `P_solar(t) = G₀ · sin(π·(t − t_rise)/t_day) · τ_cloud · A · cos(θ) · η_cell · η_mppt`
  `P_bus_load = (P_modules + P_aux) / η_sys`
- **Lumped Thermal Node Equilibrium:**
  `T_node(t) = T_amb + P_loss(t) · R_th_eff`
- **Dimensionless Parabolic Drag Polar:**
  `C_D = C_D0 + C_L² / (π · AR · e)`, `L/D = C_L / C_D`, `max(L/D) = 0.5 · √(π · AR · e / C_D0)`

### 7. Development Milestones
1. Foundation, Aerospace Titanium Monograph CSS, schema, materials (12), presets (4).
2. 45-module catalog & pure live calculation + physics engines.
3. Dynamic Three.js CAD assembly & responsive mobile/desktop viewport.
4. Material Lab, Energy & Physics Studio, Dashboard + custom `localStorage` snapshot comparison.
5. Math verification, `oxlint` (0 warnings), `tsc -b && vite build`, desktop + mobile browser audit.

---

## Local Development
```bash
npm install
npm run dev
npm run lint
npm run build
```
