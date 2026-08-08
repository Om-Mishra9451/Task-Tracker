export default function TaskCard({ task, onToggleStatus, onDeleteTask }) {
  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`badge priority-${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-status">
        Status: <strong>{task.completed ? 'Completed ✓' : 'Pending'}</strong>
      </div>
      <div className="task-actions">
        <button
          onClick={() => onToggleStatus(task.id)}
          className="btn-status"
        >
          {task.completed ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button
          onClick={() => onDeleteTask(task.id)}
          className="btn-delete"
        >
          Delete
        </button>
      </div>
    </div>
  );
}