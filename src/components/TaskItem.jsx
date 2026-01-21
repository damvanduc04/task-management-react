import { useState } from "react";

function TaskItem({ task, onToggle, onDelete, onAddComment }) {
  const [comment, setComment] = useState("");

  const handleAddComment = () => {
    if (!comment.trim()) return;
  
    onAddComment(task.id, comment);
    setComment("");
  };  
  
  const isOverdue =
    !task.completed && new Date(task.deadline) < new Date();
  
    const borderColor = task.completed
  ? "#999"
  : isOverdue
  ? "red"
  : "#4caf50";

    return (
      <div
      style={{
        border: `2px solid ${borderColor}`,
        padding: 12,
        marginBottom: 10,
        borderRadius: 6,
        background: "#fff",
      }}      
      >
        <h3
          style={{
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </h3>
  
      <p>Deadline: {task.deadline}</p>

      {isOverdue && (
        <p style={{ color: "red", fontWeight: "bold" }}>Quá hạn</p>
      )}

      <div style={{ marginTop: "8px" }}>
        <input
          type="text"
          placeholder="Nhập comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button onClick={handleAddComment}>Add</button>
      </div>
      
      <ul style={{ marginTop: 8 }}>
        {task.comments.length === 0 ? (
          <li style={{ color: "#888" }}>Chưa có comment</li>
        ) : (
          task.comments.map((c, index) => (
            <li key={index}>{c}</li>
          ))
        )}
      </ul>

        <button onClick={() => onToggle(task.id)}>
          {task.completed ? "Hoàn thành" : "Chưa xong"}
        </button>
  
        <button
          onClick={() => onDelete(task.id)}
          style={{ marginLeft: 8, color: "red" }}
        >
          Xoá
        </button>
      </div>
    );
  }
  
  export default TaskItem;
  