import React from 'react';

export default function QuizBuilder({ lesson, updateLesson }) {
  const quiz = lesson.quiz || { questions: [] };

  function addQuestion() {
    const q = { id: Date.now().toString(), text: 'New question', options: ['Option 1', 'Option 2'], answer: 0 };
    updateLesson({ ...lesson, quiz: { questions: [...quiz.questions, q] } });
  }

  function updateQuestion(id, changes) {
    const updated = quiz.questions.map(q => q.id === id ? { ...q, ...changes } : q);
    updateLesson({ ...lesson, quiz: { questions: updated } });
  }

  function removeQuestion(id) {
    updateLesson({ ...lesson, quiz: { questions: quiz.questions.filter(q => q.id !== id) } });
  }

  return (
    <div className="quiz-builder">
      <button onClick={addQuestion}>Add Question</button>
      {quiz.questions.length === 0 ? (
        <div style={{marginTop:12,color:'#6b7280'}}>No questions yet</div>
      ) : (
        quiz.questions.map(q => (
          <div key={q.id} style={{marginTop:12,padding:10,border:'1px solid var(--border)',borderRadius:8}}>
            <input value={q.text} onChange={e => updateQuestion(q.id, { text: e.target.value })} style={{width:'100%',marginBottom:8}} />
            <div>
              {q.options.map((opt,i) => (
                <div key={i} style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
                  <input value={opt} onChange={e => {
                    const next = q.options.slice(); next[i] = e.target.value;
                    updateQuestion(q.id, { options: next });
                  }} style={{flex:1}} />
                  <label style={{fontSize:13}}>
                    <input type="radio" name={`ans-${q.id}`} checked={q.answer === i} onChange={() => updateQuestion(q.id, { answer: i })} /> correct
                  </label>
                </div>
              ))}
            </div>
            <div style={{marginTop:8,display:'flex',gap:8}}>
              <button onClick={() => updateQuestion(q.id, { options: [...q.options, 'New option'] })}>+ Option</button>
              <button className="ghost" onClick={() => removeQuestion(q.id)}>Remove</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
