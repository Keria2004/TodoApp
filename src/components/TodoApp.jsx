import { useState, useEffect } from "react"
import TodoForm from "./TodoForm"
import TodoList from "./TodoList"
import "./TodoApp.css"

const TodoApp = () => {
  const [task, setTask] = useState("")
  const [todoList, setTodoList] = useState([])
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const stored = localStorage.getItem("todos")
    if (stored) setTodoList(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList))
  }, [todoList])

  const handleAddTask = () => {
    if (task.trim() === "") {
      alert("Task cannot be empty")
      return
    }
    const newTask = { id: Date.now(), name: task, done: false }
    setTodoList([...todoList, newTask])
    setTask("")
  }

  const handleClearTasks = () => setTodoList([])
  const handleDeleteTask = (id) =>
    setTodoList(todoList.filter((task) => task.id !== id))
  const handleToggleTask = (id) =>
    setTodoList(
      todoList.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )

  const filteredList = todoList.filter((task) => {
    if (filter === "active") return !task.done
    if (filter === "completed") return task.done
    return true
  })

  return (
    <div className="todo-container">
      <h1>✅ Todo App</h1>
      <TodoForm
        task={task}
        onChange={setTask}
        onAdd={handleAddTask}
        onClear={handleClearTasks}
      />
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
      <TodoList
        tasks={filteredList}
        onDelete={handleDeleteTask}
        onToggle={handleToggleTask}
      />
    </div>
  )
}

export default TodoApp
