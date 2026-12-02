const addList = document.querySelector(".add-list");
const addBtn = document.querySelector(".addBtn");
const listItem = document.querySelector(".listItem");
const statusDiv = document.querySelector(".status");
const clearAll = document.querySelector(".clearAll");

const taskData = JSON.parse(localStorage.getItem("data")) || [];

function saveData() {
  localStorage.setItem("data", JSON.stringify(taskData));
}

function render() {
  listItem.innerHTML = "";
  statusDiv.innerHTML = "";

  let total = 0;
  let complete = 0;
  let pending = 0;

  if (taskData.length === 0) {
    clearAll.style.display = "none";
    return;
  }

  clearAll.style.display = "block";

  // Total
  function totalFnc() {
    const one = document.createElement("div");
    const totalText = document.createElement("h3");

    one.append(totalText);
    statusDiv.append(one);

    if (taskData.length > 0) {
      for (let i = 0; i < taskData.length; i++) {
        total++;
      }
      totalText.textContent = `Total task: ${total}`;
    }
  }
  totalFnc();
  console.log(total);

  // complete
  const two = document.createElement("div");
  const completeText = document.createElement("h3");

  two.append(completeText);
  statusDiv.append(two);

  for (let i = 0; i < taskData.length; i++) {
    if (taskData[i].completed === true) {
      complete++;
    }
    completeText.textContent = `Completed: ${complete}`;
  }

  // pending
  const three = document.createElement("div");
  const pendingText = document.createElement("h3");

  three.append(pendingText);
  statusDiv.append(three);

  pending = total - complete;
  pendingText.textContent = `Pending: ${pending}`;

  taskData.forEach(function (event) {
    const taskDiv = document.createElement("div");
    const taskName = document.createElement("h4");
    const dltBtn = document.createElement("button");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");

    const editInput = document.createElement("input");
    editInput.classList.add("editInput");

    dltBtn.textContent = "Delete";

    taskDiv.classList.add("taskDiv"); //div
    dltBtn.classList.add("delete");

    taskName.textContent = event.taskTitle;

    taskDiv.append(checkBox);
    taskDiv.append(taskName);
    taskDiv.append(dltBtn);
    taskDiv.append(editBtn);
    listItem.append(taskDiv);

    editBtn.addEventListener("click", function () {
      taskDiv.classList.add("editing");
      const saveBtn = document.createElement("button");
      saveBtn.textContent = "Save";
      saveBtn.classList.add("saveBtn");

      saveBtn.addEventListener("click", function () {
        saveBtn.replaceWith(editBtn);
        event.taskTitle = editInput.value;

        saveData();
        render();
      });

      taskName.replaceWith(editInput);
      editBtn.replaceWith(saveBtn);
      dltBtn.remove();
      checkBox.remove();
    });

    dltBtn.addEventListener("click", deleteFnc);

    checkBox.checked = event.completed;
    if (event.completed === true) {
      taskName.classList.add("positive");
    } else {
      taskName.classList.remove("positive");
    }

    checkBox.addEventListener("change", function () {
      if (checkBox.checked === true) {
        taskName.classList.add("positive");
        event.completed = true;
      } else {
        taskName.classList.remove("positive");
        event.completed = false;
      }
      saveData();
      render();
    });
  });
}

function addTodo() {
  const taskObj = {
    id: Date.now(),
    taskTitle: addList.value,
    completed: false,
  };
  if (addList.value.trim() === "") return;
  taskData.push(taskObj);
  saveData();
  render();
  addList.value = "";

  console.log(taskObj);
}
addBtn.addEventListener("click", addTodo);

function deleteFnc(element) {
  const id = Number(element.target.dataset.id);
  const index = taskData.findIndex((element) => element.id === id);
  taskData.splice(index, 1);
  saveData();
  render();
}

function allClearFnc() {
  clearAll.addEventListener("click", function () {
    taskData.splice(0, taskData.length);
    saveData();
    render();
  });
}
allClearFnc();

render();
