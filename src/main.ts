import './styles.css';
import { api } from '@appdeploy/client';

type Course = {
  id: string;
  title: string;
  category: string;
  level: string;
  duration: string;
  description: string;
  art: string;
  symbol: string;
  lessons: { title: string; duration: string; body: string; code?: string }[];
};
const courses: Course[] = [
  {
    id: 'html',
    title: 'HTML & CSS Foundations',
    category: 'Frontend',
    level: 'Beginner',
    duration: '4 lessons',
    description: 'Build semantic pages and style them with responsive layouts.',
    art: 'art-html',
    symbol: '</>',
    lessons: [
      {
        title: 'Your first HTML page',
        duration: '8 min',
        body: 'HTML gives a webpage its structure. Elements describe headings, paragraphs, links, images and sections. A browser reads this structure and turns it into the page you see.',
        code: '<!doctype html>\n<html lang="en">\n  <head><title>My page</title></head>\n  <body>\n    <h1>Hello, learner!</h1>\n    <p>My first webpage.</p>\n  </body>\n</html>',
      },
      {
        title: 'Semantic HTML',
        duration: '10 min',
        body: 'Use meaningful elements such as <code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code> and <code>footer</code>. Semantic structure improves accessibility and makes code easier to understand.',
      },
      {
        title: 'CSS selectors & layout',
        duration: '12 min',
        body: 'CSS controls presentation. Select elements by tag, class or ID. Flexbox is useful for one-dimensional layouts, while Grid handles rows and columns.',
        code: '.card {\n  display: grid;\n  gap: 1rem;\n  border-radius: 12px;\n}',
      },
      {
        title: 'Responsive design',
        duration: '9 min',
        body: 'Responsive pages adapt to different screen sizes. Use flexible widths, relative units and media queries. Test your layout on both narrow and wide screens.',
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript Essentials',
    category: 'Programming',
    level: 'Beginner',
    duration: '4 lessons',
    description:
      'Learn variables, functions, arrays and interactive web behavior.',
    art: 'art-js',
    symbol: 'JS',
    lessons: [
      {
        title: 'Variables & data types',
        duration: '9 min',
        body: 'Variables store values. Use <code>const</code> when you will not reassign a variable and <code>let</code> when its value needs to change.',
        code: "const learner = 'Amina';\nlet score = 0;\nscore = score + 10;\nconsole.log(learner, score);",
      },
      {
        title: 'Functions',
        duration: '10 min',
        body: 'A function groups reusable instructions. Parameters are inputs; return sends a result back to the caller.',
        code: 'function add(a, b) {\n  return a + b;\n}\nconsole.log(add(4, 6)); // 10',
      },
      {
        title: 'Arrays & objects',
        duration: '12 min',
        body: 'Arrays store ordered collections. Objects group related values under named properties. These structures help represent real application data.',
      },
      {
        title: 'DOM events',
        duration: '11 min',
        body: 'The DOM represents the page as objects. JavaScript can select an element, update its content and respond to events such as clicks and form submissions.',
      },
    ],
  },
  {
    id: 'java',
    title: 'Java Programming',
    category: 'Programming',
    level: 'Beginner',
    duration: '4 lessons',
    description: 'Explore classes, objects, conditions and core Java syntax.',
    art: 'art-java',
    symbol: 'J',
    lessons: [
      {
        title: 'Java program structure',
        duration: '9 min',
        body: 'A Java application is commonly organized into classes. The main method is the entry point for a simple console program.',
        code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}',
      },
      {
        title: 'Variables & conditions',
        duration: '10 min',
        body: 'Java is statically typed. Declare a type such as int, double, boolean or String. Use if, else if and else to choose which code runs.',
      },
      {
        title: 'Loops & arrays',
        duration: '12 min',
        body: 'Loops repeat instructions. Arrays store a fixed-size sequence of values of the same type. Array indexes begin at zero.',
      },
      {
        title: 'Classes & objects',
        duration: '13 min',
        body: 'A class defines fields and methods. An object is an instance of a class, and a constructor initializes a new object.',
      },
    ],
  },
  {
    id: 'database',
    title: 'Database Basics',
    category: 'Data',
    level: 'Beginner',
    duration: '4 lessons',
    description: 'Understand tables, keys and practical SQL operations.',
    art: 'art-db',
    symbol: 'DB',
    lessons: [
      {
        title: 'What is a database?',
        duration: '8 min',
        body: 'A database stores organized information so an application can create, read, update and delete records. Relational databases organize data into tables.',
      },
      {
        title: 'Tables & primary keys',
        duration: '10 min',
        body: 'A table contains rows and columns. A primary key uniquely identifies each row. A foreign key links a row to another table.',
      },
      {
        title: 'SQL CRUD',
        duration: '12 min',
        body: 'SQL is used to work with relational data. SELECT reads rows, INSERT creates rows, UPDATE changes them and DELETE removes them.',
        code: "SELECT name, email FROM students;\n\nINSERT INTO students (name, email)\nVALUES ('Mimi', 'mimi@example.com');",
      },
      {
        title: 'Relationships & joins',
        duration: '13 min',
        body: 'Relationships connect tables. JOIN combines related rows, helping you answer questions using data stored in more than one table.',
      },
    ],
  },
];
const resources = [
  {
    icon: '📘',
    title: 'MDN Web Docs',
    desc: 'Reference guides and tutorials for HTML, CSS and JavaScript.',
    url: 'https://developer.mozilla.org/',
  },
  {
    icon: '☕',
    title: 'Dev.java',
    desc: 'Official learning paths and documentation for Java.',
    url: 'https://dev.java/learn/',
  },
  {
    icon: '🗄️',
    title: 'SQLBolt',
    desc: 'Interactive lessons for learning SQL step by step.',
    url: 'https://sqlbolt.com/',
  },
  {
    icon: '🧩',
    title: 'freeCodeCamp',
    desc: 'Practice projects and structured coding certifications.',
    url: 'https://www.freecodecamp.org/learn/',
  },
];
const quiz = [
  {
    q: 'Which HTML element represents the main heading?',
    options: ['<p>', '<h1>', '<head>', '<title>'],
    answer: 1,
    why: 'The h1 element is the top-level heading in the page content.',
  },
  {
    q: 'Which JavaScript keyword declares a block-scoped variable that can be reassigned?',
    options: ['const', 'static', 'let', 'final'],
    answer: 2,
    why: 'let declares a block-scoped variable that can be reassigned.',
  },
  {
    q: 'Which Java method is the common entry point of a simple program?',
    options: ['start()', 'main()', 'run()', 'open()'],
    answer: 1,
    why: 'The main method is the standard entry point for a Java application.',
  },
  {
    q: 'What does a primary key do?',
    options: [
      'Styles a table',
      'Uniquely identifies a row',
      'Deletes duplicate tables',
      'Sorts every column',
    ],
    answer: 1,
    why: 'A primary key uniquely identifies each record in a table.',
  },
];
const app = document.querySelector<HTMLDivElement>('#app')!;
const studentId = (() => {
  const key = 'skillspring-student-key';
  let value = localStorage.getItem(key);
  if (!value) {
    value = crypto.randomUUID().replaceAll('-', '');
    localStorage.setItem(key, value);
  }
  return value;
})();
let completed = new Set<string>();
let scores: number[] = [];
let currentView = 'Overview';
let selectedCourse = courses[0];
let selectedLesson = 0;
let activeFilter = 'All';
let quizAnswers: Record<number, number> = {};
let quizSubmitted = false;
let toastTimer: number | undefined;

async function loadProgress() {
  try {
    const response = await api.get('/api/progress/' + studentId);
    completed = new Set<string>(response.data.completedLessonIds || []);
    scores = response.data.quizScores || [];
  } catch (error) {
    console.warn(
      'Progress could not be loaded from the learning database.',
      error
    );
  }
  render();
}
async function saveProgress() {
  try {
    await api.put('/api/progress/' + studentId, {
      completedLessonIds: [...completed],
      quizScores: scores,
    });
    return true;
  } catch (error) {
    console.error('Progress save failed.', error);
    notify('Could not sync progress. Please try again.');
    return false;
  }
}
function notify(message: string) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.append(el);
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.remove(), 2600);
}
function totalLessons() {
  return courses.reduce((n, c) => n + c.lessons.length, 0);
}
function progressPercent() {
  return Math.round((completed.size / totalLessons()) * 100);
}
function courseProgress(course: Course) {
  return Math.round(
    (course.lessons.filter((_, i) => completed.has(course.id + '-' + i))
      .length /
      course.lessons.length) *
      100
  );
}
function navButton(label: string, icon: string) {
  return (
    '<button class="' +
    (currentView === label ? 'active' : '') +
    '" data-view="' +
    label +
    '"><span class="nav-icon">' +
    icon +
    '</span>' +
    label +
    '</button>'
  );
}
function layout(content: string) {
  return (
    '<div class="shell"><aside class="sidebar"><div class="brand"><span class="brand-mark">S</span>skill<span>spring</span></div><div><div class="nav-label">Workspace</div><nav class="nav">' +
    navButton('Overview', '⌂') +
    navButton('My courses', '▤') +
    navButton('Quizzes', '✳') +
    navButton('Resources', '↗') +
    '</nav></div><div class="side-bottom"><div class="streak-card"><span class="eyebrow">Your learning space</span><strong>Keep growing.</strong><small>Small steps. Real skills.</small></div></div></aside><main class="main"><header class="topbar"><div class="mobile-brand"><span class="brand-mark">S</span>skillspring</div><div class="breadcrumb">LEARNING SPACE <span> / </span> <b>' +
    currentView.toUpperCase() +
    '</b></div><div class="profile"><span>My learning profile</span><div class="avatar">S</div></div></header>' +
    content +
    '</main></div>'
  );
}
function courseCard(course: Course) {
  const pct = courseProgress(course);
  return (
    '<article class="course-card"><div class="course-art ' +
    course.art +
    '" data-symbol="' +
    course.symbol +
    '"><span class="course-tag">' +
    course.category +
    '</span><span class="course-tag">' +
    course.level +
    '</span></div><div class="course-body"><h3>' +
    course.title +
    '</h3><p>' +
    course.description +
    '</p><div class="progress-track"><div class="progress-fill" style="width:' +
    pct +
    '%"></div></div><div class="course-meta"><span>' +
    pct +
    '% COMPLETE</span><span>' +
    course.duration.toUpperCase() +
    '</span></div><button class="secondary-btn" style="width:100%;margin-top:14px" data-course="' +
    course.id +
    '">Open course →</button></div></article>'
  );
}
function overview() {
  const recent = courses
    .flatMap(c => c.lessons.map((l, i) => ({ course: c, lesson: l, index: i })))
    .filter(x => !completed.has(x.course.id + '-' + x.index))
    .slice(0, 3);
  return (
    '<section class="view"><div class="hero"><div class="hero-copy"><div class="eyebrow">A LITTLE PROGRESS, EVERY DAY</div><h1>Make room for<br>what you can become.</h1><p>Learn practical skills, test what you know, and build confidence one lesson at a time.</p><button class="primary-btn" data-view="My courses">Explore courses ↗</button></div><div class="goal-card"><div><div class="eyebrow">YOUR LEARNING JOURNEY</div><div class="goal-number">' +
    progressPercent() +
    '<span style="font-size:24px">%</span></div><p>of all lessons completed</p><div class="progress-track"><div class="progress-fill" style="width:' +
    progressPercent() +
    '%"></div></div></div><div class="goal-foot"><span>STARTED</span><span>' +
    completed.size +
    ' / ' +
    totalLessons() +
    ' LESSONS</span></div></div></div>' +
    '<div class="stats"><div class="stat"><div class="stat-top"><span>Lessons completed</span><span>↗</span></div><strong>' +
    completed.size +
    '</strong><small>Out of ' +
    totalLessons() +
    ' lessons</small></div><div class="stat"><div class="stat-top"><span>Courses in library</span><span>▤</span></div><strong>' +
    courses.length +
    '</strong><small>Across four skill areas</small></div><div class="stat"><div class="stat-top"><span>Quiz attempts</span><span>✳</span></div><strong>' +
    scores.length +
    '</strong><small>Keep checking your knowledge</small></div></div>' +
    '<div class="section-head"><div><div class="eyebrow">PICK UP A NEW SKILL</div><h2>Learning paths</h2></div><button data-view="My courses">VIEW ALL COURSES →</button></div><div class="course-grid">' +
    courses.slice(0, 3).map(courseCard).join('') +
    '</div>' +
    '<div class="section-head"><div><div class="eyebrow">NEXT UP</div><h2>Continue learning</h2></div></div><div class="lesson-list">' +
    (recent.length
      ? recent
          .map(
            x =>
              '<div class="lesson-row"><div class="lesson-num">0' +
              (x.index + 1) +
              '</div><div class="lesson-info"><strong>' +
              x.lesson.title +
              '</strong><small>' +
              x.course.title +
              ' · ' +
              x.lesson.duration +
              '</small></div><button class="secondary-btn" data-lesson="' +
              x.course.id +
              ':' +
              x.index +
              '">Start →</button></div>'
          )
          .join('')
      : '<div class="empty-state">You completed every lesson. Wonderful work!</div>') +
    '</div></section>'
  );
}
function coursesPage() {
  const filtered = courses.filter(
    c => activeFilter === 'All' || c.category === activeFilter
  );
  return (
    '<section class="view"><div class="page-title"><div class="eyebrow">YOUR CURRICULUM</div><h1>My courses</h1><p>Four practical paths to strengthen your development foundations.</p></div><div class="filter-row">' +
    ['All', 'Frontend', 'Programming', 'Data']
      .map(
        f =>
          '<button class="filter-chip ' +
          (activeFilter === f ? 'active' : '') +
          '" data-filter="' +
          f +
          '">' +
          f +
          '</button>'
      )
      .join('') +
    '</div><div class="course-grid">' +
    filtered.map(courseCard).join('') +
    '</div></section>'
  );
}
function lessonPage() {
  const lesson = selectedCourse.lessons[selectedLesson];
  const done = completed.has(selectedCourse.id + '-' + selectedLesson);
  return (
    '<section class="view"><div class="page-title"><div class="eyebrow">' +
    selectedCourse.title.toUpperCase() +
    ' / LESSON ' +
    (selectedLesson + 1) +
    '</div><h1>' +
    lesson.title +
    '</h1><p>' +
    lesson.duration +
    ' read · ' +
    selectedCourse.level +
    '</p></div><article class="content-panel lesson-content"><div class="eyebrow">LESSON NOTES</div><h2>Understand the concept</h2><p>' +
    lesson.body +
    '</p>' +
    (lesson.code
      ? '<div class="eyebrow" style="margin:24px 0 10px">CODE EXAMPLE</div><pre class="code-sample">' +
        escapeHtml(lesson.code) +
        '</pre>'
      : '') +
    '<p>Take a moment to try this idea in your own editor. Learning becomes stronger when you write and experiment with the code yourself.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:24px"><button class="primary-btn" data-complete="' +
    selectedCourse.id +
    ':' +
    selectedLesson +
    '">' +
    (done ? '✓ Completed' : 'Mark as complete') +
    '</button><button class="secondary-btn" data-view="My courses">Back to courses</button></div></article><div class="section-head"><div><div class="eyebrow">IN THIS COURSE</div><h2>Course lessons</h2></div></div><div class="lesson-list">' +
    selectedCourse.lessons
      .map(
        (l, i) =>
          '<div class="lesson-row"><div class="lesson-num">' +
          (completed.has(selectedCourse.id + '-' + i) ? '✓' : '0' + (i + 1)) +
          '</div><div class="lesson-info"><strong>' +
          l.title +
          '</strong><small>' +
          l.duration +
          '</small></div><button class="secondary-btn" data-lesson="' +
          selectedCourse.id +
          ':' +
          i +
          '">' +
          (i === selectedLesson ? 'Viewing' : 'Open') +
          '</button></div>'
      )
      .join('') +
    '</div></section>'
  );
}
function quizPage() {
  return (
    '<section class="view"><div class="page-title"><div class="eyebrow">CHECK YOUR UNDERSTANDING</div><h1>Quick knowledge check</h1><p>Four questions across HTML, JavaScript, Java and database basics. Choose one answer for each.</p></div><div class="content-panel">' +
    quiz
      .map(
        (q, i) =>
          '<div style="padding:12px 0 18px;border-bottom:1px solid var(--line)"><div class="eyebrow">QUESTION 0' +
          (i + 1) +
          '</div><h3 style="font:500 19px Newsreader,serif">' +
          q.q +
          '</h3>' +
          q.options
            .map(
              (o, j) =>
                '<button class="quiz-option ' +
                (quizAnswers[i] === j ? 'selected' : '') +
                '" data-answer="' +
                i +
                ':' +
                j +
                '">' +
                String.fromCharCode(65 + j) +
                '. &nbsp;' +
                escapeHtml(o) +
                '</button>'
            )
            .join('') +
          (quizSubmitted
            ? '<p style="font-size:11px;color:var(--muted)">' +
              (quizAnswers[i] === q.answer ? '✓ Correct. ' : 'Review: ') +
              q.why +
              '</p>'
            : '') +
          '</div>'
      )
      .join('') +
    (quizSubmitted
      ? '<div class="quiz-result">You scored ' +
        quiz.filter((q, i) => quizAnswers[i] === q.answer).length +
        ' / ' +
        quiz.length +
        '. Your result has been saved to your learning progress.</div><button class="primary-btn" style="margin-top:17px" data-reset-quiz>Try again</button>'
      : '<button class="primary-btn" style="margin-top:18px" data-submit-quiz>Submit answers</button>') +
    '</div><div class="section-head"><div><div class="eyebrow">YOUR HISTORY</div><h2>Past attempts</h2></div></div><div class="empty-state">' +
    (scores.length
      ? scores
          .map((s, i) => 'Attempt ' + (i + 1) + ': ' + s + ' / ' + quiz.length)
          .join(' · ')
      : 'No quiz attempts yet. Your scores will appear here.') +
    '</div></section>'
  );
}
function resourcesPage() {
  return (
    '<section class="view"><div class="page-title"><div class="eyebrow">KEEP EXPLORING</div><h1>Learning resources</h1><p>Helpful documentation and practice platforms to support your lessons.</p></div><div class="resource-grid">' +
    resources
      .map(
        r =>
          '<article class="resource"><div class="resource-icon">' +
          r.icon +
          '</div><h3>' +
          r.title +
          '</h3><p>' +
          r.desc +
          '</p><a href="' +
          r.url +
          '" target="_blank" rel="noopener noreferrer">VISIT RESOURCE ↗</a></article>'
      )
      .join('') +
    '</div><div class="section-head"><div><div class="eyebrow">A SUGGESTED ROUTINE</div><h2>Learn, practise, reflect</h2></div></div><div class="content-panel"><div class="lesson-list"><div class="lesson-row"><div class="lesson-num">01</div><div class="lesson-info"><strong>Study one focused lesson</strong><small>Read the notes and understand the example.</small></div></div><div class="lesson-row"><div class="lesson-num">02</div><div class="lesson-info"><strong>Write code yourself</strong><small>Experiment in your editor and make a small change.</small></div></div><div class="lesson-row"><div class="lesson-num">03</div><div class="lesson-info"><strong>Test your understanding</strong><small>Take a quiz and revisit topics that need practice.</small></div></div></div></div></section>'
  );
}
function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ] || c
  );
}
function render() {
  const content =
    currentView === 'Overview'
      ? overview()
      : currentView === 'My courses'
        ? coursesPage()
        : currentView === 'Lesson'
          ? lessonPage()
          : currentView === 'Quizzes'
            ? quizPage()
            : resourcesPage();
  app.innerHTML = layout(content);
}
app.addEventListener('click', async event => {
  const target = (event.target as HTMLElement).closest<HTMLElement>('button');
  if (!target) return;
  if (target.dataset.view) {
    currentView = target.dataset.view;
    render();
    return;
  }
  if (target.dataset.filter) {
    activeFilter = target.dataset.filter;
    render();
    return;
  }
  if (target.dataset.course) {
    selectedCourse = courses.find(c => c.id === target.dataset.course)!;
    selectedLesson = 0;
    currentView = 'Lesson';
    render();
    return;
  }
  if (target.dataset.lesson) {
    const [id, index] = target.dataset.lesson.split(':');
    selectedCourse = courses.find(c => c.id === id)!;
    selectedLesson = Number(index);
    currentView = 'Lesson';
    render();
    return;
  }
  if (target.dataset.complete) {
    const [id, index] = target.dataset.complete.split(':');
    const key = id + '-' + index;
    if (!completed.has(key)) {
      completed.add(key);
      if (await saveProgress()) notify('Lesson marked complete. Nice work!');
    }
    render();
    return;
  }
  if (target.dataset.answer) {
    const [q, a] = target.dataset.answer.split(':').map(Number);
    if (!quizSubmitted) {
      quizAnswers[q] = a;
      render();
    }
    return;
  }
  if (target.hasAttribute('data-submit-quiz')) {
    if (Object.keys(quizAnswers).length !== quiz.length) {
      notify('Please answer all four questions first.');
      return;
    }
    quizSubmitted = true;
    const score = quiz.filter((q, i) => quizAnswers[i] === q.answer).length;
    scores.push(score);
    if (await saveProgress()) notify('Quiz result saved.');
    render();
    return;
  }
  if (target.hasAttribute('data-reset-quiz')) {
    quizAnswers = {};
    quizSubmitted = false;
    render();
  }
});
loadProgress();
