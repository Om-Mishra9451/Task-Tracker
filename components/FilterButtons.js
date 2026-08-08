export default function FilterButtons({ currentFilter, onFilterChange }) {
  const filters = ['All', 'Pending', 'Completed'];

  return (
    <div className="filter-container">
      {filters.map((f) => (
        <button
          key={f}
          className={`filter-btn ${currentFilter === f ? 'active' : ''}`}
          onClick={() => onFilterChange(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}