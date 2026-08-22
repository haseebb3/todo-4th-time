const ul = document.getElementById("list");
const addTodoBtn = document.getElementById("addTodoBtn");
const updateTodoBtn = document.getElementById("updateTodoBtn");
const todoInput = document.getElementById("todoInput");
const form = document.getElementById("form");

const todosArray = [
  {
    todo: "Javascript",
    id: "123",
  },
  {
    todo: "Typescript",
    id: "124",
  },
  {
    todo: "Angular",
    id: "125",
  },
  {
    todo: "Node.js",
    id: "126",
  },
];


//read
function createTodo(arr) {
  let result = ``;
  arr.forEach((el) => {
    result += `
          <li id=${el.id} class="list-group-item d-flex justify-content-between align-items-center">
            <strong>${el.todo}</strong>
            <div>
              <i onclick="onEditHandler(this)" class="fa-solid fa-pen-to-square fa-2x text-primary mr-3"></i>
              <i onclick="onTodoDeleteHandler(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
            </div>
          </li>
    `;
  });

  ul.innerHTML = result;
}

createTodo(todosArray);


//create
function onSubmitHandler(eve) {
  eve.preventDefault();
  let newTodoObj = {
    todo: todoInput.value,
    id: Date.now().toString(),
  };


  let li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-items-center";
  li.setAttribute("id", Date.now().toString());
  li.innerHTML = `<strong>${newTodoObj.todo}</strong>
                  <div class="todoIcons">
                    <i onclick="onEditHandler(this)" class="fa-solid fa-pen-to-square fa-2x text-primary mr-2" role="button"></i>
                    <i onclick="onTodoDeleteHandler(this)" role="button" class="fa-solid fa-trash-can fa-2x text-danger delete" ></i>
                  </div>`;

  ul.append(li);
  Swal.fire({
    icon: "success",
    text: "Todo added successfully",
    timer: 3000,
  });
}

//edit and update

function onEditHandler(ele){
  let edit_id = ele.closest("li").id;
  let edit_obj = todosArray.find(el => el.id === edit_id);
  console.log(edit_obj);
  todoInput.value = edit_obj.todo;
addTodoBtn.classList.add("d-none");
updateTodoBtn.classList.remove("d-none");
updateTodoBtn.setAttribute("data-update-id", edit_id);
}

function onUpdateHandler(){
  let update_id  = this.dataset.updateId;
  console.log(update_id);
  
  let updated_obj = {
    todo : todoInput.value,
    id : update_id
  }
  let update_idx = todosArray.findIndex(el => el.id === update_id);
  todosArray[update_idx] = updated_obj;
 document.getElementById(update_id).querySelector("strong").innerText = updated_obj.todo;
 form.reset();
 Swal.fire({
  icon : "success",
  text : "Todo updated successfully",
  timer : 3000
 });

 addTodoBtn.classList.remove("d-none");
 updateTodoBtn.classList.add("d-none");
}

form.addEventListener("submit", onSubmitHandler);
updateTodoBtn.addEventListener("click", onUpdateHandler);
