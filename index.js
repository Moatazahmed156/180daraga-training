const express = require("express")
const fs = require("fs")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

const FILE = "tasks.json"


/* Read tasks */

function getTasks() {
 const data = fs.readFileSync(FILE)
 return JSON.parse(data)
}


/* Save tasks */

function saveTasks(tasks) {
 fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2))
}




/* GET all tasks */

app.get("/tasks", (req, res) => {

 const tasks = getTasks()

 res.json(tasks)

})




/* ADD task */

app.post("/tasks", (req, res) => {

 const tasks = getTasks()

 const { title, duration, date } = req.body

 const newTask = {
  id: Date.now(),
  title,
  duration,
  date
 }

 tasks.push(newTask)

 saveTasks(tasks)

 res.json(newTask)

})




/* DELETE task */

app.delete("/tasks/:id", (req, res) => {

 const tasks = getTasks()

 const id = Number(req.params.id)

 const filteredTasks = tasks.filter(task => task.id !== id)

 saveTasks(filteredTasks)

 res.json({ message: "Task deleted" })

})



app.listen(5000, () => {
 console.log("Server running on port 5000")
})