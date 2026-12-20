import { useState } from 'react';

const empty = { title: '', description: '', priority: 'medium', status: 'todo', dueDate: '' };

export default function TaskForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing ? { ...editing, dueDate: editing.dueDate ? editing.dueDate.slice(0, 10) : '' } : empty
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return setError('Title must be at least 3 characters');
    setSaving(true);
    try {
      await onSave({
        title: form.title,
        description: form.description,
        priority: form.priority,
        status: form.status,
        dueDate: form.dueDate || null,
      });
      if (!editing) setForm(empty);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{editing ? 'Edit task' : 'New task'}</h2>
      {error && <div className="alert">{error}</div>}
      <input name="title" placeholder="Task title" value={form.title} onChange={set} maxLength={100} />
      <textarea name="description" placeholder="Description (optional)" value={form.description} onChange={set} maxLength={500} rows={2} />
      <div className="row">
        <select name="priority" value={form.priority} onChange={set}>
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>
        <select name="status" value={form.status} onChange={set}>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
        <input type="date" name="dueDate" value={form.dueDate} onChange={set} />
      </div>
      <div className="row">
        <button type="submit" disabled={saving}>{saving ? 'Saving…' : editing ? 'Update' : 'Add task'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
