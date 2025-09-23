import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import BuilderHome from './BuilderHome';
import LessonEditor from './LessonEditor';
import ExportModal from './ExportModal';

export default function CourseBuilder({ courses, setCourses }) {
  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Course Builder</h1>
        <p>Plan, record, and publish your course</p>
      </header>

      <nav className="course-builder">
        <div className="course-builder-nav" style={{display:'flex',gap:8,marginBottom:12}}>
          <Link to="">Home</Link>
          <Link to="create">Create / Edit</Link>
          <Link to="export">Export / Publish</Link>
        </div>

        <Routes>
          <Route path="/" element={<BuilderHome courses={courses} setCourses={setCourses} />} />
          <Route path="create/*" element={<LessonEditor courses={courses} setCourses={setCourses} />} />
          <Route path="course/:courseId" element={<LessonEditor courses={courses} setCourses={setCourses} />} />
          <Route path="export" element={<ExportModal courses={courses} setCourses={setCourses} />} />
        </Routes>
      </nav>
    </div>
  );
}
