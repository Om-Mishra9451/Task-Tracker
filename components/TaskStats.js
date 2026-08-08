export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="stats-bar">
      <div>Total: <strong>{total}</strong></div>
      <div>Completed: <strong>{completed}</strong></div>
      <div>Pending: <strong>{pending}</strong></div>
    </div>
  );
}