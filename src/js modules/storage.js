export function saveData(manager) {
  // Save all projects (and their todos) to localStorage
  localStorage.setItem("projects", JSON.stringify(manager.projects));
}

export function loadData() {
  const data = localStorage.getItem("projects");
  if (!data) return []; // nothing saved yet
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Error parsing localStorage data:", e);
    return [];
  }
}
