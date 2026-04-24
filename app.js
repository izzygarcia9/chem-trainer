/**
 * ChemStep — Main Application Logic
 * Handles navigation, step-by-step problem solving, progress tracking.
 */

// ===== State =====
let state = {
    streak: 0,
    solved: 0,
    level: "beginner",
    beginnerIndex: 0,    // which seed problem we're on
    intermediateCount: 0,
    expertCount: 0,
    currentProblem: null,
    currentPartIndex: 0,
    currentStepIndex: 0,
    attempts: 0,         // attempts on current step
    mistakesThisProblem: 0
};

const BEGINNER_TOTAL = SEED_PROBLEMS.length;  // 4
const INTERMEDIATE_TOTAL = 10;
const EXPERT_TOTAL = 20;

// Load saved progress
function loadState() {
    try {
        const saved = localStorage.getItem("chemstep_state");
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.assign(state, parsed);
        }
    } catch (e) { /* ignore */ }
}

function saveState() {
    try {
        // Don't persist currentProblem (generated problems are ephemeral)
        const toSave = { ...state, currentProblem: null };
        localStorage.setItem("chemstep_state", JSON.stringify(toSave));
    } catch (e) { /* ignore */ }
}

// ===== Navigation =====
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function goHome() {
    showScreen("screen-home");
    updateHomeUI();
}

function toggleVocab() {
    document.getElementById("vocab-panel").classList.toggle("hidden");
}

// ===== Home UI Updates =====
function updateHomeUI() {
    document.getElementById("stat-streak").textContent = `🔥 ${state.streak}`;
    document.getElementById("stat-solved").textContent = `✅ ${state.solved}`;

    let levelName = "Beginner";
    if (state.beginnerIndex >= BEGINNER_TOTAL) levelName = "Intermediate";
    if (state.intermediateCount >= INTERMEDIATE_TOTAL) levelName = "Expert";
    document.getElementById("stat-level").textContent = `📊 ${levelName}`;

    // Progress bars
    updateProgress("beginner", state.beginnerIndex, BEGINNER_TOTAL);
    updateProgress("intermediate", state.intermediateCount, INTERMEDIATE_TOTAL);
    updateProgress("expert", state.expertCount, EXPERT_TOTAL);

    // Lock levels
    const intCard = document.getElementById("level-intermediate");
    const expCard = document.getElementById("level-expert");
    if (state.beginnerIndex < BEGINNER_TOTAL) {
        intCard.classList.add("locked");
        expCard.classList.add("locked");
    } else {
        intCard.classList.remove("locked");
        if (state.intermediateCount < INTERMEDIATE_TOTAL) {
            expCard.classList.add("locked");
        } else {
            expCard.classList.remove("locked");
        }
    }
}

function updateProgress(level, current, total) {
    const el = document.getElementById(`prog-${level}`);
    if (!el) return;
    const pct = Math.min((current / total) * 100, 100);
    el.querySelector(".progress-fill").style.width = pct + "%";
    el.querySelector("span").textContent = `${Math.min(current, total)} / ${total} completed`;
}

// ===== Start a Level =====
function startLevel(level) {
    state.level = level;

    if (level === "beginner") {
        if (state.beginnerIndex >= BEGINNER_TOTAL) {
            // All done — restart or let them redo
            state.beginnerIndex = 0;
        }
        state.currentProblem = SEED_PROBLEMS[state.beginnerIndex];
    } else if (level === "intermediate") {
        state.currentProblem = generateProblem("intermediate");
    } else {
        state.currentProblem = generateProblem("expert");
    }

    state.currentPartIndex = 0;
    state.currentStepIndex = 0;
    state.attempts = 0;
    state.mistakesThisProblem = 0;

    renderProblem();
    showScreen("screen-problem");
}

// ===== Render Problem =====
function renderProblem() {
    const p = state.currentProblem;
    document.getElementById("problem-label").textContent = p.id;
    document.getElementById("problem-title").textContent = p.title;
    document.getElementById("problem-equation").textContent = p.equation;
    document.getElementById("problem-level-badge").textContent =
        p.level.charAt(0).toUpperCase() + p.level.slice(1);

    // Given values
    const givenBox = document.getElementById("problem-given");
    givenBox.innerHTML = p.given.map(g =>
        `<span>${g.amount} ${g.unit} ${g.formula}</span>`
    ).join("");

    // Hide completion
    document.getElementById("problem-complete").classList.add("hidden");

    // Render all steps
    renderAllSteps();
}

