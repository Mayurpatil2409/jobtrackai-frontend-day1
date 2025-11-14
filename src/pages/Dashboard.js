import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  // static sample jobs for Day1 UI
  const [jobs, setJobs] = useState([
    { id:1, title:'Java Backend Developer', company:'Acme Corp', status:'Applied', matchScore: 82 },
    { id:2, title:'Frontend Engineer', company:'Beta LLC', status:'Interview', matchScore: 76 }
  ]);

  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>Your Jobs</h3>
        <Link className="link" to="/add-job"><button className="button">Add Job</button></Link>
      </div>

      {jobs.map(j=>(
        <div className="job" key={j.id}>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <div>
              <strong>{j.title}</strong> <div style={{fontSize:13,color:'#666'}}>{j.company}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:13}}>{j.status}</div>
              <div style={{fontSize:12,color:'#444'}}>Match: {j.matchScore ?? '-'}</div>
            </div>
          </div>
          <div style={{marginTop:8}}>
            <button className="button" style={{marginRight:8}}>AI Match Score</button>
            <button className="button" style={{background:'#10b981'}}>Generate Cover Letter</button>
          </div>
        </div>
      ))}
    </div>
  );
}
