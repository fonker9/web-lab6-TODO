import { useState } from 'react';

const MAX_LENGTH = 30;

function TodoForm({ addTodo }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = input.trim();

    if (!trimmed) return;
    if (trimmed.length > MAX_LENGTH) return;

    addTodo(trimmed);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Введите задачу..."
        maxLength={MAX_LENGTH}
      />

      <button type="submit">+</button>

      <div className="char-counter">
        {input.length}/{MAX_LENGTH}
      </div>
    </form>
  );
}

export default TodoForm;