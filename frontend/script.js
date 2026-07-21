const API = "http://localhost:3000/task";

const taskList = document.getElementById("taskList");
const title = document.getElementById("title");
const addBtn = document.getElementById("addBtn");

// GET
async function getTasks() {

    const response = await fetch(API);

    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
        <li>

            <span class="${task.completed ? "completed" : ""}">
                ${task.title}
            </span>

            <div>

                <button onclick="completeTask(${task.id}, ${task.completed})">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>

        </li>
        `;

    });

}

// POST
addBtn.addEventListener("click", async () => {

    if (title.value === "") {

        alert("Enter Task");

        return;

    }

    await fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            title: title.value

        })

    });

    title.value = "";

    getTasks();

});

// PUT
async function completeTask(id, completed) {

    await fetch(`${API}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            completed: !completed

        })

    });

    getTasks();

}

// DELETE
async function deleteTask(id) {

    await fetch(`${API}/${id}`, {

        method: "DELETE"

    });

    getTasks();

}

getTasks();