/**
 * Seed problems from the study guide PDF (P1–P4).
 * Each problem defines the equation, given amounts, and the step-by-step
 * solution with expected answers and hints.
 *
 * Step types:
 *   "calc"   — user enters a numeric answer
 *   "choose" — user picks from options (e.g. which is the LR)
 */

const SEED_PROBLEMS = [
    // ================================================================
    // P1 — Calcium Hydroxide + Hydrochloric Acid
    // ================================================================
    {
        id: "P1",
        title: "Calcium Hydroxide + Hydrochloric Acid",
        equation: "Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O",
        given: [
            { formula: "Ca(OH)₂", amount: 0.05, unit: "mol" },
            { formula: "HCl", amount: 0.080, unit: "mol" }
        ],
        product: "H₂O",
        level: "beginner",
        parts: [
            {
                label: "Part a — How many grams of H₂O will form?",
                steps: [
                    {
                        type: "calc",
                        title: "Check Reactant 1: Ca(OH)₂",
                        instruction: "From the equation: 1 mol Ca(OH)₂ produces 2 mol H₂O. Multiply given moles by the mole ratio.",
                        math: "0.05 mol Ca(OH)₂ × (2 mol H₂O / 1 mol Ca(OH)₂) = ?",
                        answer: 0.10,
                        tolerance: 0.005,
                        unit: "mol H₂O",
                        hint: "Multiply 0.05 × 2 ÷ 1 = 0.10"
                    },
                    {
                        type: "calc",
                        title: "Check Reactant 2: HCl",
                        instruction: "From the equation: 2 mol HCl produces 2 mol H₂O. Multiply given moles by the mole ratio.",
                        math: "0.080 mol HCl × (2 mol H₂O / 2 mol HCl) = ?",
                        answer: 0.080,
                        tolerance: 0.005,
                        unit: "mol H₂O",
                        hint: "Multiply 0.080 × 2 ÷ 2 = 0.080"
                    },
                    {
                        type: "choose",
                        title: "Identify the Limiting Reactant",
                        instruction: "Compare your two results. Which reactant produced FEWER moles of H₂O? That's the limiting reactant.",
                        options: ["Ca(OH)₂", "HCl"],
                        answer: "HCl",
                        hint: "0.080 < 0.10, so HCl gives less product."
                    },
                    {
                        type: "calc",
                        title: "Theoretical Yield (moles)",
                        instruction: "The theoretical yield is the SMALLER moles of H₂O from above.",
                        math: "Theoretical yield = smaller value = ?",
                        answer: 0.080,
                        tolerance: 0.005,
                        unit: "mol H₂O",
                        hint: "The smaller value was 0.080 mol H₂O (from HCl)."
                    },
                    {
                        type: "calc",
                        title: "Convert to Grams",
                        instruction: "Molar mass of H₂O = (2×1) + 16 = 18 g/mol. Multiply moles × molar mass.",
                        math: "0.080 mol H₂O × 18 g/mol = ?",
                        answer: 1.44,
                        tolerance: 0.02,
                        unit: "g H₂O",
                        hint: "0.080 × 18 = 1.44 g"
                    }
                ]
            },
            {
                label: "Part b — What is the limiting reactant?",
                steps: [
                    {
                        type: "choose",
                        title: "Limiting Reactant",
                        instruction: "You already found this in Part a. Which reactant produced the smaller number of moles of H₂O?",
                        options: ["Ca(OH)₂", "HCl"],
                        answer: "HCl",
                        hint: "HCl produced only 0.080 mol H₂O vs 0.10 from Ca(OH)₂."
                    }
                ]
            }
        ]
    },

    // ================================================================
    // P2 — Nitrogen + Hydrogen → Ammonia (Haber Process)
    // ================================================================
    {
        id: "P2",
        title: "Nitrogen + Hydrogen → Ammonia (Haber Process)",
        equation: "N₂ + 3H₂ → 2NH₃",
        given: [
            { formula: "N₂", amount: 6.0, unit: "mol" },
            { formula: "H₂", amount: 12.0, unit: "mol" }
        ],
        product: "NH₃",
        level: "beginner",
        parts: [
            {
                label: "Part a — Which chemical is in excess? How many MORE moles does it have?",
                steps: [
                    {
                        type: "calc",
                        title: "Path A — N₂ produces how much NH₃?",
                        instruction: "From the equation: 1 mol N₂ → 2 mol NH₃.",
                        math: "6.0 mol N₂ × (2 mol NH₃ / 1 mol N₂) = ?",
                        answer: 12.0,
                        tolerance: 0.1,
                        unit: "mol NH₃",
                        hint: "6.0 × 2 ÷ 1 = 12.0"
                    },
                    {
                        type: "calc",
                        title: "Path B — H₂ produces how much NH₃?",
                        instruction: "From the equation: 3 mol H₂ → 2 mol NH₃.",
                        math: "12.0 mol H₂ × (2 mol NH₃ / 3 mol H₂) = ?",
                        answer: 8.0,
                        tolerance: 0.1,
                        unit: "mol NH₃",
                        hint: "12.0 × 2 ÷ 3 = 8.0"
                    },
                    {
                        type: "choose",
                        title: "Identify the Limiting Reactant",
                        instruction: "Which reactant produced FEWER moles of NH₃?",
                        options: ["N₂", "H₂"],
                        answer: "H₂",
                        hint: "8.0 < 12.0, so H₂ is limiting."
                    },
                    {
                        type: "choose",
                        title: "Which is the EXCESS reactant?",
                        instruction: "The other reactant — the one NOT limiting — is in excess.",
                        options: ["N₂", "H₂"],
                        answer: "N₂",
                        hint: "H₂ is limiting, so N₂ is in excess."
                    },
                    {
                        type: "calc",
                        title: "How many moles of H₂ were USED?",
                        instruction: "Start with the limiting reactant concept — but here we need to find how much of the excess (N₂) was used. Use the ratio N₂:H₂ = 1:3. Actually, H₂ is limiting so ALL 12.0 mol H₂ are used. We need moles of N₂ used: moles H₂ × (1 mol N₂ / 3 mol H₂).",
                        math: "12.0 mol H₂ × (1 mol N₂ / 3 mol H₂) = ?",
                        answer: 4.0,
                        tolerance: 0.1,
                        unit: "mol N₂ used",
                        hint: "12.0 × 1 ÷ 3 = 4.0 mol N₂ used"
                    },
                    {
                        type: "calc",
                        title: "Moles of N₂ left over (excess)",
                        instruction: "Subtract moles used from moles available.",
                        math: "6.0 mol N₂ − 4.0 mol N₂ used = ?",
                        answer: 2.0,
                        tolerance: 0.1,
                        unit: "mol N₂ excess",
                        hint: "6.0 − 4.0 = 2.0"
                    }
                ]
            },
            {
                label: "Part b — How many moles of NH₃ will be produced?",
                steps: [
                    {
                        type: "calc",
                        title: "Theoretical yield of NH₃",
                        instruction: "Use ONLY the limiting reactant (H₂). Ratio: 3 mol H₂ → 2 mol NH₃.",
                        math: "12.0 mol H₂ × (2 mol NH₃ / 3 mol H₂) = ?",
                        answer: 8.0,
                        tolerance: 0.1,
                        unit: "mol NH₃",
                        hint: "12.0 × 2 ÷ 3 = 8.0"
                    }
                ]
            },
            {
                label: "Part c — If percent yield is 80%, how many moles of NH₃ are actually produced?",
                steps: [
                    {
                        type: "calc",
                        title: "Apply Percent Yield",
                        instruction: "Actual Yield = (Percent Yield / 100) × Theoretical Yield",
                        math: "(80 / 100) × 8.0 = ?",
                        answer: 6.4,
                        tolerance: 0.1,
                        unit: "mol NH₃",
                        hint: "0.80 × 8.0 = 6.4"
                    }
                ]
            }
        ]
    },

    // ================================================================
    // P3 — Ethane Combustion
    // ================================================================
    {
        id: "P3",
        title: "Ethane Combustion",
        equation: "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O",
        given: [
            { formula: "C₂H₆", amount: 2.0, unit: "mol" },
            { formula: "O₂", amount: 10.0, unit: "mol" }
        ],
        product: "CO₂",
        level: "beginner",
        parts: [
            {
                label: "Find the Limiting Reactant first (needed for all parts)",
                steps: [
                    {
                        type: "calc",
                        title: "C₂H₆ → how many mol CO₂?",
                        instruction: "Ratio: 2 mol C₂H₆ → 4 mol CO₂.",
                        math: "2.0 mol C₂H₆ × (4 mol CO₂ / 2 mol C₂H₆) = ?",
                        answer: 4.0,
                        tolerance: 0.1,
                        unit: "mol CO₂",
                        hint: "2.0 × 4 ÷ 2 = 4.0"
                    },
                    {
                        type: "calc",
                        title: "O₂ → how many mol CO₂?",
                        instruction: "Ratio: 7 mol O₂ → 4 mol CO₂.",
                        math: "10.0 mol O₂ × (4 mol CO₂ / 7 mol O₂) = ?",
                        answer: 5.714,
                        tolerance: 0.05,
                        unit: "mol CO₂",
                        hint: "10.0 × 4 ÷ 7 ≈ 5.71"
                    },
                    {
                        type: "choose",
                        title: "Limiting Reactant",
                        instruction: "Which gives FEWER moles of CO₂?",
                        options: ["C₂H₆", "O₂"],
                        answer: "C₂H₆",
                        hint: "4.0 < 5.71, so C₂H₆ is limiting."
                    }
                ]
            },
            {
                label: "Part a — How many moles of CO₂ are formed?",
                steps: [
                    {
                        type: "calc",
                        title: "Theoretical yield of CO₂",
                        instruction: "This is the SMALLER value from above.",
                        math: "Theoretical yield = ?",
                        answer: 4.0,
                        tolerance: 0.1,
                        unit: "mol CO₂",
                        hint: "The smaller value was 4.0 mol CO₂."
                    }
                ]
            },
            {
                label: "Part b — How many moles of H₂O are formed?",
                steps: [
                    {
                        type: "calc",
                        title: "Use LR to find H₂O",
                        instruction: "Limiting reactant is C₂H₆. Ratio: 2 mol C₂H₆ → 6 mol H₂O.",
                        math: "2.0 mol C₂H₆ × (6 mol H₂O / 2 mol C₂H₆) = ?",
                        answer: 6.0,
                        tolerance: 0.1,
                        unit: "mol H₂O",
                        hint: "2.0 × 6 ÷ 2 = 6.0"
                    }
                ]
            },
            {
                label: "Part c — What is the limiting reactant?",
                steps: [
                    {
                        type: "choose",
                        title: "State the Limiting Reactant",
                        instruction: "Which reactant produces fewer moles of product?",
                        options: ["C₂H₆", "O₂"],
                        answer: "C₂H₆",
                        hint: "C₂H₆ produced only 4.0 mol CO₂ vs 5.71 from O₂."
                    }
                ]
            },
            {
                label: "Part d — If percent yield is 74%, actual yield of CO₂?",
                steps: [
                    {
                        type: "calc",
                        title: "Apply Percent Yield",
                        instruction: "Actual Yield = (74 / 100) × Theoretical Yield",
                        math: "0.74 × 4.0 = ?",
                        answer: 2.96,
                        tolerance: 0.05,
                        unit: "mol CO₂",
                        hint: "0.74 × 4.0 = 2.96"
                    }
                ]
            }
        ]
    },

    // ================================================================
    // P4 — Antimony + Iodine → Antimony Triiodide (GRAMS given)
    // ================================================================
    {
        id: "P4",
        title: "Antimony + Iodine → Antimony Triiodide",
        equation: "2Sb + 3I₂ → 2SbI₃",
        given: [
            { formula: "Sb", amount: 1.2, unit: "g" },
            { formula: "I₂", amount: 2.40, unit: "g" }
        ],
        product: "SbI₃",
        level: "beginner",
        molarMasses: { "Sb": 121.76, "I₂": 253.80, "SbI₃": 502.46 },
        parts: [
            {
                label: "Step 0 — Calculate Molar Masses",
                steps: [
                    {
                        type: "calc",
                        title: "Molar mass of I₂",
                        instruction: "I = 126.90 g/mol. I₂ = 2 × 126.90",
                        math: "2 × 126.90 = ?",
                        answer: 253.80,
                        tolerance: 0.1,
                        unit: "g/mol",
                        hint: "2 × 126.90 = 253.80"
                    },
                    {
                        type: "calc",
                        title: "Molar mass of SbI₃",
                        instruction: "Sb = 121.76, I = 126.90. SbI₃ = 121.76 + (3 × 126.90)",
                        math: "121.76 + (3 × 126.90) = ?",
                        answer: 502.46,
                        tolerance: 0.1,
                        unit: "g/mol",
                        hint: "121.76 + 380.70 = 502.46"
                    }
                ]
            },
            {
                label: "Part a — How many grams of SbI₃ are formed?",
                steps: [
                    {
                        type: "calc",
                        title: "Convert Sb grams → moles",
                        instruction: "moles = grams ÷ molar mass. Sb molar mass = 121.76 g/mol.",
                        math: "1.2 g ÷ 121.76 g/mol = ?",
                        answer: 0.00986,
                        tolerance: 0.0005,
                        unit: "mol Sb",
                        hint: "1.2 ÷ 121.76 ≈ 0.00986"
                    },
                    {
                        type: "calc",
                        title: "Convert I₂ grams → moles",
                        instruction: "moles = grams ÷ molar mass. I₂ molar mass = 253.80 g/mol.",
                        math: "2.40 g ÷ 253.80 g/mol = ?",
                        answer: 0.00946,
                        tolerance: 0.0005,
                        unit: "mol I₂",
                        hint: "2.40 ÷ 253.80 ≈ 0.00946"
                    },
                    {
                        type: "calc",
                        title: "Path A — Sb → SbI₃",
                        instruction: "Ratio: 2 mol Sb → 2 mol SbI₃ (i.e. 1:1).",
                        math: "0.00986 mol Sb × (2 mol SbI₃ / 2 mol Sb) = ?",
                        answer: 0.00986,
                        tolerance: 0.0005,
                        unit: "mol SbI₃",
                        hint: "0.00986 × 1 = 0.00986"
                    },
                    {
                        type: "calc",
                        title: "Path B — I₂ → SbI₃",
                        instruction: "Ratio: 3 mol I₂ → 2 mol SbI₃.",
                        math: "0.00946 mol I₂ × (2 mol SbI₃ / 3 mol I₂) = ?",
                        answer: 0.00630,
                        tolerance: 0.0005,
                        unit: "mol SbI₃",
                        hint: "0.00946 × 2 ÷ 3 ≈ 0.00630"
                    },
                    {
                        type: "choose",
                        title: "Limiting Reactant",
                        instruction: "Which path gave FEWER moles of SbI₃?",
                        options: ["Sb", "I₂"],
                        answer: "I₂",
                        hint: "0.00630 < 0.00986, so I₂ is limiting."
                    },
                    {
                        type: "calc",
                        title: "Convert to grams of SbI₃",
                        instruction: "Multiply the smaller moles of SbI₃ by its molar mass (502.46 g/mol).",
                        math: "0.00630 mol × 502.46 g/mol = ?",
                        answer: 3.17,
                        tolerance: 0.1,
                        unit: "g SbI₃",
                        hint: "0.00630 × 502.46 ≈ 3.17 g"
                    }
                ]
            },
            {
                label: "Part b — What is the limiting reactant?",
                steps: [
                    {
                        type: "choose",
                        title: "Limiting Reactant",
                        instruction: "Which reactant produced fewer moles of SbI₃?",
                        options: ["Sb", "I₂"],
                        answer: "I₂",
                        hint: "I₂ produced only 0.00630 mol SbI₃."
                    }
                ]
            },
            {
                label: "Part c — How many grams of the EXCESS reactant are left over?",
                steps: [
                    {
                        type: "choose",
                        title: "Identify the excess reactant",
                        instruction: "Which reactant is NOT the limiting reactant?",
                        options: ["Sb", "I₂"],
                        answer: "Sb",
                        hint: "I₂ is limiting, so Sb is in excess."
                    },
                    {
                        type: "calc",
                        title: "Moles of Sb USED",
                        instruction: "Start with limiting reactant moles of I₂. Ratio: 3 mol I₂ : 2 mol Sb.",
                        math: "0.00946 mol I₂ × (2 mol Sb / 3 mol I₂) = ?",
                        answer: 0.00630,
                        tolerance: 0.0005,
                        unit: "mol Sb used",
                        hint: "0.00946 × 2 ÷ 3 ≈ 0.00630"
                    },
                    {
                        type: "calc",
                        title: "Moles of Sb left over",
                        instruction: "Subtract moles used from moles available.",
                        math: "0.00986 − 0.00630 = ?",
                        answer: 0.00356,
                        tolerance: 0.0005,
                        unit: "mol Sb leftover",
                        hint: "0.00986 − 0.00630 ≈ 0.00356"
                    },
                    {
                        type: "calc",
                        title: "Convert leftover to grams",
                        instruction: "Multiply leftover moles by molar mass of Sb (121.76 g/mol).",
                        math: "0.00356 mol × 121.76 g/mol = ?",
                        answer: 0.433,
                        tolerance: 0.05,
                        unit: "g Sb left over",
                        hint: "0.00356 × 121.76 ≈ 0.43 g"
                    }
                ]
            }
        ]
    }
];
