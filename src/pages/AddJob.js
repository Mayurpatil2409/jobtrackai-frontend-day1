import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddJob(){
  const [title,setTitle]=useState('');
  const [company,setCompany]=useState('');
  const [location,setLocation]=useState('');
  const [jobDesc,setJobDesc]=useState('');
  const [status,setStatus]=useState('Applied');
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    // for Day1 we just go back to dashboard (no backend)
    alert('Job saved (local demo). In Day 2 this will call backend API.');
    nav('/dashboard');
  };

  return (
    <div className="card">
      <h3>Add Job</h3>
      <form onSubmit={submit}>
        <input className="input" placeholder="Job Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="input" placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} />
        <input className="input" placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
        <textarea className="input" placeholder="Job Description" rows="6" value={jobDesc} onChange={e=>setJobDesc(e.target.value)} />
        <select className="input" value={status} onChange={e=>setStatus(e.target.value)}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
        <div style={{display:'flex', gap:8}}>
          <button className="button" style={{marginTop:8}}>Save</button>
          <button type="button" className="button" style={{background:'#6b7280', marginTop:8}} onClick={()=>nav('/dashboard')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
