import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard({ courses, setCourses }) {
  const [title, setTitle] = useState('');

  function createCourse() {
    if (!title.trim()) return;
    const id = 'course-' + Date.now();
    setCourses(prev => [...prev, { id, title: title.trim(), lessons: [], description: '', stats: { students:0, completionRate:0 } }]);
    setTitle('');
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your courses and quick actions</p>
      </header>

      <section className="cards">
        <div className="card">
          <h3>Your Courses</h3>
          {courses.length === 0 ? (
            <p>No courses yet — create one below.</p>
          ) : (
            <ul className="course-list">
              {courses.map(c => (
                <li key={c.id}>
                  <div>
                    <strong>{c.title}</strong>
                    <div style={{fontSize:12,color:'#6b7280'}}>{c.lessons.length} lessons</div>
                  </div>
                  <div className="actions">
                    <Link to={`/builder/course/${c.id}`}>Open</Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h3>Quick Create</h3>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Course title" />
          <div className="row" style={{marginTop:8}}>
            <button onClick={createCourse}>Create Course</button>
            <Link to="/builder" className="btn" style={{background:'transparent',border:'1px solid var(--border)',color:'var(--muted)',padding:'8px 10px',borderRadius:8}}>Open Builder</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