function renderAllSteps() {
    const container = document.getElementById("steps-container");
    container.innerHTML = "";

    const p = state.currentProblem;
    let globalStepNum = 0;

    p.parts.forEach((part, pi) => {
        // Part label
        const partLabel = document.createElement("h3");
        partLabel.className = "part-label";
        partLabel.style.cssText = "color: var(--accent-light); margin: 1.2rem 0 0.5rem; font-size: 1rem;";
        partLabel.textContent = part.label;
        container.appendChild(partLabel);

        part.steps.forEach((step, si) => {
            const isActive = (pi < state.currentPartIndex) ||
                             (pi === state.currentPartIndex && si <= state.currentStepIndex);
            const isCompleted = (pi < state.currentPartIndex) ||
                                (pi === state.currentPartIndex && si < state.currentStepIndex);

            const card = document.createElement("div");
            card.className = `step-card ${isActive ? "" : "locked"} ${isCompleted ? "correct" : ""}`;
            card.id = `step-${pi}-${si}`;
            globalStepNum++;

            let inputHTML = "";
            if (step.type === "calc") {
                inputHTML = `
                    <div class="step-input-row">
                        <label>Your answer:</label>
                        <input type="text" class="step-input" id="input-${pi}-${si}"
                               ${isCompleted ? "disabled" : ""}
                               value="${isCompleted ? step.answer : ""}"
                               onkeydown="if(event.key==='Enter')checkStep(${pi},${si})">
                        <span class="step-input-unit">${step.unit}</span>
                        <button class="btn btn-check" onclick="checkStep(${pi},${si})"
                                ${isCompleted ? "disabled" : ""}>Check</button>
                    </div>`;
            } else if (step.type === "choose") {
                const opts = step.options.map(o =>
                    `<option value="${o}" ${isCompleted && o === step.answer ? "selected" : ""}>${o}</option>`
                ).join("");
                inputHTML = `
                    <div class="step-input-row">
                        <label>Your choice:</label>
                        <select class="step-select" id="input-${pi}-${si}" ${isCompleted ? "disabled" : ""}>
                            <option value="">— Select —</option>
                            ${opts}
                        </select>
                        <button class="btn btn-check" onclick="checkStep(${pi},${si})"
                                ${isCompleted ? "disabled" : ""}>Check</button>
                    </div>`;
            }

            const showHint = (state.level === "beginner" || state.level === "intermediate");
            // Build hint content: show the math setup + hint text
            const hintContent = [step.math, step.hint].filter(Boolean).join("<br>");

            card.innerHTML = `
                <div class="step-header">
                    <span class="step-num">${globalStepNum}</span>
                    <h4>${step.title}</h4>
                </div>
                <div class="step-instruction">${step.instruction}</div>
                ${inputHTML}
                <div class="step-feedback" id="feedback-${pi}-${si}">
                    ${isCompleted ? '<span class="correct">✓ Correct!</span>' : ""}
                </div>
                ${showHint && !isCompleted && hintContent ? `<button class="hint-btn" onclick="showHint(${pi},${si})">💡 Need a hint?</button>` : ""}
                <div id="hint-${pi}-${si}">${isCompleted && step.math ? `<div class="step-math">${step.math}</div>` : ""}</div>
            `;

            container.appendChild(card);
        });
    });

    // Auto-focus current input
    setTimeout(() => {
        const input = document.getElementById(`input-${state.currentPartIndex}-${state.currentStepIndex}`);
        if (input) input.focus();
    }, 100);
}

