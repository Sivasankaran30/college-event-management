import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function parseJwt(token) {
  try { return JSON.parse(atob(token.split('.')[1])); } catch (e) { return null; }
}

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      const res = await api.post('/api/auth/register', { name, email, password });
      const { token, user } = res.data;
      if (!token) throw new Error('No token returned from server');
      localStorage.setItem('token', token);
      const userObj = user || parseJwt(token);
      localStorage.setItem('user', JSON.stringify(userObj));
      navigate('/dashboard');
    } catch (err) {
      console.error('Register error', err);
      setError(err?.response?.data?.message || err.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-card">
      <h2>Create account</h2>
      <form onSubmit={submit}>
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} required />
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button className="btn primary" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
