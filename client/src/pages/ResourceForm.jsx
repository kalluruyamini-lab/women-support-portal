import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api';

const EMPTY = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };

export default function ResourceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!id) return setForm(EMPTY);
    api(`/resources/${id}`)
      .then((data) => setForm({ ...EMPTY, ...data }))
      .catch((e) => setErrors({ server: e.message }));
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const found = {};
    if (!form.title.trim()) found.title = 'Title is required';
    if (!form.category) found.category = 'Select a category';
    if (form.description.trim().length < 20) found.description = 'Minimum 20 characters';
    if (form.websiteLink && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(form.websiteLink.trim())) {
      found.websiteLink = 'Enter a valid URL starting with http or https';
    }
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await api(id ? `/resources/${id}` : '/resources', { method: id ? 'PUT' : 'POST', body: form });
      navigate('/admin');
    } catch (err) {
      setErrors({ server: err.message });
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h1>{id ? 'Edit' : 'Add'} Resource</h1>
      <label>Title<input name="title" value={form.title} onChange={change} /></label>
      {errors.title && <p className="error">{errors.title}</p>}
      <label>Category
        <select name="category" value={form.category} onChange={change}>
          <option value="">Select</option>
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </label>
      {errors.category && <p className="error">{errors.category}</p>}
      <label>Description<textarea name="description" rows="5" value={form.description} onChange={change} /></label>
      {errors.description && <p className="error">{errors.description}</p>}
      <label>Contact Number (optional)<input name="contactNumber" value={form.contactNumber} onChange={change} /></label>
      <label>Website Link (optional)<input name="websiteLink" value={form.websiteLink} onChange={change} /></label>
      {errors.websiteLink && <p className="error">{errors.websiteLink}</p>}
      {errors.server && <p className="error">{errors.server}</p>}
      <button type="submit">Save</button>
    </form>
  );
}
