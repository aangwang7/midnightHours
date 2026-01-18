const inputTasks = document.querySelector(".input-tasks");
const colorPicker = document.querySelector(".task-color-picker");
const notCompletedTasks = document.querySelector(".not-completed-tasks");
const completedTasks = document.querySelector(".completed-tasks");

window.onload = loadTasks;

inputTasks.addEventListener("keyup", function(e){
    if (e.key === "Enter" && inputTasks.value.trim() !== ""){
        addTask(inputTasks.value, colorPicker.value);
        inputTasks.value = "";
        saveTasks();
    }
});

function addTask(text, color, isCompleted = false){
    const task = document.createElement("div");
    task.classList.add("task");
    task.style.borderLeftColor = color;
    task.style.backgroundColor = "#e2e4ef";
    task.draggable = true;

    const taskContent = document.createElement("span");
    taskContent.textContent = text;
    task.appendChild(taskContent);

    const deleteTask = document.createElement("icon");
    deleteTask.className = "fas fa-trash-alt";
    deleteTask.onclick = () => {
        task.remove();
        saveTasks();
    };

    const checkTask = document.createElement("icon");
    checkTask.className = "fas fa-check";
    checkTask.onclick = () => {
        task.removeChild(checkTask);
        completedTasks.appendChild(task);
        saveTasks();
    };

    task.appendChild(deleteTask);
    task.appendChild(checkTask);
    
    if(isCompleted){
        completedTasks.appendChild(task);
    } else{
        notCompletedTasks.appendChild(task);
    };

    task.addEventListener("dragstart", () => task.classList.add("dragging"));
    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
        saveTasks();
    });
}

[notCompletedTasks, completedTasks].forEach(zone => {
    zone.addEventListener("dragover", t => {
        t.preventDefault();
        const dragging = document.querySelector(".dragging");
        zone.appendChild(dragging);
    });
});

function saveTasks(){
    const tasks = [];
    document.querySelectorAll(".task").forEach(t => {
            tasks.push({
                text: t.querySelector("span").textContent,
                color: t.style.borderLeftColor,
                completed: t.parentElement.classList.contains("completed-tasks")
            });
        });
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("myTasks") || "[]");
    saved.forEach(t => addTask(t.text, t.color, t.completed))
}

function playSound(id){
    const audio = document.getElementById(id);
    const button = document.getElementById(`play-${id}`);

    if(audio.paused){
        audio.play();
        button.style.backgroundImage = "url('https://img.icons8.com/android/24/000000/pause.png')";
    } else {
        audio.pause();
        button.style.backgroundImage = "url('https://img.icons8.com/android/24/000000/play.png')";
    }
}