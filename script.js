let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

const list = document.getElementById("taskList");
list.innerHTML = "";

tasks.forEach((task, index)=>{
let li = createTaskElement(task, index);
list.appendChild(li);
});

updateProgress();
}

function createTaskElement(task, index){

let li = document.createElement("li");

li.onclick = () => toggleTask(index);

if(task.completed){
li.classList.add("completed");
}

li.innerHTML = `
<div>
<strong>${task.text}</strong><br>
<small>
${task.category} | ${task.priority} | 
${task.dueDate || "No date"} ${task.dueTime || ""}
</small>
</div>

<button class="delete-btn" onclick="deleteTask(${index})">X</button>
`;
let color = "#22c55e"; // low

if(task.priority === "High") color = "#ef4444";
if(task.priority === "Medium") color = "#f59e0b";

li.style.borderLeft = `5px solid ${color}`;
return li;
}

function addTask(){

const input = document.getElementById("taskInput");
const category = document.getElementById("category").value;
const priority = document.getElementById("priority").value;
const dueDate = document.getElementById("dueDate").value;
const dueTime = document.getElementById("dueTime").value;

if(input.value === "") return;

tasks.push({
text: input.value,
completed: false,
category: category,
priority: priority,
dueDate: dueDate,
dueTime: dueTime,
alerted: false
});

input.value = "";

saveTasks();
renderTasks();
}


function deleteTask(index){
tasks.splice(index,1);
saveTasks();
renderTasks();
}

function filterTasks(type){

const list = document.getElementById("taskList");
list.innerHTML = "";

tasks.forEach((task, index)=>{

if(type === "completed" && !task.completed) return;
if(type === "pending" && task.completed) return;

let li = createTaskElement(task, index);
list.appendChild(li);

});
updateProgress();  //hhhhhhhhhhhh
}
updateProgress();

function updateProgress(){

let completed = tasks.filter(t => t.completed).length;

document.getElementById("progress").innerText =
`Completed: ${completed} / ${tasks.length}`;

}

function checkReminders(){
let now = new Date();
console.log(now);



tasks.forEach((task, index)=>{

if(task.dueDate && task.dueTime && !task.alerted){

const taskTime = new Date(task.dueDate + " " + task.dueTime);

if(now >= taskTime && !task.alerted){

task.alerted = true;
saveTasks();

let li = document.createElement("li");

li.onclick = () => toggleTask(index);
alert(`⏰ Reminder: ${task.text}`);

}

}

});

}
function toggleTask(index){
tasks[index].completed = !tasks[index].completed;
saveTasks();
renderTasks();
}

renderTasks();
setInterval(checkReminders, 1000);