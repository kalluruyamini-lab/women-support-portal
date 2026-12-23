import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api';
import ResourceCard from '../components/ResourceCard';

export default function ResourceList() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState('');
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const category = params.get('category') || '';

  useEffect(() => {
    api('/resources')
      .then(setResources)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const shown = resources.filter(
    (r) =>
      (!category || r.category === category) &&
      r.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <h1>Resources</h1>
      <div className="filters">
        <input aria-label="Search by title" placeholder="Search by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Category" value={category} onChange={(e) => setParams(e.target.value ? { category: e.target.value } : {})}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && shown.length === 0 && <p>No resources found.</p>}
      <div className="grid">
        {shown.map((r) => <ResourceCard key={r._id} resource={r} />)}
      </div>
    </>
  );
}
