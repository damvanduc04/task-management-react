import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });  

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const addComment = (taskId, comment) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, comments: [...task.comments, comment] }
          : task
      )
    );
  };
  
  const handleAddComment = (taskId, comment) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, comments: [...task.comments, comment] }
          : task
      )
    );
  };
  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  
const totalTasks = tasks.length;
const completedTasks = tasks.filter((t) => t.completed).length;
const pendingTasks = totalTasks - completedTasks;

  return (
    <div style={{ maxWidth: 600, margin: "40px auto" }}>
      <h1>Task Management App</h1>

    <div style={{ marginBottom: 20 }}>
      <strong>Tổng:</strong> {totalTasks} |{" "}
      <strong>Hoàn thành:</strong> {completedTasks} |{" "}
      <strong>Chưa xong:</strong> {pendingTasks}
    </div>

      <TaskForm onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onAddComment={addComment}
      />
    </div>
  );
}

export default App;
