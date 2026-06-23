import { MotionProject, ResourceLink } from './types';

export const SHAPE_PROJECTS: MotionProject[] = [
  {
    id: 'shape-1',
    title: 'Fluid Morphing Shapes 🌀',
    description: 'Эксперимент с плавным перетеканием шейпов, эффектом жидкого стекла (Liquid Glass) и кинетической типографикой. Сделано с помощью After Effects, плагина Turbulent Displace и сложного трекинга масок.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-spiral-of-colorful-lines-on-black-background-41725-large.mp4',
    tags: ['After Effects', 'Liquid Art', 'Looping'],
    vibrantColor: 'from-[#8B5CF6] to-[#EC4899]',
    accentColor: '#8B5CF6',
  },
  {
    id: 'shape-2',
    title: 'Abstract Geometric Loop 📐',
    description: 'Гипнотизирующий цикл из сталкивающихся кубов и мягких сфер с мягкими тенями. Тонкая работа со скоростями (Speed Graph) и размытием движения (Motion Blur) в 2D пространстве.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-graphic-of-red-lines-41589-large.mp4',
    tags: ['2D Physics', 'Motion Design', 'Loop'],
    vibrantColor: 'from-[#3B82F6] to-[#06B6D4]',
    accentColor: '#3B82F6',
  },
  {
    id: 'shape-3',
    title: 'Kinetic Typography Blast 💥',
    description: 'Динамичный анимационный постер с акцентом на ритм и тайминги музыки. Буквы растягиваются и взрываются под бит, используя связки выражений (Expressions) в After Effects.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-letters-scrambling-and-forming-words-on-a-black-screen-41707-large.mp4',
    tags: ['Kinetic', 'Typography', 'Expressions'],
    vibrantColor: 'from-[#F59E0B] to-[#EF4444]',
    accentColor: '#F59E0B',
  },
  {
    id: 'shape-4',
    title: 'Retro Wave Grid Shift 🕶️',
    description: 'Стильный неоновый туннель в духе 80-х. Процедурная анимация векторов, вдохновленная ретрофутуризмом. Идеальный баланс задержки кадров (Posterize Time) и свечения CC Glow.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-retro-futuristic-grid-background-loop-in-blue-31362-large.mp4',
    tags: ['Retro', 'Neon Grid', 'Vector'],
    vibrantColor: 'from-[#EC4899] to-[#F43F5E]',
    accentColor: '#EC4899',
  }
];

export const LOGO_PROJECTS: MotionProject[] = [
  {
    id: 'logo-1',
    title: 'Metamorphosis Logo Idle ✨',
    description: 'Концепт логотипа для финтех-платформы. Идея трансформации монет в динамичные векторы. Использовано слияние путей (Merge Paths) и кривые Безье.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-spinning-glowing-lines-on-black-background-41724-large.mp4',
    tags: ['Logo', 'Morphing', 'Fintech'],
    vibrantColor: 'from-[#10B981] to-[#059669]',
    accentColor: '#10B981',
  },
  {
    id: 'logo-2',
    title: 'Glitch Cyber Frame Reveal ⚡',
    description: 'Анимация появления логотипа для киберспортивной лиги. Глитч-эффект создан вручную с изменением масштаба, деформации по каналам (RGB Split) и шумом Fractal Noise.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-circuit-board-glowing-in-the-dark-32128-large.mp4',
    tags: ['Glitch', 'Cyberpunk', 'Reveal'],
    vibrantColor: 'from-[#EF4444] to-[#B91C1C]',
    accentColor: '#EF4444',
  },
  {
    id: 'logo-3',
    title: '3D Gold Foil Emboss 🏆',
    description: 'Симуляция золотого тиснения и игры света на грани эмблемы. Сделано с помощью псевдо-3D шейдеров и ручного просчета бликов.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-golden-light-background-loop-32095-large.mp4',
    tags: ['Pseudo-3D', 'Gold Emboss', 'Premium'],
    vibrantColor: 'from-[#F59E0B] to-[#D97706]',
    accentColor: '#F59E0B',
  }
];

export const VIDEO_PROJECTS: MotionProject[] = [
  {
    id: 'video-1',
    title: 'Dynamic Promo Reel 🎥',
    description: 'Энергичный шоурил моих лучших работ с ускоренным монтажом, ручными переходами (Seamless Transitions) и звуковым дизайном, подчеркивающим каждое движение.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-video-editor-setup-34444-large.mp4',
    tags: ['Showreel', 'Sound Design', 'Energy'],
    vibrantColor: 'from-[#2563EB] to-[#1D4ED8]',
    accentColor: '#2563EB',
  },
  {
    id: 'video-2',
    title: 'Commercial Ads Concept 🛍️',
    description: 'Интеграция 3D объектов в видеосъемку (Camera Tracking). Рекламный креатив для концептуального бренда одежды с акцентом на текстуры материалов и урбанистический фон.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-urban-clothes-designer-working-on-computer-in-office-34449-large.mp4',
    tags: ['Camera Tracker', 'Commercial', 'Product Promo'],
    vibrantColor: 'from-[#8B5CF6] to-[#7C3AED]',
    accentColor: '#8B5CF6',
  }
];

export const RESOURCE_LINKS: ResourceLink[] = [
  // AI Tools
  {
    id: 'res-1',
    category: 'ai',
    title: 'Runway Gen-3 Alpha',
    description: 'Передовая нейросеть для генерации видео из текстовых промптов и статических картинок. Незаменима для концепт-артов.',
    url: 'https://runwayml.com/',
    iconType: 'sparkles'
  },
  {
    id: 'res-2',
    category: 'ai',
    title: 'Midjourney',
    description: 'Идеальный инструмент для генерации референсов, текстур, раскадровок и мудбордов будущего видео.',
    url: 'https://www.midjourney.com/',
    iconType: 'sparkles'
  },
  // Motion Design Resources
  {
    id: 'res-3',
    category: 'motion',
    title: 'LottieFiles',
    description: 'Библиотека готовых легких векторных анимаций для веба и мобильных интерфейсов. Стандарт индустрии.',
    url: 'https://lottiefiles.com/',
    iconType: 'wrench'
  },
  {
    id: 'res-4',
    category: 'motion',
    title: 'AEScripts + AEplugins',
    description: 'Главный маркетплейс скриптов, плагинов и утилит для Adobe After Effects, ускоряющих рутинную работу.',
    url: 'https://aescripts.com/',
    iconType: 'wrench'
  },
  // Stock Websites
  {
    id: 'res-5',
    category: 'stocks',
    title: 'Envato Elements',
    description: 'Гигантский сток шаблонов, футажей, 3D сцен и звуковых эффектов для любых дизайнерских нужд.',
    url: 'https://elements.envato.com/',
    iconType: 'image'
  },
  {
    id: 'res-6',
    category: 'stocks',
    title: 'Freepik 3D',
    description: 'Качественные 3D иллюстрации, иконки и глифы в высоком разрешении, отлично подходящие для мини-аппов.',
    url: 'https://www.freepik.com/',
    iconType: 'image'
  },
  // Typography Resources
  {
    id: 'res-7',
    category: 'typography',
    title: 'Google Fonts',
    description: 'Каталог бесплатных лицензионных шрифтов с отличной поддержкой кириллицы и удобной сортировкой.',
    url: 'https://fonts.google.com/',
    iconType: 'font'
  },
  {
    id: 'res-8',
    category: 'typography',
    title: 'Typewolf',
    description: 'Главный независимый ресурс по обзору шрифтовых тенденций, подборов комбинаций и вдохновению.',
    url: 'https://www.typewolf.com/',
    iconType: 'font'
  }
];
