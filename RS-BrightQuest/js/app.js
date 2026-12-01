// Main application controller for RS-BrightQuest.
(function () {
  "use strict";

  const STORAGE_KEY = "rs_brightquest_local_v1";
  const QUESTIONS_PER_LEVEL = 5;
  const LEVELS_PER_WORLD = 10;
  const worlds = [
    { id: "numbers", name: "Number Ninja", icon: "🔢", color: "#f0edff", description: "Count, calculate and become a number ninja.", detail: "Addition, subtraction, multiplication and number patterns." },
    { id: "words", name: "Word Wizard", icon: "📚", color: "#fff0f5", description: "Explore letters and unlock the magic of words.", detail: "Missing letters, spelling and word challenges." },
    { id: "brain", name: "Brain Master", icon: "🧩", color: "#eaf8ff", description: "Stretch your thinking with clever puzzles.", detail: "Riddles, sequences and logical reasoning." },
    { id: "science", name: "Young Scientist", icon: "🔬", color: "#eafff4", description: "Discover amazing things about our world.", detail: "Nature, space, plants, animals and basic science." },
    { id: "world", name: "World Explorer", icon: "🌍", color: "#fff7df", description: "Travel the planet and learn fascinating facts.", detail: "Continents, oceans, directions and geography." }
  ];
  const $ = (id) => document.getElementById(id);
  let state = loadState();
  let currentPlayerId = null;
  let currentWorldId = null;
  let currentLevel = 1;
  let currentQuestions = [];
  let questionIndex = 0;
  let roundStars = 0;
  let answered = false;
  let soundEnabled = true;
  let audioContext = null;

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (parsed && Array.isArray(parsed.players)) return parsed;
    } catch (error) { console.warn("Could not read local progress.", error); }
    return { players: [] };
  }
  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { alert("This browser could not save progress. Check available storage or browser privacy settings."); }
  }
  function player() { return state.players.find(p => p.id === currentPlayerId) || null; }
  function makeId() { return "p_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function cleanNickname(value) { return value.trim().replace(/[<>]/g, "").slice(0, 18); }
  function newPlayer(nickname, ageBand) {
    const p = { id: makeId(), nickname, ageBand, stars: 0, completedLevels: 0, progress: {}, badges: [], createdAt: new Date().toISOString() };
    worlds.forEach(w => { p.progress[w.id] = { unlocked: 1, scores: {} }; });
    state.players.push(p); currentPlayerId = p.id; persist(); renderHome();
  }
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.toggle("hidden", s.id !== id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function ageLabel(band) { return ({ young: "5–7 years", middle: "8–10 years", older: "11–13 years" })[band] || "8–10 years"; }
  function worldById(id) { return worlds.find(w => w.id === id); }

  function renderSavedPlayers() {
    const area = $("saved-players"), list = $("saved-player-list");
    list.innerHTML = "";
    if (!state.players.length) { area.classList.add("hidden"); return; }
    area.classList.remove("hidden");
    state.players.forEach(p => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.textContent = `${p.nickname} · ${ageLabel(p.ageBand)}`;
      btn.addEventListener("click", () => { currentPlayerId = p.id; renderHome(); });
      list.appendChild(btn);
    });
  }
  function renderHome() {
    const p = player(); if (!p) { renderSavedPlayers(); showScreen("welcome-screen"); return; }
    $("welcome-name").textContent = p.nickname;
    $("active-player").textContent = "👤 " + p.nickname;
    $("active-player").classList.remove("hidden");
    $("total-stars").textContent = p.stars;
    $("levels-completed").textContent = p.completedLevels;
    $("badge-count").textContent = p.badges.length;
    const grid = $("world-grid"); grid.innerHTML = "";
    worlds.forEach(w => {
      const scores = Object.values(p.progress[w.id].scores);
      const done = scores.filter(v => v >= 3).length;
      const card = document.createElement("button"); card.type = "button"; card.className = "world-card"; card.style.setProperty("--world-bg", w.color);
      card.innerHTML = `<span class="world-count">${done}/${LEVELS_PER_WORLD} levels</span><span class="world-icon">${w.icon}</span><strong>${w.name}</strong><small>${w.description}</small>`;
      card.addEventListener("click", () => openWorld(w.id)); grid.appendChild(card);
    });
    renderBadges($("achievement-list"), p.badges);
    showScreen("home-screen");
  }
  function renderBadges(container, badges) {
    container.innerHTML = "";
    if (!badges.length) { const p = document.createElement("p"); p.className = "muted"; p.textContent = "Your first achievement is waiting. Keep exploring!"; container.appendChild(p); return; }
    badges.forEach(b => { const span = document.createElement("span"); span.className = "badge-chip"; span.textContent = b; container.appendChild(span); });
  }
  function openWorld(id) {
    const w = worldById(id); currentWorldId = id;
    $("world-eyebrow").textContent = w.name.toUpperCase();
    $("world-title").textContent = w.name; $("world-description").textContent = w.detail; $("world-emoji").textContent = w.icon;
    renderLevels(); showScreen("world-screen");
  }
  function renderLevels() {
    const p = player(), prog = p.progress[currentWorldId], grid = $("level-grid"); grid.innerHTML = "";
    for (let n = 1; n <= LEVELS_PER_WORLD; n++) {
      const score = prog.scores[n] || 0, unlocked = n <= prog.unlocked;
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "level-card" + (unlocked ? " unlocked" : "") + (score >= 3 ? " completed" : "");
      btn.disabled = !unlocked;
      const number = document.createElement("span"); number.className = "level-number"; number.textContent = unlocked ? (score >= 3 ? "🏆" : n) : "🔒";
      const title = document.createElement("strong"); title.textContent = "Level " + n;
      const small = document.createElement("small"); small.textContent = `${score}/5 stars`;
      btn.append(number, title, small);
      if (unlocked) btn.addEventListener("click", () => startLevel(n));
      grid.appendChild(btn);
    }
  }
  function startLevel(level) {
    currentLevel = level; questionIndex = 0; roundStars = 0;
    currentQuestions = Array.from({ length: QUESTIONS_PER_LEVEL }, () => window.RSBrightQuestQuestions.make(currentWorldId, player().ageBand, level));
    $("game-world-label").textContent = worldById(currentWorldId).name.toUpperCase();
    showScreen("game-screen"); renderQuestion();
  }
  function renderQuestion() {
    answered = false;
    const q = currentQuestions[questionIndex];
    $("game-star-count").textContent = "⭐ " + roundStars;
    $("game-progress-fill").style.width = `${questionIndex / QUESTIONS_PER_LEVEL * 100}%`;
    $("question-type").textContent = q.type;
    $("question-count").textContent = `${questionIndex + 1} of ${QUESTIONS_PER_LEVEL}`;
    $("question-illustration").textContent = q.emoji;
    $("question-text").textContent = q.prompt;
    $("question-hint").textContent = q.hint;
    $("answer-feedback").textContent = "";
    $("next-question").classList.add("hidden");
    const options = $("answer-options"); options.innerHTML = "";
    q.options.forEach(value => {
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "answer-button"; btn.textContent = value;
      btn.addEventListener("click", () => chooseAnswer(btn, value)); options.appendChild(btn);
    });
  }
  function chooseAnswer(button, value) {
    if (answered) return;
    answered = true;
    const q = currentQuestions[questionIndex];
    const correct = String(value).toLowerCase() === String(q.answer).toLowerCase();
    [...$("answer-options").children].forEach(btn => {
      btn.disabled = true;
      if (String(btn.textContent).toLowerCase() === String(q.answer).toLowerCase()) btn.classList.add("correct");
    });
    if (correct) {
      roundStars++;
      $("answer-feedback").textContent = ["Brilliant thinking! 🌟", "You got it! 🚀", "Your brain is growing! 🧠", "Fantastic effort! 🎉"][Math.floor(Math.random() * 4)];
      playTone(true);
    } else {
      button.classList.add("incorrect");
      $("answer-feedback").textContent = `Good try! The answer is ${q.answer}. Every attempt helps you learn. 💜`;
      playTone(false);
    }
    $("game-star-count").textContent = "⭐ " + roundStars;
    $("next-question").textContent = questionIndex === QUESTIONS_PER_LEVEL - 1 ? "See my results 🏆" : "Next challenge ➜";
    $("next-question").classList.remove("hidden");
  }
  function nextQuestion() {
    questionIndex++;
    if (questionIndex < QUESTIONS_PER_LEVEL) renderQuestion();
    else finishLevel();
  }
  function awardBadges(p) {
    const candidates = [
      [p.completedLevels >= 1, "🐣 First Quest"],
      [p.stars >= 10, "🌟 Star Collector"],
      [p.completedLevels >= 5, "🧭 Quest Explorer"],
      [p.completedLevels >= 15, "🚀 Super Adventurer"],
      [worlds.every(w => p.progress[w.id].unlocked >= 2), "🌈 World Traveller"]
    ];
    const added = [];
    candidates.forEach(([condition, label]) => { if (condition && !p.badges.includes(label)) { p.badges.push(label); added.push(label); } });
    return added;
  }
  function finishLevel() {
    const p = player(), prog = p.progress[currentWorldId];
    const previousBest = prog.scores[currentLevel] || 0;
    const additionalStars = Math.max(0, roundStars - previousBest);
    p.stars += additionalStars;
    prog.scores[currentLevel] = Math.max(previousBest, roundStars);
    if (roundStars >= 3 && currentLevel < LEVELS_PER_WORLD) prog.unlocked = Math.max(prog.unlocked, currentLevel + 1);
    p.completedLevels += 1;
    const newBadges = awardBadges(p);
    persist();
    $("game-progress-fill").style.width = "100%";
    $("result-title").textContent = roundStars >= 3 ? "Quest complete!" : "Great effort!";
    $("result-message").textContent = roundStars >= 3
      ? `You earned ${roundStars} out of 5 stars. You have made progress in ${worldById(currentWorldId).name}!`
      : `You earned ${roundStars} out of 5 stars. Try again when you're ready. Three stars unlock the next level.`;
    $("result-stars").textContent = roundStars;
    renderBadges($("result-new-badges"), newBadges);
    if (!newBadges.length) $("result-new-badges").innerHTML = '<p class="muted">Keep playing to discover achievements!</p>';
    showScreen("result-screen");
  }
  function openParentCorner() {
    const p = player(); if (!p) return;
    $("parent-player-name").textContent = p.nickname;
    $("parent-age").textContent = ageLabel(p.ageBand);
    $("parent-stars").textContent = p.stars;
    $("parent-levels").textContent = p.completedLevels;
    const box = $("parent-world-progress"); box.innerHTML = "";
    worlds.forEach(w => {
      const scores = Object.values(p.progress[w.id].scores);
      const completed = scores.filter(v => v >= 3).length;
      const row = document.createElement("div"); row.className = "progress-row";
      const name = document.createElement("span"); name.textContent = w.icon + " " + w.name;
      const bar = document.createElement("div"); bar.className = "mini-progress";
      const fill = document.createElement("span"); fill.style.width = (completed / LEVELS_PER_WORLD * 100) + "%"; bar.appendChild(fill);
      const count = document.createElement("span"); count.textContent = `${completed}/10`;
      row.append(name, bar, count); box.appendChild(row);
    });
    showScreen("parent-screen");
  }
  function exportBackup() {
    const p = player(); if (!p) return;
    const blob = new Blob([JSON.stringify({ app: "RS-BrightQuest", exportedAt: new Date().toISOString(), player: p }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `rs-brightquest-${p.nickname.replace(/[^a-z0-9_-]/gi, "_")}-backup.json`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function resetProgress() {
    const p = player(); if (!p) return;
    if (!confirm(`Reset all scores, levels and badges for ${p.nickname}? This cannot be undone unless you exported a backup.`)) return;
    p.stars = 0; p.completedLevels = 0; p.badges = [];
    worlds.forEach(w => { p.progress[w.id] = { unlocked: 1, scores: {} }; });
    persist(); openParentCorner();
  }
  function playTone(correct) {
    if (!soundEnabled) return;
    try {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioContext.createOscillator(), gain = audioContext.createGain();
      osc.connect(gain); gain.connect(audioContext.destination);
      osc.frequency.value = correct ? 660 : 220; gain.gain.value = 0.07;
      osc.start(); osc.stop(audioContext.currentTime + 0.12);
    } catch (e) { /* Audio is optional; game remains playable without it. */ }
  }

  $("create-player-form").addEventListener("submit", e => {
    e.preventDefault();
    const nickname = cleanNickname($("nickname").value);
    if (!nickname) return;
    newPlayer(nickname, $("age-band").value);
  });
  $("switch-player").addEventListener("click", () => { currentPlayerId = null; $("active-player").classList.add("hidden"); renderSavedPlayers(); showScreen("welcome-screen"); });
  $("exit-game").addEventListener("click", () => openWorld(currentWorldId));
  $("next-question").addEventListener("click", nextQuestion);
  $("result-continue").addEventListener("click", () => openWorld(currentWorldId));
  $("result-home").addEventListener("click", renderHome);
  $("parent-open").addEventListener("click", openParentCorner);
  $("export-data").addEventListener("click", exportBackup);
  $("reset-player").addEventListener("click", resetProgress);
  document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => showScreen(btn.dataset.go)));
  $("sound-toggle").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    $("sound-toggle").textContent = soundEnabled ? "🔊 Sound" : "🔇 Sound";
    $("sound-toggle").setAttribute("aria-pressed", String(soundEnabled));
  });

  renderSavedPlayers();
  if (state.players.length) showScreen("welcome-screen");
  else showScreen("welcome-screen");
})();
