const storageKey = "team-launch-checklist-v1";
const tasks = Array.from(document.querySelectorAll('.checklist input[type="checkbox"]'));
const progress = document.querySelector("#progress");
const progressText = document.querySelector("#progressText");
const saveStatus = document.querySelector("#saveStatus");
const saveMessage = "Progress saves in this browser on this device, not to GitHub or teammates.";
let canSave = true;

function showStorageError(message, error) {
  console.error(message, error);
  saveStatus.textContent = message;
  saveStatus.classList.add("error");
}

function updateProgress() {
  const complete = tasks.filter((task) => task.checked).length;
  progress.max = tasks.length;
  progress.value = complete;
  progressText.textContent = `${complete} of ${tasks.length} tasks complete`;
}

try {
  const stored = localStorage.getItem(storageKey);
  if (stored !== null) {
    const completedIds = JSON.parse(stored);
    if (!Array.isArray(completedIds) ||
        !completedIds.every((id) => typeof id === "string" && tasks.some((task) => task.id === id))) {
      throw new Error("Saved checklist must contain known task IDs.");
    }
    tasks.forEach((task) => { task.checked = completedIds.includes(task.id); });
  }
} catch (error) {
  canSave = false;
  showStorageError("Saved progress could not be loaded. Changes will not be saved; existing data has been left untouched.", error);
}

tasks.forEach((task) => {
  task.addEventListener("change", () => {
    updateProgress();
    if (!canSave) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks.filter((item) => item.checked).map((item) => item.id)));
      saveStatus.textContent = saveMessage;
      saveStatus.classList.remove("error");
    } catch (error) {
      showStorageError("Progress could not be saved. Your current checks remain visible, but may be lost when you close or reload this page.", error);
    }
  });
});

updateProgress();
