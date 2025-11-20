let $ = document;

const inputElem = $.getElementById("itemInput");
const addButton = $.getElementById("addButton");
const clearButton = $.getElementById("clearButton");
const todoListElem = $.getElementById("todoList");

let todosArray = [];

// Add a new todo item to the list
function addNewTodo() {
  if (inputElem.value.trim() === "") {
    alert("Please enter a text");
    return;
  }

  let newTodoTitle = inputElem.value;

  let newTodoObj = {
    id: todosArray.length + 1,
    title: newTodoTitle,
    complete: false,
  };

  inputElem.value = "";

  todosArray.push(newTodoObj);
  setLocalStorage(todosArray);
  todosGenerator(todosArray);

  inputElem.focus();
}

// Save todos array to LocalStorage
function setLocalStorage(todosList) {
  localStorage.setItem("todos", JSON.stringify(todosList));
}

// Generate and update the todo list UI
function todosGenerator(todosList) {
  let newTodoLiElem, newTodoLabalElem, newTodoCompleteBtn, newTodoDeleteBtn;

  todoListElem.innerHTML = "";

  todosList.forEach(function (todo) {
    newTodoLiElem = $.createElement("li");
    newTodoLiElem.className = "completed well";

    newTodoLabalElem = $.createElement("label");
    newTodoLabalElem.innerHTML = todo.title;

    newTodoCompleteBtn = $.createElement("button");
    newTodoCompleteBtn.className = "btn btn-success";
    newTodoCompleteBtn.innerHTML = "Complete";
    // addEventListener
    newTodoCompleteBtn.addEventListener("click", () => editTodo(todo.id));

    newTodoDeleteBtn = $.createElement("button");
    newTodoDeleteBtn.className = "btn btn-danger";
    newTodoDeleteBtn.innerHTML = "Delete";
    //addEventListener
    newTodoDeleteBtn.addEventListener("click", () => removeTodo(todo.id));

    if (todo.complete) {
      newTodoLiElem.className = "uncompleted well";
      newTodoCompleteBtn.innerHTML = "UnComplete";
    }

    newTodoLiElem.append(
      newTodoLabalElem,
      newTodoCompleteBtn,
      newTodoDeleteBtn
    );

    todoListElem.append(newTodoLiElem);
  });
}

// Toggle a todo item's completed status
function editTodo(todoId) {
  let localStorageTodos = JSON.parse(localStorage.getItem("todos"));

  todosArray = localStorageTodos;

  todosArray.forEach(function (todo) {
    if (todo.id === todoId) {
      todo.complete = !todo.complete;
    }
  });

  setLocalStorage(todosArray);
  todosGenerator(todosArray);
}

// Remove a specific todo by its ID
function removeTodo(todoId) {
  let localStorageTodos = JSON.parse(localStorage.getItem("todos"));

  todosArray = localStorageTodos;

  let mainTodoIndex = todosArray.findIndex(function (todo) {
    return todo.id === todoId;
  });

  todosArray.splice(mainTodoIndex, 1);

  setLocalStorage(todosArray);
  todosGenerator(todosArray);
}

// Load todos from LocalStorage on page load
function getLocalStorage() {
  let localStorageTodos = JSON.parse(localStorage.getItem("todos"));

  if (localStorageTodos) {
    todosArray = localStorageTodos;
  } else {
    todosArray = [];
  }

  todosGenerator(todosArray);
}

// Clear all todos and reset LocalStorage
function clearTodos() {
  todosArray = [];
  todosGenerator(todosArray);
  localStorage.removeItem("todos");
}

// Add new todo when pressing Enter key
function inputElemkeydown(e) {
  if (e.key === "Enter") {
    addNewTodo();
  }
}

window.addEventListener("load", getLocalStorage);
addButton.addEventListener("click", addNewTodo);
clearButton.addEventListener("click", clearTodos);
inputElem.addEventListener("keydown", inputElemkeydown);
