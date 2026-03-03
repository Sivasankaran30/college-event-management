import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch (e) { return null; }
  })();

  return (
    <div>
      <nav className="nav">
        <Link to="/" className="brand">College Events</Link>
        <div>
          {token ? (
            <>
              <span className="nav-user">{user?.name}</span>
              <button className="btn ghost" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn ghost">Login</Link>
              <Link to="/register" className="btn ghost">Register</Link>
            </>
          )}
        </div>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/create" element={<PrivateRoute adminOnly><CreateEvent /></PrivateRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
