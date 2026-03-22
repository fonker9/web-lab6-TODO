import { useState, useEffect } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const activeTodos = todos.filter(todo => !todo.completed);
  const doneTodos = todos.filter(todo => todo.completed);

  return (
    <div className="app">
      <div className="todo-container">
        <h1>TODO App</h1>

        <TodoForm addTodo={addTodo} />

        <h2>Active</h2>
        <TodoList 
          todos={activeTodos} 
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />

        <h2>Done</h2>
        <TodoList 
          todos={doneTodos} 
          removeTodo={removeTodo}
          toggleTodo={toggleTodo}
        />
      </div>
    </div>
  );
}

export default App;