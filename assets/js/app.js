const addTodoBtn = document.getElementById("addTodoBtn");
const updateTodoBtn = document.getElementById("updateTodoBtn");
const todoForm = document.getElementById("todoForm");
const todoInputControl = document.getElementById("todo");
const todoCompleteControl = document.getElementById("completeStatus");
const todoList = document.getElementById("todoList");

const defaultTodos = [
  {
    todoId: "todo-001",
    title: "Complete JavaScript",
    completeStatus: true,
  },
  {
    todoId: "todo-002",
    title: "Build Todo ",
    completeStatus: false,
  },
  {
    todoId: "todo-003",
    title: "learning Angular",
    completeStatus: true,
  },
];

// read
function showTodos(arr) {
  let res = ``;
  arr.forEach((el) => {
    res += `<li class="list-group-item d-flex justify-content-between align-items-center" id="${el.todoId}">
                  <div>
                    <div>
                      <strong>${el.title}</strong>
                      <span class="badge p-2 text-white ${el.completeStatus ? "bg-success" : "bg-danger"}">${el.completeStatus ? "Completed" : "Pending"}</span>
                    </div>
                  </div>
                  <div>
                    <button onclick="onTodoEditHandler(this)" class="btn btn-sm btn-primary mr-2"><i class="fa-solid fa-pen-to-square" role="button"></i></button>
                    <button onclick="onTodoDeleteHandler(this)" class="btn btn-sm btn-danger"><i class="fa-solid fa-trash" role="button"></i></button>
                  </div>
                </li>`;
  });
  todoList.innerHTML = res;
}

showTodos(defaultTodos);

//create
function onFormSubmitHandler(event) {
  event.preventDefault();
  let todoObj = {
    todoId: Date.now().toString(),
    title: todoInputControl.value,
    completeStatus: todoCompleteControl.value === "true",
  };
  defaultTodos.push(todoObj);

  let newLi = document.createElement("li");
  newLi.className =
    "list-group-item d-flex justify-content-between align-items-center";
  newLi.id = todoObj.todoId;
  newLi.innerHTML = `<div>
                    <div>
                      <strong >${todoObj.title}</strong>
                      <span class="badge p-2 text-white ${todoObj.completeStatus ? "bg-success" : "bg-danger"}">${todoObj.completeStatus ? "Completed" : "Pending"}</span>
                    </div>
                  </div>
                  <div>
                    <button  onclick="onTodoEditHandler(this)" class="btn btn-sm btn-primary mr-2"><i class="fa-solid fa-pen-to-square" role="button"></i></button>
                    <button onclick="onTodoDeleteHandler(this)" class="btn btn-sm btn-danger"><i class="fa-solid fa-trash" role="button"></i></button>
                  </div>`;
  todoList.append(newLi);
  todoForm.reset();
  Swal.fire({
    text: `Todo ${todoObj.title} is added successfully`,
    icon: "success",
    timer: 3000,
  });
}

//edit
function onTodoEditHandler(ele) {
  const editId = ele.closest("li").id;
  if (!editId) return;
  updateTodoBtn.dataset.editId = editId;
  const editObj = defaultTodos.find((el) => el.todoId === editId);
  if (!editObj) return;
  todoInputControl.value = editObj.title;
  todoCompleteControl.value = editObj.completeStatus;
  addTodoBtn.classList.add("d-none");
  updateTodoBtn.classList.remove("d-none");
}

function onTodoUpdateHandler() {
  const updateId = this.dataset.editId;
  delete this.dataset.editId;
  console.dir(updateTodoBtn);
  const updateObj = {
    todoId: updateId,
    title: todoInputControl.value,
    completeStatus: todoCompleteControl.value === "true",
  };
  todoForm.reset();
  let updateIndex = defaultTodos.findIndex((el) => el.todoId === updateId);
  if (updateIndex === -1) return;
  defaultTodos[updateIndex] = updateObj;

  const updateLi = document.getElementById(updateId).children;
  updateLi[0].querySelector("strong").innerText = updateObj.title;
  updateLi[0].querySelector("span").innerText = updateObj.completeStatus
    ? "Completed"
    : "Pending";
  updateLi[0].querySelector("span").className = updateObj.completeStatus
    ? "badge bg-success p-2 text-white"
    : "badge bg-danger p-2 text-white";

  updateTodoBtn.classList.add("d-none");
  addTodoBtn.classList.remove("d-none");

  Swal.fire({
    text: `Todo ${updateObj.title} is updated successfully`,
    icon: "success",
    timer: 3000,
  });
}

function onTodoDeleteHandler(ele) {
  const deleteId = ele.closest("li").id;
  if (!deleteId) return;

  Swal.fire({
    title: "Are you sure?",
    text: "You want to delete this todo permenantly?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      const deleteObj = defaultTodos.find((el) => el.todoId === deleteId);
      if (!deleteObj) return;
      const deleteIndex = defaultTodos.findIndex(
        (el) => el.todoId === deleteId,
      );
      if (deleteIndex === -1) return;
      defaultTodos.splice(deleteIndex, 1);
      ele.closest("li").remove();
    }
    Swal.fire({
      text: `Todo ${deleteObj.title} is deleted successfully`,
      icon: "success",
      timer: 3000,
    });
  });
}

todoForm.addEventListener("submit", onFormSubmitHandler);
updateTodoBtn.addEventListener("click", onTodoUpdateHandler);
