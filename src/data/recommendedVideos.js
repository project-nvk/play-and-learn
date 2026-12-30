// Curated educational YouTube video recommendations stored separately from UI code.
// Every video ID, title, and channel below was verified via web search.
// Chapters without a curated match automatically return a YouTube search link fallback.

function makeVideo({ id, title, channel }) {
  return {
    id,
    title,
    channel,
    url: `https://www.youtube.com/watch?v=${id}`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  }
}

export const VIDEOS_CATALOG = {
  crashCourseAi1: makeVideo({
    id: 'a0_lo_GDcFw',
    title: 'What Is Artificial Intelligence? (Crash Course AI #1)',
    channel: 'CrashCourse',
  }),
  statQuestMlIntro: makeVideo({
    id: 'Gv9_4yMHFhI',
    title: 'A Gentle Introduction to Machine Learning',
    channel: 'StatQuest with Josh Starmer',
  }),
  fccMlCourse: makeVideo({
    id: 'i_LwzRVP7bg',
    title: 'Machine Learning for Everybody – Full Course',
    channel: 'freeCodeCamp.org',
  }),
  tb1bNeuralNetwork: makeVideo({
    id: 'aircAruvnKk',
    title: 'But what is a neural network? | Deep learning chapter 1',
    channel: '3Blue1Brown',
  }),
  tb1bTransformers: makeVideo({
    id: 'wjZofJX0v4M',
    title: 'Transformers, the tech behind LLMs | Deep Learning Chapter 5',
    channel: '3Blue1Brown',
  }),
  fccPromptEng: makeVideo({
    id: '_ZvnD73m40o',
    title: 'Prompt Engineering Tutorial – Master ChatGPT and LLM Responses',
    channel: 'freeCodeCamp.org',
  }),
  andrewNgAgents: makeVideo({
    id: 'q1XFm21I-VQ',
    title: 'Andrew Ng On AI Agentic Workflows And Their Potential For Driving AI Progress',
    channel: 'Snowflake Developers',
  }),
  ibmRag: makeVideo({
    id: 'T-D1OfcDW1M',
    title: 'What is Retrieval-Augmented Generation (RAG)?',
    channel: 'IBM Technology',
  }),
  ibmAgentTrends: makeVideo({
    id: '2esNdX4-djY',
    title: "AI Trends 2027: What's Next for AI Agents & Agentic AI?",
    channel: 'IBM Technology',
  }),
  kurzgesagtQuantum: makeVideo({
    id: 'JhHMJCUmq28',
    title: 'Quantum Computers Explained – Limits of Human Technology',
    channel: 'Kurzgesagt – In a Nutshell',
  }),
  fccQuantumCourse: makeVideo({
    id: 'tsbCSkvHhMo',
    title: 'Quantum Computing Course – Math and Theory for Beginners',
    channel: 'freeCodeCamp.org',
  }),
  tb1bGrovers: makeVideo({
    id: 'RQWpF2Gb-gU',
    title: "But what is quantum computing? (Grover's Algorithm)",
    channel: '3Blue1Brown',
  }),
  moshPython1Hr: makeVideo({
    id: 'kqtD5dpn9C8',
    title: 'Python for Beginners - Learn Python in 1 Hour',
    channel: 'Programming with Mosh',
  }),
  moshPythonFull: makeVideo({
    id: '_uQrJ0TkZlc',
    title: 'Python Full Course for Beginners',
    channel: 'Programming with Mosh',
  }),
  fccPythonFull: makeVideo({
    id: 'rfscVS0vtbw',
    title: 'Learn Python - Full Course for Beginners [Tutorial]',
    channel: 'freeCodeCamp.org',
  }),
  schaferPythonFunctions: makeVideo({
    id: '9Os0o3wzS_I',
    title: 'Python Tutorial for Beginners 8: Functions',
    channel: 'Corey Schafer',
  }),
}

