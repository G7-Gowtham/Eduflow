import React, { useRef, useState } from 'react';

export default function VideoRecorder({ lesson, updateLesson }) {
  const [status, setStatus] = useState('idle');
  const fileRef = useRef();

  function importFile(e){
    const file = e.target.files?.[0];
    if (!file) return;
    updateLesson({ ...lesson, video: { name: file.name, size: file.size } });
    setStatus('imported');
  }

  function simulateRecord(){
    setStatus('recording');
    setTimeout(() => {
      updateLesson({ ...lesson, video: { name: `recording-${Date.now()}.mp4` } });
      setStatus('saved');
    }, 1500);
  }

  return (
    <div className="video-recorder">
      <div className="recorder-controls" style={{marginBottom:10, display:'flex', gap:10, alignItems:'center'}}>
        <button onClick={simulateRecord}>Record (simulate)</button>
        <label className="import-label" style={{cursor:'pointer',display:'inline-block'}}>
          Import Video
          <input ref={fileRef} type="file" accept="video/*" onChange={importFile} />
        </label>
      </div>

      <div style={{marginBottom:8}}>Status: {status}</div>

      <div style={{padding:12,border:'1px dashed var(--border)',borderRadius:8}}>
        {lesson.video ? <div>Attached: {lesson.video.name}</div> : <div style={{color:'#6b7280'}}>No video attached</div>}
      </div>
    </div>
  );
}
