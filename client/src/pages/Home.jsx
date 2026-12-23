import { Link } from 'react-router-dom';
import { CATEGORIES } from '../api';

export default function Home() {
  return (
    <>
      <h1>Know your rights. Find help.</h1>
      <p>Information about women's rights, government schemes, helplines and support organizations. No login needed.</p>
      <div className="grid">
        {CATEGORIES.map((c) => (
          <Link key={c.value} to={`/resources?category=${c.value}`} className="card">
            <h3>{c.label}</h3>
          </Link>
        ))}
      </div>
    </>
  );
}
