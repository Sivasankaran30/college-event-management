import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EventCard from '../components/EventCard';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const fetchEvents = async () => {
    try {
      setLoading(true); setError(null);
      const res = await api.get('/api/events');
      setEvents(res.data);
    } catch (err) {
      setError('Failed to load events');
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchEvents(); }, []);

  return (
    <div>
      <div className="header-row">
        <h1>Upcoming Events</h1>
        {user?.role === 'admin' && <Link to="/create" className="btn">Create Event</Link>}
      </div>
      {loading && <p>Loading events...</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {events.map(ev => (
          <EventCard key={ev._id} event={ev} onRegistered={fetchEvents} />
        ))}
      </div>
    </div>
  );
}
