(() => {
  const storageKey = "team-launch-checklist:v1";
  const tasks = [...document.querySelectorAll(".task input")];
  const progress = document.querySelector("#launchProgress");
  const progressText = document.querySelector("#progressText");
  const storageError = document.querySelector("#storageError");

  function showStorageError(message, error) {
    storageError.textContent = `${message} ${error.message}`;
    storageError.hidden = false;
  }

  function updateProgress() {
    const completed = tasks.filter((task) => task.checked).length;
    const text = `${completed} of ${tasks.length} complete`;
    progress.max = tasks.length;
    progress.value = completed;
    progress.textContent = text;
    progressText.textContent = text;
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      const completedIds = JSON.parse(saved);
      if (!Array.isArray(completedIds) ||
          !completedIds.every((id) => tasks.some((task) => task.id === id))) {
        throw new Error("The stored checklist has an invalid format.");
      }
      tasks.forEach((task) => { task.checked = completedIds.includes(task.id); });
    }
  } catch (error) {
    showStorageError("Saved progress could not be loaded. New changes may overwrite it.", error);
  }

  tasks.forEach((task) => {
    task.addEventListener("change", () => {
      updateProgress();
      try {
        localStorage.setItem(storageKey, JSON.stringify(
          tasks.filter((item) => item.checked).map((item) => item.id)
        ));
        storageError.hidden = true;
      } catch (error) {
        showStorageError("Progress could not be saved. Keep this page open to retain your changes.", error);
      }
    });
  });

  updateProgress();
})();
