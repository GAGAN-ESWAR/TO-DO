import Project from "./project";
import { renderSidebar } from "./renderSidebar";
import { renderMain } from "./renderMain";
import { getTodayTodos, getWeekTodos } from "./dateUtils";
import { setHighlight } from "./highlightSidebar";
import { saveData } from "./storage";

export function initSidebarEvents(manager) {
  const sidebar = document.querySelector("#aside");
  const projectDialog = document.querySelector("#project-dialog");
  const projectForm = document.querySelector("#project-form");

  let editingProjectId = null;

  sidebar.addEventListener("click", (e) => {
    const target = e.target;

    // Add Project
    if (target.id === "add-project") {
      projectDialog.showModal();
      editingProjectId = null;
      return;
    }

    // Remove project
    if (target.classList.contains("delete-project")) {
      const li = target.closest("li");
      const projectId = li.dataset.id;
      const wasActive = li.classList.contains("active");

      manager.removeProject(projectId);
      saveData(manager);
      renderSidebar(manager.projects);

      if (wasActive) {
        const inbox = manager.projects.find((p) => p.title === "Inbox");
        if (inbox) {
          const inboxBtn = document.querySelector("#inbox");
          setHighlight(inboxBtn);
          renderMain(inbox);
        }
      }
      return;
    }

    // Edit project
    if (target.classList.contains("edit-project")) {
      const li = target.closest("li");
      const projectId = li.dataset.id;
      const project = manager.projects.find((p) => p.id === projectId);
      if (project) {
        document.querySelector("#project-title").value = project.title;
        document.querySelector("#project-desc").value = project.description || "";
        projectDialog.showModal();
        editingProjectId = project.id;
      }
      return;
    }

    // Built-in views
    if (target.id === "inbox" || target.id === "today" || target.id === "this-week") {
      setHighlight(target);

      if (target.id === "inbox") {
        const inbox = manager.projects.find((p) => p.title === "Inbox");
        if (inbox) renderMain(inbox);
      } else if (target.id === "today") {
        renderMain({ title: "Today", todos: getTodayTodos(manager.projects) });
      } else if (target.id === "this-week") {
        renderMain({ title: "This Week", todos: getWeekTodos(manager.projects) });
      }
      return;
    }

    // Select project
    if (target.closest("li")?.classList.contains("project-item")) {
      const li = target.closest("li");
      
      // Skip clicks on edit/delete buttons
      if (target.classList.contains("edit-project") || target.classList.contains("delete-project")) return;

      setHighlight(li);

      const projectId = li.dataset.id;
      const project = manager.projects.find((p) => p.id === projectId);
      if (project) renderMain(project);
    }
  });

  // Handle new/edit project form submit
  projectDialog.addEventListener("close", () => {
  if (projectDialog.returnValue !== "submit") {
    // User cancelled -> do nothing
    projectForm.reset();
    editingProjectId = null;
    return;
  }

  const title = document.querySelector("#project-title").value.trim();
  const description = document.querySelector("#project-desc").value.trim();

  if (!title) return;

  if (editingProjectId) {
    // Update existing project
    const project = manager.projects.find((p) => p.id === editingProjectId);
    if (project) {
      project.title = title;
      project.description = description;
      saveData(manager);
    }
  } else {
    // Create new project
    const project = new Project(title, description);
    manager.addProject(project);
    saveData(manager);
  }

  renderSidebar(manager.projects);
  projectForm.reset();
  editingProjectId = null;
});
}