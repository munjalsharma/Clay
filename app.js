(() => {
  "use strict";

  const STORAGE_KEY_DONE = "clay_club_done_v1";
  const STORAGE_KEY_SESSION = "clay_club_unlocked_v1";
  const THEMES = ["peach", "mint", "lavender", "butter", "pink"];

  const activityTitleEl = document.getElementById("activityTitle");
  const activitySubtitleEl = document.getElementById("activitySubtitle");

  const pickerView = document.getElementById("pickerView");
  const pinView = document.getElementById("pinView");
  const assignmentsView = document.getElementById("assignmentsView");

  const participantGrid = document.getElementById("participantGrid");
  const participantSelect = document.getElementById("participantSelect");

  const backToPickerBtn = document.getElementById("backToPickerBtn");
  const pinAvatar = document.getElementById("pinAvatar");
  const pinGreeting = document.getElementById("pinGreeting");
  const pinBoxesEl = document.getElementById("pinBoxes");
  const pinBoxes = Array.from(pinBoxesEl.querySelectorAll(".pin-box"));
  const pinError = document.getElementById("pinError");
  const keypadBtns = Array.from(document.querySelectorAll(".key-btn"));

  const userAvatar = document.getElementById("userAvatar");
  const userGreeting = document.getElementById("userGreeting");
  const progressText = document.getElementById("progressText");
  const switchUserBtn = document.getElementById("switchUserBtn");
  const photosGrid = document.getElementById("photosGrid");

  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxDownload = document.getElementById("lightboxDownload");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxTip = document.getElementById("lightboxTip");

  let selectedParticipant = null;
  let enteredPin = "";

  const challengeCount = Array.isArray(PARTICIPANTS) && PARTICIPANTS[0] && Array.isArray(PARTICIPANTS[0].items)
    ? PARTICIPANTS[0].items.length
    : 2;

  if (typeof CLAY_CONFIG !== "undefined") {
    if (CLAY_CONFIG.activityTitle) {
      activityTitleEl.textContent = CLAY_CONFIG.activityTitle;
      document.title = `${CLAY_CONFIG.activityTitle} — Your ${challengeCount} Clay Inspos`;
    }
    if (CLAY_CONFIG.subtitle) {
      activitySubtitleEl.textContent = CLAY_CONFIG.subtitle;
    }
  }

  const DOWNLOAD_ICON_SVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  `;

  function getDownloadFilename(item) {
    const extMatch = String(item.image || "").match(/\.([a-zA-Z0-9]+)(?:[?#].*)?$/);
    const ext = extMatch ? extMatch[1].toLowerCase() : "jpg";
    const slug = String(item.title || "clay-inspo")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "clay-inspo";
    return `${slug}.${ext}`;
  }

  function getInitial(name) {
    return (name || "?").trim().charAt(0).toUpperCase();
  }

  function getThemeClass(person, index) {
    const t = person.theme && THEMES.includes(person.theme)
      ? person.theme
      : THEMES[index % THEMES.length];
    return `theme-${t}`;
  }

  function setAvatarTheme(el, themeClass) {
    THEMES.forEach((t) => el.classList.remove(`theme-${t}`));
    el.classList.add(themeClass);
  }

  function loadDoneMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_DONE)) || {};
    } catch {
      return {};
    }
  }

  function saveDoneMap(map) {
    try {
      localStorage.setItem(STORAGE_KEY_DONE, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }

  function saveUnlockedId(id) {
    try {
      if (id) sessionStorage.setItem(STORAGE_KEY_SESSION, id);
      else sessionStorage.removeItem(STORAGE_KEY_SESSION);
    } catch {
      // Ignore storage errors
    }
  }

  function getUnlockedId() {
    try {
      return sessionStorage.getItem(STORAGE_KEY_SESSION);
    } catch {
      return null;
    }
  }

  function showView(view) {
    pickerView.classList.add("hidden");
    pinView.classList.add("hidden");
    assignmentsView.classList.add("hidden");
    view.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showPickerView({ clearSession = false } = {}) {
    selectedParticipant = null;
    enteredPin = "";
    if (clearSession) saveUnlockedId(null);
    participantSelect.value = "";
    showView(pickerView);
  }

  function showPinView(person, idx) {
    selectedParticipant = person;
    participantSelect.value = person.id;
    const themeClass = getThemeClass(person, idx);
    pinAvatar.textContent = getInitial(person.name);
    setAvatarTheme(pinAvatar, themeClass);
    pinGreeting.textContent = `Hi, ${person.name}!`;
    enteredPin = "";
    pinError.textContent = "";
    updatePinBoxes();
    showView(pinView);
  }

  function pushHistoryState(state) {
    history.pushState(state, "");
  }

  function replaceHistoryState(state) {
    history.replaceState(state, "");
  }

  function renderParticipantPicker() {
    participantGrid.innerHTML = "";
    participantSelect.innerHTML = '<option value="">Select your name...</option>';

    PARTICIPANTS.forEach((person, idx) => {
      const themeClass = getThemeClass(person, idx);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `name-bubble ${themeClass}`;
      btn.setAttribute("role", "listitem");
      btn.innerHTML = `
        <span class="bubble-initial">${getInitial(person.name)}</span>
        <span>${escapeHtml(person.name)}</span>
      `;
      btn.addEventListener("click", () => handleSelectParticipant(person.id));
      participantGrid.appendChild(btn);

      const opt = document.createElement("option");
      opt.value = person.id;
      opt.textContent = person.name;
      participantSelect.appendChild(opt);
    });
  }

  function handleSelectParticipant(participantId) {
    const idx = PARTICIPANTS.findIndex((p) => p.id === participantId);
    if (idx === -1) return;

    const person = PARTICIPANTS[idx];
    const requirePin = typeof CLAY_CONFIG === "undefined" || CLAY_CONFIG.requirePin !== false;
    if (!requirePin) {
      unlockParticipant(person, idx, { historyMode: "push" });
      return;
    }

    pushHistoryState({ view: "pin", participantId: person.id });
    showPinView(person, idx);
  }

  function updatePinBoxes() {
    pinBoxes.forEach((box, i) => {
      const char = enteredPin[i] || "";
      box.textContent = char;
      box.classList.toggle("filled", Boolean(char));
    });
  }

  function handlePinDigit(digit) {
    if (!selectedParticipant || enteredPin.length >= 4) return;
    pinError.textContent = "";
    enteredPin += digit;
    updatePinBoxes();

    if (enteredPin.length === 4) {
      setTimeout(verifyPin, 120);
    }
  }

  function handlePinBackspace() {
    if (enteredPin.length === 0) return;
    enteredPin = enteredPin.slice(0, -1);
    pinError.textContent = "";
    updatePinBoxes();
  }

  function handlePinClear() {
    enteredPin = "";
    pinError.textContent = "";
    updatePinBoxes();
  }

  function verifyPin() {
    if (!selectedParticipant) return;
    const fallbackPin = typeof CLAY_CONFIG !== "undefined" && CLAY_CONFIG.fallbackPin
      ? String(CLAY_CONFIG.fallbackPin)
      : "1234";
    if (enteredPin === String(selectedParticipant.pin) || enteredPin === fallbackPin) {
      const idx = PARTICIPANTS.findIndex((p) => p.id === selectedParticipant.id);
      unlockParticipant(selectedParticipant, idx, { historyMode: "replace" });
    } else {
      pinError.textContent = "Not quite! Try your DD-MM birthday code.";
      pinBoxesEl.classList.remove("shake");
      void pinBoxesEl.offsetWidth;
      pinBoxesEl.classList.add("shake");
      setTimeout(() => {
        enteredPin = "";
        updatePinBoxes();
      }, 340);
    }
  }

  function unlockParticipant(person, idx, { historyMode = "none" } = {}) {
    selectedParticipant = person;
    saveUnlockedId(person.id);
    if (historyMode === "push") {
      pushHistoryState({ view: "assignments", participantId: person.id });
    } else if (historyMode === "replace") {
      replaceHistoryState({ view: "assignments", participantId: person.id });
    }
    const themeClass = getThemeClass(person, idx);
    renderAssignments(person, themeClass);
    showView(assignmentsView);
  }

  function renderAssignments(person, themeClass) {
    userAvatar.textContent = getInitial(person.name);
    setAvatarTheme(userAvatar, themeClass);
    userGreeting.textContent = `${person.name}'s Challenges`;

    const doneMap = loadDoneMap();
    const personDone = (doneMap[person.id] || []).filter((i) => i >= 0 && i < person.items.length);

    photosGrid.innerHTML = "";
    person.items.forEach((item, index) => {
      const isDone = personDone.includes(index);
      const card = document.createElement("article");
      card.className = `challenge-card${isDone ? " is-done" : ""}`;

      const filename = getDownloadFilename(item);
      card.innerHTML = `
        <div class="photo-wrap" tabindex="0" role="button" aria-label="Zoom into ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="num-badge">${index + 1}</span>
          <span class="zoom-pill">Tap to zoom</span>
        </div>
        <div class="challenge-body">
          <h3>${escapeHtml(item.title)}</h3>
          ${item.tip ? `<p class="challenge-tip">${escapeHtml(item.tip)}</p>` : ""}
        </div>
        <div class="card-actions">
          <button type="button" class="clay-btn done-btn${isDone ? " checked" : ""}" aria-pressed="${isDone}">
            ${isDone ? "&#10003; Sculpted!" : "Mark as Sculpted"}
          </button>
          <a class="clay-btn btn-icon download-btn" href="${escapeHtml(item.image)}" download="${escapeHtml(filename)}" aria-label="Download ${escapeHtml(item.title)}" title="Download image">
            ${DOWNLOAD_ICON_SVG}
          </a>
        </div>
      `;

      const wrap = card.querySelector(".photo-wrap");
      wrap.addEventListener("click", () => openLightbox(item));
      wrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item);
        }
      });

      const doneBtn = card.querySelector(".done-btn");
      doneBtn.addEventListener("click", () => toggleDone(person.id, index, card, doneBtn, person.items.length));

      photosGrid.appendChild(card);
    });

    updateProgressText(personDone.length, person.items.length);
  }

  function toggleDone(personId, index, card, btn, total) {
    const doneMap = loadDoneMap();
    const list = new Set((doneMap[personId] || []).filter((i) => i >= 0 && i < total));

    if (list.has(index)) {
      list.delete(index);
      card.classList.remove("is-done");
      btn.classList.remove("checked");
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Mark as Sculpted";
    } else {
      list.add(index);
      card.classList.add("is-done");
      btn.classList.add("checked");
      btn.setAttribute("aria-pressed", "true");
      btn.innerHTML = "&#10003; Sculpted!";
    }

    doneMap[personId] = Array.from(list);
    saveDoneMap(doneMap);
    updateProgressText(list.size, total);
  }

  function updateProgressText(count, total) {
    progressText.textContent = count === total && total > 0
      ? `All ${total} sculpted! Amazing!`
      : `${count} of ${total} sculpted`;
  }

  function openLightbox(item) {
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxTip.textContent = item.tip || "";
    if (lightboxDownload) {
      lightboxDownload.href = item.image;
      lightboxDownload.download = getDownloadFilename(item);
      lightboxDownload.setAttribute("aria-label", `Download ${item.title}`);
    }
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    pushHistoryState({
      view: "lightbox",
      participantId: selectedParticipant ? selectedParticipant.id : null
    });
    lightboxClose.focus();
  }

  function hideLightboxUI() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function closeLightbox() {
    if (history.state && history.state.view === "lightbox") {
      history.back();
    } else {
      hideLightboxUI();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Events
  participantSelect.addEventListener("change", (e) => {
    if (e.target.value) handleSelectParticipant(e.target.value);
  });

  backToPickerBtn.addEventListener("click", () => {
    if (history.state && history.state.view === "pin") {
      history.back();
    } else {
      showPickerView();
    }
  });

  switchUserBtn.addEventListener("click", () => {
    if (history.state && history.state.view === "assignments") {
      history.back();
    } else {
      showPickerView({ clearSession: true });
    }
  });

  window.addEventListener("popstate", (e) => {
    hideLightboxUI();
    const state = e.state;
    if (!state || state.view === "picker") {
      showPickerView({ clearSession: true });
      return;
    }

    const idx = PARTICIPANTS.findIndex((p) => p.id === state.participantId);
    if (idx === -1) {
      showPickerView({ clearSession: true });
      return;
    }

    if (state.view === "pin") {
      showPinView(PARTICIPANTS[idx], idx);
    } else if (state.view === "assignments") {
      unlockParticipant(PARTICIPANTS[idx], idx);
    }
  });

  keypadBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const action = btn.dataset.action;
      if (key !== undefined) handlePinDigit(key);
      else if (action === "back") handlePinBackspace();
      else if (action === "clear") handlePinClear();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("hidden") && e.key === "Escape") {
      closeLightbox();
      return;
    }
    if (!pinView.classList.contains("hidden")) {
      if (/^[0-9]$/.test(e.key)) handlePinDigit(e.key);
      else if (e.key === "Backspace") handlePinBackspace();
      else if (e.key === "Escape") handlePinClear();
    }
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);

  // Init
  renderParticipantPicker();
  replaceHistoryState({ view: "picker" });
  const savedId = getUnlockedId();
  if (savedId) {
    const idx = PARTICIPANTS.findIndex((p) => p.id === savedId);
    if (idx !== -1) {
      unlockParticipant(PARTICIPANTS[idx], idx, { historyMode: "push" });
      return;
    }
  }
  showPickerView();
})();
