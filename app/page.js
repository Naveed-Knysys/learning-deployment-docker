"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState("")

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks")
    const data = await res.json()
    setTasks(data)
  }

  const addTask = async () => {
    await fetch("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title }),
    })
    setTitle("")
    fetchTasks()
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return (
    <div>
      <h1>Task Manager</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      {tasks.map((task) => (
        <div key={task._id}>
          {task.title}
        </div>
      ))}
    </div>
  )
}