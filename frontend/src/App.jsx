import { useCallback, useEffect, useState } from 'react';
import * as api from './api';
import TaskForm from './components/TaskForm.jsx';
import TaskItem from './components/TaskItem.jsx';
import Filters from './components/Filters.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setTasks(await api.getTasks(filters));
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const t = setTimeout(load, 250); // debounce search typing
    return () => clearTimeout(t);
  }, [load]);

  const handleSave = async (data) => {
    if (editing) await api.updateTask(editing._id, data);
    else await api.createTask(data);
    setEditing(null);
    await load();
  };

  const handleStatus = async (task, status) => {
    try {
      await api.updateTask(task._id, { status });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.deleteTask(task._id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const counts = {
    todo: tasks.filter((t) => t.status === 'todo').length,
    progress: tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  };

  return (
    <div className="container">
      <h1>TaskFlow</h1>
      <p className="subtitle">
        {counts.todo} to do · {counts.progress} in progress · {counts.done} done
      </p>

      <TaskForm key={editing?._id || 'new'} editing={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
      <Filters filters={filters} onChange={setFilters} />

      {error && <div className="alert">{error}</div>}
      {loading && <p className="muted">Loading…</p>}
      {!loading && tasks.length === 0 && !error && <p className="muted">No tasks found. Add one above!</p>}

      <ul className="task-list">
        {tasks.map((t) => (
          <TaskItem key={t._id} task={t} onEdit={setEditing} onDelete={handleDelete} onStatus={handleStatus} />
        ))}
      </ul>
    </div>
  );
}