// Mapping keyed by courseId -> chapterId -> array of verified video entries.
// Includes both the 5 structured chapter roadmaps and the 3 preserved sample lesson paths.
export const CHAPTER_RECOMMENDED_VIDEOS = {
  'artificial-intelligence': {
    // Structured chapter roadmap IDs
    'ai-beg-01': [VIDEOS_CATALOG.crashCourseAi1, VIDEOS_CATALOG.statQuestMlIntro],
    'ai-beg-02': [VIDEOS_CATALOG.statQuestMlIntro, VIDEOS_CATALOG.fccMlCourse],
    'ai-beg-03': [VIDEOS_CATALOG.fccMlCourse, VIDEOS_CATALOG.statQuestMlIntro],
    'ai-int-01': [VIDEOS_CATALOG.fccMlCourse],
    'ai-int-02': [VIDEOS_CATALOG.tb1bNeuralNetwork],
    'ai-adv-01': [VIDEOS_CATALOG.tb1bTransformers],
    // Preserved sample lesson path IDs (src/data/aiPath.js)
    'ai-ch-1-foundations': [VIDEOS_CATALOG.crashCourseAi1, VIDEOS_CATALOG.statQuestMlIntro],
    'ai-ch-2-ml': [VIDEOS_CATALOG.fccMlCourse, VIDEOS_CATALOG.tb1bNeuralNetwork],
    'ai-ch-3-genai': [VIDEOS_CATALOG.tb1bTransformers, VIDEOS_CATALOG.fccPromptEng],
  },

  'ai-tools-and-agents': {
    'agent-beg-01': [VIDEOS_CATALOG.fccPromptEng],
    'agent-beg-02': [VIDEOS_CATALOG.fccPromptEng],
    'agent-int-01': [VIDEOS_CATALOG.andrewNgAgents, VIDEOS_CATALOG.ibmAgentTrends],
    'agent-int-03': [VIDEOS_CATALOG.ibmRag],
    'agent-adv-01': [VIDEOS_CATALOG.ibmAgentTrends, VIDEOS_CATALOG.andrewNgAgents],
  },

  'quantum-computing': {
    // Structured chapter roadmap IDs
    'qc-beg-01': [VIDEOS_CATALOG.kurzgesagtQuantum, VIDEOS_CATALOG.fccQuantumCourse],
    'qc-beg-02': [VIDEOS_CATALOG.fccQuantumCourse, VIDEOS_CATALOG.kurzgesagtQuantum],
    'qc-int-02': [VIDEOS_CATALOG.tb1bGrovers],
    'qc-int-03': [VIDEOS_CATALOG.tb1bGrovers, VIDEOS_CATALOG.fccQuantumCourse],
    // Preserved sample lesson path IDs (src/data/quantumPath.js)
    'qc-ch-1-foundations': [VIDEOS_CATALOG.kurzgesagtQuantum, VIDEOS_CATALOG.fccQuantumCourse],
    'qc-ch-2-phenomena': [VIDEOS_CATALOG.fccQuantumCourse],
    'qc-ch-3-algorithms': [VIDEOS_CATALOG.tb1bGrovers],
  },

  'quantum-ai': {
    // Foundational verified bridge videos until dedicated QML talks are added.
    'qai-beg-01': [VIDEOS_CATALOG.kurzgesagtQuantum, VIDEOS_CATALOG.statQuestMlIntro],
    'qai-beg-02': [VIDEOS_CATALOG.fccQuantumCourse],
  },

  'programming-foundations': {
    'pf-beg-01': [VIDEOS_CATALOG.moshPython1Hr, VIDEOS_CATALOG.fccPythonFull],
    'pf-beg-02': [VIDEOS_CATALOG.moshPythonFull, VIDEOS_CATALOG.moshPython1Hr],
    'pf-beg-03': [VIDEOS_CATALOG.fccPythonFull],
    'pf-int-01': [VIDEOS_CATALOG.schaferPythonFunctions],
  },

  'python-programming': {
    // Preserved sample lesson path IDs (src/data/pythonPath.js)
    'ch-1-basics': [VIDEOS_CATALOG.moshPython1Hr, VIDEOS_CATALOG.moshPythonFull],
    'ch-2-control-flow': [VIDEOS_CATALOG.fccPythonFull],
    'ch-3-functions': [VIDEOS_CATALOG.schaferPythonFunctions],
  },
}

export function buildYouTubeSearchUrl(courseTitle, chapterTitle) {
  const query = [courseTitle, chapterTitle, 'beginner tutorial']
    .filter(Boolean)
    .join(' ')
    .trim()
  return {
    query,
    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
  }
}

export function getRecommendedVideos({
  courseId,
  chapterId,
  courseTitle = '',
  chapterTitle = '',
}) {
  const courseMap = CHAPTER_RECOMMENDED_VIDEOS[courseId]
  const videos = (courseMap && courseMap[chapterId]) || []
  const search = buildYouTubeSearchUrl(courseTitle, chapterTitle)

  return {
    videos,
    hasCuratedMatches: videos.length > 0,
    searchUrl: search.url,
    searchQuery: search.query,
  }
}
