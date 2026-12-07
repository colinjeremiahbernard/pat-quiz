import { QUIZ_CONFIG } from "./quiz-config.js";

const stage = document.getElementById("stage");
const headerBadge = document.getElementById("header-badge");
const progressWrap = document.getElementById("progress-wrap");
const progressFill = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");
const streakPill = document.getElementById("streak-pill");
const streakCount = document.getElementById("streak-count");
const soundToggle = document.getElementById("sound-toggle");
const confettiCanvas = document.getElementById("confetti-canvas");

const state = {
  screen: "intro", // "intro" | "question" | "result"
  questionIndex: 0,
  score: 0,
  streak: 0,
  outcomes: [], // Array<boolean>
  soundEnabled: true,
  answered: false,
};

// --- Web Audio Synth (zero external assets) ---
let audioCtx = null;

function ensureAudio() {
  if (!state.soundEnabled) return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(type) {
  const ctx = ensureAudio();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playNote = (freq, start, dur, wave = "sine", gainVal = 0.08) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  };

  if (type === "tap") {
    playNote(460, now, 0.06, "triangle", 0.05);
  } else if (type === "good") {
    playNote(523.25, now, 0.11, "triangle", 0.08);
    playNote(659.25, now + 0.08, 0.16, "triangle", 0.09);
  } else if (type === "oops") {
    playNote(260, now, 0.13, "sawtooth", 0.045);
    playNote(210, now + 0.1, 0.18, "sawtooth", 0.045);
  } else if (type === "win") {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playNote(f, now + idx * 0.09, 0.22, "triangle", 0.08);
    });
  }
}

// --- Confetti Engine ---
let confettiPieces = [];
let confettiAnimId = null;

function launchConfetti(count = 70) {
  const dpr = window.devicePixelRatio || 1;
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  const ctx = confettiCanvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#FF5A36", "#FFD166", "#2EC4B6", "#B8A9FF", "#FF6B8B"];
  confettiPieces = Array.from({ length: count }, () => ({
    x: window.innerWidth * (0.2 + Math.random() * 0.6),
    y: window.innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 11 - 3,
    size: 6 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
  }));

  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

  const tick = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiPieces = confettiPieces.filter((p) => p.life > 0 && p.y < window.innerHeight + 30);

    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.34;
      p.vx *= 0.99;
      p.rot += p.vRot;
      p.life -= 0.012;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiAnimId = null;
    }
  };

  confettiAnimId = requestAnimationFrame(tick);
}

// --- Helpers ---
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function updateChrome() {
  document.title = QUIZ_CONFIG.pageTitle || `For ${QUIZ_CONFIG.recipientName}`;
  headerBadge.textContent = QUIZ_CONFIG.headerBadge || `For ${QUIZ_CONFIG.recipientName}`;

  if (state.screen === "question") {
    const total = QUIZ_CONFIG.questions.length;
    const current = state.questionIndex + 1;
    progressWrap.hidden = false;
    progressFill.style.width = `${(current / total) * 100}%`;
    progressLabel.textContent = `${current} / ${total}`;

    streakPill.hidden = state.streak < 2;
    streakCount.textContent = String(state.streak);
  } else {
    progressWrap.hidden = true;
    streakPill.hidden = true;
  }
}

// --- Renderers ---
function renderIntro() {
  state.screen = "intro";
  updateChrome();

  const { intro, recipientName, senderName } = QUIZ_CONFIG;
  const chipsHtml = (intro.chips || [])
    .map((c) => `<span class="chip">${escapeHtml(c)}</span>`)
    .join("");

  stage.innerHTML = `
    <section class="card" aria-label="Quiz intro">
      <div class="emoji-hero" aria-hidden="true">${escapeHtml(intro.emoji || "👀")}</div>
      <span class="eyebrow">${escapeHtml(intro.eyebrow || "Personal Quiz")}</span>
      <h1>${escapeHtml(intro.title)}</h1>
      <p class="subtitle">${escapeHtml(intro.subtitle)}</p>
      <div class="meta-chips">${chipsHtml}</div>
      <button class="btn-primary" id="start-btn" type="button">
        ${escapeHtml(intro.cta || "Start")}
      </button>
      <p class="signature">Made for ${escapeHtml(recipientName)} · from ${escapeHtml(senderName)}</p>
    </section>
  `;

  document.getElementById("start-btn").addEventListener("click", () => {
    playTone("tap");
    state.questionIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.outcomes = [];
    renderQuestion();
  });
}

