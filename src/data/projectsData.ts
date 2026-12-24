import bugawayImg from '../Assets/bugaway.png';
import taskmanagerImg from '../Assets/task_management.png';
import moviesImg from '../Assets/movies_application.png';
import islamyImg from '../Assets/islamyapplication.png';
import ecommerce from '../Assets/ecommerce.png';
import loganalyzerImg from '../Assets/loganalyzer.png';

export const projectsData = [
  {
    title: 'BugAway',
    description: 'A field app for pest-control crews, built by a team of five. My part: the PDF reports, the photo screens and photo storage, the storage of signatures, and the record of materials used.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Cubit', 'Clean Architecture', 'PDF Reports'],
    githubUrl: '',
    liveUrl: '',
    image: bugawayImg
  },
  {
    title: 'Task Management App',
    description: 'A task app with sign-in: tasks are kept in Firestore and shown day by day, with editing, swipe actions, and a light and a dark theme.',
    technologies: ['Flutter', 'Dart', 'Provider', 'Firebase Auth', 'Firestore'],
    githubUrl: 'https://github.com/NaderEmad9/task_management',
    liveUrl: '',
    image: taskmanagerImg
  },
  {
    title: 'Log Analyzer',
    description: 'A log analysis tool for the web and the desktop. Open log files, search and filter them, and see the numbers, all on your own device, with a dark mode.',
    technologies: [
      'React.js',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Tauri',
      'React Router'
    ],
    githubUrl: 'https://github.com/NaderEmad9/log-analyzer',
    liveUrl: '',
    image: loganalyzerImg
  },
  {
    title: 'Movies Application',
    description: 'A film app on the TMDB API, built by a small team. My part: the search screen, the watch list with saved films, and the main frame of the app. I also worked on the home screen.',
    technologies: ['Flutter', 'Dart', 'TMDB API', 'Provider', 'HTTP'],
    githubUrl: 'https://github.com/NaderEmad9/movies_application/tree/Development',
    liveUrl: '',
    image: moviesImg
  },
  {
    title: 'Islamy Application',
    description: 'The Quran in Arabic, hadith and a tasbih counter, with menus in Arabic and English and a light and a dark theme.',
    technologies: ['Flutter', 'Dart', 'Provider', 'Local Storage', 'Localization'],
    githubUrl: 'https://github.com/NaderEmad9/islamyapplication',
    liveUrl: '',
    image: islamyImg
  },
  {
    title: 'E-Commerce App',
    description: 'A shopping app on a REST API: sign-up and sign-in, categories, brands, products and a cart, in Clean Architecture. The picture shows its design.',
    technologies: ['Flutter', 'Dart', 'Bloc', 'Dio', 'Clean Architecture'],
    githubUrl: 'https://github.com/NaderEmad9/E_Commerce',
    liveUrl: '',
    image: ecommerce
  }
];