// Pure chapter-structure data for Play and Learn learning paths.
// Organized into Beginner, Intermediate, and Advanced with globally unique,
// stable chapter IDs so future lessons can be attached without losing progress.
// Empty chapters have zero lessons and are never marked completed.

export const DIFFICULTY_LEVELS = [
  {
    id: 'Beginner',
    label: 'Beginner',
    description: 'Core concepts and friendly foundations to build confidence.',
    accent: {
      gradient: 'linear-gradient(135deg, #102B22 0%, #111D20 60%, #0E1422 100%)',
      border: '#1F5C45',
      badgeBg: '#22C55E',
      badgeText: '#052E16',
      labelColor: '#86EFAC',
      lineColor: '#22C55E',
      pillClass: 'border-primary/40 bg-primary/15 text-emerald-300',
    },
  },
  {
    id: 'Intermediate',
    label: 'Intermediate',
    description: 'Applied techniques, architectures, and hands-on workflows.',
    accent: {
      gradient: 'linear-gradient(135deg, #0E2B3B 0%, #111D2A 60%, #0E1422 100%)',
      border: '#1E5A75',
      badgeBg: '#38BDF8',
      badgeText: '#082F49',
      labelColor: '#7DD3FC',
      lineColor: '#38BDF8',
      pillClass: 'border-secondary/40 bg-secondary/15 text-sky-300',
    },
  },
  {
    id: 'Advanced',
    label: 'Advanced',
    description: 'Deep topics, optimization, production systems, and future frontiers.',
    accent: {
      gradient: 'linear-gradient(135deg, #35250F 0%, #1E1917 60%, #0E1422 100%)',
      border: '#7A511B',
      badgeBg: '#F59E0B',
      badgeText: '#291704',
      labelColor: '#FCD34D',
      lineColor: '#F59E0B',
      pillClass: 'border-amber/40 bg-amber/15 text-amber',
    },
  },
]

function makeChapter({ id, number, title, level, isUnlocked = false }) {
  return {
    id,
    number,
    title,
    level,
    isUnlocked,
    // Empty chapter placeholder structure: lessons will be attached in future tasks.
    lessons: [],
    completedLessons: 0,
    totalLessons: 0,
    progressPercent: 0,
    statusMessage: 'Lessons coming soon.',
  }
}

