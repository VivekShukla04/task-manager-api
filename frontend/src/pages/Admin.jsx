import { useState, useEffect } from 'react';
import { adminApi } from '../services/api';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminApi.listUsers()
      .then((res) => setUsers(res.data))
      .catch((err) => setError(err.response?.data?.detail || 'Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>Admin Panel</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ background: '#1e293b', borderRadius: 12, border: '1px solid #334155', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#0f172a', textAlign: 'left' }}>
              <th style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '0.85rem' }}>ID</th>
              <th style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '0.85rem' }}>Username</th>
              <th style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '0.85rem' }}>Email</th>
              <th style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '0.85rem' }}>Role</th>
              <th style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '0.85rem' }}>Active</th>
              <th style={{ padding: '12px 16px', color: '#94a3b8', fontSize: '0.85rem' }}>Joined</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#64748b' }}>Loading...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#64748b' }}>No users found</td></tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} style={{ borderTop: '1px solid #334155' }}>
                  <td style={{ padding: '12px 16px', color: '#64748b' }}>{u.id}</td>
                  <td style={{ padding: '12px 16px' }}>{u.username}</td>
                  <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{u.email}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span className="role-badge">{u.role}</span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    {u.is_active ? '✅' : '❌'}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#64748b', fontSize: '0.85rem' }}>
                    {u.created_at ? new Date(u.created_at).toLocaleDateString() : '-'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
