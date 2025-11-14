import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    // simulate register -> redirect to login
    nav('/');
  };

  return (
    <div className="card">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="button" style={{marginTop:8}}>Register</button>
      </form>
      <p>Already have an account? <Link className="link" to="/">Login</Link></p>
    </div>
  );
}
