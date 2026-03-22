import TodoItem from './TodoItem';

function TodoList({ todos, removeTodo, toggleTodo }) {
  if (todos.length === 0) return <p>Список пуст</p>;

  return (
    <ul>
      {todos.map(todo => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;