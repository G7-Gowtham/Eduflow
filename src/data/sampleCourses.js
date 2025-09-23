// small sample data used to populate initial UI
export const SAMPLE_COURSES = [
  {
    id: 'course-1',
    title: 'Intro to EduFlow',
    description: 'A short guide to creating courses with EduFlow.',
    lessons: [
      { id: 'l1', title: 'Welcome', type: 'video', video: null },
      { id: 'l2', title: 'Course Planning', type: 'article', content: 'Plan your syllabus...' }
    ],
    stats: { students: 120, completionRate: 72 }
  }
];
