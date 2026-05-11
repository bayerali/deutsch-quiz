// ============================================================
// Deutsch B2 Quiz — App Logic
// ============================================================

const state = {
  current: 0,
  answers: new Array(QUESTIONS.length).fill(null), // null = skipped, number = chosen index
  locked: false
};

// DOM
const $ = (id) => document.getElementById(id);
const startScreen = $("start-screen");
const quizScreen = $("quiz-screen");
const resultsScreen = $("results-screen");
const reviewScreen = $("review-screen");

// ========== Navigation ==========
function showScreen(id) {
  [startScreen, quizScreen, resultsScreen, reviewScreen].forEach((s) =>
    s.classList.remove("active")
  );
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ========== Start ==========
$("start-btn").addEventListener("click", () => {
  state.current = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  $("q-total").textContent = QUESTIONS.length;
  renderQuestion();
  showScreen("quiz-screen");
});

// ========== Render question ==========
function renderQuestion() {
  const idx = state.current;
  const q = QUESTIONS[idx];
  state.locked = false;

  $("q-current").textContent = idx + 1;
  $("q-category").textContent = q.category;
  $("q-topic").textContent = q.topic;
  $("q-question").textContent = q.question;

  // Reading text (for Leseverstehen)
  const reading = $("q-reading");
  if (q.text) {
    reading.textContent = q.text;
    reading.hidden = false;
  } else {
    reading.hidden = true;
  }

  // Progress bar
  const pct = (idx / QUESTIONS.length) * 100;
  $("progress-fill").style.width = pct + "%";

  // Options
  const optionsEl = $("options");
  optionsEl.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => selectOption(i, btn));
    optionsEl.appendChild(btn);
  });

  // Reset feedback & buttons
  $("feedback").hidden = true;
  $("feedback").className = "feedback";
  $("next-btn").disabled = true;
  $("next-btn").textContent =
    idx === QUESTIONS.length - 1 ? "Auswertung →" : "Weiter →";
  $("skip-btn").style.display = "inline-block";
}

// ========== Option click ==========
function selectOption(choice, btnEl) {
  if (state.locked) return;
  state.locked = true;
  const q = QUESTIONS[state.current];
  state.answers[state.current] = choice;

  // Mark all options: correct green, chosen-if-wrong red
  const allOptions = document.querySelectorAll(".option");
  allOptions.forEach((opt, i) => {
    opt.disabled = true;
    if (i === q.answer) opt.classList.add("correct");
    else if (i === choice) opt.classList.add("incorrect");
  });

  // Feedback box
  const isRight = choice === q.answer;
  const fb = $("feedback");
  fb.hidden = false;
  fb.className = "feedback " + (isRight ? "correct" : "incorrect");
  $("feedback-icon").textContent = isRight ? "✓" : "✕";
  $("feedback-title").textContent = isRight ? "Richtig" : "Nicht ganz";
  $("feedback-text").textContent = q.explanation;

  $("next-btn").disabled = false;
  $("skip-btn").style.display = "none";
}

// ========== Skip ==========
$("skip-btn").addEventListener("click", () => {
  state.answers[state.current] = null;
  advance();
});

// ========== Next ==========
$("next-btn").addEventListener("click", advance);

function advance() {
  if (state.current < QUESTIONS.length - 1) {
    state.current++;
    renderQuestion();
  } else {
    showResults();
  }
}