function renderQuestion() {
  state.screen = "question";
  state.answered = false;
  updateChrome();

  const q = QUIZ_CONFIG.questions[state.questionIndex];
  const clueHtml = q.clue ? `<div class="q-clue">${escapeHtml(q.clue)}</div>` : "";

  let bodyHtml = "";
  if (q.type === "choice") {
    const letters = ["A", "B", "C", "D", "E"];
    bodyHtml = `
      <div class="options-list" id="options-list">
        ${q.options
          .map(
            (opt, idx) => `
          <button class="option-btn" type="button" data-idx="${idx}">
            <span class="option-letter">${letters[idx] || idx + 1}</span>
            <span>${escapeHtml(opt.label)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  } else if (q.type === "who") {
    bodyHtml = `
      <div class="who-grid" id="who-grid">
        ${q.options
          .map(
            (opt, idx) => `
          <button class="who-card" type="button" data-idx="${idx}">
            <span class="who-avatar" aria-hidden="true">${escapeHtml(opt.emoji || "🙂")}</span>
            <span>${escapeHtml(opt.name)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  } else if (q.type === "slider") {
    const initVal = q.initial ?? Math.round((q.min + q.max) / 2);
    const unit = q.unit || "";
    bodyHtml = `
      <div class="slider-box">
        <div class="slider-readout" id="slider-readout">${initVal}${escapeHtml(unit)}</div>
        <input
          class="slider-input"
          id="slider-input"
          type="range"
          min="${q.min}"
          max="${q.max}"
          step="${q.step || 1}"
          value="${initVal}"
          aria-label="Your guess"
        />
        <div class="slider-bounds">
          <span>${q.min}${escapeHtml(unit)} (chill)</span>
          <span>${q.max}${escapeHtml(unit)} (feral)</span>
        </div>
      </div>
      <button class="btn-primary" id="slider-submit" type="button">Lock it in</button>
    `;
  }

  stage.innerHTML = `
    <section class="card" aria-live="polite">
      <span class="eyebrow">${escapeHtml(q.eyebrow)}</span>
      <h2>${escapeHtml(q.prompt)}</h2>
      ${clueHtml}
      ${bodyHtml}
      <div id="feedback-slot"></div>
    </section>
  `;

  if (q.type === "choice") {
    const buttons = [...document.querySelectorAll(".option-btn")];
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.answered) return;
        const idx = Number(btn.dataset.idx);
        const picked = q.options[idx];
        const isCorrect = Boolean(picked.correct);
        handleAnswer(isCorrect, picked.reaction);

        buttons.forEach((b, bIdx) => {
          b.disabled = true;
          const opt = q.options[bIdx];
          if (bIdx === idx) {
            b.classList.add(isCorrect ? "is-correct" : "is-wrong");
          } else if (opt.correct) {
            b.classList.add("is-correct");
          } else {
            b.classList.add("is-dimmed");
          }
        });
      });
    });
  } else if (q.type === "who") {
    const cards = [...document.querySelectorAll(".who-card")];
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        if (state.answered) return;
        const idx = Number(card.dataset.idx);
        const picked = q.options[idx];
        const isCorrect = Boolean(picked.correct);
        handleAnswer(isCorrect, picked.reaction);

        cards.forEach((c, cIdx) => {
          c.disabled = true;
          const opt = q.options[cIdx];
          if (cIdx === idx) {
            c.classList.add(isCorrect ? "is-correct" : "is-wrong");
          } else if (opt.correct) {
            c.classList.add("is-correct");
          } else {
            c.classList.add("is-dimmed");
          }
        });
      });
    });
  } else if (q.type === "slider") {
    const input = document.getElementById("slider-input");
    const readout = document.getElementById("slider-readout");
    const submitBtn = document.getElementById("slider-submit");
    const unit = q.unit || "";

    input.addEventListener("input", () => {
      readout.textContent = `${input.value}${unit}`;
    });

    submitBtn.addEventListener("click", () => {
      if (state.answered) return;
      const val = Number(input.value);
      const diff = Math.abs(val - q.answer);
      const isCorrect = diff <= (q.tolerance ?? 10);
      input.disabled = true;
      submitBtn.hidden = true;

      let reaction = q.missReaction;
      if (diff <= 3) reaction = q.exactReaction;
      else if (isCorrect) reaction = q.closeReaction;

      handleAnswer(isCorrect, reaction);
    });
  }
}