export const chapterRoadmapCourses = [
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    shortTag: 'AI & ML',
    subtitle: 'Master AI from core concepts and machine learning to transformers and responsible deployment.',
    iconType: 'sparkle',
    linkedSamplePathId: 'artificial-intelligence',
    linkedSamplePathLabel: 'Open Existing AI Lesson Path',
    theme: {
      gradient: 'linear-gradient(135deg, #0E2938 0%, #131A2A 60%, #0E1422 100%)',
      border: '#1E3A4C',
      iconBg: '#0E2433',
      iconBorder: '#38BDF8',
      iconColor: '#7DD3FC',
      tagColor: '#38BDF8',
      progressGradient: 'linear-gradient(90deg, #38BDF8 0%, #22C55E 100%)',
      ctaClass: 'bg-[#38BDF8] text-[#082F49] font-bold hover:bg-[#0EA5E9]',
    },
    chapters: [
      makeChapter({ id: 'ai-beg-01', number: 1, title: 'Introduction to Artificial Intelligence', level: 'Beginner', isUnlocked: true }),
      makeChapter({ id: 'ai-beg-02', number: 2, title: 'Data, Features, and Labels', level: 'Beginner' }),
      makeChapter({ id: 'ai-beg-03', number: 3, title: 'Training, Testing, and Evaluation', level: 'Beginner' }),
      makeChapter({ id: 'ai-int-01', number: 4, title: 'Supervised and Unsupervised Learning', level: 'Intermediate' }),
      makeChapter({ id: 'ai-int-02', number: 5, title: 'Neural Networks and Deep Learning', level: 'Intermediate' }),
      makeChapter({ id: 'ai-int-03', number: 6, title: 'Natural Language Processing and Vision', level: 'Intermediate' }),
      makeChapter({ id: 'ai-adv-01', number: 7, title: 'Transformers and Large Language Models', level: 'Advanced' }),
      makeChapter({ id: 'ai-adv-02', number: 8, title: 'Model Optimization and Deployment', level: 'Advanced' }),
      makeChapter({ id: 'ai-adv-03', number: 9, title: 'Responsible AI, Safety, and Governance', level: 'Advanced' }),
    ],
  },
  {
    id: 'ai-tools-and-agents',
    title: 'AI Tools and AI Agents',
    shortTag: 'Agents',
    subtitle: 'Go from everyday AI workflows and prompting to tool-calling and multi-agent orchestration.',
    iconType: 'route',
    linkedSamplePathId: null,
    theme: {
      gradient: 'linear-gradient(135deg, #162922 0%, #131A2A 60%, #0E1422 100%)',
      border: '#1F473A',
      iconBg: '#122A22',
      iconBorder: '#22C55E',
      iconColor: '#86EFAC',
      tagColor: '#4ADE80',
      progressGradient: 'linear-gradient(90deg, #22C55E 0%, #38BDF8 100%)',
      ctaClass: 'bg-[#22C55E] text-[#052E16] font-bold hover:bg-[#16A34A]',
    },
    chapters: [
      makeChapter({ id: 'agent-beg-01', number: 1, title: 'Everyday AI Productivity Tools', level: 'Beginner', isUnlocked: true }),
      makeChapter({ id: 'agent-beg-02', number: 2, title: 'Prompt Engineering Fundamentals', level: 'Beginner' }),
      makeChapter({ id: 'agent-beg-03', number: 3, title: 'Working with Multimodal AI', level: 'Beginner' }),
      makeChapter({ id: 'agent-int-01', number: 4, title: 'Introduction to AI Agents', level: 'Intermediate' }),
      makeChapter({ id: 'agent-int-02', number: 5, title: 'Tool Calling and Function Execution', level: 'Intermediate' }),
      makeChapter({ id: 'agent-int-03', number: 6, title: 'Retrieval-Augmented Generation (RAG)', level: 'Intermediate' }),
      makeChapter({ id: 'agent-adv-01', number: 7, title: 'Multi-Agent Orchestration Systems', level: 'Advanced' }),
      makeChapter({ id: 'agent-adv-02', number: 8, title: 'Memory, Planning, and Evaluation', level: 'Advanced' }),
      makeChapter({ id: 'agent-adv-03', number: 9, title: 'Deploying Safe Autonomous Workflows', level: 'Advanced' }),
    ],
  },
  {
    id: 'quantum-computing',
    title: 'Quantum Computing',
    shortTag: 'Quantum',
    subtitle: 'Build intuition for qubits, gates, entanglement, algorithms, and error-corrected hardware.',
    iconType: 'bolt',
    linkedSamplePathId: 'quantum-computing',
    linkedSamplePathLabel: 'Open Existing Quantum Lesson Path',
    theme: {
      gradient: 'linear-gradient(135deg, #2B2111 0%, #131A2A 60%, #0E1422 100%)',
      border: '#4A3619',
      iconBg: '#261C0D',
      iconBorder: '#F59E0B',
      iconColor: '#FCD34D',
      tagColor: '#F59E0B',
      progressGradient: 'linear-gradient(90deg, #F59E0B 0%, #FDE047 100%)',
      ctaClass: 'bg-[#F59E0B] text-[#291704] font-bold hover:bg-[#D97706]',
    },
    chapters: [
      makeChapter({ id: 'qc-beg-01', number: 1, title: 'Classical Bits vs Qubits', level: 'Beginner', isUnlocked: true }),
      makeChapter({ id: 'qc-beg-02', number: 2, title: 'Superposition and Measurement', level: 'Beginner' }),
      makeChapter({ id: 'qc-beg-03', number: 3, title: 'Basic Quantum Gates', level: 'Beginner' }),
      makeChapter({ id: 'qc-int-01', number: 4, title: 'Entanglement and Bell States', level: 'Intermediate' }),
      makeChapter({ id: 'qc-int-02', number: 5, title: 'Quantum Circuits and Interference', level: 'Intermediate' }),
      makeChapter({ id: 'qc-int-03', number: 6, title: 'Foundational Quantum Algorithms', level: 'Intermediate' }),
      makeChapter({ id: 'qc-adv-01', number: 7, title: 'Quantum Error Correction', level: 'Advanced' }),
      makeChapter({ id: 'qc-adv-02', number: 8, title: 'Variational Quantum Circuits', level: 'Advanced' }),
      makeChapter({ id: 'qc-adv-03', number: 9, title: 'Quantum Hardware and Limits', level: 'Advanced' }),
    ],
  },
  {
    id: 'quantum-ai',
    title: 'Quantum AI',
    shortTag: 'Quantum AI',
    subtitle: 'Bridge quantum computing and machine learning with hybrid models, kernels, and QNNs.',
    iconType: 'star',
    linkedSamplePathId: null,
    theme: {
      gradient: 'linear-gradient(135deg, #271E38 0%, #131A2A 60%, #0E1422 100%)',
      border: '#3F305C',
      iconBg: '#1F1830',
      iconBorder: '#94A3B8',
      iconColor: '#E2E8F0',
      tagColor: '#7DD3FC',
      progressGradient: 'linear-gradient(90deg, #38BDF8 0%, #F59E0B 100%)',
      ctaClass: 'bg-[#38BDF8] text-[#082F49] font-bold hover:bg-[#0EA5E9]',
    },
    chapters: [
      makeChapter({ id: 'qai-beg-01', number: 1, title: 'Foundations of Quantum AI', level: 'Beginner', isUnlocked: true }),
      makeChapter({ id: 'qai-beg-02', number: 2, title: 'Linear Algebra Refresher for QML', level: 'Beginner' }),
      makeChapter({ id: 'qai-beg-03', number: 3, title: 'Encoding Classical Data into Qubits', level: 'Beginner' }),
      makeChapter({ id: 'qai-int-01', number: 4, title: 'Hybrid Quantum-Classical Models', level: 'Intermediate' }),
      makeChapter({ id: 'qai-int-02', number: 5, title: 'Quantum Kernels and Classifiers', level: 'Intermediate' }),
      makeChapter({ id: 'qai-int-03', number: 6, title: 'Quantum Neural Networks (QNNs)', level: 'Intermediate' }),
      makeChapter({ id: 'qai-adv-01', number: 7, title: 'Quantum Optimization for AI', level: 'Advanced' }),
      makeChapter({ id: 'qai-adv-02', number: 8, title: 'Barren Plateaus and Trainability', level: 'Advanced' }),
      makeChapter({ id: 'qai-adv-03', number: 9, title: 'Future Applications in Science and AI', level: 'Advanced' }),
    ],
  },
  {
    id: 'programming-foundations',
    title: 'Programming Foundations',
    shortTag: 'Programming',
    subtitle: 'Build durable software engineering fundamentals from syntax and logic to algorithms and Git.',
    iconType: 'code',
    linkedSamplePathId: 'python-programming',
    linkedSamplePathLabel: 'Open Existing Python Lesson Path',
    theme: {
      gradient: 'linear-gradient(135deg, #122922 0%, #131A2A 60%, #0E1422 100%)',
      border: '#1E3A32',
      iconBg: '#132A22',
      iconBorder: '#22C55E',
      iconColor: '#4ADE80',
      tagColor: '#22C55E',
      progressGradient: 'linear-gradient(90deg, #22C55E 0%, #4ADE80 100%)',
      ctaClass: 'bg-[#22C55E] text-[#052E16] font-bold hover:bg-[#16A34A]',
    },
    chapters: [
      makeChapter({ id: 'pf-beg-01', number: 1, title: 'How Programs Work and First Code', level: 'Beginner', isUnlocked: true }),
      makeChapter({ id: 'pf-beg-02', number: 2, title: 'Variables, Data Types, and Operators', level: 'Beginner' }),
      makeChapter({ id: 'pf-beg-03', number: 3, title: 'Input, Output, and Control Flow', level: 'Beginner' }),
      makeChapter({ id: 'pf-int-01', number: 4, title: 'Loops, Functions, and Modularity', level: 'Intermediate' }),
      makeChapter({ id: 'pf-int-02', number: 5, title: 'Core Data Structures', level: 'Intermediate' }),
      makeChapter({ id: 'pf-int-03', number: 6, title: 'Debugging and Error Handling', level: 'Intermediate' }),
      makeChapter({ id: 'pf-adv-01', number: 7, title: 'Object-Oriented Programming', level: 'Advanced' }),
      makeChapter({ id: 'pf-adv-02', number: 8, title: 'Algorithms and Time Complexity', level: 'Advanced' }),
      makeChapter({ id: 'pf-adv-03', number: 9, title: 'Testing, Git, and Clean Architecture', level: 'Advanced' }),
    ],
  },
]

export function getCourseChapterStats(course) {
  const totalChapters = course.chapters.length
  const completedChapters = course.chapters.filter(
    (ch) => ch.totalLessons > 0 && ch.completedLessons >= ch.totalLessons,
  ).length
  const unlockedChapters = course.chapters.filter((ch) => ch.isUnlocked).length
  const levelCounts = course.chapters.reduce(
    (acc, ch) => {
      acc[ch.level] = (acc[ch.level] || 0) + 1
      return acc
    },
    { Beginner: 0, Intermediate: 0, Advanced: 0 },
  )
  const progressPercent =
    totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0

  return {
    totalChapters,
    completedChapters,
    unlockedChapters,
    levelCounts,
    progressPercent,
  }
}
