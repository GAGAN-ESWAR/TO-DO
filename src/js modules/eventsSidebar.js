import Project from "./project";
import { renderSidebar } from "./renderSidebar";
import { renderMain } from "./renderMain";
import { getTodayTodos, getWeekTodos } from "./dateUtils";

export function initSidebarEvents(manager) {
  const sidebar = document.querySelector("#aside");
  const projectDialog = document.querySelector("#project-dialog");
  const projectForm = document.querySelector("#project-form");

  let editingProjectId = null;

  // Handle clicks in sidebar
  sidebar.addEventListener("click", (e) => {
    const target = e.target;

    // Add Project button
    if (target.id === "add-project") {
      projectDialog.showModal();
      editingProjectId = null;
      return;
    }

    // Remove project
    if (target.classList.contains("delete-project")) {
      const li = target.closest("li");
      const projectId = li.dataset.id;
      manager.removeProject(projectId);
      renderSidebar(manager.projects);
      return;
    }

    // Edit project
    if (target.classList.contains("edit-project")) {
      const li = target.closest("li");
      const projectId = li.dataset.id;
      const project = manager.projects.find((p) => p.id === projectId);
      if (project) {
        // Pre-fill dialog
        document.querySelector("#project-title").value = project.title;
        document.querySelector("#project-desc").value = project.description || "";
        projectDialog.showModal();
        editingProjectId = project.id;
      }
      return;
    }

    // Built-in views
    if (target.id === "inbox") {
      const inbox = manager.projects.find((p) => p.title === "Inbox");
      if (inbox) renderMain(inbox);
      return;
    }
    if (target.id === "today") {
      const todayTodos = getTodayTodos(manager.projects);
      renderMain({ title: "Today", todos: todayTodos });
      return;
    }
    if (target.id === "this-week") {
      const weekTodos = getWeekTodos(manager.projects);
      renderMain({ title: "This Week", todos: weekTodos });
      return;
    }

    // Select project
    if (target.classList.contains("project-title")) {
      const li = target.closest("li");

      // Remove old selected
      document.querySelectorAll("#project-list li").forEach(el => el.classList.remove("selected"));

      // Set new selected
      li.classList.add("selected");

      const projectId = li.dataset.id;
      const project = manager.projects.find((p) => p.id === projectId);
      if (project) renderMain(project);
    }
  });

  // Handle new/edit project form submit
  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.querySelector("#project-title").value.trim();
    const description = document.querySelector("#project-desc").value.trim();

    if (!title) return;

    if (editingProjectId) {
      // Update existing project
      const project = manager.projects.find((p) => p.id === editingProjectId);
      if (project) {
        project.title = title;
        project.description = description;
      }
    } else {
      // Create new project
      const project = new Project(title, description);
      manager.addProject(project);
    }

    renderSidebar(manager.projects);
    projectDialog.close();
    projectForm.reset();
    editingProjectId = null;
  });
}
