import type { AxiomProjectKnowledge } from '../components/AxiomCopilot';

export const AETHER_AXIOM_KNOWLEDGE: AxiomProjectKnowledge = {
  projectId: 'aether-x',
  projectName: 'AETHER-X Modular Design Studio',
  accentHex: '#c9986b',
  bottomOffsetPx: 58,
  welcomeMessage:
    'Namaste! Main **AXIOM** hoon — **AETHER-X Modular Design Studio** (Created by **Abhishek**) ka built-in engineering guide.\n\nMujhse kisi bhi module, material (`E/ρ` vs `σ/ρ`), solar-battery physics equation, drag polar, ya 3D control ke baare me pooch sakte ho!',
  suggestedPrompts: [
    'How does the Solar-Battery simulation work?',
    'Explain E/ρ vs σ/ρ in the Material Lab',
    'Compare Solar-Assisted vs Lightweight presets',
    'Why are aircraft dimensions omitted?',
  ],
  contextDossier: JSON.stringify({
    project: 'AETHER-X Modular Design Studio',
    creator: 'Abhishek (GitHub: coder0010-cmd)',
    nature: 'Educational conceptual 3D aerospace digital twin & physics simulator ONLY. Zero build-ready dimensions, layups, propulsion sizing, wiring, or flight-control instructions.',
    views: ['3D Studio', 'Materials (Ashby Lab)', 'Physics (Solar-Battery-Thermal-Aero)', 'Dashboard (KPIs & Snapshots)'],
    catalog: '45 conceptual modules across 9 slots (5 each): airframe, wings, tail, landing, solar, battery, electronics, payload, thermal. Multi-instance allowed for solar, battery, payload, thermal.',
    materials: '12 materials across 5 categories: Aluminium Alloys (6061-T6, 7075-T6, 5052-H32), Composites (Carbon/Epoxy, E-Glass/Epoxy, Aramid Honeycomb), Reinforced Polymers (PA6-GF30, rPET-GF20), Engineering Plastics (PEEK, PETG), Recycled Polymers (rPET, rHDPE).',
    presets: [
      'Budget-Oriented ($676, 8.02 kg, rPET/HDPE/Al5052, thin-film 0.45m2, LFP 250Wh, Deficit -79Wh/day, Max L/D 13.7)',
      'Lightweight Research ($4,640, 4.96 kg, CF monocoque/HA carbon, tandem PV, solid-state 420Wh; flags SL-02 & BT-02 missing data)',
      'Solar-Assisted ($2,780, 9.56 kg, 1.71m2 solar, 720Wh NMC dual+aux, +1481Wh/day surplus, Max L/D 19.0)',
      'Custom Concept (editable freeform + Save Snapshot to localStorage)',
    ],
    equations: {
      solar: 'P_solar(t) = G0 * sin(pi*(t-t_rise)/t_day) * tau_cloud * A * cos(theta) * eta_cell * eta_mppt',
      thermal: 'T_node(t) = T_amb + (P_mppt_loss + P_dist_loss + P_batt_loss + 0.25*P_load) * R_th_eff; 1/R_th_eff = 0.75 + sum(1/R_i)',
      dragPolar: 'C_D = C_D0 + C_L^2 / (pi * AR * e); L/D = C_L / C_D; max(L/D) = 0.5 * sqrt(pi * AR * e / C_D0)',
      specificProps: 'Specific Stiffness = E/rho (MN*m/kg); Specific Strength = sigma/rho (kN*m/kg)',
    },
    controls3D: 'Orbit/zoom/pan, click any part for Inspector dossier, Explode slider (0-100%), Isolate selected part, X-Ray transparency, Labels toggle, Hide/Show per category slot, Reset View. Mobile has Library / 3D View / Inspector switcher.',
    nexoraLink: 'https://coder0010-cmd.github.io/nexora/',
  }),
  faqs: [
    {
      keywords: ['solar', 'battery', 'soc', 'energy', '24h', 'thermal', 'heat'],
      answer:
        'AETHER-X runs a **24-hour Euler energy & thermal simulation**:\n• `P_solar(t) = G₀ · sin(π·(t−t_rise)/t_day) · τ_cloud · A · cos(θ) · η_cell · η_mppt`\n• `P_bus_load = (P_modules + P_aux) / η_sys`\n• Thermal node: `T_node(t) = T_amb + P_loss · R_th_eff`\n\nSwitch to the **Physics** tab to drag irradiance, cloud cover, daylight hours, and ambient temperature sliders live!',
    },
    {
      keywords: ['ashby', 'e/ρ', 'σ/ρ', 'material', 'stiffness', 'strength', 'density', 'circular'],
      answer:
        'The **Materials** tab plots **Specific Stiffness (`E/ρ`, MN·m/kg)** against **Specific Strength (`σ/ρ`, kN·m/kg)** across 12 materials in 5 categories (Aluminium Alloys, Composites, Reinforced Polymers, Engineering Plastics, Recycled Polymers). Bubble size shows relative **Circularity / Sustainability**, and dashed halos mark materials used in your active aircraft.',
    },
    {
      keywords: ['preset', 'compare', 'solar-assisted', 'lightweight', 'budget', 'cost', 'mass'],
      answer:
        'Live calculated preset snapshots (zero hardcoded totals):\n• **Budget-Oriented:** `$676` · `8.02 kg` · `250 Wh` · `Max L/D 13.7` (Energy Deficit)\n• **Solar-Assisted:** `$2,780` · `9.56 kg` · `720 Wh` · `Max L/D 19.0` (24h Surplus)\n• **Lightweight Research:** `$4,640` · `4.96 kg` · flags unvalidated `SL-02` & `BT-02` data!\n\nOpen **Dashboard** to save your own named snapshot and compare side-by-side.',
    },
    {
      keywords: ['dimension', 'build', 'wire', 'propulsion', 'safe', 'why', 'real'],
      answer:
        'AETHER-X is strictly an **educational conceptual digital twin & physics simulator**. It intentionally omits build-ready aircraft dimensions, layup recipes, propulsion sizing, wiring schematics, flight-control code, and physical flight-test steps so learners explore engineering tradeoffs safely.',
    },
    {
      keywords: ['who', 'creator', 'abhishek', 'built', 'owner', 'made'],
      answer:
        '**AETHER-X Modular Design Studio** is created and engineered by **Abhishek Jha** (`coder0010-cmd`), integrated inside the **NEXORA** platform.',
    },
  ],
};
