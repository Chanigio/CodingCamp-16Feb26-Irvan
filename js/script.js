let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats(){
    const total = tasks.length;
    const completed = tasks.filter(t => t.done).length;
    const pending = total - completed;
    const progress = total ? Math.round((completed/total)*100) : 0;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("completedCount").textContent = completed;
    document.getElementById("pendingCount").textContent = pending;
    document.getElementById("progressPercent").textContent = progress + "%";
    document.getElementById("progressBar").style.width = progress + "%";
}

function render(){
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchInput").value.toLowerCase();
    list.innerHTML = "";

    const filtered = tasks.filter(t => t.text.toLowerCase().includes(search));

    if(filtered.length === 0){
        list.innerHTML = `<tr><td colspan="4" class="empty">No tasks found</td></tr>`;
        updateStats();
        return;
    }

    filtered.forEach((task, index) => {
        list.innerHTML += `
            <tr>
                <td>${task.text}</td>
                <td>${task.date || "-"}</td>
                <td>
                    <span class="status ${task.done ? 'done':'pending-status'}">
                        ${task.done ? "Completed":"Pending"}
                    </span>
                </td>
                <td>
                    <button class="btn complete-btn" onclick="toggle(${index})">✓</button>
                    <button class="btn delete-btn" onclick="removeTask(${index})">X</button>
                </td>
            </tr>
        `;
    });

    updateStats();
}

function addTask(){
    const text = document.getElementById("taskInput").value.trim();
    const date = document.getElementById("dateInput").value;

    if(text === "") return;

    tasks.push({text, date, done:false});
    save();
    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";
    render();
}

function toggle(index){
    tasks[index].done = !tasks[index].done;
    save();
    render();
}

function removeTask(index){
    tasks.splice(index,1);
    save();
    render();
}

function deleteAll(){
    tasks = [];
    save();
    render();
}

document.getElementById("searchInput").addEventListener("input", render);

render();