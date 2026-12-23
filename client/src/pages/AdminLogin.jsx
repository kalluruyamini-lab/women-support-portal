import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (!form.password) return setError('Password is required');
    try {
      const data = await api('/auth/login', { method: 'POST', body: form });
      localStorage.setItem('token', data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h1>Admin Login</h1>
      <label>Email<input type="email" name="email" value={form.email} onChange={change} /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={change} /></label>
      {error && <p className="error">{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}
