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
      gradient: 'linear-gradient(135deg, #251946 0%, #161425 60%, #111218 100%)',
      border: '#3C2D6B',
      hoverBorder: '#8E51FF',
      iconBg: '#231742',
      iconBorder: '#573CA8',
      iconColor: '#C4B5FD',
      tagColor: '#A78BFA',
      progressGradient: 'linear-gradient(90deg, #8E51FF 0%, #C084FC 100%)',
      ctaClass: 'bg-[#8E51FF] text-white hover:bg-[#7D3EF5]',
    },
  },
  {
    ...aiCoursePath,
    shortTag: 'AI & ML',
    topics: ['AI Foundations', 'Machine Learning', 'Generative AI'],
    iconType: 'sparkle',
    theme: {
      gradient: 'linear-gradient(135deg, #0E2F38 0%, #101D24 60%, #111218 100%)',
      border: '#1D5260',
      hoverBorder: '#35B6C9',
      iconBg: '#0E2730',
      iconBorder: '#247182',
      iconColor: '#67E8F9',
      tagColor: '#4DC4D6',
      progressGradient: 'linear-gradient(90deg, #27A6BA 0%, #57E3B1 100%)',
      ctaClass: 'bg-[#1D9AB0] text-white hover:bg-[#198598]',
    },
  },
  {
    ...quantumCoursePath,
    shortTag: 'Quantum',
    topics: ['Qubits', 'Entanglement', 'Algorithms'],
    iconType: 'bolt',
    theme: {
      gradient: 'linear-gradient(135deg, #35240E 0%, #1E1812 60%, #111218 100%)',
      border: '#68471C',
      hoverBorder: '#F59E0B',
      iconBg: '#2B1E0D',
      iconBorder: '#9A6920',
      iconColor: '#FCD34D',
      tagColor: '#FBBF24',
      progressGradient: 'linear-gradient(90deg, #F59E0B 0%, #FDE047 100%)',
      ctaClass: 'bg-[#D97706] text-white hover:bg-[#B45309]',
    },
  },
]
