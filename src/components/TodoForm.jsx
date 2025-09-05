import "./TodoApp.css"

const TodoForm = ({ task, onChange, onAdd, onClear }) => {
  return (
    <div className="todo-form">
      <input
        type="text"
        placeholder="Enter a task..."
        value={task}
        onChange={(e) => onChange(e.target.value)}
      />
      <button onClick={onAdd}>Add</button>
      <button onClick={onClear}>Clear All</button>
    </div>
  )
}
export default TodoForm
