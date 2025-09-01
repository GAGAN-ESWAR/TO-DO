import ProjectManager from "./js modules/projectManager";
import Project from "./js modules/project";
import Todo from "./js modules/todo";
import { renderMain } from "./js modules/renderMain";
import { renderSidebar } from "./js modules/renderSidebar";
import { initMainEvents } from "./js modules/eventsMain";
import { initSidebarEvents } from "./js modules/eventsSidebar";
import { loadData } from "./js modules/storage";
import { initThemeToggle } from "./js modules/theme";
import "./styles.css";
import "./css modules/dialog.css"

const manager = new ProjectManager();

// 🔹 Load saved data
const savedProjects = loadData();
if (savedProjects.length > 0) {
  savedProjects.forEach(rawProject => {
    // Rebuild project
    const project = new Project(rawProject.title, rawProject.description, rawProject.id);

    // Rebuild todos as proper Todo instances
    rawProject.todos.forEach(rawTodo => {
      const todo = new Todo(
        rawTodo.title,
        rawTodo.description,
        rawTodo.dueDate,
        rawTodo.priority,
        rawTodo.id
      );
      todo.completed = rawTodo.completed; // restore completion state
      project.addTodo(todo);
    });

    manager.addProject(project);
  });
}

// 🔹 Add default "Inbox" if it doesn’t exist
if (!manager.projects.some(p => p.title === "Inbox")) {
  const inbox = new Project("Inbox", "Default project for uncategorized todos");
  manager.addProject(inbox);
}

// 🔹 Initial render
renderSidebar(manager.projects);

// 🔹 Show Inbox on load
const inbox = manager.projects.find(p => p.title === "Inbox");
if (inbox) renderMain(inbox);

// 🔹 Initialize events
initSidebarEvents(manager);
initMainEvents(manager);
initThemeToggle();