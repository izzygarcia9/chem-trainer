/**
 * Problem Generator — creates random limiting reactant / percent yield problems
 * at intermediate and expert difficulty levels.
 */

const REACTION_TEMPLATES = [
    {
        name: "Synthesis of Water",
        equation: "2H₂ + O₂ → 2H₂O",
        reactants: [
            { formula: "H₂", coeff: 2, molarMass: 2.016 },
            { formula: "O₂", coeff: 1, molarMass: 32.00 }
        ],
        products: [
            { formula: "H₂O", coeff: 2, molarMass: 18.015 }
        ]
    },
    {
        name: "Iron + Sulfur",
        equation: "Fe + S → FeS",
        reactants: [
            { formula: "Fe", coeff: 1, molarMass: 55.845 },
            { formula: "S", coeff: 1, molarMass: 32.06 }
        ],
        products: [
            { formula: "FeS", coeff: 1, molarMass: 87.91 }
        ]
    },
    {
        name: "Magnesium + Oxygen",
        equation: "2Mg + O₂ → 2MgO",
        reactants: [
            { formula: "Mg", coeff: 2, molarMass: 24.305 },
            { formula: "O₂", coeff: 1, molarMass: 32.00 }
        ],
        products: [
            { formula: "MgO", coeff: 2, molarMass: 40.305 }
        ]
    },
    {
        name: "Aluminum + Chlorine",
        equation: "2Al + 3Cl₂ → 2AlCl₃",
        reactants: [
            { formula: "Al", coeff: 2, molarMass: 26.982 },
            { formula: "Cl₂", coeff: 3, molarMass: 70.906 }
        ],
        products: [
            { formula: "AlCl₃", coeff: 2, molarMass: 133.34 }
        ]
    },
    {
        name: "Sodium + Water",
        equation: "2Na + 2H₂O → 2NaOH + H₂",
        reactants: [
            { formula: "Na", coeff: 2, molarMass: 22.990 },
            { formula: "H₂O", coeff: 2, molarMass: 18.015 }
        ],
        products: [
            { formula: "NaOH", coeff: 2, molarMass: 39.997 },
            { formula: "H₂", coeff: 1, molarMass: 2.016 }
        ]
    },
    {
        name: "Methane Combustion",
        equation: "CH₄ + 2O₂ → CO₂ + 2H₂O",
        reactants: [
            { formula: "CH₄", coeff: 1, molarMass: 16.043 },
            { formula: "O₂", coeff: 2, molarMass: 32.00 }
        ],
        products: [
            { formula: "CO₂", coeff: 1, molarMass: 44.01 },
            { formula: "H₂O", coeff: 2, molarMass: 18.015 }
        ]
    },
    {
        name: "Zinc + Hydrochloric Acid",
        equation: "Zn + 2HCl → ZnCl₂ + H₂",
        reactants: [
            { formula: "Zn", coeff: 1, molarMass: 65.38 },
            { formula: "HCl", coeff: 2, molarMass: 36.461 }
        ],
        products: [
            { formula: "ZnCl₂", coeff: 1, molarMass: 136.29 },
            { formula: "H₂", coeff: 1, molarMass: 2.016 }
        ]
    },
    {
        name: "Copper(II) Oxide + Carbon",
        equation: "2CuO + C → 2Cu + CO₂",
        reactants: [
            { formula: "CuO", coeff: 2, molarMass: 79.545 },
            { formula: "C", coeff: 1, molarMass: 12.011 }
        ],
        products: [
            { formula: "Cu", coeff: 2, molarMass: 63.546 },
            { formula: "CO₂", coeff: 1, molarMass: 44.01 }
        ]
    },
    {
        name: "Phosphorus + Oxygen",
        equation: "P₄ + 5O₂ → P₄O₁₀",
        reactants: [
            { formula: "P₄", coeff: 1, molarMass: 123.895 },
            { formula: "O₂", coeff: 5, molarMass: 32.00 }
        ],
        products: [
            { formula: "P₄O₁₀", coeff: 1, molarMass: 283.886 }
        ]
    },
    {
        name: "Silver Nitrate + Sodium Chloride",
        equation: "AgNO₃ + NaCl → AgCl + NaNO₃",
        reactants: [
            { formula: "AgNO₃", coeff: 1, molarMass: 169.87 },
            { formula: "NaCl", coeff: 1, molarMass: 58.44 }
        ],
        products: [
            { formula: "AgCl", coeff: 1, molarMass: 143.32 },
            { formula: "NaNO₃", coeff: 1, molarMass: 84.99 }
        ]
    },
    {
        name: "Calcium Carbonate Decomposition",
        equation: "CaCO₃ → CaO + CO₂",
        reactants: [
            { formula: "CaCO₃", coeff: 1, molarMass: 100.09 }
        ],
        products: [
            { formula: "CaO", coeff: 1, molarMass: 56.08 },
            { formula: "CO₂", coeff: 1, molarMass: 44.01 }
        ]
    },
    {
        name: "Ammonia + Oxygen (Ostwald Process)",
        equation: "4NH₃ + 5O₂ → 4NO + 6H₂O",
        reactants: [
            { formula: "NH₃", coeff: 4, molarMass: 17.031 },
            { formula: "O₂", coeff: 5, molarMass: 32.00 }
        ],
        products: [
            { formula: "NO", coeff: 4, molarMass: 30.01 },
            { formula: "H₂O", coeff: 6, molarMass: 18.015 }
        ]
    }
];

