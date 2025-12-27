import type { TodoTypes } from "./todo";

const LOCAL_STORAGE_KEY = "todos";

const TodoService = {
  //Get Tasks

  getTodos: (): TodoTypes[] => {
    //returns array with our todos!! doesnt accept anything, only returns
    const todoStr = localStorage.getItem(LOCAL_STORAGE_KEY); //retrieves the string from the local storage using the local storage key!!
    return todoStr ? JSON.parse(todoStr) : []; // is todo string true.. it's not NULL?? if yes, it retrieves data from the local storage, it parses the string using json.parse and coverts it to json format, back to ARRAY; if it is FALSE, we will just return the array
  },

  //Add Todos

  addTodo: (text: string): TodoTypes => {
    //we name our parameter "text" and it return us TodoTypes
    const todos = TodoService.getTodos(); //retrieve array
    const newTodo: TodoTypes = {
      //creating new object
      id: todos.length + 1,
      title: text,
      pending: true,
      completed: false,
      dateCreated: new Date().toLocaleString(),
    };

    const updateTodos = [...todos, newTodo]; //copy our old array + add new TASK (newToDo)

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos)); //update + stringify

    return newTodo;
  },

  //Update Todos

  updateTodo: (todo: TodoTypes): TodoTypes => {
    const todos = TodoService.getTodos();
    const updateTodos = todos.map((t) => (t.id === todo.id ? todo : t)); //map creates a new array! if there's a match, it replaces the existing todo with a provided todo; otherwise, it keeps the todo unchanged
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
    return todo;
  },

  //Delete Todo

  deleteTodo: (id: number): void => {
    //void doesnt return anything
    const todos = TodoService.getTodos();
    const updateTodos = todos.filter((todo) => todo.id !== id); //filter creates a new array based on a condition we set
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
  },
};

export default TodoService;
