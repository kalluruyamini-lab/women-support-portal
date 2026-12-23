import { Link } from 'react-router-dom';
import { categoryLabel } from '../api';

export default function ResourceCard({ resource }) {
  const { _id, title, category, description, contactNumber } = resource;
  return (
    <article className="card">
      <span className="tag">{categoryLabel(category)}</span>
      <h3>{title}</h3>
      <p>{description.length > 100 ? `${description.slice(0, 100)}...` : description}</p>
      {contactNumber && <p><strong>Call:</strong> <a href={`tel:${contactNumber}`}>{contactNumber}</a></p>}
      <Link to={`/resources/${_id}`}>View details</Link>
    </article>
  );
}