// ========== Results ==========
function showResults() {
  // Compute score
  let correct = 0;
  const perCat = { Grammatik: { c: 0, t: 0 }, Wortschatz: { c: 0, t: 0 }, Leseverstehen: { c: 0, t: 0 } };
  QUESTIONS.forEach((q, i) => {
    perCat[q.category].t++;
    if (state.answers[i] === q.answer) {
      correct++;
      perCat[q.category].c++;
    }
  });

  const total = QUESTIONS.length;
  const pct = Math.round((correct / total) * 100);

  $("score").textContent = correct;
  $("score-pct").textContent = pct + " %";

  // Animate ring
  const arc = $("score-arc");
  const circumference = 553; // 2*pi*88 ~= 553
  const offset = circumference - (correct / total) * circumference;
  setTimeout(() => (arc.style.strokeDashoffset = offset), 100);

  // Level assessment
  let headline, message, level;
  if (pct >= 90) {
    level = "Nahezu muttersprachlich";
    headline = "Außergewöhnlich.";
    message = "Dein Deutsch bewegt sich souverän auf C1-Niveau, vielleicht schon an der Schwelle zu C2. Feinheiten in Stilistik, Idiomatik und Syntax sitzen.";
  } else if (pct >= 75) {
    level = "Fortgeschritten · C1 sicher";
    headline = "Wirklich stark.";
    message = "Du beherrschst C1 solide. Einzelne Nuancen — etwa im gehobenen Register oder bei komplexen Konstruktionen — lassen sich noch feinschleifen.";
  } else if (pct >= 60) {
    level = "C1 in Reichweite";
    headline = "Ordentliches Niveau.";
    message = "Du bewegst dich an der Schwelle zu C1. Die Erklärungen zeigen dir, wo es noch an Präzision oder stilistischer Sicherheit fehlt.";
  } else if (pct >= 40) {
    level = "Noch zwischen B2 und C1";
    headline = "Spannende Baustelle.";
    message = "C1 verlangt deutlich mehr als B2 — besonders bei Register, Idiomatik und komplexen Grammatikstrukturen. Nimm die Erklärungen als Lernpfad.";
  } else {
    level = "C1 noch ein Stück entfernt";
    headline = "Eine ehrliche Standortbestimmung.";
    message = "C1 ist ein anspruchsvolles Niveau. Konsolidiere zunächst B2, und nutze die Erklärungen gezielt für die schwierigen Bereiche.";
  }
  $("result-level").textContent = level;
  $("result-headline").textContent = headline;
  $("result-message").textContent = message;

  // Breakdown
  const breakdown = $("breakdown");
  breakdown.innerHTML = "";
  Object.entries(perCat).forEach(([cat, { c, t }]) => {
    const p = Math.round((c / t) * 100);
    const item = document.createElement("div");
    item.className = "breakdown-item";
    item.innerHTML = `
      <div class="breakdown-cat">${cat}</div>
      <div class="breakdown-score">${c}<span style="color:var(--ink-muted);font-size:1rem;">/${t}</span></div>
      <div class="breakdown-bar"><div class="breakdown-fill" style="width:0%"></div></div>
    `;
    breakdown.appendChild(item);
    setTimeout(() => {
      item.querySelector(".breakdown-fill").style.width = p + "%";
    }, 300);
  });

  showScreen("results-screen");
}

// ========== Review ==========
$("review-btn").addEventListener("click", () => {
  const list = $("review-list");
  list.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  QUESTIONS.forEach((q, i) => {
    const userAns = state.answers[i];
    const status =
      userAns === null ? "skipped" : userAns === q.answer ? "correct" : "incorrect";
    const statusLabel =
      status === "correct" ? "Richtig" : status === "incorrect" ? "Falsch" : "Übersprungen";

    const item = document.createElement("div");
    item.className = "review-item " + status;

    const userHTML =
      userAns === null
        ? `<div class="review-answer">Deine Antwort: <strong>—</strong></div>`
        : `<div class="review-answer">Deine Antwort: <strong>${letters[userAns]}) ${q.options[userAns]}</strong></div>`;

    item.innerHTML = `
      <div class="review-meta">
        <span>Frage ${i + 1}</span>
        <span>·</span>
        <span>${q.category} · ${q.topic}</span>
        <span class="review-status ${status}">${statusLabel}</span>
      </div>
      ${q.text ? `<div class="review-reading">${q.text}</div>` : ""}
      <div class="review-question">${q.question}</div>
      ${userHTML}
      <div class="review-answer">Richtige Antwort: <strong>${letters[q.answer]}) ${q.options[q.answer]}</strong></div>
      <div class="review-explanation">${q.explanation}</div>
    `;
    list.appendChild(item);
  });
  showScreen("review-screen");
});

$("back-to-results").addEventListener("click", () => showScreen("results-screen"));
$("restart-btn").addEventListener("click", () => {
  $("start-btn").click();
});
