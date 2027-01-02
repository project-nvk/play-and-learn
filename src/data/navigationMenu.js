// Structured navigation menu config driving Sidebar desktop flyouts & mobile accordions.
// Reuses existing nav IDs, chapter roadmap course IDs, and Basics language IDs.

export const NAVIGATION_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    iconKey: 'grid',
    subItems: [
      {
        id: 'overview-home',
        label: 'Dashboard Home',
        iconKey: 'grid',
        action: { type: 'nav', navId: 'overview' },
      },
      {
        id: 'overview-quick-practice',
        label: 'Quick Practice',
        iconKey: 'bolt',
        action: { type: 'quick-practice' },
      },
      {
        id: 'overview-daily-tasks',
        label: 'Daily Tasks',
        iconKey: 'check',
        action: { type: 'scroll-daily-tasks' },
      },
    ],
  },
  {
    id: 'path',
    label: 'Learning Path',
    iconKey: 'route',
    subItems: [
      {
        id: 'path-all',
        label: 'All Learning Paths',
        iconKey: 'route',
        action: { type: 'nav', navId: 'path' },
      },
      {
        id: 'path-ai',
        label: 'Artificial Intelligence',
        iconKey: 'sparkle',
        action: { type: 'chapter-course', courseId: 'artificial-intelligence' },
      },
      {
        id: 'path-ai-agents',
        label: 'AI Tools and AI Agents',
        iconKey: 'route',
        action: { type: 'chapter-course', courseId: 'ai-tools-and-agents' },
      },
      {
        id: 'path-quantum',
        label: 'Quantum Computing',
        iconKey: 'bolt',
        action: { type: 'chapter-course', courseId: 'quantum-computing' },
      },
      {
        id: 'path-quantum-ai',
        label: 'Quantum AI',
        iconKey: 'star',
        action: { type: 'chapter-course', courseId: 'quantum-ai' },
      },
      {
        id: 'path-programming',
        label: 'Programming Foundations',
        iconKey: 'code',
        action: { type: 'chapter-course', courseId: 'programming-foundations' },
      },
    ],
  },
  {
    id: 'courses',
    label: 'My Courses',
    iconKey: 'code',
    subItems: [
      {
        id: 'courses-enrolled',
        label: 'Enrolled Courses',
        iconKey: 'code',
        action: { type: 'nav', navId: 'courses' },
      },
      {
        id: 'courses-add',
        label: 'Add Custom Course',
        iconKey: 'plus-circle',
        action: { type: 'nav', navId: 'add-course' },
      },
      {
        id: 'courses-ai-tutor',
        label: 'AI Study Tutor',
        iconKey: 'sparkle',
        comingSoon: true,
      },
    ],
  },
  {
    id: 'basics',
    label: 'Basics',
    iconKey: 'book',
    subItems: [
      {
        id: 'basics-c',
        label: 'C Basics',
        iconKey: 'code',
        action: { type: 'basics-lang', languageId: 'c' },
      },
      {
        id: 'basics-cpp',
        label: 'C++ Basics',
        iconKey: 'code',
        action: { type: 'basics-lang', languageId: 'cpp' },
      },
      {
        id: 'basics-python',
        label: 'Python Basics',
        iconKey: 'code',
        action: { type: 'basics-lang', languageId: 'python' },
      },
      {
        id: 'basics-js',
        label: 'JavaScript Basics',
        iconKey: 'code',
        action: { type: 'basics-lang', languageId: 'javascript' },
      },
      {
        id: 'basics-rust',
        label: 'Rust Basics',
        iconKey: 'code',
        action: { type: 'basics-lang', languageId: 'rust' },
      },
      {
        id: 'basics-sql',
        label: 'SQL Basics',
        iconKey: 'code',
        action: { type: 'basics-lang', languageId: 'sql' },
      },
    ],
  },
  {
    id: 'add-course',
    label: 'Add Course',
    iconKey: 'plus-circle',
    subItems: [],
  },
  {
    id: 'progress',
    label: 'Progress',
    iconKey: 'chart',
    subItems: [
      {
        id: 'progress-xp',
        label: 'XP & Level Analytics',
        iconKey: 'chart',
        action: { type: 'nav', navId: 'progress' },
      },
      {
        id: 'progress-streak',
        label: 'Daily Streak',
        iconKey: 'flame',
        action: { type: 'nav', navId: 'progress' },
      },
      {
        id: 'progress-leaderboard',
        label: 'Weekly Leaderboard',
        iconKey: 'trophy',
        action: { type: 'nav', navId: 'leaderboard' },
      },
    ],
  },
  {
    id: 'leaderboard',
    label: 'Leaderboard',
    iconKey: 'trophy',
    subItems: [],
  },
  {
    id: 'library',
    label: 'Library',
    iconKey: 'library',
    subItems: [
      {
        id: 'library-reference',
        label: 'Reference Library',
        iconKey: 'library',
        action: { type: 'nav', navId: 'library' },
      },
      {
        id: 'library-videos',
        label: 'Recommended Videos',
        iconKey: 'play',
        action: { type: 'nav', navId: 'path' },
      },
      {
        id: 'library-cheatsheets',
        label: 'Cheat Sheet PDFs',
        iconKey: 'book',
        comingSoon: true,
      },
    ],
  },
]
