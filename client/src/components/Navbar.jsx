import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  useLocation(); // re-render on page change so login state stays correct
  const navigate = useNavigate();
  const loggedIn = Boolean(localStorage.getItem('token'));

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <nav>
      <Link to="/" className="brand">Women Support Portal</Link>
      <div>
        <Link to="/">Home</Link>
        <Link to="/resources">Resources</Link>
        {loggedIn ? (
          <>
            <Link to="/admin">Dashboard</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/admin/login">Admin</Link>
        )}
      </div>
    </nav>
  );
}
