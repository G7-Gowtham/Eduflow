import React from 'react';
import { Link } from 'react-router-dom';

export default function BuilderHome({ courses }) {
  return (
    <div>
      <h3>Available Courses</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
        {courses.map(c => (
          <div key={c.id} style={{ background: '#fff', padding: 12, borderRadius: 8, border: '1px solid var(--border)' }}>
            <strong>{c.title}</strong>
            <div style={{ fontSize: 12, color: '#6b7280' }}>{c.lessons.length} lessons</div>
            <div style={{ marginTop: 8 }}>
              <Link to={`../course/${c.id}`} style={{ textDecoration: 'none' }}><button>Open</button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