function handleAnswer(isCorrect, reactionText) {
  state.answered = true;
  state.outcomes.push(isCorrect);

  if (isCorrect) {
    state.score += 1;
    state.streak += 1;
    playTone("good");
    if (state.streak >= 2) launchConfetti(28);
  } else {
    state.streak = 0;
    playTone("oops");
  }

  updateChrome();

  const isLast = state.questionIndex >= QUIZ_CONFIG.questions.length - 1;
  const slot = document.getElementById("feedback-slot");
  slot.innerHTML = `
    <div class="feedback-box ${isCorrect ? "good" : "oops"}">
      <div class="feedback-title">${isCorrect ? "✅ Point for Pat!" : "❌ Not quite"}</div>
      <p class="feedback-copy">${escapeHtml(reactionText)}</p>
      <button class="btn-primary" id="next-btn" type="button">
        ${isLast ? "See my score & unlock prize" : "Next question →"}
      </button>
    </div>
  `;

  const nextBtn = document.getElementById("next-btn");
  nextBtn.addEventListener("click", () => {
    playTone("tap");
    if (isLast) {
      renderResult();
    } else {
      state.questionIndex += 1;
      renderQuestion();
    }
  });
}

function renderResult() {
  state.screen = "result";
  updateChrome();
  playTone("win");
  launchConfetti(85);

  const total = QUIZ_CONFIG.questions.length;
  const tiers = [...QUIZ_CONFIG.results.tiers].sort((a, b) => b.minScore - a.minScore);
  const tier = tiers.find((t) => state.score >= t.minScore) || tiers[tiers.length - 1];
  const emojiRow = state.outcomes.map((ok) => (ok ? "🟩" : "🟥")).join("");
  const scratch = QUIZ_CONFIG.results.scratchCard;

  stage.innerHTML = `
    <section class="card" aria-label="Quiz results">
      <div class="score-badge">
        <span class="score-big">${state.score} / ${total}</span>
        <span>${escapeHtml(tier.badge)}</span>
      </div>

      <h2>${escapeHtml(tier.headline)}</h2>
      <p class="subtitle">${escapeHtml(tier.summary)}</p>

      <div class="emoji-grid" aria-label="Question breakdown">${emojiRow}</div>

      <div class="scratch-wrap" id="scratch-wrap">
        <div class="scratch-secret">
          <span class="scratch-secret-label">${escapeHtml(scratch.secretLabel)}</span>
          <div class="scratch-secret-text">${escapeHtml(scratch.secretTitle)}</div>
          <div class="scratch-secret-sub">${escapeHtml(scratch.secretNote)}</div>
        </div>
        <canvas class="scratch-canvas" id="scratch-canvas" aria-label="Scratch off prize card"></canvas>
      </div>

      <div class="actions-stack">
        <button class="btn-primary" id="copy-result-btn" type="button">
          Send score back (${state.score}/${total})
        </button>
        <button class="btn-secondary" id="replay-btn" type="button">
          Play again
        </button>
      </div>
    </section>
  `;

  setupScratchCard(scratch.coverLabel, scratch.coverSublabel);

  const copyBtn = document.getElementById("copy-result-btn");
  copyBtn.addEventListener("click", async () => {
    playTone("tap");
    const shareText = `${QUIZ_CONFIG.recipientName}'s Quiz Score: ${state.score}/${total} (${tier.badge})\n${emojiRow}`;
    try {
      if (navigator.share) {
        await navigator.share({ text: shareText });
        copyBtn.textContent = "Shared! 🎉";
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        copyBtn.textContent = "Copied to clipboard! Paste in chat 📋";
      }
    } catch {
      try {
        await navigator.clipboard.writeText(shareText);
        copyBtn.textContent = "Copied to clipboard! Paste in chat 📋";
      } catch {
        copyBtn.textContent = shareText;
      }
    }
  });

  document.getElementById("replay-btn").addEventListener("click", () => {
    playTone("tap");
    renderIntro();
  });
}

