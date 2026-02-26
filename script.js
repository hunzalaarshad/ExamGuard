
const CONFIG = {
  EXAM_DURATION_MIN: 60,
  IDLE_THRESHOLD_MS: 60_000,       
  SCORE_DECAY_INTERVAL_MS: 30_000, 
  SCORE_DECAY_AMOUNT: -2,
  MIN_SCORE: 0,
  MAX_LOG_ENTRIES: 10,
  
  RISK_LEVELS: [
    { max: 20,  label: "Safe",       class: "safe"      },
    { max: 40,  label: "Warning",    class: "warning"   },
    { max: 70,  label: "Suspicious", class: "suspicious"},
    { max: Infinity, label: "High Risk", class: "high-risk" }
  ],

  EVENT_SCORES: {
    tabSwitch1: 5,
    tabSwitch2: 10,
    tabSwitchN: 20,
    paste: 25,
    idle: 10,
    typingBurst: 15
  }
};

let state = {
  riskScore: 0,
  tabSwitchCount: 0,
  lastActivityTime: Date.now(),
  lastTypingTime: 0,
  typingBurstDetected: false,
  timerInterval: null,
  decayInterval: null,
  remainingSeconds: CONFIG.EXAM_DURATION_MIN * 60,
  events: []    
};

const els = {
  riskScore:   document.getElementById("risk-score"),
  riskLevel:   document.getElementById("risk-level"),
  eventLog:    document.getElementById("event-log"),
  timer:       document.getElementById("exam-timer"),
  answerField: document.getElementById("answer")
};

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2,"0")}`;
}

function getRiskLevel(score) {
  return CONFIG.RISK_LEVELS.find(lvl => score <= lvl.max);
}

function addEvent(message, scoreChange = 0) {
  const time = new Date().toLocaleTimeString([], {hour12:false, minute:'2-digit', second:'2-digit'});
  state.events.unshift({ time, message, scoreChange });
  if (state.events.length > CONFIG.MAX_LOG_ENTRIES) {
    state.events.pop();
  }
  renderLog();
  if (scoreChange !== 0) addScore(scoreChange);
}

function addScore(delta) {
  state.riskScore = Math.max(CONFIG.MIN_SCORE, state.riskScore + delta);
  renderRisk();
}

function renderRisk() {
  const level = getRiskLevel(state.riskScore);
  els.riskScore.textContent = state.riskScore;
  els.riskLevel.textContent = level.label;
  els.riskLevel.className = level.class;
}

function renderLog() {
  els.eventLog.innerHTML = state.events
    .map(e => `<div class="log-entry">
      <span class="log-time">[${e.time}]</span> 
      ${e.message}
      ${e.scoreChange ? `<strong>${e.scoreChange > 0 ? '+' : ''}${e.scoreChange}</strong>` : ''}
    </div>`)
    .join("");
}

function resetIdleTimer() {
  state.lastActivityTime = Date.now();
  state.typingBurstDetected = false;
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    state.tabSwitchCount++;
    let score = CONFIG.EVENT_SCORES[
      state.tabSwitchCount === 1 ? "tabSwitch1" :
      state.tabSwitchCount === 2 ? "tabSwitch2" : "tabSwitchN"
    ];
    addEvent(`Tab switch / page hidden (#${state.tabSwitchCount})`, score);
  }
});

window.addEventListener("blur", () => {
  if (!document.hidden) {
    addEvent("Window lost focus", 8);
  }
});

function checkIdle() {
  if (Date.now() - state.lastActivityTime >= CONFIG.IDLE_THRESHOLD_MS) {
    addEvent("Idle for 60+ seconds", CONFIG.EVENT_SCORES.idle);
    resetIdleTimer(); 
  }
}

els.answerField.addEventListener("paste", (e) => {
  setTimeout(() => {
    addEvent("Paste action detected", CONFIG.EVENT_SCORES.paste);
  }, 50);
});

els.answerField.addEventListener("input", () => {
  const now = Date.now();
  if (now - state.lastTypingTime < 300 && state.lastTypingTime !== 0) {
    if (!state.typingBurstDetected) {
      addEvent("Abnormal typing burst detected", CONFIG.EVENT_SCORES.typingBurst);
      state.typingBurstDetected = true;
    }
  } else {
    state.typingBurstDetected = false;
  }
  state.lastTypingTime = now;
  resetIdleTimer();
});

["mousemove", "keydown", "mousedown", "scroll"].forEach(evt => {
  document.addEventListener(evt, resetIdleTimer, {passive: true});
});

function startExam() {
  state.timerInterval = setInterval(() => {
    state.remainingSeconds--;
    els.timer.textContent = formatTime(state.remainingSeconds);
    if (state.remainingSeconds <= 0) {
      clearInterval(state.timerInterval);
      clearInterval(state.decayInterval);
      alert("Time's up! Submitting exam...");
    }
  }, 1000);

  state.decayInterval = setInterval(() => {
    if (state.riskScore > 0) {
      addScore(CONFIG.SCORE_DECAY_AMOUNT);
    }
  }, CONFIG.SCORE_DECAY_INTERVAL_MS);

  setInterval(checkIdle, 3000);
}

startExam();
resetIdleTimer();
renderRisk();
renderLog();
