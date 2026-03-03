import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function CreateEvent() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      await api.post('/api/events', { title, description, date });
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-card">
      <h2>Create Event</h2>
      <form onSubmit={submit}>
        <label>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} required />
        <label>Date & Time</label>
        <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} required />
        <label>Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
        <button className="btn primary" disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
