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
    descriptionAr: 'تطبيق ميداني لفرق مكافحة الآفات، بناه فريق من خمسة أشخاص. عملي فيه: تقارير PDF، وشاشات الصور، وحفظ الصور والتواقيع، وسجل المواد المستخدمة.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Cubit', 'Clean Architecture', 'PDF Reports'],
    githubUrl: '',
    liveUrl: '',
    image: bugawayImg
  },
  {
    title: 'Task Management App',
    titleAr: 'تطبيق إدارة المهام',
    description: 'A task app with sign-in: tasks are kept in Firestore and shown day by day, with editing, swipe actions, and a light and a dark theme.',
    descriptionAr: 'تطبيق مهام مع تسجيل دخول: تُحفظ المهام في Firestore وتُعرض بحسب اليوم، مع تعديلها، وإجراءات بالسحب، ومظهر فاتح وآخر داكن.',
    technologies: ['Flutter', 'Dart', 'Provider', 'Firebase Auth', 'Firestore'],
    githubUrl: 'https://github.com/NaderEmad9/task_management',
    liveUrl: '',
    image: taskmanagerImg
  },
  {
    title: 'Log Analyzer',
    description: 'A log analysis tool for the web and the desktop. Open log files, search and filter them, and see the numbers, all on your own device, with a dark mode.',
    descriptionAr: 'أداة لتحليل ملفات السجلات على الويب وسطح المكتب: تفتح الملفات وتبحث فيها وتصفّيها وترى أرقامها، وكل ذلك على جهازك، مع مظهر داكن.',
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
    titleAr: 'تطبيق الأفلام',
    description: 'A film app on the TMDB API, built by a small team. My part: the search screen, the watch list with saved films, and the main frame of the app. I also worked on the home screen.',
    descriptionAr: 'تطبيق أفلام يعتمد على واجهة TMDB البرمجية، بناه فريق صغير. عملي فيه: شاشة البحث، وقائمة المشاهدة التي تُحفظ فيها الأفلام، والهيكل الرئيسي للتطبيق. وعملت أيضًا على الشاشة الرئيسية.',
    technologies: ['Flutter', 'Dart', 'TMDB API', 'Provider', 'HTTP'],
    githubUrl: 'https://github.com/NaderEmad9/movies_application/tree/Development',
    liveUrl: '',
    image: moviesImg
  },
  {
    title: 'Islamy Application',
    titleAr: 'تطبيق «إسلامي»',
    description: 'The Quran in Arabic, hadith and a tasbih counter, with menus in Arabic and English and a light and a dark theme.',
    descriptionAr: 'تطبيق يضم القرآن الكريم بالعربية، وأحاديث نبوية، وعدّادًا للتسبيح، مع قوائم بالعربية والإنجليزية، ومظهر فاتح وآخر داكن.',
    technologies: ['Flutter', 'Dart', 'Provider', 'Local Storage', 'Localization'],
    githubUrl: 'https://github.com/NaderEmad9/islamyapplication',
    liveUrl: '',
    image: islamyImg
  },
  {
    title: 'E-Commerce App',
    titleAr: 'تطبيق متجر إلكتروني',
    description: 'A shopping app on a REST API: sign-up and sign-in, categories, brands, products and a cart, in Clean Architecture. The picture shows its design.',
    descriptionAr: 'تطبيق تسوّق مبني على REST API: إنشاء حساب وتسجيل دخول، وأقسام وعلامات تجارية ومنتجات وسلة مشتريات، ببنية Clean Architecture. تعرض الصورة تصميم التطبيق.',
    technologies: ['Flutter', 'Dart', 'Bloc', 'Dio', 'Clean Architecture'],
    githubUrl: 'https://github.com/NaderEmad9/E_Commerce',
    liveUrl: '',
    image: ecommerce
  }
];