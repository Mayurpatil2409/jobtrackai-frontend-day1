import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddJob from './pages/AddJob';
import PrivateRoute from './components/PrivateRoute';

function App(){
  const [logged, setLogged] = useState(Boolean(localStorage.getItem('jwt')));
  return (
    <BrowserRouter>
      <div className="container">
        <div className="card header">
          <h2>JobTrackAI</h2>
          <div>
            {logged ? <button className="button" onClick={() => { localStorage.removeItem('jwt'); setLogged(false); window.location='/'; }}>Logout</button> : null}
          </div>
        </div>
        <Routes>
          <Route path="/" element={logged ? <Navigate to="/dashboard" /> : <Login onLogin={() => setLogged(true)} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/add-job" element={<PrivateRoute><AddJob /></PrivateRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