// ===== Check Answer =====
function checkStep(pi, si) {
    const p = state.currentProblem;
    const step = p.parts[pi].steps[si];
    const inputEl = document.getElementById(`input-${pi}-${si}`);
    const feedbackEl = document.getElementById(`feedback-${pi}-${si}`);
    const cardEl = document.getElementById(`step-${pi}-${si}`);

    if (!inputEl || !feedbackEl) return;

    let isCorrect = false;

    if (step.type === "calc") {
        const userVal = parseFloat(inputEl.value.trim());
        if (isNaN(userVal)) {
            feedbackEl.innerHTML = '<span class="incorrect">Please enter a number.</span>';
            feedbackEl.className = "step-feedback incorrect";
            return;
        }
        const tol = step.tolerance || Math.abs(step.answer * 0.05);
        isCorrect = Math.abs(userVal - step.answer) <= tol;
    } else if (step.type === "choose") {
        const userVal = inputEl.value;
        if (!userVal) {
            feedbackEl.innerHTML = '<span class="incorrect">Please select an option.</span>';
            feedbackEl.className = "step-feedback incorrect";
            return;
        }
        isCorrect = userVal === step.answer;
    }

    if (isCorrect) {
        feedbackEl.innerHTML = '<span class="correct">✓ Correct!</span>';
        feedbackEl.className = "step-feedback correct";
        cardEl.classList.add("correct");
        cardEl.classList.remove("incorrect");
        inputEl.classList.add("correct");
        inputEl.classList.remove("incorrect");
        inputEl.disabled = true;
        cardEl.querySelector(".btn-check").disabled = true;

        // Remove hint button
        const hintBtn = cardEl.querySelector(".hint-btn");
        if (hintBtn) hintBtn.remove();

        // Advance to next step
        advanceStep(pi, si);
    } else {
        state.attempts++;
        state.mistakesThisProblem++;
        inputEl.classList.add("incorrect");
        inputEl.classList.remove("correct");
        cardEl.classList.add("incorrect");

        if (state.attempts >= 3) {
            // Show the answer after 3 wrong attempts
            feedbackEl.innerHTML = `<span class="incorrect">The answer is: <strong>${step.answer}</strong> ${step.unit || ""}</span>`;
            // Auto-fill and move on after a moment
            if (step.type === "calc") {
                inputEl.value = step.answer;
            } else {
                inputEl.value = step.answer;
            }
            setTimeout(() => {
                inputEl.disabled = true;
                cardEl.querySelector(".btn-check").disabled = true;
                cardEl.classList.remove("incorrect");
                cardEl.classList.add("correct");
                advanceStep(pi, si);
            }, 1500);
        } else {
            feedbackEl.innerHTML = `<span class="incorrect">✗ Not quite. Try again. (Attempt ${state.attempts}/3)</span>`;
        }
    }
}

function advanceStep(pi, si) {
    const p = state.currentProblem;
    const part = p.parts[pi];

    state.attempts = 0;

    if (si + 1 < part.steps.length) {
        // Next step in same part
        state.currentStepIndex = si + 1;
    } else if (pi + 1 < p.parts.length) {
        // Next part
        state.currentPartIndex = pi + 1;
        state.currentStepIndex = 0;
    } else {
        // Problem complete!
        completeProblem();
        return;
    }

    saveState();
    renderAllSteps();
}

// ===== Show Hint =====
function showHint(pi, si) {
    const step = state.currentProblem.parts[pi].steps[si];
    const hintEl = document.getElementById(`hint-${pi}-${si}`);
    if (hintEl) {
        let html = "";
        if (step.math) {
            html += `<div class="step-math">${step.math}</div>`;
        }
        if (step.hint) {
            html += `<div class="hint-text">💡 ${step.hint}</div>`;
        }
        hintEl.innerHTML = html;
    }
    // Remove the hint button
    const card = document.getElementById(`step-${pi}-${si}`);
    const btn = card.querySelector(".hint-btn");
    if (btn) btn.remove();
}

// ===== Problem Complete =====
function completeProblem() {
    state.solved++;

    if (state.mistakesThisProblem === 0) {
        state.streak++;
    } else {
        state.streak = 0;
    }

    // Update level progress
    if (state.level === "beginner") {
        state.beginnerIndex++;
    } else if (state.level === "intermediate") {
        state.intermediateCount++;
    } else if (state.level === "expert") {
        state.expertCount++;
    }

    saveState();

    // Show completion card
    const completeEl = document.getElementById("problem-complete");
    const summaryEl = document.getElementById("complete-summary");

    const perfect = state.mistakesThisProblem === 0;
    summaryEl.innerHTML = `
        <p>${perfect ? "🌟 Perfect — no mistakes!" : `You made ${state.mistakesThisProblem} mistake(s). Keep practicing!`}</p>
        <p>Streak: 🔥 ${state.streak} &nbsp;|&nbsp; Total solved: ✅ ${state.solved}</p>
    `;
    completeEl.classList.remove("hidden");

    // Scroll to it
    completeEl.scrollIntoView({ behavior: "smooth" });
}

function nextProblem() {
    if (state.level === "beginner") {
        if (state.beginnerIndex >= BEGINNER_TOTAL) {
            // Beginner complete — go home to unlock intermediate
            goHome();
            return;
        }
        state.currentProblem = SEED_PROBLEMS[state.beginnerIndex];
    } else if (state.level === "intermediate") {
        if (state.intermediateCount >= INTERMEDIATE_TOTAL) {
            goHome();
            return;
        }
        state.currentProblem = generateProblem("intermediate");
    } else {
        if (state.expertCount >= EXPERT_TOTAL) {
            goHome();
            return;
        }
        state.currentProblem = generateProblem("expert");
    }

    state.currentPartIndex = 0;
    state.currentStepIndex = 0;
    state.attempts = 0;
    state.mistakesThisProblem = 0;

    renderProblem();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== Init =====
loadState();
updateHomeUI();
