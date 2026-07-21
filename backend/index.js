const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [
    {
        id: 1,
        title: "learn express",
        completed: false
    },
    {
        id: 2,
        title: "Build backend",
        completed: false
    }
];

// GET API
app.get("/task", (req, res) => {
    res.json(tasks);
});

// POST API
app.post("/task", (req, res) => {

    let { title } = req.body;

    if (!title) {
        return res.json({
            message: "title is required"
        });
    }

    let newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    res.json(newTask);
});

// PUT API
app.put("/task/:id", (req, res) => {

    const { id } = req.params;
    const { completed } = req.body;

    if (completed === undefined) {
        return res.status(400).json({
            message: "Completed is required"
        });
    }

    const index = tasks.findIndex(task => task.id === Number(id));

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks[index].completed = completed;

    res.status(200).json(tasks[index]);
});

// DELETE API
app.delete("/task/:id", (req, res) => {

    const id = Number(req.params.id);

    const taskExist = tasks.some((task) => task.id === id);

    if (!taskExist) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks = tasks.filter((task) => task.id !== id);

    res.status(200).json({
        message: "Task deleted successfully"
    });

});

app.listen(3000, () => {
    console.log("Running on port 3000");
});