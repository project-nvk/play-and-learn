import aangImg from '../../img/characters/aang.jpg'
import dianaImg from '../../img/characters/diana.jpg'
import hermioneImg from '../../img/characters/hermione.jpg'
import sherlockImg from '../../img/characters/sherlock.jpg'
import tonyImg from '../../img/characters/tony.jpg'
import yodaImg from '../../img/characters/yoda.jpg'

// Sample AI mentor data using your preserved img/characters/ images.
// Once your Figma prototype is connected, we can update titles, colors, and fields to match it.
export const mentors = [
  {
    id: 'aang',
    name: 'Aang',
    subject: 'Science & Nature',
    description: 'Explore physics, ecosystems, and curiosity-driven discovery.',
    greeting: 'Ready to balance curiosity and science today?',
    image: aangImg,
    progress: 40,
  },
  {
    id: 'diana',
    name: 'Diana',
    subject: 'History & Ethics',
    description: 'Learn world history, leadership, and thoughtful decision-making.',
    greeting: 'Every lesson from history helps us shape a better future.',
    image: dianaImg,
    progress: 55,
  },
  {
    id: 'hermione',
    name: 'Hermione',
    subject: 'Reading & Writing',
    description: 'Build strong comprehension, vocabulary, and research habits.',
    greeting: 'Let’s dive into a clear, well-structured study plan!',
    image: hermioneImg,
    progress: 70,
  },
  {
    id: 'sherlock',
    name: 'Sherlock',
    subject: 'Math & Logic',
    description: 'Sharpen deduction, pattern recognition, and problem-solving skills.',
    greeting: 'Observe carefully—the solution is hidden in the clues.',
    image: sherlockImg,
    progress: 30,
  },
  {
    id: 'tony',
    name: 'Tony',
    subject: 'Coding & Engineering',
    description: 'Design experiments, understand tech, and build creative solutions.',
    greeting: 'Alright genius, what are we building today?',
    image: tonyImg,
    progress: 65,
  },
  {
    id: 'yoda',
    name: 'Yoda',
    subject: 'Strategy & Mindfulness',
    description: 'Practice deep thinking, patience, and reflective learning.',
    greeting: 'Much to learn, you still have. Begin with focus, we will.',
    image: yodaImg,
    progress: 50,
  },
]
