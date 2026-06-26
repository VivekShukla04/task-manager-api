import { useState, useEffect, useCallback } from 'react';
import { tasksApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [total, setTotal] = useState(0);
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium' });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filter, setFilter] = useState({ completed: '', priority: '' });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter.completed !== '') params.completed = filter.completed === 'true';
      if (filter.priority) params.priority = filter.priority;
      const res = await tasksApi.list(params);
      setTasks(res.data.tasks);
      setTotal(res.data.total);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const clearMessages = () => {
    setTimeout(() => { setError(''); setSuccess(''); }, 3000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    setError('');
    setSuccess('');
    try {
      if (editingId) {
        await tasksApi.update(editingId, form);
        setSuccess('Task updated!');
      } else {
        await tasksApi.create(form);
        setSuccess('Task created!');
      }
      setForm({ title: '', description: '', priority: 'medium' });
      setEditingId(null);
      fetchTasks();
      clearMessages();
    } catch (err) {
      setError(err.response?.data?.detail || 'Operation failed');
      clearMessages();
    }
  };

  const handleEdit = (task) => {
    setForm({ title: task.title, description: task.description, priority: task.priority });
    setEditingId(task.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggle = async (task) => {
    try {
      await tasksApi.update(task.id, { completed: !task.completed });
      fetchTasks();
    } catch (err) {
      setError('Failed to update task');
      clearMessages();
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await tasksApi.delete(id);
      setSuccess('Task deleted!');
      fetchTasks();
      clearMessages();
    } catch (err) {
      setError('Failed to delete task');
      clearMessages();
    }
  };

  const handleCancelEdit = () => {
    setForm({ title: '', description: '', priority: 'medium' });
    setEditingId(null);
  };

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>My Tasks ({total})</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select
            value={filter.completed}
            onChange={(e) => setFilter({ ...filter, completed: e.target.value })}
            style={{ padding: '6px 10px', borderRadius: 6, background: '#1e293b', color: '#e2e8f0', border: '1px solid #334155', fontSize: '0.85rem' }}
          >
            <option value="">All Tasks</option>
            <option value="false">Active</option>
            <option value="true">Completed</option>
          </select>
          <select
            value={filter.priority}
            onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
            style={{ padding: '6px 10px', borderRadius: 6, background: '#1e293b', color: '#e2e8f0', border: '1px solid #334155', fontSize: '0.85rem' }}
          >
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="task-form" onSubmit={handleCreate}>
        <div className="form-group">
          <label>{editingId ? 'Edit Task' : 'New Task'}</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Task title..."
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <input
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Optional description"
          />
        </div>
        <div style={{ display: 'flex', gap: 8, alignSelf: 'end' }}>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            style={{ height: 40, padding: '0 10px', borderRadius: 8, background: '#0f172a', color: '#e2e8f0', border: '1px solid #334155' }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          {editingId && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary" style={{ width: 'auto', whiteSpace: 'nowrap' }}>
            {editingId ? 'Update' : 'Add Task'}
          </button>
        </div>
      </form>

      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="loading" style={{ border: '1px dashed #334155', borderRadius: 12, padding: 40 }}>
          No tasks yet. Create your first task above!
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
              <div className="task-info">
                <div className="task-title">{task.title}</div>
                {task.description && <div className="task-desc">{task.description}</div>}
                <div className="task-meta">
                  <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  {task.completed && <span className="badge badge-completed">Completed</span>}
                  <span style={{ color: '#64748b' }}>
                    Created: {new Date(task.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="task-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => handleToggle(task)}>
                  {task.completed ? '↩' : '✓'}
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(task)}>
                  ✎
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task.id)}>
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
