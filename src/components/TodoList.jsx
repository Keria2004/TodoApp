import TodoItem from "./TodoItem"
import "./TodoApp.css"

const TodoList = ({ tasks, onDelete, onToggle }) => {
  if (tasks.length === 0) return <p>No tasks yet 🚀</p>
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}

export default TodoList
