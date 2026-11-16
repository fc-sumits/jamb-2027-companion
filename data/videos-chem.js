/* ============================================================
   Sturdy — Chemistry study map (curated from 4 source playlists)
   Playlists: Excellent Simplified Academy (Chemistry Series +
   Organic) · MaxChem5 JAMB Chemistry · Learnliftapp JAMB 2027.
   Video titles are exact; the app resolves real video IDs from
   the playlists at runtime (~4-5 quota units, cached). Section →
   topic → subtopic, each with keys used by Recall to pull only
   questions from studied material. Notes auto-become flashcards.
   ============================================================ */
"use strict";

window.VIDEO_MAP.Chemistry = {
  playlists: [
    "PLB0IxFe_OTeMkM7LFbAbnCUZcMSgbwURb",
    "PLB0IxFe_OTeNSNITAXr1nuRPnTZ3-KGJD",
    "PL7BYUWfV903WsD2Fh4_vAjnQfE-Hv-OZO",
    "PL11XVymvna4IH19zP6epea1fS1KHMMz7e"
  ],
  sections: [
    /* ---------------- SECTION 1 ---------------- */
    { id: "S1", name: "Separation of Mixtures & Purification", topics: [
      { id: "separation", name: "Separation techniques & purity", subs: [
        { id: "mixtures-basics", name: "Elements, compounds & mixtures",
          keys: ["element", "compound", "mixture", "pure", "impure", "physical change", "chemical change", "melting point", "boiling point"],
          videos: [
            { t: "First topic in Chemistry You Must Know", d: "full" },
            { t: "Elements, Compounds, and Mixtures", d: "full" },
            { t: "Elements, Compounds and Mixtures", d: "full" },
            { t: "Pure and Impure Substances", d: "full" },
            { t: "Melting and Boiling Point", d: "full" },
            { t: "Chemical and Physical Changes", d: "full" }
          ],
          notes: [
            "Element: one kind of atom. Compound: elements chemically combined in fixed ratio. Mixture: physically combined, any ratio.",
            "Pure substance: sharp, fixed melting and boiling point. Impurities lower and widen the melting range.",
            "Physical change: no new substance, reversible (melting ice). Chemical change: new substance forms, not easily reversible (rusting)."
          ] },
        { id: "separation-techniques", name: "Separation techniques",
          keys: ["separation", "filtration", "evaporation", "distillation", "fractional distillation", "chromatography", "sublimation", "crystallization", "crystallisation", "decantation", "centrifuge", "separating funnel", "magnetic"],
          videos: [
            { t: "Separation Techniques in Chemistry", d: "full" },
            { t: "Separation Techniques", d: "full" },
            { t: "Criteria for Test for Purity of a Substance", d: "full" },
            { t: "Separation of Mixtures & Purification", d: "full" },
            { t: "Filtration - Separation Techniques", d: "full" },
            { t: "Crystallization - Separation Techniques", d: "full" },
            { t: "Sublimation - Separation Techniques", d: "full" }
          ],
          notes: [
            "Filtration: insoluble solid from liquid. Evaporation: soluble solid from solution. Crystallization: purifies a soluble solid (cool a saturated solution).",
            "Simple distillation: solvent from solution. Fractional distillation: two miscible liquids with close boiling points (ethanol/water, crude oil).",
            "Sublimation: solid that turns straight to vapour (iodine, camphor, ammonium chloride, dry ice).",
            "Separating funnel: immiscible liquids (oil and water). Chromatography: separated by different rates of movement along an adsorbent — used for dyes and inks.",
            "Magnetic separation: magnetic from non-magnetic solids. Decantation and centrifugation: dense solid from liquid."
          ] }
      ] }
    ] },

    /* ---------------- SECTION 2 ---------------- */
    { id: "S2", name: "Chemical Combination", topics: [
      { id: "combination", name: "Laws, formulae, mole & stoichiometry", subs: [
        { id: "chem-laws", name: "Laws of chemical combination",
          keys: ["law of conservation", "definite proportion", "multiple proportion", "reciprocal proportion", "gay lussac", "avogadro's law", "chemical symbol", "chemical formula", "chemical equation", "relative atomic mass"],
          videos: [
            { t: "Laws of Chemical Combination", d: "full" },
            { t: "Laws of Conservation of Mass", d: "full" },
            { t: "Laws of Definite Proportion", d: "full" },
            { t: "Gay Lussac and Avogadro's Law", d: "full" },
            { t: "Chemical Symbols", d: "full" },
            { t: "Chemical Formulae", d: "full" },
            { t: "Chemical Equations", d: "full" },
            { t: "Relative Atomic and Molecular Masses", d: "full" }
          ],
          notes: [
            "Law of Conservation of Mass: matter is neither created nor destroyed in a chemical reaction.",
            "Law of Definite Proportion: a pure compound always contains the same elements in the same proportion by mass.",
            "Gay-Lussac's Law of Combining Volumes: gases react in volumes that are simple whole ratios (same T and P).",
            "Avogadro's Law: equal volumes of all gases at the same T and P contain equal numbers of molecules.",
            "Balanced equations obey conservation of mass: atoms of each element must balance on both sides."
          ] },
        { id: "mole-stoich", name: "Mole concept & stoichiometry",
          keys: ["mole", "avogadro", "stoichiometry", "empirical formula", "molecular formula", "percentage by mass", "limiting reagent", "yield", "molar mass", "molar volume"],
          videos: [
            { t: "Percentage by Mass Composition Calculation", d: "full" },
            { t: "Empirical & Molecular Formula Made Easy", d: "full" },
            { t: "Chemical Reactions, Types, Equations and Calculations", d: "full" },
            { t: "Limiting Reagents, Excess, Yield", d: "full" },
            { t: "The Mole Concept, Avogadro's Number & Stoichiometry", d: "full" },
            { t: "Mole Concept and Avogadro's Number", d: "full" },
            { t: "Stoichiometry", d: "full" }
          ],
          notes: [
            "1 mole = 6.02 × 10²³ particles (Avogadro's number). Molar mass in g/mol equals the relative molecular mass.",
            "Moles = mass ÷ molar mass = concentration (mol/dm³) × volume (dm³). Molar volume of any gas at STP = 22.4 dm³.",
            "Empirical formula: simplest whole-number ratio of atoms. Molecular formula: actual numbers = (empirical formula)ₙ.",
            "Percentage by mass of an element = (mass of element in formula ÷ molar mass) × 100.",
            "Limiting reagent: the reactant that runs out first — it decides the maximum product. Excess reagent is left over.",
            "Reaction types: combination, decomposition, displacement, double decomposition (precipitation), combustion."
          ] }
      ] }
    ] },

    /* ---------------- SECTION 3 ---------------- */
    { id: "S3", name: "Kinetic Theory & Gas Laws", topics: [
      { id: "kinetic-gases", name: "Kinetic theory, states of matter & gas laws", subs: [
        { id: "states-kinetic", name: "Kinetic theory & changes of state",
          keys: ["kinetic theory", "state of matter", "solid", "liquid", "gas", "change of state", "melting", "evaporation", "condensation", "sublimation", "diffusion"],
          videos: [
            { t: "Learn States of Matter: Solid, Liquid and Gas", d: "full" },
            { t: "Kinetic Theory of Matter", d: "full" },
            { t: "Change of State of Matter", d: "full" }
          ],
          notes: [
            "Kinetic theory: matter is made of particles in constant motion; heating increases their average kinetic energy.",
            "Solids: particles vibrate in fixed positions — definite shape and volume. Liquids: particles slide past each other — fixed volume, takes container's shape. Gases: particles move freely — no fixed shape or volume.",
            "Changes of state: melting (solid→liquid), freezing, evaporation/boiling (liquid→gas), condensation, sublimation (solid↔gas).",
            "Diffusion is fastest in gases and slowest in solids; lighter gases diffuse faster (Graham's law)."
          ] },
        { id: "gas-laws", name: "Gas laws & ideal gas equation",
          keys: ["boyle", "charles", "pressure law", "ideal gas", "general gas equation", "gas law"],
          videos: [
            { t: "Gas Laws - Boyle's Law, Charles Law", d: "full" },
            { t: "Ideal Gas Equation Made Easy", d: "full" },
            { t: "Gas Laws", d: "full" },
            { t: "Boyle's Law", d: "full" },
            { t: "Charles' Law", d: "full" },
            { t: "Ideal Gas Law or Equation", d: "full" }
          ],
          notes: [
            "Boyle's law: at constant T, V ∝ 1/P (P₁V₁ = P₂V₂).",
            "Charles' law: at constant P, V ∝ T in kelvin (V₁/T₁ = V₂/T₂).",
            "Pressure law: at constant V, P ∝ T in kelvin (P₁/T₁ = P₂/T₂).",
            "Ideal gas equation: PV = nRT, R = 8.31 J/mol·K. Combined: P₁V₁/T₁ = P₂V₂/T₂.",
            "Always convert temperature to kelvin: K = °C + 273."
          ] }
      ] }
    ] },

    /* ---------------- SECTION 4 ---------------- */
    { id: "S4", name: "Atomic Structure & Bonding", topics: [
      { id: "atomic", name: "Atomic structure", subs: [
        { id: "atomic-structure", name: "Sub-atomic particles, models & configuration",
          keys: ["atomic structure", "proton", "neutron", "electron", "isotope", "atomic number", "mass number", "orbital", "electronic configuration", "valency", "atomicity", "dalton", "rutherford", "bohr"],
          videos: [
            { t: "Sub-Atomic Particles Explained", d: "full" },
            { t: "Atomic Models Explained - Dalton to Quantum", d: "full" },
            { t: "Isotopes Explained + Calculations", d: "full" },
            { t: "Electronic Configuration and Valency", d: "full" },
            { t: "Atomicity of Elements", d: "full" },
            { t: "Development of Atomic Structure", d: "full" },
            { t: "Discovery of Electrons, Protons and Neutrons", d: "full" },
            { t: "Atomic Structure", d: "full" }
          ],
          notes: [
            "Proton: charge +1, mass 1, in nucleus. Neutron: no charge, mass 1, in nucleus. Electron: charge −1, negligible mass, in shells.",
            "Atomic number (Z) = number of protons. Mass number (A) = protons + neutrons. Isotopes: same Z, different A.",
            "Relative atomic mass = weighted average of isotope masses (use abundance: e.g., Cl-35 75% × 35 + Cl-37 25% × 37 ÷ 100 = 35.5).",
            "Configuration fills shells 2, 8, 8 … (or orbitals 1s² 2s² 2p⁶ …). Valency = electrons gained, lost or shared to be stable.",
            "Atomicity: number of atoms in one molecule of an element — monatomic (He), diatomic (O₂, H₂, Cl₂, N₂), triatomic (O₃), tetratomic (P₄), octa-atomic (S₈)."
          ] }
      ] },
      { id: "periodicity", name: "Periodic table & periodicity", subs: [
        { id: "periodic-trends", name: "Periodic table & trends",
          keys: ["periodic table", "periodicity", "group", "period", "atomic radius", "ionization energy", "ionisation energy", "electronegativity", "electropositivity", "electron affinity", "ionic radius"],
          videos: [
            { t: "The Periodic Table: Atomic Radius, Ionization Energy, Electronegativity", d: "full" },
            { t: "The Periodic Table & Periodicity", d: "full" },
            { t: "Periodicity", d: "full" },
            { t: "Ionization Energy, Atomic Size, Ionic Radius", d: "full" },
            { t: "Electropositivity, Electronegativity, Electron Affinity", d: "full" }
          ],
          notes: [
            "Modern periodic law: properties are a periodic function of atomic number. Groups = columns (same valence electrons); periods = rows.",
            "Across a period: atomic radius decreases, ionization energy and electronegativity increase (more nuclear pull, same shell).",
            "Down a group: atomic radius increases, ionization energy and electronegativity decrease (extra shells shield the nucleus).",
            "First ionization energy: energy to remove one mole of electrons from one mole of gaseous atoms. Noble gases: highest — stable octet.",
            "Electropositivity (metallic character) increases down a group and decreases across a period — opposite of electronegativity."
          ] }
      ] },
      { id: "bonding", name: "Chemical bonding", subs: [
        { id: "bonding-types", name: "Ionic, covalent, metallic & intermolecular bonding",
          keys: ["bond", "ionic", "electrovalent", "covalent", "dative", "coordinate", "metallic", "hydrogen bond", "van der waals", "shapes of molecules", "properties"],
          videos: [
            { t: "Chemical Bonding Made Easy", d: "full" },
            { t: "Chemical Bonding: Meaning and Types", d: "full" },
            { t: "Chemical Bonding: Ionic, Covalent, Metallic, Hydrogen, Van der Waals", d: "full" },
            { t: "Shapes of Molecules", d: "full" },
            { t: "Dative or Coordinate Covalent Bond", d: "full" }
          ],
          notes: [
            "Electrovalent (ionic) bond: transfer of electrons metal → non-metal; forms giant ionic lattices; high melting point; conduct when molten or dissolved; soluble in water.",
            "Covalent bond: sharing of electron pairs between non-metals; simple molecular substances have low melting points, do not conduct; giant covalent (diamond, graphite, SiO₂) are very hard/high melting.",
            "Dative (coordinate) bond: both electrons of the shared pair come from one atom (NH₄⁺, H₃O⁺, CO).",
            "Metallic bond: lattice of positive ions in a sea of delocalized electrons — conducts, malleable, high melting point.",
            "Intermolecular forces: hydrogen bonds (strongest — water's high boiling point), van der Waals (weakest — noble gases).",
            "Shapes of molecules: linear (CO₂, BeCl₂), bent (H₂O), trigonal planar (BF₃), tetrahedral (CH₄), pyramidal (NH₃)."
          ] }
      ] }
    ] },

    /* ---------------- SECTION 5 ---------------- */
    { id: "S5", name: "Nuclear Chemistry", topics: [
      { id: "nuclear", name: "Radioactivity & half-life", recall: true,
        keys: ["radioactivity", "radioactive", "alpha", "beta", "gamma", "fission", "fusion", "half-life", "decay", "nuclear"],
        videos: [
          { t: "Radioactivity - Types, Alpha & Beta Decay, Fission & Fusion", d: "full" },
          { t: "Half-Life, Decay Constant & Decay Equation", d: "full" },
          { t: "Nuclear Chemistry & Radioactivity", d: "full" }
        ],
        notes: [
          "Radioactivity: spontaneous disintegration of unstable nuclei with emission of radiation.",
          "Alpha (α): helium nucleus (₂⁴He), stopped by paper, most ionizing. Beta (β): fast electron, stopped by aluminium. Gamma (γ): electromagnetic wave, stopped by lead — most penetrating, least ionizing.",
          "Alpha decay: mass number −4, atomic number −2. Beta decay: mass number same, atomic number +1.",
          "Half-life: time for half the radioactive nuclei to decay. After n half-lives, fraction remaining = (½)ⁿ.",
          "Fission: heavy nucleus splits into two (uranium-235, chain reaction, nuclear reactors/bombs). Fusion: light nuclei join (sun, hydrogen bomb) — releases far more energy.",
          "Uses: carbon dating, radiotherapy, tracers. Hazards: cancer, mutations."
        ] }
    ] },

    /* ---------------- SECTION 6 ---------------- */
    { id: "S6", name: "Solubility", topics: [
      { id: "solubility", name: "Solutions & solubility", recall: true,
        keys: ["solubility", "solution", "solute", "solvent", "saturated", "unsaturated", "supersaturated", "colloid", "suspension", "solubility curve"],
        videos: [
          { t: "Solutions, Suspension and Colloids", d: "full" },
          { t: "Solubility Made Easy + Past Questions", d: "full" },
          { t: "Solubility, Solubility Curves & Calculations", d: "full" },
          { t: "True & False Solutions", d: "full" }
        ],
        notes: [
          "Solute dissolves in solvent to give a solution. True solutions: particles < 1 nm, do not scatter light (sugar in water).",
          "Suspension: large particles, settles on standing (chalk in water). Colloid: intermediate particles, scatter light (Tyndall effect) — starch in water, milk, fog.",
          "Solubility = mass of solute saturating 100 g of water at a given temperature (g per 100 g of water).",
          "Saturated: holds the maximum dissolved solute at that temperature. Supersaturated: holds more than the maximum — unstable.",
          "Solubility of most solids increases with temperature; gases decrease with temperature."
        ] }
    ] },

    /* ---------------- SECTION 7 ---------------- */
    { id: "S7", name: "Environmental Pollution", topics: [
      { id: "pollution", name: "Air, water & soil pollution", recall: true,
        keys: ["pollution", "pollutant", "carbon monoxide", "acid rain", "ozone", "cfc", "greenhouse", "global warming", "scrubber", "catalytic converter"],
        videos: [
          { t: "Air and Air Pollution", d: "full" }
        ],
        notes: [
          "Carbon monoxide (CO): from incomplete combustion; binds haemoglobin 200× better than oxygen — toxic.",
          "SO₂ and NOₓ dissolve in rain → acid rain (kills fish, erodes buildings). CFCs deplete the ozone layer (UV protection).",
          "Greenhouse gases: CO₂, CH₄, water vapour — trap heat → global warming.",
          "Control: scrubbers on chimneys, catalytic converters in cars (CO + NOₓ → CO₂ + N₂), unleaded fuel, recycling."
        ] }
    ] },

    /* ---------------- SECTION 8 ---------------- */
    { id: "S8", name: "Acids, Bases & Salts", topics: [
      { id: "acid-base", name: "Acids, bases, pH & titration", subs: [
        { id: "acid-base-theory", name: "Acids, bases & salts",
          keys: ["acid", "base", "alkali", "salt", "conjugate", "neutralization", "neutralisation", "strong acid", "weak acid", "dissociation"],
          videos: [
            { t: "Acids, Bases & Salts + Past Questions", d: "full" },
            { t: "Conjugate Acid & Base Pairs Explained", d: "full" },
            { t: "Acids, Bases & Salts - Everything You Need", d: "full" },
            { t: "Strong vs Weak Acids & Bases", d: "full" }
          ],
          notes: [
            "Arrhenius: acid gives H⁺ in water, base gives OH⁻. Brønsted-Lowry: acid = proton donor, base = proton acceptor. Lewis: acid = electron-pair acceptor.",
            "Conjugate pairs differ by one proton: acid − H⁺ = conjugate base (HCl/Cl⁻, H₂O/OH⁻).",
            "Strong acids/bases dissociate completely (HCl, H₂SO₄, HNO₃, NaOH); weak ones partially (CH₃COOH, NH₃).",
            "Neutralization: acid + base → salt + water. Basic oxide + acid, acidic oxide + base; amphoteric oxides react with both (ZnO, Al₂O₃)."
          ] },
        { id: "ph-titration", name: "pH scale, indicators & volumetric analysis",
          keys: ["ph", "poh", "indicator", "titration", "volumetric", "molarity", "standard solution", "endpoint", "salt hydrolysis"],
          videos: [
            { t: "pH and pOH Scales - Calculation Hacks", d: "full" },
            { t: "Titration & Salt Hydrolysis", d: "full" },
            { t: "Volumetric Analysis, Molarity, Titration", d: "full" }
          ],
          notes: [
            "pH = −log₁₀[H⁺]. pH < 7 acidic, = 7 neutral, > 7 basic. pOH = 14 − pH (at 25 °C).",
            "Indicators: litmus (red in acid, blue in base), methyl orange (red below 3.1), phenolphthalein (pink above 9.1 — colourless in acid).",
            "Titration: standard solution of known concentration reacts with one of unknown; use moles from the balanced equation to find concentration.",
            "Salt hydrolysis: salt of strong acid + strong base → neutral (NaCl); weak acid + strong base → alkaline (Na₂CO₃); strong acid + weak base → acidic (NH₄Cl)."
          ] }
      ] }
    ] },

    /* ---------------- SECTION 9 ---------------- */
    { id: "S9", name: "Oxidation & Reduction (Redox)", topics: [
      { id: "redox", name: "Oxidation numbers & redox reactions", recall: true,
        keys: ["redox", "oxidation", "reduction", "oxidizing agent", "oxidising agent", "reducing agent", "oxidation number", "balancing"],
        videos: [
          { t: "Oxidation Number Concept & Naming Inorganic Compounds", d: "full" },
          { t: "REDOX Reaction Explained", d: "full" },
          { t: "Oxidation Numbers & Balancing Redox", d: "full" },
          { t: "How to Test for Oxidizing & Reducing Agents", d: "full" },
          { t: "Oxidation and Reduction Part 1/12", d: "full" },
          { t: "Oxidizing and Reducing Agents Part 3/12", d: "full" }
        ],
        notes: [
          "OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain of electrons. They always happen together (redox).",
          "Oxidizing agent: gains electrons (is itself reduced) — KMnO₄, K₂Cr₂O₇, Cl₂. Reducing agent: loses electrons (is oxidized) — H₂, CO, C, SO₂.",
          "Oxidation number rules: free element = 0; O = −2 (peroxides −1); H = +1 (metal hydrides −1); sum in a compound = 0; in an ion = the charge.",
          "IUPAC naming uses oxidation numbers: FeCl₃ = iron(III) chloride; Na₂SO₄ = sodium tetraoxosulphate(VI).",
          "Test: SO₂ turns acidified K₂Cr₂O₇ orange → green (SO₂ is the reducing agent)."
        ] }
    ] },

    /* ---------------- SECTION 10 ---------------- */
    { id: "S10", name: "Electrolysis", topics: [
      { id: "electrolysis", name: "Electrolysis & electrochemical cells", recall: true,
        keys: ["electrolysis", "electrode", "anode", "cathode", "electrolyte", "faraday", "electrochemical", "galvanic", "daniell", "corrosion", "electroplating"],
        videos: [
          { t: "Electrochemistry JAMB and WAEC Chemistry", d: "full" },
          { t: "Electrochemical Cells Galvanic Voltaic Daniell Leclanche", d: "full" },
          { t: "Electrolysis Explained - Ions, Electrodes, Faraday's Laws", d: "full" },
          { t: "Electrolysis of H2SO4, NaCl and CuSO4", d: "full" },
          { t: "Electrochemical Cells, Electrode Potentials & Corrosion", d: "full" },
          { t: "Electrolysis Part 1/15", d: "full" }
        ],
        notes: [
          "Electrolysis: decomposition of an electrolyte by direct current. Cathode (−): reduction, cations go there. Anode (+): oxidation, anions go there.",
          "Preferential discharge: less reactive/more easily reduced cation deposits first (Cu²⁺ over H⁺ in brine's impure solution; in concentrated Cl⁻ solution chlorine discharges over oxygen).",
          "Faraday's laws: mass deposited ∝ charge passed (Q = It); 1 faraday (96 500 C) deposits 1 mole of electrons' worth (1 mole of Ag⁺, ½ mole of Cu²⁺).",
          "Electrolysis of brine (NaCl): anode → Cl₂, cathode → H₂, leaving NaOH — the chlor-alkali industry.",
          "Galvanic (voltaic) cell: chemical → electrical energy; electrons flow anode → cathode through the wire. Daniell cell: Zn/Cu with salt bridge.",
          "Corrosion (rusting) needs iron + oxygen + water; prevented by painting, galvanizing (Zn sacrificial protection), electroplating."
        ] }
    ] },

    /* ---------------- SECTION 11 ---------------- */
    { id: "S11", name: "Energy Changes", topics: [
      { id: "energetics", name: "Exothermic, endothermic & spontaneity", recall: true,
        keys: ["exothermic", "endothermic", "enthalpy", "entropy", "gibbs", "spontaneous", "energy profile", "activation energy"],
        videos: [
          { t: "Exothermic & Endothermic Reactions - Energy Profiles & Enthalpy", d: "full" },
          { t: "Chemical Equilibrium & Reaction Energetics", d: "full" }
        ],
        notes: [
          "Exothermic: releases heat, ΔH < 0 (combustion, neutralization). Endothermic: absorbs heat, ΔH > 0 (thermal decomposition, photosynthesis).",
          "Entropy (ΔS): disorder. Solid → liquid → gas increases entropy; ΔS > 0 favours spontaneity.",
          "Gibbs free energy: ΔG = ΔH − TΔS. Spontaneous when ΔG < 0; equilibrium when ΔG = 0.",
          "Energy profile: activation energy (Ea) is the minimum energy needed for a reaction; a catalyst lowers Ea but does not change ΔH."
        ] }
    ] },

    /* ---------------- SECTION 12 ---------------- */
    { id: "S12", name: "Rates of Chemical Reaction", topics: [
      { id: "rates", name: "Rate factors & collision theory", recall: true,
        keys: ["rate of reaction", "collision theory", "catalyst", "surface area", "concentration", "temperature effect", "photochemical", "rate curve"],
        videos: [
          { t: "Rates of Reaction - Factors & Collision Theory", d: "full" },
          { t: "Rate Curves & Activation Energy", d: "full" }
        ],
        notes: [
          "Collision theory: reactants must collide with at least the activation energy and correct orientation.",
          "Rate increases with: temperature (more energetic collisions), concentration/pressure (more collisions), surface area (powdered > lumps), and a catalyst (lowers Ea, alternative pathway).",
          "Light drives photochemical reactions: photosynthesis, halogenation of alkanes (CH₄ + Cl₂ in sunlight).",
          "Rate curves: steeper initial slope = faster reaction; curves level off as reactants are used up."
        ] }
    ] },

    /* ---------------- SECTION 13 ---------------- */
    { id: "S13", name: "Chemical Equilibria", topics: [
      { id: "equilibrium", name: "Reversible reactions & Le Chatelier", recall: true,
        keys: ["equilibrium", "reversible", "le chatelier", "kc", "dynamic equilibrium", "shift"],
        videos: [
          { t: "Chemical Equilibrium Made Easy - Le Chatelier, Kc", d: "full" }
        ],
        notes: [
          "Dynamic equilibrium: forward and backward reactions happen at the same rate; concentrations stay constant.",
          "Le Chatelier: the system shifts to oppose any change. Add reactant or remove product → shifts forward. Increase pressure → shifts to fewer gas moles. Increase temperature → shifts in the endothermic direction.",
          "A catalyst speeds up BOTH directions equally — equilibrium is reached faster but its position and Kc are unchanged.",
          "Industrial use: Haber (N₂ + 3H₂ ⇌ 2NH₃) uses moderate temperature, high pressure, Fe catalyst — a compromise between rate and yield."
        ] }
    ] },

    /* ---------------- SECTION 14 ---------------- */
    { id: "S14", name: "Non-metals & their Compounds", topics: [
      { id: "nonmetals", name: "Water, gas tests & allotropes", subs: [
        { id: "water-treatment", name: "Water: hardness & town supply",
          keys: ["water", "hardness", "temporary hardness", "permanent hardness", "water treatment", "chlorination", "efflorescence", "deliquescence", "hygroscopic", "water of crystallization"],
          videos: [
            { t: "Water and Water Hardness", d: "full" },
            { t: "Water Treatment, Efflorescence, Deliquescence, Hygroscopy", d: "full" }
          ],
          notes: [
            "Temporary hardness: Ca(HCO₃)₂ — removed by boiling or washing soda. Permanent hardness: Ca/Mg sulphates and chlorides — removed by washing soda, ion-exchange (Permutit) or distillation.",
            "Hard water wastes soap (forms scum) and scales boilers, but tastes better and helps bones/teeth.",
            "Town water supply: sedimentation → coagulation with alum → filtration through sand/gravel → chlorination (kills bacteria); fluoridation optional.",
            "Efflorescence: loses water of crystallization to air (Na₂CO₃·10H₂O). Deliquescence: absorbs water and turns to solution (CaCl₂). Hygroscopic: absorbs moisture but stays solid.",
            "Test for water: anhydrous CuSO₄ turns white → blue; or cobalt(II) chloride paper blue → pink. Pure water boils at exactly 100 °C."
          ] },
        { id: "gas-tests", name: "Specific gas tests", recall: true,
          keys: ["gas test", "pop sound", "lime water", "bleach", "litmus", "hydrogen", "oxygen", "carbon dioxide", "chlorine", "ammonia", "sulphur dioxide", "hydrogen chloride"],
          videos: [],
          notes: [
            "Hydrogen: burning splint → 'pop' sound. Oxygen: glowing splint relights.",
            "CO₂: turns lime water milky (CaCO₃ precipitate). Chlorine: bleaches damp litmus white.",
            "Ammonia: turns damp red litmus blue (only alkaline gas). HCl: white fumes with ammonia rod (NH₄Cl).",
            "SO₂: turns acidified K₂Cr₂O₇ orange → green. Water vapour: anhydrous CuSO₄ white → blue."
          ] },
        { id: "allotropes", name: "Allotropes of carbon, oxygen & sulphur",
          keys: ["allotrope", "diamond", "graphite", "ozone", "rhombic", "monoclinic", "sulphur"],
          videos: [],
          notes: [
            "Allotropy: same element, different structural forms. Carbon: diamond (hardest natural substance, sp³, non-conductor) vs graphite (soft, sp², conducts — free electrons, lubricant, pencil).",
            "Oxygen: O₂ (dioxygen) and O₃ (ozone — absorbs UV in the stratosphere).",
            "Sulphur: rhombic (stable below 96 °C) and monoclinic (stable above 96 °C)."
          ] }
      ] }
    ] },

    /* ---------------- SECTION 15 ---------------- */
    { id: "S15", name: "Metals & their Compounds", topics: [
      { id: "metals", name: "Extraction, transition metals & alloys", recall: true,
        keys: ["extraction", "blast furnace", "haematite", "down's cell", "solvay", "haber", "contact process", "transition metal", "catalyst", "alloy", "complex ion"],
        videos: [
          { t: "Metals & Their Compounds in 30 Minutes", d: "full" }
        ],
        notes: [
          "Blast furnace (iron from haematite Fe₂O₃): coke burns to CO₂, more coke makes CO, CO reduces the ore; limestone removes silica as slag (CaSiO₃).",
          "Down's cell: sodium from fused NaCl, with CaCl₂ added to lower the melting point.",
          "Solvay process: Na₂CO₃ from brine + limestone + ammonia. Contact process: H₂SO₄ with V₂O₅ catalyst. Haber process: NH₃ with Fe catalyst, 200 atm, 450 °C.",
          "Transition metals: variable oxidation states (Fe²⁺/Fe³⁺), coloured ions (Cu²⁺ blue, Fe²⁺ green, Fe³⁺ brown), complex ions ([Cu(NH₃)₄]²⁺ deep blue), good catalysts (Fe, V₂O₅, Ni), paramagnetic (unpaired d-electrons).",
          "Alloys: steel (Fe + C), brass (Cu + Zn), bronze (Cu + Sn), duralumin (Al + Cu)."
        ] }
    ] },

    /* ---------------- SECTION 16 ---------------- */
    { id: "S16", name: "Organic Compounds", topics: [
      { id: "organic-intro", name: "Introduction, nomenclature & hydrocarbons", subs: [
        { id: "organic-basics", name: "Organic chemistry basics & isomerism",
          keys: ["organic", "homologous series", "functional group", "hybridization", "isomerism", "skeletal", "nomenclature", "iupac"],
          videos: [
            { t: "Organic Chemistry Part 1 - Homologous Series, Hybridization, Functional Groups", d: "full" },
            { t: "Naming Organic Compounds Made Simple", d: "full" },
            { t: "Organic Chemistry Part 3 - Isomerism", d: "full" },
            { t: "Skeletal Structures, Hybridization & Shapes of Molecules", d: "full" },
            { t: "Types of Reactions of Organic Compounds", d: "full" },
            { t: "Introduction of Organic Chemistry", d: "full" },
            { t: "History & Definition of Organic Chemistry", d: "full" },
            { t: "Classification of Organic Compounds", d: "full" },
            { t: "Hybridization", d: "full" }
          ],
          notes: [
            "Homologous series: family with the same general formula and functional group, differing by CH₂; similar chemical properties, gradually changing physical ones.",
            "Functional groups: alkane C–C, alkene C=C, alkyne C≡C, alkanol –OH, alkanal –CHO, alkanone C=O, alkanoic acid –COOH, ester –COO–, amine –NH₂.",
            "Isomerism: same molecular formula, different structures — chain (butane vs methylpropane), functional, positional, geometric (cis/trans across C=C).",
            "Hybridization: sp³ (single bonds, tetrahedral — methane), sp² (double bond, planar — ethene), sp (triple bond, linear — ethyne).",
            "Reaction types: addition (across C=C), substitution (alkanes + halogens in light), elimination (dehydration), condensation (esterification)."
          ] },
        { id: "hydrocarbons", name: "Alkanes, alkenes & alkynes",
          keys: ["alkane", "alkene", "alkyne", "ethene", "ethyne", "substitution", "addition", "bromine water", "dienes", "combustion"],
          videos: [
            { t: "Alkanes Made Easy", d: "full" },
            { t: "Alkenes Naming Tricks", d: "full" },
            { t: "Alkynes Tricks - Nomenclature", d: "full" },
            { t: "Master Dienes in 10 minutes", d: "full" },
            { t: "Alkanes Masterclass - Naming, Isomerism, Reactions", d: "full" },
            { t: "Alkenes - Double Bonds, IUPAC, Addition", d: "full" },
            { t: "Alkynes - Triple Bonds, Ethyne, Tests", d: "full" },
            { t: "First 20 Members of Alkane Series", d: "full" },
            { t: "Alkanes", d: "full" },
            { t: "Naming of Alkanes", d: "full" },
            { t: "Alkenes", d: "full" },
            { t: "Naming of Alkenes", d: "full" },
            { t: "Alkynes", d: "full" }
          ],
          notes: [
            "Alkanes CₙH₂ₙ₊₂: saturated, substitution reactions only (with halogens in UV light), free-radical mechanism.",
            "Alkenes CₙH₂ₙ: unsaturated C=C; addition reactions — decolorize bromine water (test for unsaturation), hydrogenate to alkanes (Ni catalyst), hydrate to alkanols, polymerize.",
            "Alkynes CₙH₂ₙ₋₂: C≡C; terminal alkynes (C≡C–H) give a white precipitate with ammoniacal CuCl — the test.",
            "Markovnikov's rule: in HX addition to an unsymmetrical alkene, H goes to the carbon with more hydrogens already.",
            "Combustion: complete → CO₂ + H₂O (blue flame); incomplete → CO or soot (yellow, smoky flame)."
          ] },
        { id: "aromatics", name: "Aromatic hydrocarbons (benzene)",
          keys: ["benzene", "aromatic", "resonance", "electrophilic substitution"],
          videos: [
            { t: "Aromatic Hydrocarbons - Benzene", d: "full" }
          ],
          notes: [
            "Benzene C₆H₆: planar ring with delocalized π electrons (resonance) — stable, mostly substitution reactions (nitration, halogenation) rather than addition.",
            "Benzene burns with a very smoky flame; it is the parent of all aromatic compounds."
          ] }
      ] },
      { id: "oxygen-series", name: "Alkanols to amines", subs: [
        { id: "alkanols", name: "Alkanols (alcohols)",
          keys: ["alkanol", "alcohol", "ethanol", "primary", "secondary", "tertiary", "lucas test", "fermentation", "oxidation"],
          videos: [
            { t: "Alkanols Masterclass - Classification, Preparation, Oxidation", d: "full" }
          ],
          notes: [
            "Alkanols CₙH₂ₙ₊₁OH: classified primary (1 R group — oxidizes to alkanal then alkanoic acid), secondary (2 — oxidizes to alkanone), tertiary (3 — resist mild oxidation).",
            "Lucas test (ZnCl₂/HCl): tertiary clouds immediately, secondary in ~5 minutes, primary no reaction at room temperature.",
            "Ethanol: made by fermentation (glucose → ethanol + CO₂, zymase in yeast) or hydration of ethene; oxidized by K₂Cr₂O₇/H⁺ → ethanal → ethanoic acid."
          ] },
        { id: "carbonyl-acids", name: "Alkanals, alkanones & alkanoic acids",
          keys: ["alkanal", "aldehyde", "alkanone", "ketone", "alkanoic", "carboxylic", "tollens", "fehling", "esterification", "ester"],
          videos: [
            { t: "Alkanals vs. Alkanones", d: "full" },
            { t: "Alkanoic Acids Masterclass - Properties, Preparation, Esterification", d: "full" }
          ],
          notes: [
            "Alkanals (–CHO) oxidize easily: Tollens' reagent → silver mirror; Fehling's → brick-red precipitate. Alkanones (C=O inside chain) do not react — the distinguishing test.",
            "Alkanoic acids (–COOH): weak acids, react with metals/bases/carbonates like mineral acids; ethanoic acid is vinegar.",
            "Esterification: alkanoic acid + alkanol ⇌ ester + water, conc. H₂SO₄ catalyst — sweet fruity smells; hydrolysis reverses it (saponification with NaOH → soap)."
          ] },
        { id: "amines-soaps", name: "Alkanoates, fats, soaps & amines",
          keys: ["alkanoate", "fat", "oil", "soap", "detergent", "saponification", "amine", "basicity"],
          videos: [
            { t: "Alkanoates, Fats & Soaps - Saponification vs Detergents", d: "full" },
            { t: "Amines - Ammonia Derivatives, Basicity", d: "full" }
          ],
          notes: [
            "Fats and oils are esters of glycerol and long-chain alkanoic acids. Saponification: fat + NaOH → soap (sodium salt of the acid) + glycerol.",
            "Soaps work in hard water poorly (scum with Ca²⁺/Mg²⁺); soapless detergents (sulphonates) lather even in hard water.",
            "Amines (–NH₂) are derivatives of ammonia, weak bases — they accept protons; basicity: aliphatic amines more basic than ammonia."
          ] }
      ] },
      { id: "biomolecules", name: "Carbohydrates, proteins & polymers", subs: [
        { id: "carbs-proteins", name: "Carbohydrates & proteins",
          keys: ["carbohydrate", "monosaccharide", "disaccharide", "polysaccharide", "glucose", "protein", "amino acid", "peptide", "enzyme", "biuret", "xanthoproteic"],
          videos: [
            { t: "Carbohydrates Masterclass - Mono, Di, Polysaccharides", d: "full" },
            { t: "Proteins & Enzymes - Amino Acids, Peptide Bonds", d: "full" }
          ],
          notes: [
            "Carbohydrates: monosaccharides (glucose C₆H₁₂O₆ — reducing), disaccharides (sucrose, maltose), polysaccharides (starch, cellulose — non-reducing).",
            "Tests: glucose — Benedict's → brick-red on heating; starch — iodine → blue-black; sucrose hydrolyzes first then reduces Benedict's.",
            "Proteins: polymers of amino acids joined by peptide bonds (condensation). Biuret test: NaOH + CuSO₄ → purple/violet. Xanthoproteic: conc. HNO₃ → yellow stain.",
            "Enzymes: biological catalysts — specific, work best at body temperature (~37 °C), denatured by heat."
          ] },
        { id: "polymers-petroleum", name: "Polymers & petrochemicals",
          keys: ["polymer", "polymerization", "addition polymer", "condensation polymer", "plastic", "petroleum", "cracking", "reforming", "octane number", "fractional distillation"],
          videos: [
            { t: "Polymerization - Addition vs Condensation", d: "full" }
          ],
          notes: [
            "Addition polymerization: unsaturated monomers join with no by-product (ethene → polythene; styrene → polystyrene; chloroethene → PVC).",
            "Condensation polymerization: monomers join eliminating a small molecule (nylon, from diamine + dicarboxylic acid; polyester, from diol + dicarboxylic acid).",
            "Petroleum separates by fractional distillation (boiling points): bitumen → diesel → kerosene → petrol → refinery gas.",
            "Cracking: large hydrocarbons → smaller, more useful ones (petrol, ethene). Reforming: rearranges chains to raise the octane number (isooctane = 100, heptane = 0)."
          ] }
      ] }
    ] },

    /* ---------------- SECTIONS 17 & 18 ---------------- */
    { id: "S17", name: "Chemistry & Industry", topics: [
      { id: "industry", name: "Chemical industry", recall: true,
        keys: ["heavy chemical", "fine chemical", "cement", "glass", "biotechnology", "fermentation", "industry"],
        videos: [],
        notes: [
          "Heavy chemicals: made in huge quantities, less pure — H₂SO₄, NaOH, Na₂CO₃, NH₃. Fine chemicals: small, pure quantities — drugs, perfumes, dyes.",
          "Cement: limestone + clay, heated in a rotary kiln. Glass: sand (SiO₂) + limestone + Na₂CO₃, fused.",
          "Biotechnology: fermentation (ethanol from glucose), enzymes in detergents, biofuels, single-cell protein."
        ] }
    ] },
    { id: "S18", name: "Astronomical Chemistry", topics: [
      { id: "astronomy", name: "Earth & the planets", recall: true,
        keys: ["atmosphere", "lithosphere", "hydrosphere", "planet", "mercury", "neptune", "nitrogen 78"],
        videos: [],
        notes: [
          "Earth's segments: atmosphere (N₂ 78%, O₂ 21%, Ar, CO₂), lithosphere (crust and rocks), hydrosphere (oceans, water).",
          "Planets in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.",
          "Smallest planet: Mercury. Farthest from the sun: Neptune. Jupiter is the largest."
        ] }
    ] },

    /* ---------------- REVISION ---------------- */
    { id: "R", name: "Revision & Past Questions", topics: [
      { id: "revision", name: "Repeated JAMB questions & hot topics", recall: false,
        keys: [],
        videos: [
          { t: "Likely JAMB 2026 Chemistry Questions EVERY Student Should Know", d: "full" },
          { t: "JAMB Chemistry Calculation Made Easy - Shortcuts", d: "full" },
          { t: "JAMB Chemistry Live Class 2026 - Full Revision", d: "full" },
          { t: "Days to JAMB! This Chemistry Topic Will DEFINITELY Come Out", d: "full" },
          { t: "JAMB 400 Chemistry Part 1 - Likely Questions", d: "full" },
          { t: "JAMB 400 Chemistry Part 5 - Likely Questions", d: "full" }
        ],
        notes: [
          "Watch these in the last weeks before the exam — they cover the questions that repeat almost every year.",
          "Pair each past-question video with a Recall session on the same topic while it is fresh."
        ] }
    ] }
  ],

  /* High-yield JAMB facts attached at topic level (shown in every
     lesson of that topic, and turned into flashcards once studied) */
  topicNotes: {
    "gas-tests": [
      "JAMB loves gas tests: H₂ pops, O₂ relights a glowing splint, CO₂ turns lime water milky, Cl₂ bleaches damp litmus, NH₃ turns red litmus blue.",
      "SO₂ is a reducing agent: it turns acidified K₂Cr₂O₇ from orange to green."
    ],
    metals: [
      "Know the catalysts cold: V₂O₅ (Contact/H₂SO₄), Fe (Haber/NH₃), Ni (hydrogenation of oils).",
      "In the blast furnace, coke is the fuel AND the source of the reducing agent (CO); limestone makes the slag."
    ],
    rates: [
      "A catalyst changes the rate but never the yield, ΔH or Kc — a classic JAMB trap.",
      "Powdered marble reacts faster with HCl than lumps: surface area, not nature of the reagent."
    ],
    equilibrium: [
      "Le Chatelier in one line: the system shifts to oppose the change you made.",
      "Increase pressure → side with FEWER moles of gas. Increase temperature → endothermic side."
    ],
    electrolysis: [
      "Cathode = reduction (cations arrive); anode = oxidation (anions arrive). PANIC: Positive Anode, Negative Is Cathode.",
      "1 faraday (96 500 C) = 1 mole of electrons: deposits 1 mol Ag⁺, ½ mol Cu²⁺, ⅓ mol Al³⁺."
    ]
  }
};
