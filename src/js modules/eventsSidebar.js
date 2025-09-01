// sidebarEvents.js
import Project from "./project";
import {renderSidebar} from "./renderSidebar";
import {renderMain} from "./renderMain";
import { getTodayTodos } from "./js modules/dateUtils";
import { getWeekTodos } from "./js modules/dateUtils";

export function initSidebarEvents(manager) {
  const sidebar = document.querySelector("#sidebar");
  const projectDialog = document.querySelector("#project-dialog");
  const projectForm = document.querySelector("#project-form");

  // Handle clicks in sidebar
  sidebar.addEventListener("click", (e) => {
    const target = e.target;

    // Add Project button
    if (target.id === "add-project") {
      projectDialog.showModal();
      return;
    }

    // Built-in views
    if (target.id === "inbox") {
      const inbox = manager.projects.find(p => p.title === "Inbox");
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

    // Project list items
    if (target.classList.contains("project-item")) {
      const projectId = target.dataset.id;
      const project = manager.projects.find(p => p.id === projectId);
      if (project) renderMain(project);
    }
  });

  // Handle new project form submit
  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.querySelector("#project-title").value.trim();
    const description = document.querySelector("#project-desc").value.trim();

    if (title) {
      const project = new Project(title, description);
      manager.addProject(project);
      renderSidebar(manager.projects);
    }
    projectDialog.close();
    projectForm.reset();
  });
}

