import React, { useState } from 'react';
import api from '../services/api';

export default function EventCard({ event, onRegistered }) {
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const userId = user?.id;
  const registered = event.attendees?.some(a => a === userId || a === user?.id || (a?._id === userId));

  const register = async () => {
    try {
      setLoading(true);
      await api.post(`/api/events/register/${event._id}`);
      onRegistered && onRegistered();
      alert('Registered successfully');
    } catch (err) {
      alert(err?.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p className="muted">{new Date(event.date).toLocaleString()}</p>
      <p>{event.description}</p>
      <div className="card-footer">
        <small>Created by: {event.createdBy?.name || 'Unknown'}</small>
        <div>
          <button className="btn" disabled={loading || registered} onClick={register}>
            {registered ? 'Registered' : (loading ? 'Registering...' : 'Register')}
          </button>
        </div>
      </div>
    </div>
  );
}
