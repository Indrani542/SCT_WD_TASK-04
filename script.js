function addTask(){

let taskInput = document.getElementById("taskInput");
let date = document.getElementById("taskDate").value;
let time = document.getElementById("taskTime").value;

let taskText = taskInput.value;

if(taskText === ""){
alert("Enter a task");
return;
}

let li = document.createElement("li");

li.innerHTML = `
<span onclick="toggleComplete(this)">
${taskText} (${date} ${time})
</span>

<div>
<button onclick="editTask(this)">Edit</button>
<button onclick="deleteTask(this)">Delete</button>
</div>
`;

document.getElementById("taskList").appendChild(li);

taskInput.value="";
}

function deleteTask(btn){
btn.parentElement.parentElement.remove();
}

function toggleComplete(task){
task.classList.toggle("completed");
}

function editTask(btn){

let task = btn.parentElement.previousElementSibling;

let newTask = prompt("Edit task", task.innerText);

if(newTask){
task.innerText = newTask;
}

}