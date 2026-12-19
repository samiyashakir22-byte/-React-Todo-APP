import React, { useState } from "react";

// 1. Header Component (Props use kar raha hai)
function Header({ title, totalTasks }) {
  return (
    <div style={{ textAlign: "center", marginBottom: "20px" }}>
      <h2>{title}</h2>
      <p>Total Tasks: {totalTasks}</p>
    </div>
  );
}

// 2. TodoItem Component (Props ke zariye task aur delete function le raha hai)
function TodoItem({ task, index, deleteTask }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f4f4f4",
        padding: "10px",
        marginBottom: "8px",
        borderRadius: "5px",
      }}
    >
      <span>{task}</span>
      <button
        onClick={() => deleteTask(index)}
        style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "5px 10px",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </li>
  );
}

// 3. Main App Component (State manage kar raha hai)
function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Task add karne ka function
  const addTask = () => {
    if (inputValue.trim() === "") return; // Khali task add na ho
    setTasks([...tasks, inputValue]);
    setInputValue(""); // Input box clear karne ke liye
  };

  // Task delete karne ka function
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "30px auto", fontFamily: "Arial" }}>
      {/* Header component ko props bheje */}
      <Header title="My React To-Do App" totalTasks={tasks.length} />

      {/* Input aur Add Button */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Naya task likhein..."
          style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button
          onClick={addTask}
          style={{
            background: "green",
            color: "white",
            border: "none",
            padding: "8px 15px",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </div>

      {/* Tasks ki List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task, index) => (
          <TodoItem
            key={index}
            task={task}
            index={index}
            deleteTask={deleteTask}
          />
        ))}
      </ul>
    </div>
  );
}

// Yeh line zaroori hai warna OneCompiler mein error aayega
export default App;