function setupScratchCard(coverLabel, coverSublabel) {
  const wrap = document.getElementById("scratch-wrap");
  const canvas = document.getElementById("scratch-canvas");
  if (!wrap || !canvas) return;

  const rect = wrap.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));

  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Paint metallic foil cover
  const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
  grad.addColorStop(0, "#FFD166");
  grad.addColorStop(0.5, "#FFB703");
  grad.addColorStop(1, "#FF9F1C");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, rect.width, rect.height);

  // Diagonal shimmer stripes
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  for (let x = -rect.height; x < rect.width + rect.height; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 12, 0);
    ctx.lineTo(x - 28, rect.height);
    ctx.lineTo(x - 40, rect.height);
    ctx.closePath();
    ctx.fill();
  }

  // Cover text
  ctx.fillStyle = "#1E1916";
  ctx.textAlign = "center";
  ctx.font = "800 13px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(coverLabel, rect.width / 2, rect.height / 2 - 4);
  ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
  ctx.fillStyle = "rgba(30, 25, 22, 0.78)";
  ctx.fillText(coverSublabel, rect.width / 2, rect.height / 2 + 16);

  let scratching = false;
  let revealed = false;
  let lastPoint = null;

  const getLocalPoint = (clientX, clientY) => {
    const bounds = canvas.getBoundingClientRect();
    return { x: clientX - bounds.left, y: clientY - bounds.top };
  };

  const scratchAt = (clientX, clientY) => {
    if (revealed) return;
    const pt = getLocalPoint(clientX, clientY);

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "#000000";
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 48;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    if (lastPoint) {
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }
    ctx.arc(pt.x, pt.y, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    lastPoint = pt;
    checkProgress();
  };

  const checkProgress = () => {
    if (revealed) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const stride = 32; // sample every 8th pixel for speed
    let samples = 0;
    for (let i = 3; i < pixels.length; i += stride) {
      samples += 1;
      if (pixels[i] < 128) cleared += 1;
    }
    if (samples > 0 && cleared / samples > 0.42) {
      revealed = true;
      canvas.classList.add("is-revealed");
      playTone("win");
      launchConfetti(60);
    }
  };

  canvas.addEventListener("pointerdown", (e) => {
    scratching = true;
    lastPoint = getLocalPoint(e.clientX, e.clientY);
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!scratching) return;
    scratchAt(e.clientX, e.clientY);
  });

  const endScratch = () => {
    scratching = false;
    lastPoint = null;
  };
  canvas.addEventListener("pointerup", endScratch);
  canvas.addEventListener("pointercancel", endScratch);
}

// --- Sound Toggle ---
soundToggle.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundToggle.textContent = state.soundEnabled ? "🔊" : "🔇";
  soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
  if (state.soundEnabled) playTone("tap");
});

// Boot
renderIntro();
