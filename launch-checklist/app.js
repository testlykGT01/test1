const storageKey = "team-launch-checklist-v1";
const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"]'));
const sections = Array.from(document.querySelectorAll(".checklist"));
const progress = document.querySelector("#launchProgress");
const progressText = document.querySelector("#progressText");
const storageError = document.querySelector("#storageError");

function showStorageError(message) {
  storageError.textContent = message;
  storageError.hidden = false;
}

function updateProgress() {
  const completed = checkboxes.filter((checkbox) => checkbox.checked).length;
  progress.max = checkboxes.length;
  progress.value = completed;
  progressText.textContent = `${completed} of ${checkboxes.length} tasks complete`;

  sections.forEach((section) => {
    const tasks = Array.from(section.querySelectorAll('input[type="checkbox"]'));
    const done = tasks.filter((checkbox) => checkbox.checked).length;
    section.querySelector(".section-count").textContent = `${done} / ${tasks.length}`;
  });
}

function saveProgress() {
  const state = Object.fromEntries(checkboxes.map((checkbox) => [checkbox.id, checkbox.checked]));
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageError.hidden = true;
  } catch (error) {
    showStorageError(`Progress could not be saved: ${error.message}. Changes will only last while this page is open.`);
  }
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return;
    const state = JSON.parse(saved);
    if (
      state === null ||
      typeof state !== "object" ||
      Array.isArray(state) ||
      Object.entries(state).some(([id, checked]) =>
        !checkboxes.some((checkbox) => checkbox.id === id) || typeof checked !== "boolean"
      )
    ) {
      throw new Error("Saved checklist data is invalid");
    }
    checkboxes.forEach((checkbox) => {
      checkbox.checked = state[checkbox.id] === true;
    });
  } catch (error) {
    showStorageError(`Saved progress could not be loaded: ${error.message}. This page starts unchecked; your next change will attempt to save a new checklist.`);
  }
}

loadProgress();
updateProgress();
checkboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    updateProgress();
    saveProgress();
  });
});
