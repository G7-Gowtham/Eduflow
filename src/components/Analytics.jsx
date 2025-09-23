import React from 'react';

export default function Analytics({ courses }) {
  const totalLessons = courses.reduce((s,c) => s + (c.lessons?.length || 0), 0);
  const totalStudents = courses.reduce((s,c) => s + (c.stats?.students || 0), 0);

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Analytics</h1>
        <p>Quick engagement snapshot</p>
      </header>

      <section className="analytics-grid">
        <div className="stat">
          <h3>{courses.length}</h3>
          <p>Courses</p>
        </div>
        <div className="stat">
          <h3>{totalLessons}</h3>
          <p>Lessons</p>
        </div>
        <div className="stat">
          <h3>{totalStudents}</h3>
          <p>Students</p>
        </div>
      </section>

      <div style={{marginTop:12,color:'#6b7280'}}>95% of pilot users reported increased confidence.</div>
    </div>
  );
}
