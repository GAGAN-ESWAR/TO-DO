import Todo from "./todo";

export default class Project {
    constructor(title, description = "") {
        this.title = title;
        this.description = description;
        this.todos = [];
        this.id = crypto.randomUUID();
    }

    edit({title,description}) {
        if(title) this.title=title;
        if(description) this.description=description;
    }

    addTodo(todo) {
        this.todos.push(todo);
    }

    removeTodo(id) {
        this.todos = this.todos.filter(todo =>todo.id !== id);
    }
}