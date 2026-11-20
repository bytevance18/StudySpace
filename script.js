// Highlight the current page in the navigation.
const currentFile = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.dataset.page === currentFile) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

// Daily goals: save and restore this browser's list.
const goalList = document.getElementById("goal-list");
if (goalList) {
  const storageKey = "studyspace-goals-v1";
  const defaults = [
    { text: "Revise one Mathematics topic", done: false },
    { text: "Read one Science lesson", done: false },
    { text: "Practise English for 20 minutes", done: false }
  ];
  let goals;
  try { goals = JSON.parse(localStorage.getItem(storageKey)) || defaults; }
  catch { goals = defaults; }

  const progressFill = document.getElementById("progress-fill");
  const progressLabel = document.getElementById("progress-label");

  function saveAndRender() {
    localStorage.setItem(storageKey, JSON.stringify(goals));
    goalList.innerHTML = "";
    goals.forEach((goal, index) => {
      const label = document.createElement("label");
      label.className = "goal" + (goal.done ? " done" : "");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = goal.done;
      checkbox.addEventListener("change", () => {
        goals[index].done = checkbox.checked;
        saveAndRender();
      });
      const span = document.createElement("span");
      span.textContent = goal.text;
      label.append(checkbox, span);
      goalList.append(label);
    });
    const completed = goals.filter(goal => goal.done).length;
    const percent = goals.length ? Math.round(completed / goals.length * 100) : 0;
    progressFill.style.width = percent + "%";
    progressLabel.textContent = percent + "% complete";
  }

  document.getElementById("goal-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("goal-input");
    const text = input.value.trim();
    if (!text) return;
    goals.push({ text, done: false });
    input.value = "";
    saveAndRender();
  });
  saveAndRender();
}
