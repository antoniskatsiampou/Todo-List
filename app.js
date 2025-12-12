let toDoList = JSON.parse(localStorage.getItem("myToDos")) || [];

const input = document.querySelector("#addAToDo");
const addButton = document.querySelector("#addButton");
const listContainer = document.querySelector("#displayToDos");

displayList();

function displayList() {
  listContainer.innerHTML = "";

  for (let i = 0; i < toDoList.length; i++) {
    const nextToDo = toDoList[i];

    const div = document.createElement("div");
    div.className = "flex justify-between items-center bg-white/5 py-2 px-3 rounded-xl border border-white/10 shadow-sm backdrop-blur-md transition-all hover:bg-white/10 group";

    const p = document.createElement("p");
    p.className = "text-white font-medium text-lg text-left pl-2 break-words";
    p.textContent = `${i + 1}. ${nextToDo}`;

    const img = document.createElement("img");
    img.src = "images/remove.svg";
    img.className = "w-6 h-6 cursor-pointer hover:scale-125 transition-transform brightness-0 invert opacity-80 hover:opacity-100";

    img.addEventListener("click", () => {
      removeItem(i);
    });

    div.appendChild(p);
    div.appendChild(img);

    listContainer.appendChild(div);
  }
}

function saveToLocalStorage() {
  localStorage.setItem("myToDos", JSON.stringify(toDoList));
}

addButton.addEventListener("click", function addToDo() {
  const name = input.value;

  if (name.trim() === "") {
    window.alert("Please enter something");
    return;
  }
  toDoList.push(name);
  saveToLocalStorage();
  input.value = "";
  displayList();
})

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addButton.click();
  }
})

function removeItem(index) {
  toDoList.splice(index, 1);
  saveToLocalStorage();
  displayList();
}