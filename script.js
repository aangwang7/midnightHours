const inputTasks = document.querySelector(".input-tasks");
const notCompletedTasks = document.querySelector(".not-completed-tasks");
const completedTasks = document.querySelector(".completed-tasks");

inputTasks.addEventListener("keyup", function(e){
    if (e.key === "Enter" && inputTasks.value.trim() !== ""){
        addTask(inputTasks.value);
        inputTasks.value = "";
    }
});

function addTask(text){
    const task = document.createElement("div");
    task.classList.add("task");
    task.textContent = text;

    const deleteTask = document.createElement("i");
    deleteTask.className = "fas fa-trash-alt";
    deleteTask.addEventListener("click", function(){
        task.remove();
    });

    const checkTask = document.createElement("i");
    checkTask.className = "fas fa-check";
    checkTask.addEventListener("click", function(){
        task.removeChild(checkTask);
        completedTasks.appendChild(task);
    });

    task.appendChild(deleteTask);
    task.appendChild(checkTask);
    notCompletedTasks.appendChild(task);
}