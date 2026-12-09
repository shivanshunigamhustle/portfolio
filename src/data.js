// EDIT THIS FILE to change the text on your portfolio.

export const profile = {
  name: 'Shivanshu Nigam',
  title: 'Full Stack Developer',
  roles: ['web apps.', 'AI products.', 'real-time apps.'],
  intro: "I'm Shivanshu, a Full Stack Developer working with the MERN stack, Next.js and ERPNext.",
  // Leave a value empty ('') to hide it
  email: 'nigamshivanshu297@gmail.com',
  phone: '+91 9981992856',
  location: 'Jabalpur, Madhya Pradesh',
  github: 'https://github.com/shivanshunigamhustle',
  linkedin: 'https://www.linkedin.com/in/shivanshunigam',
  resume: 'resume.pdf', // the file inside the "public" folder
};

// To add a link, fill in "demo" or "code". To add a screenshot, put it in "public" and write its name in "image".
export const projects = [
  {
    id: 'perplexity',
    title: 'Perplexity Clone',
    category: 'AI',
    date: 'Mar 2026',
    summary: 'An AI search and chat platform with live web search and streaming answers.',
    highlights: [
      'Gemini and Mistral models with switching between them',
      'Answers stream in real time over Socket.IO',
      'Tavily web search grounds answers in cited sources',
      'Drag-and-drop image upload and email notifications with Nodemailer',
      'MongoDB stores conversation history and sessions',
    ],
    tags: ['Node.js', 'Socket.IO', 'Gemini API', 'Mistral API', 'MongoDB'],
    image: 'project-perplexity.png',
    demo: '',
    code: '',
  },
  {
    id: 'mood',
    title: 'Mood Detector',
    category: 'Full stack',
    date: 'Feb 2026',
    summary: 'A music player that detects your mood and plays songs to match it.',
    highlights: [
      'Real-time mood detection from sentiment and facial analysis',
      'Redux manages global state',
      'MongoDB stores the music metadata',
    ],
    tags: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    image: 'project-mood.png',
    demo: '',
    code: '',
  },
  {
    id: 'macos',
    title: 'macOS UI Clone',
    category: 'Front end',
    date: 'Jan 2026',
    summary: 'A macOS desktop recreated in the browser.',
    highlights: [
      'Draggable windows, dock and menu bar',
      'State handled with the Context API',
      'Styled with SCSS modules',
    ],
    tags: ['React.js', 'Context API', 'SCSS'],
    image: 'project-macos.png',
    demo: '',
    code: '',
  },
  {
    id: 'portfolio',
    title: '3D Portfolio',
    category: 'Front end',
    date: 'Dec 2026',
    summary: 'This site: an animated 3D portfolio with colour themes and project filters.',
    highlights: [
      '3D scenes built with Three.js',
      'Redux Toolkit manages theme, filters and the project window',
      'Visitors can pause the motion',
    ],
    tags: ['React', 'Redux Toolkit', 'Three.js', 'Motion'],
    image: 'project-one.png',
    demo: '',
    code: '',
  },
];

export const experience = [
  {
    company: 'ADRS Techno Pvt. Ltd.',
    role: 'MERN Stack Developer Intern',
    period: 'May 2026 to present',
    points: [
      'Developing and customising ERPNext modules with the Frappe Framework to streamline business workflows.',
      'Building responsive Next.js interfaces that connect to ERPNext REST APIs.',
      'Working on Salesforce CRM configurations and custom components.',
      'Designing MongoDB schemas, Express APIs and React interfaces in an agile team.',
    ],
    tags: ['ERPNext', 'Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Salesforce'],
  },
  {
    company: 'Sheryians Coding School',
    role: 'Full Stack Intern',
    period: 'Sep 2025 to Apr 2026',
    points: [
      'Built and improved student-facing educational platforms, end to end.',
      'Took part in agile sprints, code reviews and production deployments.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    company: 'Acemgrade',
    role: 'Campus Ambassador',
    period: 'Mar to May 2025',
    points: ['Led student outreach programs and designed UI mockups for campus campaigns.'],
    tags: [],
  },
  {
    company: 'Scaler School of Technology',
    role: 'Web Dev Intern',
    period: 'Jul to Oct 2024',
    points: ['Designed an e-commerce UI in Figma and built a responsive billing page.'],
    tags: ['HTML', 'CSS', 'Figma'],
  },
];

export const education = [
  { title: 'B.Tech, Electronics and Communication', place: 'Shri Ram Institute of Technology', score: 'SGPA 8.01' },
  { title: 'Class XII', place: 'Saraswati Vidya Mandir', score: '88%, PCM 91%' },
  { title: 'Class X', place: 'Saraswati Vidya Mandir, Satna', score: '95%' },
];

export const achievements = [
  '170+ LeetCode problems solved',
  'National level quiz winner',
  'AWS certification (Forage)',
  'Machine Learning (Great Learning)',
];

// Colour choices shown in the header. The 3D scenes use these too.
export const palettes = {
  ocean: { label: 'Ocean', dark: ['#4fd8ff', '#2a6985'], light: ['#0369a1', '#7fa9c4'] },
  emerald: { label: 'Emerald', dark: ['#54e6a4', '#2b7355'], light: ['#047857', '#7db59f'] },
  sunset: { label: 'Sunset', dark: ['#ff9d6c', '#85503a'], light: ['#b93c0b', '#d0a08b'] },
};

export const skills = [
  'JavaScript', 'Python', 'C++', 'C', 'React', 'Next.js', 'Redux', 'Context API', 'Tailwind CSS', 'SCSS',
  'Node.js', 'Express', 'REST APIs', 'Socket.IO', 'MongoDB', 'Vector DB', 'Gemini API', 'Mistral API',
  'ERPNext', 'Salesforce', 'Git', 'GitHub', 'Postman', 'Figma',
];

export const steps = [
  { title: 'Understand', text: 'Ask who it is for and what success looks like before writing code.' },
  { title: 'Build', text: 'Ship a small working version early, with readable code and tests where they matter.' },
  { title: 'Refine', text: 'Measure speed, fix rough edges and document what the next person needs.' },
];
