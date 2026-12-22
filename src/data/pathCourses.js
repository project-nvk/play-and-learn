// Central registry of sample learning paths for the Course Selection page.
import { aiCoursePath } from './aiPath.js'
import { pythonCoursePath } from './pythonPath.js'
import { quantumCoursePath } from './quantumPath.js'

export const learningPathCourses = [
  {
    ...pythonCoursePath,
    shortTag: 'Programming',
    topics: ['Basics', 'Control Flow', 'Functions'],
    iconType: 'code',
    theme: {
      gradient: 'linear-gradient(135deg, #122922 0%, #131A2A 60%, #0E1422 100%)',
      border: '#1E3A32',
      hoverBorder: '#22C55E',
      iconBg: '#132A22',
      iconBorder: '#22C55E',
      iconColor: '#4ADE80',
      tagColor: '#22C55E',
      progressGradient: 'linear-gradient(90deg, #22C55E 0%, #4ADE80 100%)',
      ctaClass: 'bg-[#22C55E] text-[#052E16] font-bold hover:bg-[#16A34A]',
    },
  },
  {
    ...aiCoursePath,
    shortTag: 'AI & ML',
    topics: ['AI Foundations', 'Machine Learning', 'Generative AI'],
    iconType: 'sparkle',
    theme: {
      gradient: 'linear-gradient(135deg, #0E2938 0%, #131A2A 60%, #0E1422 100%)',
      border: '#1E3A4C',
      hoverBorder: '#38BDF8',
      iconBg: '#0E2433',
      iconBorder: '#38BDF8',
      iconColor: '#7DD3FC',
      tagColor: '#38BDF8',
      progressGradient: 'linear-gradient(90deg, #38BDF8 0%, #22C55E 100%)',
      ctaClass: 'bg-[#38BDF8] text-[#082F49] font-bold hover:bg-[#0EA5E9]',
    },
  },
  {
    ...quantumCoursePath,
    shortTag: 'Quantum',
    topics: ['Qubits', 'Entanglement', 'Algorithms'],
    iconType: 'bolt',
    theme: {
      gradient: 'linear-gradient(135deg, #2B2111 0%, #131A2A 60%, #0E1422 100%)',
      border: '#4A3619',
      hoverBorder: '#F59E0B',
      iconBg: '#261C0D',
      iconBorder: '#F59E0B',
      iconColor: '#FCD34D',
      tagColor: '#F59E0B',
      progressGradient: 'linear-gradient(90deg, #F59E0B 0%, #FDE047 100%)',
      ctaClass: 'bg-[#F59E0B] text-[#291704] font-bold hover:bg-[#D97706]',
    },
  },
]
