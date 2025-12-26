import { useState, useEffect } from 'react';
import DashboardContent from './DashboardContent';
import axios from 'axios';

export default function Dashboard() {
  const [faculty, setFaculty] = useState(() => {
    const saved = localStorage.getItem('faculty');
    return saved ? JSON.parse(saved) : null;
  });

  const [form, setForm] = useState({ id: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, form);
      localStorage.setItem('faculty', JSON.stringify(res.data.faculty));
      setFaculty(res.data.faculty);
    } catch (err) {
      setError('Invalid ID or password.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('faculty');
    setFaculty(null);
  };

  if (!faculty) {
    return (
      <div className="container py-4">
        <h3 className="mb-3 text-primary">Faculty Login</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <input type="text" name="id" placeholder="Faculty ID" className="form-control mb-2" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" className="form-control mb-2" onChange={handleChange} />
        <button className="btn btn-primary w-100" onClick={handleLogin}>Login</button>
      </div>
    );
  }

  return (
    <>
      <DashboardContent faculty={faculty} />
      <div className="text-end px-4">
        <button className="btn btn-sm btn-outline-danger mt-2" onClick={handleLogout}>Logout</button>
      </div>
    </>
  );
}
