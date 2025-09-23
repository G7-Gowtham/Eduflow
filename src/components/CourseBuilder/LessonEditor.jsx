import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import VideoRecorder from './VideoRecorder';
import QuizBuilder from './QuizBuilder';

export default function LessonEditor({ courses, setCourses }) {
  const params = useParams();
  const courseId = params.courseId || (courses[0] && courses[0].id);
  const course = courses.find(c => c.id === courseId) || null;

  const [selectedLessonId, setSelectedLessonId] = useState(null);

  useEffect(() => {
    if (course && course.lessons.length && !selectedLessonId) {
      setSelectedLessonId(course.lessons[0].id);
    }
  }, [course]);

  if (!course) return (
    <div>
      <h2>Course not found</h2>
      <Link to="/builder">Back</Link>
    </div>
  );

  function addLesson(type='video'){
    const id = 'l' + Date.now();
    const newLesson = { id, title: 'Untitled Lesson', type, content: '', video: null, quiz: null };
    setCourses(prev => prev.map(c => c.id === course.id ? { ...c, lessons: [...c.lessons, newLesson] } : c));
    setSelectedLessonId(id);
  }

  function updateLesson(updated){
    setCourses(prev => prev.map(c => c.id === course.id ? { ...c, lessons: c.lessons.map(l => l.id === updated.id ? updated : l) } : c));
  }

  function removeLesson(id){
    setCourses(prev => prev.map(c => c.id === course.id ? { ...c, lessons: c.lessons.filter(l => l.id !== id) } : c));
    setSelectedLessonId(null);
  }

  const selectedLesson = course.lessons.find(l => l.id === selectedLessonId) || null;

  return (
    <div className="builder-layout">
      <aside className="lesson-list">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
          <h4>Lessons</h4>
          <div className="action-btn">
            <button className="ghost" onClick={() => addLesson('video')}>+ Video</button>
            <button className="ghost" onClick={() => addLesson('article')}>+ Article</button>
            <button className="ghost" onClick={() => addLesson('quiz')}>+ Quiz</button>
          </div>
        </div>

        <ul>
          {course.lessons.map(l => (
            <li key={l.id} className={l.id === selectedLessonId ? 'active' : ''} onClick={() => setSelectedLessonId(l.id)} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div style={{fontWeight:600}}>{l.title}</div>
                <div style={{fontSize:12,color:'#6b7280'}}>{l.type}</div>
              </div>
              <div>
                <button className="ghost" onClick={(e)=>{e.stopPropagation(); removeLesson(l.id)}}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </aside>

      <section className="lesson-editor">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <div>
            <h2>{course.title}</h2>
            <div style={{color:'#6b7280'}}>{course.description}</div>
          </div>
          <div>
            <Link to="/builder/export"><button>Export / Publish</button></Link>
          </div>
        </div>

        {!selectedLesson ? (
          <div style={{padding:20,color:'#6b7280'}}>Select or create a lesson to edit.</div>
        ) : (
          <LessonDetail lesson={selectedLesson} updateLesson={updateLesson} />
        )}
      </section>
    </div>
  );
}

function LessonDetail({ lesson, updateLesson }) {
  function changeTitle(e){ updateLesson({ ...lesson, title: e.target.value }); }

  return (
    <div>
      <input className="lesson-title" value={lesson.title} onChange={changeTitle} style={{marginBottom:5}}/>
      {lesson.type === 'video' && <VideoRecorder lesson={lesson} updateLesson={updateLesson} />}
      {lesson.type === 'quiz' && <QuizBuilder lesson={lesson} updateLesson={updateLesson} />}
      {lesson.type === 'article' && (
        <textarea className="editor-textarea" placeholder="Write lesson content..." value={lesson.content || ''} onChange={(e) => updateLesson({ ...lesson, content: e.target.value })} />
      )}
    </div>
  );
}
