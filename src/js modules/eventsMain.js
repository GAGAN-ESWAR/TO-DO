// mainEvents.js
import Todo from "./todo";
import {renderMain} from "./renderMain";
import { saveData } from "./storage";

export function initMainEvents(manager) {
  const main = document.querySelector("#main");
  const todoDialog = document.querySelector("#todo-dialog");
  const todoForm = document.querySelector("#todo-form");

  let editingTodoId = null; // track if we’re editing a todo

  main.addEventListener("click", (e) => {
    const projectTitle = main.querySelector("h1")?.textContent;
    const project = manager.projects.find(p => p.title === projectTitle);

    if (!project) return;

    // Add Todo
    if (e.target.id === "add-todo") {
      todoDialog.showModal();
      todoForm.dataset.projectId = project.id;
      editingTodoId = null;
    }

    // Delete Todo
    if (e.target.classList.contains("delete")) {
      const todoId = e.target.closest("li").dataset.id;
      project.removeTodo(todoId);
      saveData(manager);
      renderMain(project);
    }

    // Edit Todo
    if (e.target.classList.contains("expand")) {
      const todoId = e.target.closest("li").dataset.id;
      const todo = project.todos.find(t => t.id === todoId);

      if (todo) {
        // Pre-fill form
        document.querySelector("#todo-title").value = todo.title;
        document.querySelector("#todo-desc").value = todo.description;
        document.querySelector("#todo-due").value = todo.dueDate;
        document.querySelector("#todo-priority").value = todo.priority;

        todoDialog.showModal();
        todoForm.dataset.projectId = project.id;
        editingTodoId = todo.id;
      }
    }

    // Toggle Complete
    if (e.target.classList.contains("toggle-complete")) {
      const todoId = e.target.closest("li").dataset.id;
      const todo = project.todos.find(t => t.id === todoId);

      if (todo) {
        todo.toggleComplete();
        saveData(manager);
        renderMain(project);
      }
    }
  });

  // Handle Todo form submit
  todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const projectId = todoForm.dataset.projectId;
    const project = manager.projects.find(p => p.id === projectId);

    const title = document.querySelector("#todo-title").value.trim();
    const desc = document.querySelector("#todo-desc").value.trim();
    const due = document.querySelector("#todo-due").value;
    const priority = document.querySelector("#todo-priority").value;

    if (!project) return;

    if (editingTodoId) {
      // Update existing todo
      const todo = project.todos.find(t => t.id === editingTodoId);
      if (todo) {
        todo.edit({ title, description: desc, dueDate: due, priority });
        saveData(manager);
      }
    } else {
      // Create new todo
      if (title && due) {
        const todo = new Todo(title, desc, due, priority);
        project.addTodo(todo);
      }
    }

    renderMain(project);
    saveData(manager);
    todoDialog.close();
    todoForm.reset();
    editingTodoId = null;
  });
}
