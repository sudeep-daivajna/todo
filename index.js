import express from "express";
// import cors from "cors"

const app = express()

const todos = {
  "todos": [
    {
      "id": 1,
      "title": "Buy groceries",
      "status": "pending",
      "priority": "high",
      "due_date": "2025-10-05T18:00:00Z"
    },
    {
      "id": 2,
      "title": "Finish project report",
      "status": "in_progress",
      "priority": "medium",
      "due_date": "2025-10-07T23:59:00Z"
    },
    {
      "id": 3,
      "title": "Book dentist appointment",
      "status": "completed",
      "priority": "low",
      "due_date": "2025-09-28T09:00:00Z"
    }
  ]
}

app.get("/", (req,res) => {
    res.json(todos)
})

app.listen(3000)