import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, categoryLabel } from '../api';

export default function AdminDashboard() {
  const [resources, setResources] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/resources').then(setResources).catch((e) => setError(e.message));
  }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this resource?')) return;
    try {
      await api(`/resources/${id}`, { method: 'DELETE' });
      setResources((list) => list.filter((r) => r._id !== id));
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>Admin Dashboard</h1>
      <Link to="/admin/add" className="button">Add Resource</Link>
      {error && <p className="error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Contact</th><th>Actions</th></tr></thead>
          <tbody>
            {resources.map((r) => (
              <tr key={r._id}>
                <td>{r.title}</td>
                <td>{categoryLabel(r.category)}</td>
                <td>{r.contactNumber || '-'}</td>
                <td>
                  <Link to={`/admin/edit/${r._id}`}>Edit</Link>{' '}
                  <button onClick={() => remove(r._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
