import { useState, useEffect } from "react";

function Todo() {
  const [task, setTask] = useState(""); // Single task input
  const [tasks, setTasks] = useState([]); // List of tasks
  const [error, setError] = useState(""); // Error message
  const [success, setSuccess] = useState(""); // Success message
  const [focus, setFocus] = useState(false); // Input focus state

  const MAX_TASK_LENGTH = 100; // Maximum task length

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error("Error loading tasks from localStorage:", error);
      }
    }
  }, []); // Empty dependency array - runs only on mount

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]); // Runs whenever tasks array changes

  // Clear error/success messages
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 3000); // Clear after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // Validation function
  const validateTask = (taskText) => {
    if (!taskText.trim()) {
      setError("Task cannot be empty");
      return false;
    }
    if (taskText.trim().length < 3) {
      setError("Task must be at least 3 characters");
      return false;
    }
    if (taskText.length > MAX_TASK_LENGTH) {
      setError(`Task cannot exceed ${MAX_TASK_LENGTH} characters`);
      return false;
    }
    // Check for duplicate tasks
    if (
      tasks.some((t) => t.title.toLowerCase() === taskText.trim().toLowerCase())
    ) {
      setError("This task already exists");
      return false;
    }
    return true;
  };

  // Add task function
  const addTask = (e) => {
    e.preventDefault(); // Prevent form reload
    setError("");
    setSuccess("");

    if (!validateTask(task)) {
      return;
    }

    const newTask = {
      id: Date.now(), // Unique ID
      title: task.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask(""); // Clear input
    setSuccess("Task added successfully!");
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setSuccess("Task deleted!");
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  // Handle input change with character limit
  const handleTaskChange = (e) => {
    const value = e.target.value;
    if (value.length <= MAX_TASK_LENGTH) {
      setTask(value);
      setError(""); // Clear error when user starts typing
    }
  };

  return (
    <div style={styles.container}>
      <h1>Todo App</h1>

      {/* Error Message */}
      {error && <div style={styles.errorMessage}>⚠️ {error}</div>}

      {/* Success Message */}
      {success && <div style={styles.successMessage}>✓ {success}</div>}

      {/* Form */}
      <form onSubmit={addTask} style={styles.form}>
        <div style={styles.formWrapper}>
          <input
            type="text"
            placeholder="Enter new task..."
            value={task}
            onChange={handleTaskChange}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            maxLength={MAX_TASK_LENGTH}
            style={{
              ...styles.input,
              borderColor: focus ? "#667eea" : "#e0e0e0",
              boxShadow: focus ? "0 0 8px rgba(102, 126, 234, 0.3)" : "none",
            }}
          />
          <button
            type="submit"
            style={{
              ...styles.button,
              opacity: task.trim().length < 3 ? 0.5 : 1,
              cursor: task.trim().length < 3 ? "not-allowed" : "pointer",
            }}
            disabled={task.trim().length < 3}
          >
            Add Task
          </button>
        </div>
        <div style={styles.charCounter}>
          {task.length}/{MAX_TASK_LENGTH} characters
        </div>
      </form>

      {/* Task List */}
      <ul style={styles.list}>
        {tasks.length === 0 ? (
          <li style={styles.emptyState}>
            No tasks yet. Add one to get started! 🚀
          </li>
        ) : (
          tasks.map((t) => (
            <li key={t.id} style={styles.listItem}>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(t.id)}
                style={styles.checkbox}
              />
              <span
                onClick={() => toggleComplete(t.id)}
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                  cursor: "pointer",
                  color: t.completed ? "#999" : "#333",
                  flex: 1,
                  textAlign: "left",
                }}
              >
                {t.title}
              </span>
              <button onClick={() => deleteTask(t.id)} style={styles.deleteBtn}>
                ❌
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Task Stats */}
      {tasks.length > 0 && (
        <div style={styles.stats}>
          <p>
            Total: {tasks.length} | Completed:{" "}
            {tasks.filter((t) => t.completed).length} | Pending:{" "}
            {tasks.filter((t) => !t.completed).length}
          </p>
        </div>
      )}
    </div>
  );
}

// Enhanced inline styles
const styles = {
  container: {
    textAlign: "center",
    marginTop: "20px",
    fontFamily: "Arial",
    padding: "20px",
    maxWidth: "600px",
    margin: "20px auto",
  },
  form: {
    marginBottom: "30px",
    backgroundColor: "#f9f9f9",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },
  formWrapper: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
  },
  input: {
    flex: 1,
    padding: "12px",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "16px",
    fontFamily: "Arial",
    transition: "all 0.3s ease",
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  charCounter: {
    fontSize: "12px",
    color: "#999",
    marginTop: "8px",
  },
  errorMessage: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "15px",
    border: "1px solid #f5c6cb",
    animation: "slideDown 0.3s ease",
  },
  successMessage: {
    backgroundColor: "#d4edda",
    color: "#155724",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "15px",
    border: "1px solid #c3e6cb",
    animation: "slideDown 0.3s ease",
  },
  list: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
  },
  listItem: {
    margin: "10px 0",
    display: "flex",
    justifyContent: "flex-start",
    gap: "12px",
    alignItems: "center",
    padding: "12px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    borderLeft: "4px solid #667eea",
    transition: "all 0.3s ease",
  },
  checkbox: {
    cursor: "pointer",
    width: "20px",
    height: "20px",
  },
  deleteBtn: {
    cursor: "pointer",
    backgroundColor: "transparent",
    border: "none",
    fontSize: "18px",
    padding: "4px 8px",
    transition: "all 0.3s ease",
  },
  emptyState: {
    padding: "30px",
    color: "#999",
    fontSize: "18px",
    listStyle: "none",
  },
  stats: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f0f0f0",
    borderRadius: "8px",
    fontSize: "14px",
    color: "#555",
  },
};

export default Todo;
