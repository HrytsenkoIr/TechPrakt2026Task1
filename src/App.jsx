import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
      <div className="todo-container">
        <h2>Трекер завдань</h2>

        <form onSubmit={handleAddTask}>
          <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Введіть завдання..."
          />
          <button type="submit">Додати</button>
        </form>

        <ul>
          {tasks.map(task => (
              <li
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  style={{
                    textDecoration: task.completed ? 'line-through' : 'none',
                    cursor: 'pointer'
                  }}
              >
                {task.text}
              </li>
          ))}
        </ul>
      </div>
  );
}


export default App;