"use client";
import { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");
  const [task, setTask] = useState([]);
  const handleAddTask = () => {
    if (value.trim() === "") return;
    const newTask = {
      text: value,
      isDone: false,
    };
    setTask((prev) => [...prev, newTask]);
    setValue("");
  };
  const ToggleIsDone = (index) => {
    setTask((prev) =>
      prev.map((task, i) =>
        i === index ? { ...task, isDone: !task.isDone } : task
      )
    );
  };
  const DeleteTask = (index) => {
    setTask((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <div className="App">
      <input
        className="text-input"
        type="text"
        onChange={(e) => setValue(e.target.value)}
        value={value}
      />
      <button className="add" onClick={handleAddTask}>
        add task
      </button>
      <div className="task-container">
        {task.map((item, index) => {
          return (
            <div key={index} className="task">
              <h1
                style={{
                  textDecoration: item.isDone ? "line-through" : "none",
                }}
              >
                {item.text}
              </h1>
              <input
                type="checkbox"
                className="check"
                checked={item.isDone}
                onChange={() => ToggleIsDone(index)}
              />
              <button onClick={() => DeleteTask(index)} className="delete">
                delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
