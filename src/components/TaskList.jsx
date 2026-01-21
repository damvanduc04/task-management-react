import TaskItem from "./TaskItem";

function TaskList({ tasks, onToggle, onDelete, onAddComment }) {
  if (tasks.length === 0) {
    return <p>Chưa có công việc nào</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onAddComment={onAddComment}
        />
      ))}
    </div>
  );
}

export default TaskList;
