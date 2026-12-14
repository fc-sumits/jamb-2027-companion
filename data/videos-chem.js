/* ============================================================
   Sturdy — Chemistry study map (JAMB 2027 revised syllabus)
   Aligned to the revised IBASS syllabus dated 7 Oct 2026:
   - Air and Water restored as standalone topics (5 & 6)
   - Astronomical Chemistry dropped
   - Nuclear Chemistry merged into Atomic Structure and Bonding,
     trimmed to: types/properties of radiation, simple nuclear
     equations, half-life, uses of radioactivity (fission,
     fusion, nuclear stability and radiation detection are OUT)
   - Combined gas law + Graham's law + Dalton's law added to
     Gas Laws; industrial uses of Le Chatelier removed;
     Ninhydrin and Millon's added to protein tests
   Playlists: Excellent Simplified Academy (Chemistry Series +
   Organic) · MaxChem5 JAMB Chemistry · Learnliftapp JAMB 2027.
   Video titles are exact; the app resolves real video IDs from
   the playlists at runtime (~4-5 quota units, cached). Notes
   auto-become flashcards once a subtopic is checked off.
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
    /* ---------------- 1. SEPARATION ---------------- */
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
            "Simple distillation: solvent from solution. Fractional distillation: two miscible liquids with close boiling points (ethanol/water, crude oil, liquid air).",
            "Sublimation: solid that turns straight to vapour (iodine, camphor, ammonium chloride, dry ice).",
            "Separating funnel: immiscible liquids (oil and water). Chromatography (paper and column): separated by different rates of movement along an adsorbent — used for dyes and inks.",
            "Magnetic separation: magnetic from non-magnetic solids. Decantation and centrifugation: dense solid from liquid. Fractional crystallization separates two dissolved solids by their different solubilities."
          ] }
      ] }
    ] },

    /* ---------------- 2. CHEMICAL COMBINATION ---------------- */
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
            "Law of Definite (constant) Proportion: a pure compound always contains the same elements in the same proportion by mass.",
            "Laws of Multiple and Reciprocal Proportions: when two elements form more than one compound, masses combine in simple ratios.",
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
            "1 mole = 6.02 × 10²³ particles (Avogadro's number). Molar mass in g/mol equals the relative molecular mass (12C = 12 scale).",
            "Moles = mass ÷ molar mass = concentration (mol/dm³) × volume (dm³). Molar volume of any gas at STP = 22.4 dm³.",
            "Empirical formula: simplest whole-number ratio of atoms. Molecular formula: actual numbers = (empirical formula)ₙ.",
            "Percentage by mass of an element = (mass of element in formula ÷ molar mass) × 100.",
            "Limiting reagent: the reactant that runs out first — it decides the maximum product. Excess reagent is left over.",
            "Reaction types: combination, decomposition, displacement, double decomposition (precipitation), combustion."
          ] }
      ] }
    ] },

    /* ---------------- 3. KINETIC THEORY & GAS LAWS ---------------- */
    { id: "S3", name: "Kinetic Theory & Gas Laws", topics: [
      { id: "kinetic-gases", name: "Kinetic theory, states of matter & gas laws", subs: [
        { id: "states-kinetic", name: "Kinetic theory & changes of state",
          keys: ["kinetic theory", "state of matter", "solid", "liquid", "gas", "change of state", "melting", "evaporation", "condensation", "sublimation", "diffusion", "brownian"],
          videos: [
            { t: "Learn States of Matter: Solid, Liquid and Gas", d: "full" },
            { t: "Kinetic Theory of Matter", d: "full" },
            { t: "Change of State of Matter", d: "full" }
          ],
          notes: [
            "Kinetic theory: matter is made of particles in constant motion; heating increases their average kinetic energy. Brownian movement is the evidence.",
            "Solids: particles vibrate in fixed positions — definite shape and volume. Liquids: particles slide past each other — fixed volume, takes container's shape. Gases: particles move freely — no fixed shape or volume.",
            "Changes of state explained by molecular motion: melting, freezing, vaporization, boiling, condensation, sublimation.",
            "Diffusion is fastest in gases and slowest in solids; lighter gases diffuse faster."
          ] },
        { id: "gas-laws", name: "Gas laws & the combined gas law",
          keys: ["boyle", "charles", "pressure law", "combined gas law", "general gas equation", "gas law", "graham", "dalton", "partial pressure", "molar volume", "vapour density", "vapor density", "atomicity", "ideal gas"],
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
            "Combined gas law: P₁V₁/T₁ = P₂V₂/T₂ — merges Boyle, Charles and the pressure law in one expression.",
            "Ideal gas equation: PV = nRT, R = 8.31 J/mol·K. Molar volume of any gas at STP = 22.4 dm³.",
            "Graham's law: the rate of diffusion of a gas is inversely proportional to the square root of its vapour density (or relative molecular mass).",
            "Dalton's law of partial pressures: the total pressure of a gas mixture is the sum of the partial pressures of each gas.",
            "Vapour density = half the relative molecular mass of a gas (VD = M/2). Always convert temperature to kelvin: K = °C + 273."
          ] }
      ] }
    ] },

    /* ---------------- 4. ATOMIC STRUCTURE & BONDING (+ NUCLEAR) ---------------- */
    { id: "S4", name: "Atomic Structure & Bonding", topics: [
      { id: "atomic", name: "Atomic structure", subs: [
        { id: "atomic-structure", name: "Sub-atomic particles, models & configuration",
          keys: ["atomic structure", "proton", "neutron", "electron", "isotope", "atomic number", "mass number", "orbital", "electronic configuration", "valency", "atomicity", "dalton", "rutherford", "bohr", "molecule", "ion"],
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
            "Atomic number (Z) = number of protons. Mass number (A) = protons + neutrons. Isotopes: same Z, different A (e.g. ¹²C and ¹⁴C, ³⁵Cl and ³⁷Cl).",
            "Contributors: Dalton (indivisible atoms), Thomson (electron), Rutherford (nucleus), Millikan (charge on electron), Moseley (atomic number), Bohr (shells).",
            "Relative atomic mass = weighted average of isotope masses: Cl-35 75% × 35 + Cl-37 25% × 37 ÷ 100 = 35.5.",
            "Configuration fills shells 2, 8, 8 … (elements 1–20). Electrons occupy s and p orbitals: s orbitals are spherical, p orbitals are dumbbell-shaped (3 of them).",
            "Valency = electrons gained, lost or shared to be stable. Atomicity: atoms per molecule — monatomic (He), diatomic (O₂, H₂, Cl₂, N₂), triatomic (O₃), tetratomic (P₄), octa-atomic (S₈)."
          ] }
      ] },
      { id: "periodicity", name: "Periodic table & periodicity", subs: [
        { id: "periodic-trends", name: "Periodic table & trends",
          keys: ["periodic table", "periodicity", "group", "period", "atomic radius", "ionization energy", "ionisation energy", "electronegativity", "electropositivity", "electron affinity", "ionic radius", "alkali metal", "halogen", "noble gas", "transition metal"],
          videos: [
            { t: "The Periodic Table: Atomic Radius, Ionization Energy, Electronegativity", d: "full" },
            { t: "The Periodic Table & Periodicity", d: "full" },
            { t: "Periodicity", d: "full" },
            { t: "Ionization Energy, Atomic Size, Ionic Radius", d: "full" },
            { t: "Electropositivity, Electronegativity, Electron Affinity", d: "full" }
          ],
          notes: [
            "Modern periodic law: properties are a periodic function of atomic number. Groups = columns (same valence electrons); periods = rows.",
            "Families: alkali metals (group 1), halogens (group 17), noble gases (group 18 — stable octets), transition metals.",
            "Across a period: atomic radius decreases, ionization energy and electronegativity increase (more nuclear pull, same shell).",
            "Down a group: atomic radius increases, ionization energy and electronegativity decrease (extra shells shield the nucleus).",
            "First ionization energy: energy to remove one mole of electrons from one mole of gaseous atoms. Electropositivity (metallic character) is the opposite trend of electronegativity."
          ] }
      ] },
      { id: "bonding", name: "Chemical bonding", subs: [
        { id: "bonding-types", name: "Ionic, covalent, metallic & intermolecular bonding",
          keys: ["bond", "ionic", "electrovalent", "covalent", "dative", "coordinate", "metallic", "hydrogen bond", "van der waals", "shapes of molecules", "complex ion", "properties"],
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
            "Dative (coordinate) bond: both electrons of the shared pair come from one atom — found in complex ions: [Fe(CN)₆]³⁻, [Fe(CN)₆]⁴⁻, [Cu(NH₃)₄]²⁺, [Ag(NH₃)₂]⁺.",
            "Metallic bond: lattice of positive ions in a sea of delocalized electrons — conducts, malleable, high melting point. Hydrogen bonding: strong intermolecular attraction (water's high boiling point). Van der Waals forces: weakest intermolecular forces.",
            "Shapes of molecules: linear (H₂, O₂, Cl₂, HCl, CO₂), non-linear/bent (H₂O), tetrahedral (CH₄), pyramidal (NH₃)."
          ] }
      ] },
      { id: "nuclear", name: "Nuclear chemistry", recall: true,
        keys: ["radioactivity", "radioactive", "alpha", "beta", "gamma", "half-life", "half life", "decay", "nuclear equation", "nuclear reaction", "natural radioactivity", "artificial radioactivity"],
        videos: [
          { t: "Radioactivity - Types, Alpha & Beta Decay, Fission & Fusion", d: "full" },
          { t: "Half-Life, Decay Constant & Decay Equation", d: "full" },
          { t: "Nuclear Chemistry & Radioactivity", d: "full" }
        ],
        notes: [
          "Radioactivity: spontaneous disintegration of unstable nuclei with emission of radiation. Nuclear reactions differ from ordinary chemical reactions: they change the nucleus, and are unaffected by temperature or bonding.",
          "Alpha (α): helium nucleus (₂⁴He), +2 charge, stopped by paper, most ionizing. Beta (β): fast electron, −1 charge, stopped by aluminium. Gamma (γ): electromagnetic wave, no charge, stopped by thick lead — most penetrating, least ionizing.",
          "Simple nuclear equations balance both mass number and atomic number: alpha decay lowers A by 4 and Z by 2; beta decay keeps A and raises Z by 1 (a neutron becomes a proton).",
          "Natural radioactivity happens on its own (uranium, radium); artificial (induced) radioactivity is produced by bombarding stable nuclei in reactors or accelerators.",
          "Half-life: time for half the radioactive nuclei to decay. After n half-lives, fraction remaining = (½)ⁿ.",
          "Uses and applications: carbon dating (C-14), radiotherapy and tracers in medicine, sterilizing equipment, gauges and smoke detectors."
        ] }
    ] },

    /* ---------------- 5. AIR ---------------- */
    { id: "S5", name: "Air", topics: [
      { id: "air", name: "Composition of air & the noble gases", recall: true,
        keys: ["air", "nitrogen", "oxygen in air", "noble gas", "argon", "neon", "helium", "constituent", "liquid air", "composition of air", "water vapour"],
        videos: [
          { t: "Air and Air Pollution", d: "full" }
        ],
        notes: [
          "Natural constituents of dry air by volume: nitrogen ≈ 78%, oxygen ≈ 21%, argon and other noble gases ≈ 0.9%, carbon(IV) oxide ≈ 0.03%; water vapour varies with weather.",
          "Air is a MIXTURE, not a compound: its composition varies from place to place, the constituents keep their properties, and it can be separated by physical means.",
          "Industrial separation: air is liquefied and fractionally distilled — nitrogen boils off first (−196 °C), oxygen later (−183 °C).",
          "Uses of the noble gases: helium in balloons and airships (lightest, non-flammable), neon in advertising signs (glows red-orange), argon in electric bulbs and arc welding (inert atmosphere).",
          "The composition of air varies: more CO₂ near heavy traffic and industry, more water vapour near the sea — but the proportions of N₂ and O₂ stay roughly constant."
        ] }
    ] },

    /* ---------------- 6. WATER ---------------- */
    { id: "S6", name: "Water", topics: [
      { id: "water", name: "Water: composition, hardness & treatment", recall: true,
        keys: ["water", "hardness", "temporary hardness", "permanent hardness", "water treatment", "chlorination", "efflorescence", "deliquescence", "hygroscopic", "water of crystallization", "solvent", "soft water", "hard water"],
        videos: [
          { t: "Water and Water Hardness", d: "full" },
          { t: "Water Treatment, Efflorescence, Deliquescence, Hygroscopy", d: "full" }
        ],
        notes: [
          "Water is the product of burning hydrogen: 2H₂ + O₂ → 2H₂O. Its composition by volume is hydrogen : oxygen = 2 : 1 (by mass, 1 : 8).",
          "Water is the universal solvent. Dissolved atmospheric gases matter biologically: dissolved O₂ keeps aquatic life alive; dissolved CO₂ supports photosynthesis and gives natural acidity.",
          "Temporary hardness: Ca(HCO₃)₂ — removed by boiling or adding washing soda. Permanent hardness: Ca/Mg sulphates and chlorides — removed by washing soda, ion-exchange (Permutit) or distillation.",
          "Hard water wastes soap (forms scum) and scales boilers, but tastes better and supplies calcium for bones/teeth.",
          "Treatment for town supply: sedimentation → coagulation with alum → filtration through sand and gravel → chlorination (kills bacteria); fluoridation optional (tooth decay).",
          "Water of crystallization: water bonded inside a crystal (CuSO₄·5H₂O, Na₂CO₃·10H₂O). Efflorescence: loses it to the air (washing soda). Deliquescence: absorbs water until it dissolves (CaCl₂, NaOH). Hygroscopic: absorbs moisture but stays solid (quicklime).",
          "Test for water: anhydrous CuSO₄ turns white → blue; cobalt(II) chloride paper blue → pink. Pure water boils at exactly 100 °C."
        ] }
    ] },

    /* ---------------- 7. SOLUBILITY ---------------- */
    { id: "S7", name: "Solubility", topics: [
      { id: "solubility", name: "Solutions & solubility", recall: true,
        keys: ["solubility", "solution", "solute", "solvent", "saturated", "unsaturated", "supersaturated", "colloid", "suspension", "solubility curve", "stain"],
        videos: [
          { t: "Solutions, Suspension and Colloids", d: "full" },
          { t: "Solubility Made Easy + Past Questions", d: "full" },
          { t: "Solubility, Solubility Curves & Calculations", d: "full" },
          { t: "True & False Solutions", d: "full" }
        ],
        notes: [
          "Solute dissolves in solvent to give a solution. True solutions: particles < 1 nm, do not scatter light (sugar in water).",
          "Suspensions: large particles that settle on standing — Harmattan haze (dust in air), water paints, chalk in water. Colloids: intermediate particles, scatter light (Tyndall effect) — fog, milk, aerosol sprays, emulsion paints, rubber solution.",
          "Solubility = amount of solute saturating 1 dm³ (or 100 g) of water at a given temperature; SI-style units mol/dm³.",
          "Solubility curves: read how much dissolves at any temperature; solubility of most solids rises with temperature, gases fall. Crystallization and fractional crystallization follow from the curves.",
          "Solvents for fats, oils and paints (turpentine, kerosene, benzene) dissolve what water cannot — that is how stains are removed; 'like dissolves like'."
        ] }
    ] },

    /* ---------------- 8. ENVIRONMENTAL POLLUTION ---------------- */
    { id: "S8", name: "Environmental Pollution", topics: [
      { id: "pollution", name: "Air, water & soil pollution", recall: true,
        keys: ["pollution", "pollutant", "carbon monoxide", "acid rain", "ozone", "cfc", "greenhouse", "global warming", "scrubber", "catalytic converter", "sewage", "oil spillage", "biodegradable", "hydrogen sulphide"],
        videos: [
          { t: "Air and Air Pollution", d: "recap" }
        ],
        notes: [
          "Air pollutants: carbon(II) oxide (CO) from incomplete combustion — binds haemoglobin 200× better than oxygen, so it is toxic; sulphur(IV) oxide and oxides of nitrogen → acid rain; hydrogen sulphide (H₂S, rotten-egg smell); CFCs (deplete ozone); dust particles.",
          "Water pollution: sewage (spreads water-borne diseases, uses up dissolved oxygen) and oil pollution (spillages coat water, block O₂ and sunlight, kill aquatic life).",
          "Soil pollution: oil spillage and non-biodegradable pollutants (plastics, heavy metals) that never decompose; biodegradable waste (food, paper) is broken down by bacteria.",
          "Greenhouse gases: CO₂, CH₄, water vapour — trap heat → global warming.",
          "Control measures: scrubbers on chimneys, catalytic converters in cars (CO + NOₓ → CO₂ + N₂), unleaded fuel, treating sewage, recycling, banning non-biodegradable plastics."
        ] }
    ] },

    /* ---------------- 9. ACIDS, BASES & SALTS ---------------- */
    { id: "S9", name: "Acids, Bases & Salts", topics: [
      { id: "acid-base", name: "Acids, bases, pH & titration", subs: [
        { id: "acid-base-theory", name: "Acids, bases & salts",
          keys: ["acid", "base", "alkali", "salt", "conjugate", "neutralization", "neutralisation", "strong acid", "weak acid", "dissociation", "basicity", "double salt", "alum", "indicators", "organic acid"],
          videos: [
            { t: "Acids, Bases & Salts + Past Questions", d: "full" },
            { t: "Conjugate Acid & Base Pairs Explained", d: "full" },
            { t: "Acids, Bases & Salts - Everything You Need", d: "full" },
            { t: "Strong vs Weak Acids & Bases", d: "full" }
          ],
          notes: [
            "Acid: an aqueous solution that furnishes H₃O⁺ ions, or a proton donor (Brønsted-Lowry). Base: proton acceptor. Lewis: acid = electron-pair acceptor.",
            "Basicity of an acid = number of replaceable H⁺ per molecule: HCl monobasic, H₂SO₄ dibasic, H₃PO₄ tribasic.",
            "Conjugate pairs differ by one proton: acid − H⁺ = conjugate base (HCl/Cl⁻, H₂O/OH⁻).",
            "Strong acids/bases dissociate completely (HCl, H₂SO₄, HNO₃, NaOH) → high conductance (more ions); weak ones partially (CH₃COOH, NH₃) → low conductance.",
            "Salts: normal (NaCl), acidic (NaHSO₄), basic (basic lead carbonate), double (alums — KAl(SO₄)₂·12H₂O). Natural organic acids: ethanoic (vinegar), citric (citrus), tartaric (grapes).",
            "Prepare salts by: neutralization, precipitation (double decomposition), action of acids on metals, oxides or trioxocarbonate(IV) salts.",
            "Neutralization: acid + base → salt + water. Amphoteric oxides react with both acids and bases (ZnO, Al₂O₃)."
          ] },
        { id: "ph-titration", name: "pH scale, indicators & volumetric analysis",
          keys: ["ph", "poh", "indicator", "titration", "volumetric", "molarity", "standard solution", "endpoint", "salt hydrolysis", "conductance"],
          videos: [
            { t: "pH and pOH Scales - Calculation Hacks", d: "full" },
            { t: "Titration & Salt Hydrolysis", d: "full" },
            { t: "Volumetric Analysis, Molarity, Titration", d: "full" }
          ],
          notes: [
            "pH = −log₁₀[H⁺]. pH < 7 acidic, = 7 neutral, > 7 basic. pOH = 14 − pH (at 25 °C). Simple pH/pOH calculations are examinable.",
            "Indicators: litmus (red in acid, blue in base), methyl orange (red below 3.1 — strong acid/weak base titrations), phenolphthalein (pink above 9.1 — strong acid/strong base or weak acid/strong base).",
            "Titration: standard solution of known concentration reacts with one of unknown; use moles from the balanced equation to find concentration. Read titration curves.",
            "Salt hydrolysis: strong acid + strong base → neutral (NaCl); weak acid + strong base → alkaline (Na₂CO₃, CH₃COONa); strong acid + weak base → acidic (NH₄Cl, AlCl₃)."
          ] }
      ] }
    ] },

    /* ---------------- 10. OXIDATION & REDUCTION ---------------- */
    { id: "S10", name: "Oxidation & Reduction (Redox)", topics: [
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
          "OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain of electrons. Classically: oxidation = addition of oxygen/removal of hydrogen; reduction = the reverse. They always happen together (redox).",
          "Oxidizing agent: gains electrons (is itself reduced) — KMnO₄, K₂Cr₂O₇, Cl₂. Reducing agent: loses electrons (is oxidized) — H₂, CO, C, SO₂.",
          "Oxidation number rules: free element = 0; O = −2 (peroxides −1); H = +1 (metal hydrides −1); sum in a compound = 0; in an ion = the charge.",
          "IUPAC naming uses oxidation numbers: FeCl₃ = iron(III) chloride; Na₂SO₄ = sodium tetraoxosulphate(VI).",
          "Tests: oxidizing agents turn acidified KI → iodine (starch blue-black); reducing agents turn acidified K₂Cr₂O₇ orange → green (SO₂ is a reducing agent)."
        ] }
    ] },

    /* ---------------- 11. ELECTROLYSIS ---------------- */
    { id: "S11", name: "Electrolysis", topics: [
      { id: "electrolysis", name: "Electrolysis & electrochemical cells", recall: true,
        keys: ["electrolysis", "electrode", "anode", "cathode", "electrolyte", "faraday", "electrochemical", "galvanic", "daniell", "corrosion", "electroplating", "electrochemical series", "electrode potential"],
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
          "Preferential discharge: position in the electrochemical series (K, Ca, Na, Mg, Al, Zn, Fe, Sn, Pb, H, Cu, Hg, Ag, Au) — less reactive cations discharge first; concentration and electrode nature also matter.",
          "Faraday's laws: mass deposited ∝ charge passed (Q = It); 1 faraday (96 500 C) deposits 1 mole of electrons' worth (1 mol Ag⁺, ½ mol Cu²⁺, ⅓ mol Al³⁺).",
          "Uses of electrolysis: purifying copper, extracting Al and Na, producing O₂, Cl₂ and NaOH (chlor-alkali from brine: anode → Cl₂, cathode → H₂).",
          "Electrochemical cells: half-cell reactions give electrode potentials (simple calculations only); electrons flow anode → cathode through the wire; the salt bridge completes the circuit.",
          "Corrosion (rusting) needs iron + oxygen + water; prevention: painting, greasing/oil, electroplating, cathodic protection (sacrificial zinc)."
        ] }
    ] },

    /* ---------------- 12. ENERGY CHANGES ---------------- */
    { id: "S12", name: "Energy Changes", topics: [
      { id: "energetics", name: "Exothermic, endothermic & spontaneity", recall: true,
        keys: ["exothermic", "endothermic", "enthalpy", "entropy", "gibbs", "spontaneous", "energy profile", "activation energy", "heat of"],
        videos: [
          { t: "Exothermic & Endothermic Reactions - Energy Profiles & Enthalpy", d: "full" },
          { t: "Chemical Equilibrium & Reaction Energetics", d: "full" }
        ],
        notes: [
          "Exothermic: releases heat, ΔH < 0 (combustion, neutralization, dissolving NaOH). Endothermic: absorbs heat, ΔH > 0 (thermal decomposition, dissolving NH₄Cl).",
          "Entropy (ΔS): disorder. Solid → liquid → gas increases entropy; mixing gases and dissolving salts illustrate it.",
          "Gibbs free energy: ΔG = ΔH − TΔS. Spontaneous when ΔG < 0; non-spontaneous when ΔG > 0; equilibrium when ΔG = 0.",
          "Energy profile: activation energy (Ea) is the minimum energy needed for a reaction; a catalyst lowers Ea but does not change ΔH."
        ] }
    ] },

    /* ---------------- 13. RATES OF REACTION ---------------- */
    { id: "S13", name: "Rates of Chemical Reaction", topics: [
      { id: "rates", name: "Rate factors & collision theory", recall: true,
        keys: ["rate of reaction", "collision theory", "catalyst", "surface area", "concentration", "temperature effect", "photochemical", "rate curve", "iodine clock", "arrhenius"],
        videos: [
          { t: "Rates of Reaction - Factors & Collision Theory", d: "full" },
          { t: "Rate Curves & Activation Energy", d: "full" }
        ],
        notes: [
          "Collision theory: reactants must collide with at least the activation energy and correct orientation.",
          "Rate increases with: temperature (more energetic collisions), concentration (HCl + marble) and pressure for gases, surface area (powdered > lump marble), and a catalyst (MnO₂ decomposing H₂O₂ or KClO₃) that lowers Ea via an alternative pathway.",
          "Light drives photochemical reactions: photosynthesis, halogenation of alkanes (CH₄ + Cl₂ in sunlight).",
          "Rate curves: steeper initial slope = faster reaction; curves level off as reactants run out; activation energy can be deduced from them (Arrhenius, qualitative)."
        ] }
    ] },

    /* ---------------- 14. CHEMICAL EQUILIBRIA ---------------- */
    { id: "S14", name: "Chemical Equilibria", topics: [
      { id: "equilibrium", name: "Reversible reactions & Le Chatelier", recall: true,
        keys: ["equilibrium", "reversible", "le chatelier", "kc", "dynamic equilibrium", "shift", "equilibrium constant", "position of equilibrium"],
        videos: [
          { t: "Chemical Equilibrium Made Easy - Le Chatelier, Kc", d: "full" }
        ],
        notes: [
          "Dynamic equilibrium: forward and backward reactions happen at the same rate; concentrations stay constant.",
          "Le Chatelier: the system shifts to oppose any change. Add reactant or remove product → shifts forward. Increase pressure → shifts to fewer gas moles. Increase temperature → shifts in the endothermic direction.",
          "A catalyst speeds up BOTH directions equally — equilibrium is reached faster but its position and Kc are unchanged.",
          "Syllabus examples (no calculations required): steam on iron (3Fe + 4H₂O ⇌ Fe₃O₄ + 4H₂) and N₂O₄ ⇌ 2NO₂ (brown colour deepens when heated — shifts endothermic)."
        ] }
    ] },

    /* ---------------- 15. NON-METALS & THEIR COMPOUNDS ---------------- */
    { id: "S15", name: "Non-metals & their Compounds", topics: [
      { id: "nonmetals", name: "Hydrogen, halogens, oxygen, sulphur, nitrogen & carbon", subs: [
        { id: "nonmetal-groups", name: "The non-metals and their compounds",
          keys: ["hydrogen", "halogen", "chlorine", "oxygen", "sulphur", "nitrogen", "ammonia", "carbon", "water gas", "hcl", "h2so4", "hno3", "coal", "coke", "nitrogen cycle", "ozone", "allotrope", "contact process", "haber"],
          videos: [
            { t: "Non-Metals & Their Compounds - MUST WATCH", d: "full" }
          ],
          notes: [
            "Hydrogen: from water gas (C + H₂O) and petroleum cracking; pops with a burning splint; used in the Haber process and hydrogenation of oils.",
            "Chlorine (representative halogen): made in the lab from HCl + oxidizing agent, industrially by electrolysis of brine; bleaches damp litmus; water sterilization, HCl, plastics, insecticides. HCl fumes with ammonia; chlorides + AgNO₃ → white ppt (test for Cl⁻).",
            "Oxygen: from liquid air industrially; relights a glowing splint; oxides are acidic (non-metal), basic (metal), amphoteric (ZnO, Al₂O₃) or neutral (CO, H₂O). Ozone (O₃) is an allotrope of oxygen that shields the Earth from UV.",
            "Sulphur: rhombic and monoclinic allotropes. SO₂ bleaches and reduces (acidified K₂Cr₂O₇ orange → green). H₂SO₄ by the Contact process — dehydrating and oxidizing; test for SO₄²⁻: white ppt with BaCl₂. H₂S: rotten-egg smell, weak acid, reducing and precipitating agent (black ppt with Pb²⁺).",
            "Nitrogen: from liquid air. Ammonia by the Haber process (industrial) and Ca(OH)₂ + NH₄Cl (lab); turns damp red litmus blue; NH₄⁺ test: NaOH + heat → pungent gas. HNO₃ from ammonia (Ostwald); trioxonitrate(V) salts give brown NO₂ on heating (test for NO₃⁻: brown ring / Cu + acid). Nitrogen cycle keeps atmospheric N₂ balanced.",
            "Carbon: allotropes diamond and graphite. CO₂: lime water milky; CO: toxic — binds haemoglobin (exhaust fumes, charcoal fires). Coal types: anthracite, bituminous, lignite; destructive distillation gives coal gas, coke, ammonia liquor, coal tar. Coke is used for gasification and metal extraction; synthesis gas (H₂ + CO) makes methanol and hydrocarbons."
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

    /* ---------------- 16. METALS & THEIR COMPOUNDS ---------------- */
    { id: "S16", name: "Metals & their Compounds", topics: [
      { id: "metals", name: "Extraction, transition metals & alloys", recall: true,
        keys: ["extraction", "blast furnace", "haematite", "down's cell", "solvay", "haber", "contact process", "transition metal", "catalyst", "alloy", "complex ion", "bauxite", "sodium", "calcium", "aluminium", "tin", "iron", "copper", "cement"],
        videos: [
          { t: "Metals & Their Compounds in 30 Minutes", d: "full" }
        ],
        notes: [
          "Blast furnace (iron from haematite Fe₂O₃): coke burns to CO₂, more coke makes CO, CO reduces the ore; limestone removes silica as slag (CaSiO₃). Copper and iron are also extracted from sulphide ores.",
          "Sodium: Down's cell (fused NaCl + CaCl₂ to lower melting point). NaOH by electrolysis of brine. Solvay process: Na₂CO₃ and NaHCO₃ from brine + limestone + ammonia — used in glass manufacture.",
          "Calcium: CaO from seashells/limestone; cement is limestone + clay. Aluminium: purified bauxite, electrolytic extraction (Hall-Héroult). Tin: extracted from its ore (cassiterite) by reduction.",
          "Transition metals (first series): variable oxidation states (Fe²⁺/Fe³⁺), coloured ions (Cu²⁺ blue, Fe²⁺ green, Fe³⁺ brown), complex ions ([Cu(NH₃)₄]²⁺ deep blue), catalysts (Fe, V₂O₅, Ni).",
          "Tests for metal ions: Fe²⁺/Fe³⁺ with NaOH (green/brown ppt), Cu²⁺ (blue ppt), Ca²⁺ (white ppt with NaOH or flame, brick-red), Al³⁺ (white ppt dissolving in excess NaOH).",
          "Alloys (constituents and uses): steel (Fe + C), stainless steel (Fe + Cr + Ni), brass (Cu + Zn), bronze (Cu + Sn), duralumin (Al + Cu), soft solder (Pb + Sn). Steel beats pure iron for strength and rust resistance."
        ] }
    ] },

    /* ---------------- 17. ORGANIC COMPOUNDS ---------------- */
    { id: "S17", name: "Organic Compounds", topics: [
      { id: "organic-intro", name: "Introduction, nomenclature & hydrocarbons", subs: [
        { id: "organic-basics", name: "Organic chemistry basics & isomerism",
          keys: ["organic", "homologous series", "functional group", "hybridization", "isomerism", "skeletal", "nomenclature", "iupac", "tetravalency", "catenation", "empirical"],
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
            "Carbon is tetravalent — it forms four bonds, which allows catenation (long chains) and the huge number of organic compounds.",
            "Homologous series: family with the same general formula and functional group, differing by CH₂; similar chemical properties, gradually changing physical ones.",
            "Functional groups: alkane C–C, alkene C=C, alkyne C≡C, alkanol –OH, alkanal –CHO, alkanone C=O, alkanoic acid –COOH, ester –COO–, amine –NH₂.",
            "Isomerism: same molecular formula, different structures — chain (butane vs methylpropane, ≤6 carbons), functional, positional, geometric (cis/trans across C=C).",
            "Derive empirical formulae from percentage composition; IUPAC names come from the structure and functional group.",
            "Reaction types: addition (across C=C), substitution (alkanes + halogens in light), elimination (dehydration), condensation (esterification)."
          ] },
        { id: "hydrocarbons", name: "Alkanes, alkenes, alkynes & petroleum",
          keys: ["alkane", "alkene", "alkyne", "ethene", "ethyne", "substitution", "addition", "bromine water", "petroleum", "cracking", "reforming", "octane number", "fractional distillation", "polymerization", "vulcanization", "benzene", "aromatic"],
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
            "Alkanes CₙH₂ₙ₊₂: saturated, substitution reactions only (with halogens in UV light, free-radical mechanism); halogenated products used as solvents, refrigerants and anaesthetics.",
            "Alkenes CₙH₂ₙ: unsaturated C=C; addition reactions — decolorize bromine water (test for unsaturation), hydrogenate to alkanes (Ni), hydrate to alkanols, polymerize to polythene and synthetic rubber.",
            "Alkynes CₙH₂ₙ₋₂: C≡C; ethyne from water on calcium carbide; terminal alkynes (C≡C–H) give a white precipitate with ammoniacal CuCl — the test.",
            "Aromatic hydrocarbons: benzene C₆H₆, planar ring with delocalized π electrons — stable, mostly substitution reactions; burns with a very smoky flame.",
            "Petroleum: crude oil is a complex mixture of hydrocarbons. Fractional distillation separates it (bitumen → diesel → kerosene → petrol → gas). Cracking makes smaller useful molecules (petrol, ethene); reforming raises the octane number (petrol quality: isooctane = 100, heptane = 0).",
            "Polymerization: addition (no by-product — polythene, synthetic rubber) vs condensation (small molecule lost — nylon, polyester). Vulcanization: heating rubber with sulphur to harden it (tyres)."
          ] }
      ] },
      { id: "oxygen-series", name: "Alkanols to amines", subs: [
        { id: "alkanols", name: "Alkanols (alcohols)",
          keys: ["alkanol", "alcohol", "ethanol", "primary", "secondary", "tertiary", "lucas test", "fermentation", "oxidation", "glycerol"],
          videos: [
            { t: "Alkanols Masterclass - Classification, Preparation, Oxidation", d: "full" }
          ],
          notes: [
            "Alkanols CₙH₂ₙ₊₁OH: classified primary (1 R group — oxidizes to alkanal then alkanoic acid), secondary (2 — oxidizes to alkanone), tertiary (3 — resist mild oxidation).",
            "Lucas test (ZnCl₂/HCl): tertiary clouds immediately, secondary in ~5 minutes, primary no reaction at room temperature — the oxidation test that distinguishes the classes.",
            "Ethanol: by fermentation (glucose → ethanol + CO₂, zymase in yeast — local examples: gin from palm wine, ogogoro) or from petroleum by-products (hydration of ethene). Ethanol is an alternative fuel source.",
            "Glycerol (propane-1,2,3-triol) is a polyhydric alkanol — three –OH groups, used in soaps and pharmaceuticals."
          ] },
        { id: "carbonyl-acids", name: "Alkanals, alkanones & alkanoic acids",
          keys: ["alkanal", "aldehyde", "alkanone", "ketone", "alkanoic", "carboxylic", "tollens", "fehling", "esterification", "ester", "oxalic", "dicarboxylic"],
          videos: [
            { t: "Alkanals vs. Alkanones", d: "full" },
            { t: "Alkanoic Acids Masterclass - Properties, Preparation, Esterification", d: "full" }
          ],
          notes: [
            "Alkanals (–CHO) oxidize easily: Tollens' reagent → silver mirror; Fehling's → brick-red precipitate. Alkanones (C=O inside chain) do not react — the distinguishing chemical test.",
            "Alkanoic acids (–COOH): weak acids, react with metals/bases/carbonates; ethanoic acid is vinegar. Dicarboxylic acids have two –COOH: ethanedioic (oxalic) acid; benzenecarboxylic acid is an aromatic acid.",
            "Esterification: alkanoic acid + alkanol ⇌ ester + water, conc. H₂SO₄ catalyst — sweet fruity smells; hydrolysis reverses it."
          ] },
        { id: "amines-soaps", name: "Alkanoates, fats, soaps & amines",
          keys: ["alkanoate", "fat", "oil", "soap", "detergent", "saponification", "amine", "basicity", "margarine"],
          videos: [
            { t: "Alkanoates, Fats & Soaps - Saponification vs Detergents", d: "full" },
            { t: "Amines - Ammonia Derivatives, Basicity", d: "full" }
          ],
          notes: [
            "Fats and oils are alkanoates: esters of glycerol and long-chain alkanoic acids; natural sources include palm oil, groundnut oil, animal fat.",
            "Saponification: fat + NaOH → soap (sodium salt of the acid) + glycerol. Adding hydrogen to unsaturated oils makes margarine (hardening).",
            "Soaps lather poorly in hard water (scum with Ca²⁺/Mg²⁺); soapless detergents (sulphonates) work in hard water — the distinction is examinable.",
            "Amines (alkanamines, –NH₂): primary, secondary and tertiary, depending on how many alkyl groups sit on the nitrogen; weak bases that accept protons."
          ] }
      ] },
      { id: "biomolecules", name: "Carbohydrates, proteins & polymers", subs: [
        { id: "carbs-proteins", name: "Carbohydrates & proteins",
          keys: ["carbohydrate", "monosaccharide", "disaccharide", "polysaccharide", "glucose", "protein", "amino acid", "peptide", "enzyme", "biuret", "xanthoproteic", "ninhydrin", "millon", "hydrolysis"],
          videos: [
            { t: "Carbohydrates Masterclass - Mono, Di, Polysaccharides", d: "full" },
            { t: "Proteins & Enzymes - Amino Acids, Peptide Bonds", d: "full" }
          ],
          notes: [
            "Carbohydrates: monosaccharides (glucose C₆H₁₂O₆ — reducing), disaccharides (sucrose, maltose), polysaccharides (starch, cellulose — hydrolyze to simple sugars; cellulose from cotton, starch from cassava).",
            "Uses: sugars and starch in alcoholic beverages (fermentation), pharmaceuticals and textiles.",
            "Tests: glucose — Benedict's/Fehling's → brick-red on heating; starch — iodine → blue-black; concentrated H₂SO₄ dehydrates sugars (charred black mass).",
            "Proteins: primary structure = chains of amino acids joined by peptide bonds (condensation); hydrolysis (acid or enzymes) breaks them back into amino acids.",
            "Protein tests: Biuret (NaOH + CuSO₄ → purple/violet), Ninhydrin → purple/blue, Millon's → red precipitate, Xanthoproteic (conc. HNO₃ → yellow stain).",
            "Enzymes: biological catalysts — specific, work best at body temperature (~37 °C), denatured by heat."
          ] },
        { id: "polymers-petroleum", name: "Polymers: natural & synthetic",
          keys: ["polymer", "polymerization", "addition polymer", "condensation polymer", "plastic", "rubber", "thermoplastic", "thermosetting", "vulcanization"],
          videos: [
            { t: "Polymerization - Addition vs Condensation", d: "full" }
          ],
          notes: [
            "Addition polymerization: unsaturated monomers join with no by-product (ethene → polythene; styrene → polystyrene; chloroethene → PVC).",
            "Condensation polymerization: monomers join eliminating a small molecule (nylon, from diamine + dicarboxylic acid; polyester).",
            "Natural polymer: rubber — vulcanized with sulphur for tyres. Thermoplastics soften on reheating (polythene); thermosetting plastics set permanently (bakelite)."
          ] }
      ] }
    ] },

    /* ---------------- 18. CHEMISTRY & INDUSTRY ---------------- */
    { id: "S18", name: "Chemistry & Industry", topics: [
      { id: "industry", name: "Chemical industry", recall: true,
        keys: ["heavy chemical", "fine chemical", "cement", "glass", "biotechnology", "fermentation", "industry", "raw material"],
        videos: [],
        notes: [
          "Heavy chemicals: made in huge quantities, less pure — H₂SO₄, NaOH, Na₂CO₃, NH₃. Fine chemicals: small, pure quantities — drugs, perfumes, dyes. Know the raw material of each industry.",
          "Cement: limestone + clay, heated in a rotary kiln. Glass: sand (SiO₂) + limestone + Na₂CO₃, fused.",
          "Biotechnology: using living organisms industrially — fermentation (ethanol from glucose), enzymes in detergents, biofuels, single-cell protein."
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
    "gas-laws": [
      "Combined gas law in one line: P₁V₁/T₁ = P₂V₂/T₂ — always convert to kelvin first (K = °C + 273).",
      "Graham: rate of diffusion ∝ 1/√(vapour density) · Dalton: total pressure = sum of partial pressures."
    ],
    "nuclear": [
      "Nuclear reactions change the nucleus and ignore temperature/bonding; ordinary chemical reactions rearrange electrons.",
      "Half-life: remaining = N₀ × (½)ⁿ. Alpha: A −4, Z −2. Beta: A same, Z +1."
    ],
    "air": [
      "Air by volume: N₂ 78%, O₂ 21%, noble gases ~0.9% (mostly argon), CO₂ ~0.03%. Air is a mixture — composition varies, separated by fractional distillation of liquid air.",
      "Neon glows in signs, argon fills bulbs and shields welds, helium lifts balloons."
    ],
    "water": [
      "Temporary hardness (Ca(HCO₃)₂): removed by boiling. Permanent (Ca/Mg sulphates, chlorides): needs washing soda, ion-exchange or distillation.",
      "Efflorescence loses water of crystallization; deliquescence absorbs it until dissolved; hygroscopic absorbs but stays solid."
    ],
    "metals": [
      "Know the catalysts cold: V₂O₅ (Contact/H₂SO₄), Fe (Haber/NH₃), Ni (hydrogenation of oils).",
      "In the blast furnace, coke is the fuel AND the source of the reducing agent (CO); limestone makes the slag."
    ],
    "rates": [
      "A catalyst changes the rate but never the yield, ΔH or Kc — a classic JAMB trap.",
      "Powdered marble reacts faster with HCl than lumps: surface area, not nature of the reagent."
    ],
    "equilibrium": [
      "Le Chatelier in one line: the system shifts to oppose the change you made.",
      "Increase pressure → side with FEWER moles of gas. Increase temperature → endothermic side. A catalyst never shifts the position."
    ],
    "electrolysis": [
      "Cathode = reduction (cations arrive); anode = oxidation (anions arrive). PANIC: Positive Anode, Negative Is Cathode.",
      "1 faraday (96 500 C) = 1 mole of electrons: deposits 1 mol Ag⁺, ½ mol Cu²⁺, ⅓ mol Al³⁺."
    ]
  }
};
