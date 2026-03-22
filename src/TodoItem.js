function TodoItem({ todo, removeTodo, toggleTodo }) {
  return (
    <li className="todo-item">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />
        <span className={todo.completed ? 'completed' : ''}>
          {todo.text}
        </span>
      </div>

      <button onClick={() => removeTodo(todo.id)}>✕</button>
    </li>
  );
}

export default TodoItem;