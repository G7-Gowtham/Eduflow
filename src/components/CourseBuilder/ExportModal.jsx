import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ExportModal({ courses }) {
  const [platform, setPlatform] = useState('youtube');
  const [published, setPublished] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.id || '');

  function publish() {
    // Mock publish: in a real app you'd call APIs for each platform
    setPublished(true);
    setTimeout(() => setPublished(false), 1800);
  }

  return (
    <div>
      <h2>Export / Publish</h2>
      <div style={{maxWidth:560}}>
        <label style={{display:'block',marginBottom:8}}>
          Course
          <select value={selectedCourse} onChange={(e)=>setSelectedCourse(e.target.value)}>
            {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>

        <label style={{display:'block',marginBottom:8}}>
          Platform
          <select value={platform} onChange={(e)=>setPlatform(e.target.value)}>
            <option value="youtube">YouTube</option>
            <option value="udemy">Udemy</option>
            <option value="coursera">Coursera</option>
            <option value="download">Download ZIP</option>
          </select>
        </label>

        <label style={{display:'block',marginBottom:8}}>
          Tags (comma separated)
          <input placeholder="teaching, math, course" />
        </label>

        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button onClick={publish}>{published ? 'Published ✔' : 'Publish'}</button>
          <Link to="/builder"><button className="ghost">Cancel</button></Link>
        </div>

        <div style={{marginTop:16}}>
          <strong>Preview</strong>
          <div style={{padding:12,background:'#fff',borderRadius:8,border:'1px solid var(--border)',marginTop:8}}>
            <div>{courses.find(c=>c.id===selectedCourse)?.title}</div>
            <div style={{fontSize:13,color:'#6b7280'}}>{courses.find(c=>c.id===selectedCourse)?.lessons.length} lessons</div>
          </div>
        </div>
      </div>
    </div>
  );
}
