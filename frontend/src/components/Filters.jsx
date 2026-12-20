export default function Filters({ filters, onChange }) {
  const set = (e) => onChange({ ...filters, [e.target.name]: e.target.value });
  return (
    <div className="row filters">
      <input name="search" placeholder="Search title…" value={filters.search} onChange={set} />
      <select name="status" value={filters.status} onChange={set}>
        <option value="">All statuses</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      <select name="priority" value={filters.priority} onChange={set}>
        <option value="">All priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
}
