import "./TodoApp.css"

const TodoItem = ({ task, onDelete, onToggle }) => {
  return (
    <li className="todo-item">
      <span onClick={() => onToggle(task.id)} style={{ cursor: "pointer" }}>
        {task.name}
      </span>
      <div>
        <button onClick={() => onDelete(task.id)}>❌</button>
      </div>
    </li>
  )
}

export default TodoItem
