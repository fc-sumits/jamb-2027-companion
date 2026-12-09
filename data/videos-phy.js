/* ============================================================
   Sturdy — Physics study map (curated from 2 source playlists)
   Playlists: Excellent Simplified Academy "JAMB PHYSICS" (32
   videos) · MaxChem5 "JAMB 2026 PHYSICS TUTORIALS" (62 videos).
   Every video title below is the EXACT real playlist title
   (verified Dec 2026), so the app resolves real video IDs
   precisely (~3-4 quota units, cached forever). Notes carry the
   JAMB formulas; topic notes repeat the high-yield ones in
   every related lesson. Sections follow the JAMB syllabus.
   ============================================================ */
"use strict";

window.VIDEO_MAP.Physics = {
  playlists: [
    "PLB0IxFe_OTeNGNvA4H90087NP0YbFYKJl",
    "PL7BYUWfV903W5FL51j3uB6eQYNldnkSGj"
  ],
  sections: [
    /* ---------------- SECTION 1: MECHANICS ---------------- */
    { id: "P1", name: "Mechanics", topics: [
      { id: "measurements", name: "Measurements, units & dimensions", subs: [
        { id: "measure-units", name: "Measurements, instruments & errors",
          keys: ["measurement", "unit", "si unit", "dimension", "vernier", "micrometer", "significant", "standard form", "accuracy", "precision", "error", "fundamental", "derived", "quantity"],
          videos: [
            { t: "Measurement | Reading of Vernier Callipers, Micrometer Screw Gauge, Meter Rule | Reading Accuracies", d: "full" },
            { t: "JAMB 2026 PHYSICS: Dimension Analysis Made Easy | Physics for JAMB and WAEC", d: "full" },
            { t: "Master Fundamental & Derived Quantities in Physics | JAMB & WAEC 2026 Solved Past Questions", d: "full" },
            { t: "Measurements and Units Broken Down ( JAMB PHYSICS )", d: "full" },
            { t: "MEASUREMENTS AND UNITS ( JAMB PHYSICS )", d: "recap" },
            { t: "Dimensions And Dimensional Analysis Broken Down ( JAMB PHYSICS )", d: "full" },
            { t: "Dimensions And Dimensional Analysis ( JAMB PHYSICS )", d: "recap" },
            { t: "Significant Figures And Standard Form ( JAMB PHYSICS )", d: "recap" },
            { t: "Limitations of Experiments & Measurement | Accuracy, Precision & Errors", d: "full" },
            { t: "10 Most Repeated Questions On Measurements, Units and Dimensions ( JAMB PHYSICS )", d: "recap" }
          ],
          notes: [
            "Fundamental quantities: mass (kg), length (m), time (s), current (A), temperature (K), amount of substance (mol), luminous intensity (cd). Everything else is derived.",
            "Dimensional analysis checks equations: force = MLT⁻², energy = ML²T⁻², pressure = ML⁻¹T⁻². Dimensions must balance on both sides.",
            "Vernier callipers read to 0.01 cm; micrometer screw gauge reads to 0.001 cm. Reading = main scale + (coinciding vernier division × least count).",
            "Accuracy = closeness to the true value; precision = closeness of repeated readings to each other. Random errors scatter; systematic errors shift consistently."
          ] }
      ] },
      { id: "vectors", name: "Scalars, vectors & equilibrium of forces", subs: [
        { id: "vectors-basics", name: "Scalars, vectors & resolution",
          keys: ["scalar", "vector", "resolution", "resultant", "component", "relative velocity", "parallelogram", "triangle law"],
          videos: [
            { t: "Scalars And Vectors ( JAMB PHYSICS )", d: "full" },
            { t: "Resolution of Vectors ( JAMB PHYSICS )", d: "full" },
            { t: "LAST MINUTE JAMB PHYSICS: Parallelogram of Forces Made EASY (Score 10+ Marks!)", d: "full" },
            { t: "10 Most Repeated Questions on Scalars & Vectors (JAMB PHYSICS)", d: "recap" }
          ],
          notes: [
            "Scalars have magnitude only (mass, speed, energy, temperature). Vectors have magnitude and direction (displacement, velocity, force, momentum).",
            "Resolution: Fx = F cosθ, Fy = F sinθ. Resultant of two forces: R² = F₁² + F₂² + 2F₁F₂cosθ (parallelogram law).",
            "Equilibrium: resultant force is zero; three coplanar forces in equilibrium satisfy Lami's theorem: F₁/sinα = F₂/sinβ = F₃/sinγ."
          ] },
        { id: "equilibrium-moments", name: "Moments, couples & centre of gravity",
          keys: ["moment", "torque", "couple", "centre of gravity", "center of gravity", "lamis theorem", "equilibrium of forces", "principle of moments", "stable equilibrium"],
          videos: [
            { t: "EQUILLIBRIUM OF FORCES ( JAMB PHYSICS )", d: "full" },
            { t: "10 Most Repeated Questions on Moment, Vector & Equilibrium (JAMB PHYSICS)", d: "recap" }
          ],
          notes: [
            "Moment of a force = force × perpendicular distance from the pivot (Nm). Principle of moments: clockwise moments = anticlockwise moments.",
            "A couple is a pair of equal, opposite, parallel forces — it produces pure rotation (moment = one force × distance between them).",
            "Centre of gravity: the point where the whole weight appears to act. Stable, unstable and neutral equilibrium depend on what happens to the centre of gravity when the body is tilted."
          ] }
      ] },
      { id: "motion", name: "Motion, momentum & projectiles", subs: [
        { id: "motion-newton", name: "Equations of motion & Newton's laws",
          keys: ["motion", "newton", "inertia", "momentum", "impulse", "equation of motion", "acceleration", "velocity", "displacement", "retardation", "inclined plane", "circular motion"],
          videos: [
            { t: "Newton's Laws of Motion Made Easy! | JAMB & WAEC 2026 Physics Past Questions Solved Fast ⚡", d: "full" },
            { t: "JAMB & WAEC Physics 2026: Motion on an Inclined Plane (No Friction) – Guaranteed Exam Questions", d: "full" },
            { t: "Motion and Newton's Laws Of Motion ( JAMB PHYSICS )", d: "full" },
            { t: "CONSERVATION OF LINEAR MOMENTUM ( JAMB PHYSICS )", d: "full" },
            { t: "10 Most Repeated Questions on Circular Motion (JAMB PHYSICS)", d: "recap" }
          ],
          notes: [
            "Equations of motion (uniform a): v = u + at; s = ut + ½at²; v² = u² + 2as.",
            "Newton's 1st: inertia. 2nd: F = ma (rate of change of momentum). 3rd: action and reaction are equal and opposite.",
            "Momentum p = mv (kg m/s), conserved in collisions: total momentum before = total after. Impulse = Ft = change in momentum.",
            "Circular motion: centripetal force F = mv²/r keeps a body on a circular path; it acts towards the centre."
          ] },
        { id: "projectiles-shm", name: "Projectiles & simple harmonic motion",
          keys: ["projectile", "time of flight", "range", "maximum height", "simple harmonic", "shm", "oscillation", "pendulum", "amplitude", "period"],
          videos: [
            { t: "Projectile Motion Made Easy | JAMB & WAEC 2026 Physics Past Questions Solved Step-by-Step", d: "full" },
            { t: "PROJECTILES ( JAMB PHYSICS )", d: "recap" },
            { t: "SIMPLE HARMONIC MOTION ( JAMB PHYSICS )", d: "full" }
          ],
          notes: [
            "Projectiles: time of flight T = 2u sinθ / g; maximum height H = u² sin²θ / 2g; range R = u² sin2θ / g.",
            "Maximum range occurs at θ = 45°; complementary angles (30° and 60°) give the same range.",
            "SHM: acceleration is proportional to displacement and directed towards the equilibrium position (a = −ω²x).",
            "Simple pendulum: T = 2π√(L/g) — period is independent of mass and (for small angles) of amplitude."
          ] }
      ] },
      { id: "gravitation", name: "Gravitational field",
        keys: ["gravitation", "gravity", "gravitational field", "escape velocity", "satellite", "weight", "free fall", "kepler"],
        videos: [
          { t: "GRAVITATIONAL FIELD ( JAMB PHYSICS )", d: "full" },
          { t: "10 Most Repeated Questions on Gravitational Field (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Newton's law of gravitation: F = Gm₁m₂/r², G = 6.67 × 10⁻¹¹ Nm²/kg². Gravitational field strength g = 9.8 m/s² at the Earth's surface.",
          "Weight W = mg; it varies with distance from the Earth's centre (g ∝ 1/r²).",
          "Escape velocity: the minimum speed to leave a gravitational field — about 11.2 km/s for Earth.",
          "Satellites in orbit are in free fall: gravity supplies the centripetal force."
        ] },
      { id: "friction-viscosity", name: "Friction & viscosity",
        keys: ["friction", "coefficient of friction", "viscosity", "terminal velocity", "static friction", "kinetic friction", "lubricant"],
        videos: [
          { t: "Friction | Types of Friction | Calculations | Full JAMB Tutorial Class (JAMB/WAEC/PUTME)", d: "full" },
          { t: "JAMB 2026: Friction Explained! 🛑 Static vs. Kinetic Friction & Inclined Planes (Physics)", d: "full" }
        ],
        notes: [
          "Friction opposes relative motion between surfaces in contact. Limiting friction is the maximum value just before sliding starts.",
          "F = μR (coefficient of friction × normal reaction). Static friction ≥ kinetic friction.",
          "On an inclined plane (no friction): a = g sinθ down the slope; the normal reaction is mg cosθ.",
          "Viscosity opposes motion through a fluid; a falling body reaches terminal velocity when weight = viscous drag + upthrust. Viscosity decreases as temperature rises (liquids)."
        ] },
      { id: "work-energy-power", name: "Work, energy & power",
        keys: ["work", "energy", "power", "kinetic", "potential", "conservation of energy", "joule", "watt", "efficiency of machine"],
        videos: [
          { t: "Work, Energy, and Power | JAMB Physics 2027", d: "full" },
          { t: "WORK, ENERGY AND POWER ( JAMB PHYSICS )", d: "full" },
          { t: "10 Most Repeated Questions on Work, Energy & Power (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Work W = Fd cosθ (joules). Zero work when force is perpendicular to displacement or nothing moves.",
          "Kinetic energy KE = ½mv²; gravitational PE = mgh. Work-energy theorem: net work = change in kinetic energy.",
          "Power P = W/t (watts) = Fv for constant velocity.",
          "Conservation of energy: energy is neither created nor destroyed — it only changes form; some always degrades to heat."
        ] },
      { id: "machines", name: "Simple machines",
        keys: ["machine", "mechanical advantage", "velocity ratio", "efficiency", "lever", "pulley", "inclined plane as machine", "screw", "gear", "wheel and axle"],
        videos: [
          { t: "Simple Machines Masterclass! ⚙️ V.R., M.A. & Efficiency (JAMB Physics Tutorial)", d: "full" },
          { t: "10 Most Repeated Questions on Simple Machines (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Mechanical advantage MA = load ÷ effort. Velocity ratio VR = distance moved by effort ÷ distance moved by load.",
          "Efficiency = MA/VR × 100% = useful work output ÷ work input × 100%. Efficiency is always less than 100% because of friction.",
          "For an ideal machine (no friction), MA = VR. A single fixed pulley: VR = 1; a block system with n pulleys: VR = n (or the number of rope strands).",
          "Levers are force multipliers when the effort arm is longer than the load arm."
        ] }
    ] },

    /* ---------------- SECTION 2: ELASTICITY, PRESSURE & FLUIDS ---------------- */
    { id: "P2", name: "Elasticity, Pressure & Fluids", topics: [
      { id: "elasticity", name: "Elasticity: Hooke's law & Young's modulus",
        keys: ["elastic", "hooke", "stress", "strain", "young", "spring", "force constant", "elastic limit", "yield point", "modulus"],
        videos: [
          { t: "JAMB Physics: Stress, Strain, Hooke's Law & Young's Modulus Made EASY (Solved Questions)", d: "full" },
          { t: "Work Done in a Spring (Elastic Material) – JAMB & WAEC Physics 2026 | Full Explanation + Questions", d: "full" },
          { t: "Elasticity & Hooke's Law! 🏗️ Young Modulus & Graphs ( JAMB Physics)", d: "full" },
          { t: "10 Most Repeated Questions on Elasticity & Hooke's Law (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Hooke's law: extension is proportional to the applied force, up to the elastic limit (F = ke, k = force constant/ spring constant).",
          "Stress = force/area (Nm⁻²); strain = extension/original length (no units). Young's modulus E = stress/strain.",
          "Energy stored in a stretched spring W = ½ke² = ½Fe.",
          "On a force-extension graph: the gradient is k; the area under the graph is the work done (elastic PE)."
        ] },
      { id: "pressure-fluids", name: "Pressure, density, upthrust & flotation",
        keys: ["pressure", "pascal", "archimedes", "upthrust", "density", "relative density", "barometer", "hydrometer", "flotation", "float", "hydraulic press"],
        videos: [
          { t: "Pressure in Solids, Liquids & Gases | Pascal's Principle & Barometers (JAMB Physics)", d: "full" },
          { t: "JAMB Physics: Fluids at Rest! Pressure, Density & Upthrust Made Easy 🌊", d: "full" }
        ],
        notes: [
          "Pressure P = F/A; in a fluid P = ρgh — increases with depth and density, acts equally in all directions.",
          "Pascal's principle: pressure applied to an enclosed fluid is transmitted equally throughout — hydraulic press and brakes are force multipliers.",
          "Archimedes' principle: upthrust = weight of fluid displaced. A body floats when its weight equals the upthrust (law of flotation).",
          "Relative density = weight of substance ÷ weight of equal volume of water (no units). Mercury barometer: standard atmospheric pressure supports 760 mmHg ≈ 101 325 Pa."
        ] }
    ] },

    /* ---------------- SECTION 3: THERMAL PHYSICS ---------------- */
    { id: "P3", name: "Thermal Physics", topics: [
      { id: "heat-temperature", name: "Heat, temperature & calorimetry",
        keys: ["heat", "temperature", "thermometer", "specific heat", "heat capacity", "latent heat", "calorimetry", "melting point", "boiling point", "fusion", "vaporization"],
        videos: [
          { t: "JAMB Physics 2027: Heat & Thermodynamics FULL GUIDE 🔥 (Latent Heat, SHC, Heat Transfer)", d: "full" },
          { t: "Heat Capacity and Specific Heat Capacity ( JAMB PHYSICS)", d: "full" },
          { t: "JAMB Physics: Temperature & Thermometers! Scalings & Formulae🌡️", d: "recap" },
          { t: "10 Most Repeated Questions on Heat Capacity & Latent Heat (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Heat is energy in transit (J); temperature is the degree of hotness (K or °C). K = °C + 273 — always convert before gas-law calculations.",
          "Heat to change temperature: Q = mcΔθ. Heat to change state: Q = mL (specific latent heat of fusion or vaporization) — temperature stays constant during the change.",
          "Thermometer scales: convert between Celsius and Fahrenheit with F = 9C/5 + 32. Fixed points: ice 0 °C, steam 100 °C.",
          "Mixing problems: heat lost by hot body = heat gained by cold body (calorimetry, m₁c₁Δθ₁ = m₂c₂Δθ₂)."
        ] },
      { id: "thermal-expansion", name: "Thermal expansion",
        keys: ["expansion", "expansivity", "linear", "area", "volume", "anomalous", "bimetallic strip", "contraction"],
        videos: [
          { t: "JAMB Physics: Thermal Expansion! Linear, Area & Volume Explained 📏", d: "full" },
          { t: "10 Must-Know Heat & Expansion Questions for 2026! (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Linear expansivity α: increase in length per unit original length per degree rise (l₂ = l₁(1 + αΔθ)).",
          "Area (superficial) expansivity β = 2α; volume (cubic) expansivity γ = 3α.",
          "Water behaves anomalously between 0 °C and 4 °C — it contracts as it warms, so water at 4 °C is densest and ice floats.",
          "Applications: bimetallic strips in thermostats (different metals expand differently), gaps in railway tracks and bridges."
        ] },
      { id: "gas-laws-thermal", name: "Gas laws & kinetic theory",
        keys: ["boyle", "charles", "pressure law", "ideal gas", "kinetic theory", "saturated vapour", "unsaturated vapour", "dew point", "humidity", "gas equation"],
        videos: [
          { t: "JAMB Physics: Gas Laws Made Easy! Boyle's, Charles's & The Ideal Gas Law 🎈", d: "full" }
        ],
        notes: [
          "Boyle's law: P ∝ 1/V at constant T. Charles' law: V ∝ T at constant P. Pressure law: P ∝ T at constant V.",
          "General gas equation: P₁V₁/T₁ = P₂V₂/T₂ — temperatures in kelvin (K = °C + 273).",
          "Kinetic theory explains gas pressure as molecular bombardment; heating raises average kinetic energy, so pressure or volume rises.",
          "Saturated vapour pressure depends only on temperature, not volume. Boiling occurs when SVP equals atmospheric pressure. Relative humidity = SVP at dew point ÷ SVP at air temperature × 100%."
        ] },
      { id: "heat-transfer", name: "Heat transfer: conduction, convection, radiation",
        keys: ["conduction", "convection", "radiation", "conductor", "insulator", "thermoflask", "vacuum flask", "land breeze", "sea breeze", "emissive"],
        videos: [
          { t: "JAMB Physics 2027: Heat & Thermodynamics FULL GUIDE 🔥 (Latent Heat, SHC, Heat Transfer)", d: "full" }
        ],
        notes: [
          "Conduction: heat passes through a material without the material moving (metals conduct best — free electrons). Convection: heat carried by the moving fluid itself. Radiation: heat as electromagnetic waves — needs no medium.",
          "Good absorbers of radiation are good emitters; dull black surfaces absorb and emit best, shiny white surfaces reflect best.",
          "A vacuum flask minimizes all three: vacuum stops conduction and convection, silvered walls cut radiation.",
          "Land and sea breezes, ventilation and trade winds are convection currents driven by unequal heating."
        ] }
    ] },

    /* ---------------- SECTION 4: WAVES & OPTICS ---------------- */
    { id: "P4", name: "Waves & Optics", topics: [
      { id: "waves", name: "Waves: progressive, stationary & properties",
        keys: ["wave", "transverse", "longitudinal", "progressive", "stationary", "node", "antinode", "amplitude", "wavelength", "frequency", "period", "diffraction", "interference", "polarization", "wave equation"],
        videos: [
          { t: "Wave (JAMB and PUTME Physics): Meaning, Terms, Classification, Wave Equation and Questions Solution", d: "full" },
          { t: "JAMB 2026 PHYSICS: Progressive Waves Made SUPER EASY | Ace Your JAMB & WAEC Physics Now!", d: "full" },
          { t: "JAMB 2027 PHYSICS: Stationary Waves Made EASY! (Watch This Before Your Exam)\"", d: "full" },
          { t: "Waves! Transverse, Longitudinal & Properties (JAMB PHYSICS)", d: "full" }
        ],
        notes: [
          "Wave equation: v = fλ. Period T = 1/f.",
          "Transverse waves vibrate perpendicular to travel (light, water, all EM waves); longitudinal waves vibrate parallel (sound).",
          "Progressive waves transfer energy along the medium; stationary waves store it between fixed nodes, with antinodes vibrating maximally.",
          "All waves reflect, refract, diffract and interfere; only transverse waves can be polarized."
        ] },
      { id: "sound", name: "Sound waves, echoes & pipes",
        keys: ["sound", "echo", "reverberation", "resonance", "pipe", "closed pipe", "open pipe", "harmonic", "overtone", "sonometer", "loudness", "pitch", "vibration"],
        videos: [
          { t: "Sound Wave (JAMB): Definition, Velocity, Echoes, Reverberation, Reflection of Sound, Properties", d: "full" },
          { t: "SOUND WAVES ( JAMB PHYSICS )", d: "full" },
          { t: "10 Most Repeated Questions on Sound Waves (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Sound is a longitudinal mechanical wave — it needs a medium and travels fastest in solids, slowest in gases (≈ 340 m/s in air).",
          "Echo: reflected sound heard separately (needs a barrier at least ~17 m away). Reverberation is repeated reflection (multiple echoes).",
          "Open pipe fundamental f₀ = v/2L — all harmonics present (f₀, 2f₀, 3f₀ …). Closed pipe f₀ = v/4L — odd harmonics only (f₀, 3f₀, 5f₀ …).",
          "Loudness ∝ amplitude/intensity; pitch ∝ frequency; quality (timbre) depends on harmonics. Resonance: driving frequency matches natural frequency."
        ] },
      { id: "light-reflection", name: "Light: reflection & mirrors",
        keys: ["reflection", "mirror", "plane mirror", "curved mirror", "concave", "convex", "pinhole", "image", "focal length", "magnification", "laws of reflection"],
        videos: [
          { t: "LIGHT WAVES (JAMB & PUTME) | Pinhole Camera, Plane & Curved Mirrors | FULL CALCULATIONS", d: "full" },
          { t: "LIGHT WAVES", d: "recap" },
          { t: "10 Most Repeated Questions on Light Waves (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Laws of reflection: angle of incidence = angle of reflection; incident ray, reflected ray and normal lie in one plane.",
          "Plane mirror image: virtual, erect, laterally inverted, same size, as far behind the mirror as the object is in front.",
          "Mirror formula (real-is-positive): 1/f = 1/u + 1/v; magnification M = v/u. Concave mirrors converge; convex mirrors always give virtual, diminished images.",
          "Pinhole camera: image is real, inverted, diminished; brightness and size trade off against the pinhole size and distances."
        ] },
      { id: "refraction-lenses", name: "Refraction, lenses & total internal reflection",
        keys: ["refraction", "snell", "refractive index", "critical angle", "total internal reflection", "lens", "convex lens", "concave lens", "prism", "apparent depth", "real depth"],
        videos: [
          { t: "JAMB 2026 Physics: Refraction of Light (Snell's Law, Microscope & Telescope)", d: "full" },
          { t: "10 Most Repeated Questions on Refraction of Light & Lenses (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Snell's law: n = sin i / sin r = speed of light in vacuum ÷ speed in the medium. Light bends towards the normal entering a denser medium.",
          "Refractive index also equals real depth ÷ apparent depth.",
          "Critical angle: sin C = 1/n. Total internal reflection happens beyond C, only going from denser to less dense medium — this carries light in optical fibres.",
          "Lens formula (real-is-positive): 1/f = 1/u + 1/v; M = v/u. Convex lenses converge and can form real images; concave lenses only form virtual, diminished ones."
        ] },
      { id: "optics-em", name: "Optical instruments & the EM spectrum",
        keys: ["telescope", "microscope", "camera", "eye", "projection lantern", "electromagnetic", "dispersion", "spectrum", "colour", "infrared", "ultraviolet", "radio wave", "x rays"],
        videos: [
          { t: "Electromagnetic waves, Microscope & Telescope (JAMB 2026) | Meaning, Properties, Types, Calculations", d: "full" },
          { t: "12 JAMB Most Repeated Physics Questions in Optics (2026) | JAMB Physics Past Questions & Answers", d: "recap" }
        ],
        notes: [
          "Compound microscope: two convex lenses — objective forms a real magnified image, eyepiece magnifies it again. Telescope: objective gathers light from far objects; final image is virtual and inverted.",
          "The human eye: ciliary muscles change the lens shape (accommodation). Near point ≈ 25 cm; short sight is corrected with a concave (diverging) lens, long sight with a convex lens.",
          "EM spectrum by increasing frequency: radio, microwave, infrared, visible (red lowest), ultraviolet, X-rays, gamma. All travel at 3 × 10⁸ m/s in vacuum.",
          "Dispersion: white light splits in a prism because each colour refracts differently — red bends least, violet most."
        ] }
    ] },

    /* ---------------- SECTION 5: ELECTRICITY & MAGNETISM ---------------- */
    { id: "P5", name: "Electricity & Magnetism", topics: [
      { id: "electrostatics", name: "Electrostatics & capacitors",
        keys: ["electrostatic", "charge", "coulomb", "electric field", "capacitor", "capacitance", "electroscope", "induction", "point charge", "farad", "dielectric"],
        videos: [
          { t: "Electrostatics! Electric Charges & Fields (JAMB PHYSICS)", d: "full" },
          { t: "Electric Field Intensity! Formulas, Direction & Point Charges (JAMB PHYSICS)", d: "full" },
          { t: "10 Most Repeated Questions on Electrostatics & Capacitors (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Coulomb's law: F = kq₁q₂/r², k ≈ 9 × 10⁹ Nm²/C². Like charges repel, unlike charges attract.",
          "Electric field intensity E = F/q (N/C); for a point charge E = kQ/r², directed away from positive charge.",
          "Capacitance C = Q/V (farads). Capacitors in parallel add (C = C₁ + C₂); in series they combine like resistors in parallel (1/C = 1/C₁ + 1/C₂).",
          "Charging by induction needs no contact; the electroscope detects charge by leaf divergence."
        ] },
      { id: "current-electricity", name: "Current electricity: Ohm's law, circuits & cells",
        keys: ["ohm", "current", "resistance", "resistivity", "series", "parallel", "cell", "potentiometer", "wheatstone", "meter bridge", "shunt", "ammeter", "voltmeter", "internal resistance", "electrical energy", "billing", "kilowatt hour"],
        videos: [
          { t: "Electric Current & Resistance! Ohm's Law Explained (JAMB PHYSICS)", d: "full" },
          { t: "Potentiometer, Wheatstone Bridge & Meter Bridge (JAMB PHYSICS)", d: "full" },
          { t: "Shunts & Ammeter Conversion (JAMB PHYSICS)", d: "full" },
          { t: "Multipliers & Voltmeter Conversion (JAMB PHYSICS)", d: "full" },
          { t: "Simple Cells! Primary, Secondary & Defects (JAMB PHYSICS)", d: "full" },
          { t: "Electrical Energy & Power! Formulas & Billing (JAMB PHYSICS)", d: "full" },
          { t: "10 Most Repeated Questions on Current Electricity (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Ohm's law: V = IR at constant temperature. Resistivity ρ = RA/L; resistance rises with length, falls with cross-sectional area.",
          "Series: R = R₁ + R₂ + …, same current. Parallel: 1/R = 1/R₁ + 1/R₂ + …, same voltage.",
          "Cells: EMF = I(R + r) — terminal voltage V = EMF − Ir. Work, energy and billing: W = VIt; 1 kWh = 3.6 × 10⁶ J.",
          "Galvanometer → ammeter: add a small shunt in parallel. Galvanometer → voltmeter: add a large multiplier in series.",
          "Wheatstone bridge balances when P/Q = R/S; the metre bridge uses a uniform wire (resistance ∝ length). The potentiometer compares EMFs with no current drawn."
        ] },
      { id: "magnetism", name: "Magnetic fields & electromagnetism",
        keys: ["magnet", "magnetic field", "fleming", "left hand rule", "right hand rule", "solenoid", "electromagnet", "motor", "force on conductor", "magnetic flux", "domain"],
        videos: [
          { t: "Magnetic Fields & Electromagnetism! Rules & Force (JAMB PHYSICS)", d: "full" },
          { t: "10 Most Repeated Questions on Magnetic Fields & Induction (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Right-hand grip rule: fingers curl the way current flows, thumb points to the magnetic field (or N-pole for a solenoid).",
          "Fleming's LEFT-hand rule (MoTion): thuMb = Motion/Force, First finger = Field, SeCond finger = Current — for motors and the force on a current-carrying conductor.",
          "Force on a conductor in a magnetic field: F = BIL sinθ (θ = angle between conductor and field).",
          "Magnetic field lines run N → S outside a magnet, never cross, and are closest together where the field is strongest. Soft iron makes temporary magnets; steel makes permanent ones."
        ] },
      { id: "induction-ac", name: "Electromagnetic induction, transformers & AC",
        keys: ["induction", "faraday", "lenz", "transformer", "alternating current", "ac circuit", "rms", "peak", "impedance", "reactance", "resonance", "rlc", "generator", "dynamo", "step up", "step down", "eddy current"],
        videos: [
          { t: "Simple Alternating Current (A.C) Circuit Explained With Calculations| JAMB & WAEC PHYSICS", d: "full" },
          { t: "Resonance Frequency in AC Circuits | Physics JAMB and WAEC Tutorials", d: "full" },
          { t: "JAMB Physics 2026: Transformers Explained + Past Questions & Shortcuts | Score 90+ in Physics", d: "full" },
          { t: "Simple AC Circuits! Peak, RMS & RLC Series (JAMB PHYSICS)", d: "full" }
        ],
        notes: [
          "Faraday's law: induced EMF ∝ rate of change of magnetic flux. Lenz's law: the induced current opposes the change causing it (energy conservation).",
          "Fleming's RIGHT-hand rule gives the direction of induced current — generators and induction.",
          "Transformer: Vs/Vp = Ns/Np = Ip/Is. Step-up raises voltage and lowers current; ideal transformers conserve power (100% efficiency assumed). Works only on AC.",
          "AC: rms value = peak/√2; rms is the DC-equivalent value. Impedance in RLC: Z = √(R² + (X_L − X_C)²).",
          "Resonance occurs when X_L = X_C: resonant frequency f₀ = 1/(2π√(LC)) — impedance is minimum (pure R), current maximum."
        ] }
    ] },

    /* ---------------- SECTION 6: MODERN PHYSICS ---------------- */
    { id: "P6", name: "Modern Physics", topics: [
      { id: "conduction-electrolysis", name: "Conduction through liquids: electrolysis & cathode rays",
        keys: ["electrolysis", "faraday law", "cathode ray", "ion", "electroplating", "conduction in liquids", "discharge tube"],
        videos: [
          { t: "Faraday's Laws of Electrolysis Explained with Calculation | JAMB & WAEC Chemistry 2026", d: "full" },
          { t: "Electrolysis & Faraday's Laws! Mass, Current & Time (JAMB PHYSICS)", d: "full" }
        ],
        notes: [
          "Faraday's first law of electrolysis: mass deposited m ∝ It (charge Q = It). Second law: for the same charge, masses deposited are proportional to the electrochemical equivalents.",
          "1 faraday = 96 500 C deposits one mole of electrons' worth of a monovalent ion.",
          "Cathode rays: streams of electrons in a discharge tube — travel in straight lines, deflected by fields, cause fluorescence, used in old TV tubes."
        ] },
      { id: "modern-atomic", name: "Photoelectric effect, radioactivity & X-rays",
        keys: ["photoelectric", "photon", "work function", "einstein", "x ray", "radioactivity", "half life", "alpha", "beta", "gamma", "decay", "mass defect", "binding energy", "wave particle", "threshold frequency"],
        videos: [
          { t: "Elementary Modern Physics! Atoms, Photoelectric Effect & X-Rays (JAMB PHYSICS)", d: "full" },
          { t: "Radioactivity! Alpha, Beta, Gamma & Half-Life (JAMB PHYSICS)", d: "full" },
          { t: "10 Most Repeated Questions on Modern & Atomic Physics (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Photoelectric equation: E = hf = W + KE(max). Below the threshold frequency no electrons are emitted, whatever the intensity.",
          "Photon energy E = hf = hc/λ. Increasing intensity emits MORE electrons (same energy each); increasing frequency emits MORE energetic electrons.",
          "Mass-energy: E = Δmc² — the energy released in nuclear reactions comes from the mass defect (binding energy).",
          "Radioactive decay: N = N₀(½)ⁿ, n = time ÷ half-life. α = helium nucleus (most ionizing), β = electron, γ = EM wave (most penetrating).",
          "X-rays: continuous spectrum set by tube voltage (E = eV = hf(max)); characteristic lines depend on the target material."
        ] },
      { id: "electronics", name: "Electronics: semiconductors, diodes & transistors",
        keys: ["semiconductor", "diode", "transistor", "rectifier", "doping", "p-n junction", "forward bias", "reverse bias", "hole", "impurity", "integrated circuit"],
        videos: [
          { t: "10 Most Repeated Questions on Basic Electronics & Semiconductors (JAMB PHYSICS)", d: "recap" }
        ],
        notes: [
          "Doping silicon (group 4) with a group 5 element (phosphorus) gives an n-type (extra electrons); with a group 3 element (boron) gives a p-type (holes).",
          "A p-n junction diode conducts in forward bias (p to +) and blocks reverse bias — it rectifies AC to DC. Half-wave rectification uses one diode; full-wave uses two or four.",
          "A transistor acts as an amplifier or a switch; the small base current controls a much larger collector current.",
          "Conductivity of semiconductors increases with temperature — the opposite of metals."
        ] },
      { id: "fibre-lasers", name: "Fibre optics & lasers",
        keys: ["fibre optics", "fiber optics", "laser", "total internal reflection", "endoscope", "monochromatic", "coherent", "telecommunication"],
        videos: [],
        notes: [
          "Fibre optics works on total internal reflection: light stays trapped in the glass core and can travel kilometres with little loss.",
          "Uses: telecommunications (internet backbone, LANs), medicine (endoscopes to see inside the body), and military sensing.",
          "LASER = Light Amplification by Stimulated Emission of Radiation. Properties: monochromatic (one wavelength), coherent (in phase), collimated (highly directional).",
          "Types: solid-state (ruby), gas (He-Ne), semiconductor (diode). Laser light can cause permanent eye damage (retinal burns) — never look into a beam."
        ] }
    ] },

    /* ---------------- REVISION ---------------- */
    { id: "PR", name: "Revision & Past Questions", topics: [
      { id: "revision-phy", name: "Repeated questions & live classes", recall: false,
        keys: [],
        videos: [
          { t: "JAMB Physics LIVE STREAM 2026 🚀 | Most Repeated Questions + Full Problem Solving", d: "full" },
          { t: "STOP Reading Everything! Focus on These Repeated JAMB Physics Questions 2026", d: "full" },
          { t: "JAMB Physics Secrets: Questions That Keep Repeating Every Year!", d: "full" },
          { t: "JAMB Physics 2026 EXPO? 🔥 Most Repeated Questions Revealed", d: "full" },
          { t: "These JAMB Physics Questions Will DEFINITELY Come Out! 😱", d: "full" },
          { t: "JAMB 2026: Physics Questions You Must Master to Score High", d: "full" },
          { t: "This Topic Must Come Out in JAMB Physics", d: "full" },
          { t: "POST-UTME 2026 LIVE | Solve Real Past Questions & Answers | JAMB Candidates Must Watch", d: "full" }
        ],
        notes: [
          "Save these for the final weeks: they cover the questions JAMB repeats nearly every year.",
          "After each one, run a Recall session on the topics it covered while the methods are fresh."
        ] }
    ] }
  ],

  /* High-yield JAMB formulas attached at topic level: repeated in
     every lesson of the topic so the formula is always on screen */
  topicNotes: {
    "motion-newton": [
      "Formulas: v = u + at · s = ut + ½at² · v² = u² + 2as · F = ma · p = mv.",
      "Impulse Ft = change in momentum; in every collision total momentum is conserved."
    ],
    "projectiles-shm": [
      "Projectile formulas: T = 2u sinθ/g · H = u² sin²θ/2g · R = u² sin2θ/g — maximum range at 45°.",
      "Simple pendulum: T = 2π√(L/g); independent of mass and amplitude (small angles)."
    ],
    "work-energy-power": [
      "Formulas: W = Fd cosθ · KE = ½mv² · PE = mgh · P = W/t = Fv.",
      "Energy is conserved; machines only convert it, always wasting some as heat (efficiency < 100%)."
    ],
    "machines": [
      "MA = load/effort · VR = distance by effort/distance by load · efficiency = MA/VR × 100%.",
      "Ideal machine: MA = VR (no friction). Real machines always lose to friction."
    ],
    "elasticity": [
      "Formulas: F = ke · stress = F/A · strain = e/L · E = stress/strain · W = ½ke².",
      "JAMB trap: Young's modulus is a property of the MATERIAL, not of the wire's dimensions."
    ],
    "pressure-fluids": [
      "Formulas: P = F/A · P = ρgh · upthrust = weight of fluid displaced (Archimedes).",
      "Hydraulic press multiplies force: F₂ = F₁ × A₂/A₁ — same pressure everywhere (Pascal)."
    ],
    "heat-temperature": [
      "Formulas: Q = mcΔθ (temperature change) · Q = mL (change of state) · K = °C + 273.",
      "During a change of state temperature stays constant — all the heat goes into breaking bonds."
    ],
    "thermal-expansion": [
      "l₂ = l₁(1 + αΔθ) · area expansivity = 2α · volume expansivity = 3α.",
      "Water's anomaly: densest at 4 °C — ice floats, lakes freeze from the top."
    ],
    "gas-laws-thermal": [
      "Boyle: PV = constant (T fixed) · Charles: V/T = constant (P fixed) · general: P₁V₁/T₁ = P₂V₂/T₂.",
      "Always convert to kelvin first: K = °C + 273. This single step wins most gas-law marks."
    ],
    "waves": [
      "v = fλ · T = 1/f · only transverse waves polarize; all waves reflect, refract, diffract, interfere.",
      "Stationary waves: nodes are fixed points of zero displacement; antinodes vibrate maximally."
    ],
    "sound": [
      "Open pipe: f₀ = v/2L, all harmonics. Closed pipe: f₀ = v/4L, odd harmonics only (f₀, 3f₀, 5f₀ …).",
      "Echo needs distance ≥ 17 m in air (0.1 s persistence of hearing); v ≈ 340 m/s."
    ],
    "light-reflection": [
      "Mirror formula: 1/f = 1/u + 1/v (real-is-positive) · M = v/u.",
      "Plane mirror: virtual, erect, laterally inverted, same size, image distance = object distance."
    ],
    "refraction-lenses": [
      "Snell: n = sin i/sin r = real depth/apparent depth · critical angle: sin C = 1/n.",
      "Lens formula: 1/f = 1/u + 1/v · M = v/u · beyond the critical angle: total internal reflection (optical fibres)."
    ],
    "optics-em": [
      "EM spectrum (increasing frequency): radio → microwave → infrared → visible → UV → X-rays → gamma; all at 3 × 10⁸ m/s in vacuum.",
      "Short sight: concave lens. Long sight: convex lens. Near point of the normal eye: 25 cm."
    ],
    "electrostatics": [
      "Coulomb: F = kq₁q₂/r², k = 9 × 10⁹ Nm²/C² · field of a point charge: E = kQ/r².",
      "Capacitors: parallel add directly (C₁ + C₂), series add reciprocally — opposite to resistors."
    ],
    "current-electricity": [
      "V = IR · P = VI = I²R = V²/R · series: R adds · parallel: 1/R adds · EMF = I(R + r).",
      "Ammeter: shunt in parallel (low resistance). Voltmeter: multiplier in series (high resistance)."
    ],
    "magnetism": [
      "F = BIL sinθ on a current-carrying conductor · Fleming's left hand = motors, right hand = generators.",
      "ThuMb = Motion, First finger = Field, SeCond finger = Current."
    ],
    "induction-ac": [
      "Transformer: Vs/Vp = Ns/Np = Ip/Is (step-up: more turns, higher V, lower I) · works on AC only.",
      "Z = √(R² + (X_L − X_C)²) · resonance when X_L = X_C: f₀ = 1/(2π√(LC)) · rms = peak/√2."
    ],
    "conduction-electrolysis": [
      "Faraday's first law: m ∝ It (m = zIt, z = electrochemical equivalent) · 1 faraday = 96 500 C.",
      "Cathode rays are electrons: straight-line travel, deflected by electric and magnetic fields."
    ],
    "modern-atomic": [
      "Photoelectric: hf = W + KE(max) — below threshold frequency, nothing is emitted regardless of intensity.",
      "E = Δmc² · decay: N = N₀(½)ⁿ, n = elapsed time/half-life · continuous X-rays: E = eV = hf(max)."
    ],
    "electronics": [
      "n-type: group 5 dopant (extra electrons). p-type: group 3 dopant (holes). Diode conducts one way — that is rectification.",
      "Semiconductor conductivity rises with temperature; metal conductivity falls."
    ],
    "fibre-lasers": [
      "Fibre optics = total internal reflection; lasers are monochromatic, coherent, collimated.",
      "JAMB asks this as definitions: know LASER's full name and one use each for fibre optics (telecom/endoscope) and lasers."
    ]
  }
};
