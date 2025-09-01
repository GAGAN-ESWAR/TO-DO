import ProjectManager from "./js modules/projectManager";
import Project from "./js modules/project";
import { renderMain } from "./js modules/renderMain";
import { renderSidebar } from "./js modules/renderSidebar";
import { initMainEvents } from "./js modules/eventsMain";
import { initSidebarEvents } from "./js modules/eventsSidebar";
import "./styles.css";
import "./css modules/dialog.css"

const manager = new ProjectManager();

// Add default "Inbox" if it doesn't exist
if (!manager.projects.some(p => p.title === "Inbox")) {
  const inbox = new Project("Inbox", "Default project for uncategorized todos");
  manager.addProject(inbox);
}

// Initial render
renderSidebar(manager.projects);

// Show Inbox on load
const inbox = manager.projects.find(p => p.title === "Inbox");
if (inbox) renderMain(inbox);


// Initialize events
initSidebarEvents(manager);
initMainEvents(manager);