import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !deadline) return;

    onAdd({
      id: Date.now(),
      title,
      deadline,
      completed: false,
      comments: [],
    });

    setTitle("");
    setDeadline("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Tên công việc"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        style={{ marginLeft: 8 }}
      />

      <button type="submit" style={{ marginLeft: 8 }}>
        Thêm
      </button>
    </form>
  );
}

export default TaskForm;