function randBetween(min, max, decimals = 1) {
    const val = Math.random() * (max - min) + min;
    return parseFloat(val.toFixed(decimals));
}

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generate a problem at the given difficulty level.
 * "intermediate" — gives grams, asks for LR + theoretical yield in grams
 * "expert" — grams, LR, theoretical yield, excess leftover, percent yield
 */
function generateProblem(level) {
    // Pick a template with 2 reactants (skip single-reactant decompositions for LR problems)
    let tmpl;
    do {
        tmpl = pickRandom(REACTION_TEMPLATES);
    } while (tmpl.reactants.length < 2);

    const r1 = tmpl.reactants[0];
    const r2 = tmpl.reactants[1];
    const prod = tmpl.products[0]; // primary product

    // Generate amounts — in moles first, then convert to grams for intermediate+
    let r1Mol, r2Mol;
    const useGrams = (level !== "beginner");

    if (level === "beginner") {
        r1Mol = randBetween(1, 10, 1);
        r2Mol = randBetween(1, 10, 1);
    } else {
        // Generate gram amounts that give reasonable mole values
        const r1Grams = randBetween(2, 50, 1);
        const r2Grams = randBetween(2, 50, 1);
        r1Mol = r1Grams / r1.molarMass;
        r2Mol = r2Grams / r2.molarMass;

        // Store gram values
        r1._grams = r1Grams;
        r2._grams = r2Grams;
    }

    // Calculate which is limiting
    const r1ProdMol = r1Mol * (prod.coeff / r1.coeff);
    const r2ProdMol = r2Mol * (prod.coeff / r2.coeff);
    const lrIndex = r1ProdMol <= r2ProdMol ? 0 : 1;
    const lr = lrIndex === 0 ? r1 : r2;
    const excess = lrIndex === 0 ? r2 : r1;
    const lrMol = lrIndex === 0 ? r1Mol : r2Mol;
    const excessMol = lrIndex === 0 ? r2Mol : r1Mol;
    const theoreticalMol = Math.min(r1ProdMol, r2ProdMol);
    const theoreticalGrams = theoreticalMol * prod.molarMass;

    // Excess used
    const excessUsedMol = lrMol * (excess.coeff / lr.coeff);
    const excessLeftMol = excessMol - excessUsedMol;
    const excessLeftGrams = excessLeftMol * excess.molarMass;

    // Percent yield
    const pctYield = randBetween(60, 95, 0);
    const actualGrams = (pctYield / 100) * theoreticalGrams;

    // Build steps
    const steps = [];
    const parts = [];

    if (useGrams) {
        // Part 0: Convert grams to moles
        const convSteps = [];
        convSteps.push({
            type: "calc",
            title: `Convert ${r1.formula} grams → moles`,
            instruction: `moles = grams ÷ molar mass. ${r1.formula} molar mass = ${r1.molarMass} g/mol.`,
            math: `${r1._grams} g ÷ ${r1.molarMass} g/mol = ?`,
            answer: parseFloat(r1Mol.toFixed(4)),
            tolerance: r1Mol * 0.05,
            unit: `mol ${r1.formula}`,
            hint: `${r1._grams} ÷ ${r1.molarMass} ≈ ${r1Mol.toFixed(4)}`
        });
        convSteps.push({
            type: "calc",
            title: `Convert ${r2.formula} grams → moles`,
            instruction: `moles = grams ÷ molar mass. ${r2.formula} molar mass = ${r2.molarMass} g/mol.`,
            math: `${r2._grams} g ÷ ${r2.molarMass} g/mol = ?`,
            answer: parseFloat(r2Mol.toFixed(4)),
            tolerance: r2Mol * 0.05,
            unit: `mol ${r2.formula}`,
            hint: `${r2._grams} ÷ ${r2.molarMass} ≈ ${r2Mol.toFixed(4)}`
        });
        parts.push({ label: "Step 0 — Convert grams to moles", steps: convSteps });
    }

    // Part 1: Find limiting reactant
    const lrSteps = [];
    lrSteps.push({
        type: "calc",
        title: `${r1.formula} → mol ${prod.formula}`,
        instruction: `Ratio: ${r1.coeff} mol ${r1.formula} → ${prod.coeff} mol ${prod.formula}.`,
        math: `${r1Mol.toFixed(4)} mol × (${prod.coeff} / ${r1.coeff}) = ?`,
        answer: parseFloat(r1ProdMol.toFixed(4)),
        tolerance: r1ProdMol * 0.05,
        unit: `mol ${prod.formula}`,
        hint: `${r1Mol.toFixed(4)} × ${prod.coeff} ÷ ${r1.coeff} ≈ ${r1ProdMol.toFixed(4)}`
    });
    lrSteps.push({
        type: "calc",
        title: `${r2.formula} → mol ${prod.formula}`,
        instruction: `Ratio: ${r2.coeff} mol ${r2.formula} → ${prod.coeff} mol ${prod.formula}.`,
        math: `${r2Mol.toFixed(4)} mol × (${prod.coeff} / ${r2.coeff}) = ?`,
        answer: parseFloat(r2ProdMol.toFixed(4)),
        tolerance: r2ProdMol * 0.05,
        unit: `mol ${prod.formula}`,
        hint: `${r2Mol.toFixed(4)} × ${prod.coeff} ÷ ${r2.coeff} ≈ ${r2ProdMol.toFixed(4)}`
    });
    lrSteps.push({
        type: "choose",
        title: "Limiting Reactant",
        instruction: "Which reactant produced FEWER moles of product?",
        options: [r1.formula, r2.formula],
        answer: lr.formula,
        hint: `${Math.min(r1ProdMol, r2ProdMol).toFixed(3)} < ${Math.max(r1ProdMol, r2ProdMol).toFixed(3)}`
    });
    parts.push({ label: "Find the Limiting Reactant", steps: lrSteps });

    // Part 2: Theoretical yield
    const tySteps = [];
    if (useGrams) {
        tySteps.push({
            type: "calc",
            title: `Theoretical yield in grams`,
            instruction: `Multiply theoretical moles of ${prod.formula} by its molar mass (${prod.molarMass} g/mol).`,
            math: `${theoreticalMol.toFixed(4)} mol × ${prod.molarMass} g/mol = ?`,
            answer: parseFloat(theoreticalGrams.toFixed(2)),
            tolerance: theoreticalGrams * 0.05,
            unit: `g ${prod.formula}`,
            hint: `${theoreticalMol.toFixed(4)} × ${prod.molarMass} ≈ ${theoreticalGrams.toFixed(2)} g`
        });
    } else {
        tySteps.push({
            type: "calc",
            title: `Theoretical yield (moles)`,
            instruction: `Use the smaller moles of ${prod.formula} from above.`,
            math: `Theoretical yield = ?`,
            answer: parseFloat(theoreticalMol.toFixed(3)),
            tolerance: theoreticalMol * 0.05,
            unit: `mol ${prod.formula}`,
            hint: `The smaller value was ${theoreticalMol.toFixed(3)}`
        });
    }
    parts.push({ label: `Theoretical Yield of ${prod.formula}`, steps: tySteps });

    // Expert: excess leftover + percent yield
    if (level === "expert") {
        // Excess leftover
        const exSteps = [];
        exSteps.push({
            type: "calc",
            title: `Moles of ${excess.formula} used`,
            instruction: `Start with LR moles. Ratio: ${lr.coeff} mol ${lr.formula} : ${excess.coeff} mol ${excess.formula}.`,
            math: `${lrMol.toFixed(4)} mol × (${excess.coeff} / ${lr.coeff}) = ?`,
            answer: parseFloat(excessUsedMol.toFixed(4)),
            tolerance: excessUsedMol * 0.05,
            unit: `mol ${excess.formula} used`,
            hint: `${lrMol.toFixed(4)} × ${excess.coeff} ÷ ${lr.coeff} ≈ ${excessUsedMol.toFixed(4)}`
        });
        exSteps.push({
            type: "calc",
            title: `Grams of ${excess.formula} left over`,
            instruction: `(Moles available − Moles used) × molar mass.`,
            math: `(${excessMol.toFixed(4)} − ${excessUsedMol.toFixed(4)}) × ${excess.molarMass} = ?`,
            answer: parseFloat(excessLeftGrams.toFixed(2)),
            tolerance: Math.max(excessLeftGrams * 0.08, 0.1),
            unit: `g ${excess.formula}`,
            hint: `${excessLeftMol.toFixed(4)} × ${excess.molarMass} ≈ ${excessLeftGrams.toFixed(2)} g`
        });
        parts.push({ label: `Excess ${excess.formula} Left Over`, steps: exSteps });

        // Percent yield
        const pySteps = [];
        pySteps.push({
            type: "calc",
            title: `Actual yield at ${pctYield}% yield`,
            instruction: `Actual = (${pctYield} / 100) × Theoretical Yield`,
            math: `${(pctYield/100).toFixed(2)} × ${theoreticalGrams.toFixed(2)} g = ?`,
            answer: parseFloat(actualGrams.toFixed(2)),
            tolerance: actualGrams * 0.05,
            unit: `g ${prod.formula}`,
            hint: `${(pctYield/100).toFixed(2)} × ${theoreticalGrams.toFixed(2)} ≈ ${actualGrams.toFixed(2)} g`
        });
        parts.push({ label: `Percent Yield (${pctYield}%)`, steps: pySteps });
    }

    // Build the problem object
    const givenArr = useGrams
        ? [
            { formula: r1.formula, amount: r1._grams, unit: "g" },
            { formula: r2.formula, amount: r2._grams, unit: "g" }
          ]
        : [
            { formula: r1.formula, amount: parseFloat(r1Mol.toFixed(1)), unit: "mol" },
            { formula: r2.formula, amount: parseFloat(r2Mol.toFixed(1)), unit: "mol" }
          ];

    return {
        id: `GEN-${Date.now()}`,
        title: tmpl.name,
        equation: tmpl.equation,
        given: givenArr,
        product: prod.formula,
        level: level,
        parts: parts,
        generated: true
    };
}
