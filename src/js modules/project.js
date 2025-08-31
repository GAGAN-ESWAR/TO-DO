import Todo from "./todo";

export default class Project {
    constructor(title, description = "") {
        this.title = title;
        this.description = description;
        this.todos = [];
    }

    edit({title,description}) {
        if(title) this.title=title;
        if(description) this.description=description;
    }

    addTodo(title,description,dueDate,priority) {
        const todo = new Todo(title,description,dueDate,priority);
        this.todos.push(todo);
    }

    removeTodo(id) {
        this.todos = this.todos.filter(todo =>todo.id !== id);
    }
}