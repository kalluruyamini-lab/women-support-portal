import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, categoryLabel } from '../api';

export default function ResourceDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api(`/resources/${id}`).then(setItem).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading...</p>;

  return (
    <article className="card">
      <span className="tag">{categoryLabel(item.category)}</span>
      <h1>{item.title}</h1>
      <p>{item.description}</p>
      {item.contactNumber && <p><strong>Contact:</strong> <a href={`tel:${item.contactNumber}`}>{item.contactNumber}</a></p>}
      {item.websiteLink && <p><a href={item.websiteLink} target="_blank" rel="noreferrer">Visit website</a></p>}
      <p><small>Added on {new Date(item.dateAdded).toLocaleDateString('en-IN')}</small></p>
      <Link to="/resources">Back to resources</Link>
    </article>
  );
}
