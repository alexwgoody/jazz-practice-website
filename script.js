"use strict";
(() => {
  const PRODUCT_NAME = "Jazz Practice";
  document.querySelectorAll("[data-brand]").forEach(node => { node.textContent = PRODUCT_NAME; });
  document.title = `${PRODUCT_NAME} · Make the changes your own`;
  document.querySelector('.brand[aria-label]').setAttribute('aria-label', `${PRODUCT_NAME} home`);

  const themeButton = document.getElementById("theme-toggle");
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
    themeButton.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    themeButton.querySelector(".theme-word").textContent = theme === "dark" ? "Light" : "Dark";
  }
  themeButton.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  const topics = [...document.querySelectorAll(".guide-list details")];
  const expand = document.getElementById("expand-guide");
  function refreshExpand() {
    expand.innerHTML = topics.every(topic => topic.open) ? 'Collapse all topics <span aria-hidden="true">−</span>' : 'Expand all topics <span aria-hidden="true">+</span>';
  }
  expand.addEventListener("click", () => { const open = !topics.every(topic => topic.open); topics.forEach(topic => { topic.open = open; }); refreshExpand(); });
  topics.forEach(topic => topic.addEventListener("toggle", refreshExpand));
  function revealTopic() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.tagName === "DETAILS") target.open = true;
  }
  window.addEventListener("hashchange", revealTopic);
  revealTopic();

  const bars = [...document.querySelectorAll(".bar")];
  const play = document.getElementById("demo-play");
  const loop = document.getElementById("demo-loop");
  const tempo = document.getElementById("demo-tempo");
  const key = document.getElementById("demo-key");
  const status = document.getElementById("demo-selection");
  const chords = {
    C: ["Dm7", "G7", "Cmaj7", "A7", "Dm7", "G7", "Cmaj7", "Cmaj7"],
    F: ["Gm7", "C7", "Fmaj7", "D7", "Gm7", "C7", "Fmaj7", "Fmaj7"],
    Bb: ["Cm7", "F7", "B♭maj7", "G7", "Cm7", "F7", "B♭maj7", "B♭maj7"]
  };
  let start = 0, end = 3, current = 0, looping = true, playing = false, timer, dragStart = null, dragged = false;
  function paint() {
    bars.forEach((bar, index) => {
      const selected = looping && index >= start && index <= end;
      bar.classList.toggle("selected", selected);
      bar.classList.toggle("current", index === current);
      bar.setAttribute("aria-pressed", String(selected));
      bar.setAttribute("aria-label", `Bar ${index + 1}, ${chords[key.value][index]}${selected ? ", selected for loop" : ""}`);
      bar.querySelector("strong").textContent = chords[key.value][index];
    });
    const range = start === end ? `bar ${start + 1}` : `bars ${start + 1}–${end + 1}`;
    status.textContent = looping ? `Looping ${range}` : "Full study · 8 bars";
    loop.querySelector("span").textContent = looping ? `Loop ${start + 1}${start === end ? "" : `–${end + 1}`}` : "Loop off";
    loop.setAttribute("aria-pressed", String(looping));
    document.getElementById("key-label").textContent = key.value === "Bb" ? "B♭" : key.value;
    const guideNotes = { C: ["F", "F", "E"], F: ["B♭", "B♭", "A"], Bb: ["E♭", "E♭", "D"] };
    document.querySelectorAll('[data-landing-chord]').forEach((node, i) => { node.textContent = chords[key.value][i]; });
    document.querySelectorAll('[data-landing-note]').forEach((node, i) => { node.textContent = guideNotes[key.value][i]; });
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing) return;
    timer = setTimeout(() => {
      current = current >= (looping ? end : 7) ? (looping ? start : 0) : current + 1;
      paint();
      schedule();
    }, 240000 / Number(tempo.value));
  }
  function setPlaying(value) {
    playing = value;
    play.setAttribute("aria-pressed", String(value));
    play.setAttribute("aria-label", value ? "Pause silent playhead" : "Start silent playhead");
    play.firstElementChild.textContent = value ? "Ⅱ" : "▶";
    schedule();
  }
  function selectRange(first, last) {
    start = Math.min(first, last); end = Math.max(first, last); current = start; looping = true; paint(); schedule();
  }
  play.addEventListener("click", () => setPlaying(!playing));
  tempo.addEventListener("change", schedule);
  key.addEventListener("change", paint);
  loop.addEventListener("click", () => { looping = !looping; current = looping ? start : 0; paint(); schedule(); });
  bars.forEach((bar, index) => {
    bar.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragStart = index; dragged = false;
    });
    bar.addEventListener("pointerenter", event => {
      if (dragStart === null || event.pointerType !== "mouse") return;
      if (index !== dragStart) { dragged = true; selectRange(dragStart, index); }
    });
    bar.addEventListener("click", event => {
      if (dragged && event.detail !== 0) { dragged = false; return; }
      selectRange(event.shiftKey ? start : index, index);
    });
  });
  document.addEventListener("pointerup", () => { dragStart = null; });
  document.addEventListener("pointercancel", () => { dragStart = null; dragged = false; });
  document.getElementById("demo-reset").addEventListener("click", () => {
    setPlaying(false); start = current = 0; end = 3; looping = true; key.value = "C"; tempo.value = "120"; paint();
  });
  document.addEventListener("visibilitychange", () => { if (document.hidden) setPlaying(false); });
  paint();
})();

(() => {
  const tabs = [...document.querySelectorAll('.workspace-tabs [role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  function activate(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(next, true);
    });
  });
  const hint = document.getElementById('hint-reveal');
  const text = document.getElementById('hint-text');
  const hints = [
    ['A small listening question: how does the seventh of G7 reach the third of Cmaj7?', 'Show a hint'],
    ['Listen for a downward movement of just one semitone. Try singing it before naming the notes.', 'Reveal the notes'],
    ['F → E. F is the seventh of G7; E is the third of Cmaj7. The movement is small, but the harmony changes around it.', 'Start again']
  ];
  let step = 0;
  hint.addEventListener('click', () => {
    step = (step + 1) % hints.length;
    text.textContent = hints[step][0];
    hint.textContent = hints[step][1] + (step === 2 ? ' ↶' : ' +');
  });
})();
