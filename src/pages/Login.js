import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAuthToken } from '../api/api';

export default function Login({ onLogin }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    // simulate login: store dummy token
    localStorage.setItem('jwt', 'dummy_token');
    setAuthToken('dummy_token');
    if(onLogin) onLogin();
    nav('/dashboard');
  };

  return (
    <div className="card">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="button" style={{marginTop:8}}>Login</button>
      </form>
      <p>Don't have an account? <Link className="link" to="/register">Register</Link></p>
    </div>
  );
}
