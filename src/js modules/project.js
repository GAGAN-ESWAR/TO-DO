import todo from "./todo";

export default class project {
    constructor(title, description = "") {
        this.title = title;
        this.description = description;
        this.todos = [];
    }

    edit({title,description}) {
        if(title) this.title=title;
        if(description) this.description=description;
    }
}