export type DrillTrackId = 'c-basics' | 'c-memory' | 'cpp' | 'python' | 'javascript'

export interface FillBlankDrill {
  id: string
  type: 'fill-blank'
  prompt: string
  codeBefore: string
  codeAfter: string
  choices: string[]
  correctChoice: string
  explanation: string
  xp: number
}

export interface ArrangeCodeDrill {
  id: string
  type: 'arrange'
  prompt: string
  tokens: string[]
  correctOrder: string[]
  explanation: string
  xp: number
}

export interface McqDrill {
  id: string
  type: 'mcq'
  prompt: string
  codeSnippet?: string
  options: string[]
  correctIndex: number
  explanation: string
  xp: number
}

export type DuolingoDrillQuestion = FillBlankDrill | ArrangeCodeDrill | McqDrill

export interface QuizDrillTrack {
  id: DrillTrackId
  language: string
  badge: string
  accentColor: string
  title: string
  subtitle: string
  questions: DuolingoDrillQuestion[]
}

export const QUIZ_DRILL_TRACKS: QuizDrillTrack[] = [
  {
    id: 'c-basics',
    language: 'C',
    badge: 'C',
    accentColor: '#3B82F6',
    title: 'C Basics Drill',
    subtitle: '#include, printf, scanf (& and %d), and return 0;',
    questions: [
      {
        id: 'cb-1',
        type: 'fill-blank',
        prompt: 'Include the standard header required for printf() and scanf().',
        codeBefore: '#include <',
        codeAfter: '>\n\nint main(void) {\n    printf("Hi!\\n");\n}',
        choices: ['stdio.h', 'string.h', 'math.h', 'iostream'],
        correctChoice: 'stdio.h',
        explanation: '<stdio.h> declares Standard Input/Output functions like printf() and scanf().',
        xp: 15,
      },
      {
        id: 'cb-2',
        type: 'fill-blank',
        prompt: 'Pass the memory address of age so scanf() can store the typed integer.',
        codeBefore: 'int age = 0;\nscanf("%d", ',
        codeAfter: 'age);',
        choices: ['&', '*', '->', '%'],
        correctChoice: '&',
        explanation: 'The & (address-of) operator gives scanf() the memory location of age.',
        xp: 15,
      },
      {
        id: 'cb-3',
        type: 'fill-blank',
        prompt: 'Choose the right format specifier to print a signed integer.',
        codeBefore: 'int score = 95;\nprintf("Score: ',
        codeAfter: '\\n", score);',
        choices: ['%d', '%c', '%s', '%f'],
        correctChoice: '%d',
        explanation: '%d formats signed decimal integers (%f = float, %c = char, %s = string).',
        xp: 15,
      },
      {
        id: 'cb-4',
        type: 'arrange',
        prompt: 'Build the statement that exits main() with a success status code.',
        tokens: ['0', ';', 'return'],
        correctOrder: ['return', '0', ';'],
        explanation: 'Returning 0 from main() signals to the operating system that the program succeeded.',
        xp: 20,
      },
      {
        id: 'cb-5',
        type: 'mcq',
        prompt: 'What happens if you omit \\n at the end of printf("Hello");?',
        codeSnippet: 'printf("Hello");\nprintf("World");',
        options: [
          'It prints HelloWorld on the same line',
          'C automatically adds a newline',
          'The code fails to compile',
          'It crashes at runtime',
        ],
        correctIndex: 0,
        explanation: 'printf() does not add a newline automatically unless you include \\n.',
        xp: 15,
      },
    ],
  },
  {
    id: 'c-memory',
    language: 'C',
    badge: 'C*',
    accentColor: '#60A5FA',
    title: 'C Arrays, Pointers, Structs & Unions',
    subtitle: '0-based indexing, \'\\0\', *ptr vs &x, NULL/void*, ->, and union memory',
    questions: [
      {
        id: 'cm-1',
        type: 'fill-blank',
        prompt: 'Access the LAST valid element of this 4-element C array.',
        codeBefore: 'int nums[4] = {10, 20, 30, 40};\nint last = nums[',
        codeAfter: '];',
        choices: ['3', '4', '0', '-1'],
        correctChoice: '3',
        explanation: 'C arrays are 0-indexed: a 4-item array uses indices 0, 1, 2, and 3.',
        xp: 15,
      },
      {
        id: 'cm-2',
        type: 'fill-blank',
        prompt: 'Terminate this character array so <string.h> knows where the string ends.',
        codeBefore: "char word[3] = {'H', 'i', ",
        codeAfter: '};',
        choices: ["'\\0'", "'\\n'", 'NULL', '0x1'],
        correctChoice: "'\\0'",
        explanation: 'Every C string must end with the null terminator byte \'\\0\'.',
        xp: 15,
      },
      {
        id: 'cm-3',
        type: 'arrange',
        prompt: 'Declare an integer pointer ptr initialized to the address of x.',
        tokens: ['&x', ';', 'int', '=', '*ptr'],
        correctOrder: ['int', '*ptr', '=', '&x', ';'],
        explanation: 'int *ptr declares a pointer to int, and &x supplies the memory address of x.',
        xp: 20,
      },
      {
        id: 'cm-4',
        type: 'fill-blank',
        prompt: 'Safely initialize a pointer that does not point to any memory yet.',
        codeBefore: 'int *ptr = ',
        codeAfter: ';\nif (ptr != NULL) { printf("%d", *ptr); }',
        choices: ['NULL', 'void', '&0', '*0'],
        correctChoice: 'NULL',
        explanation: 'Initializing to NULL prevents a dangerous uninitialized wild pointer.',
        xp: 15,
      },
      {
        id: 'cm-5',
        type: 'fill-blank',
        prompt: 'Use the right operator to access gpa through a struct pointer.',
        codeBefore: 'Student *sPtr = &student1;\nsPtr',
        codeAfter: 'gpa = 3.9f;',
        choices: ['->', '.', '::', '*'],
        correctChoice: '->',
        explanation: 'Use -> on struct pointers (shorthand for (*sPtr).gpa) and . on struct values.',
        xp: 15,
      },
      {
        id: 'cm-6',
        type: 'mcq',
        prompt: 'What does sizeof(union Data) return?',
        codeSnippet: 'union Data {\n    int i;     // 4 bytes\n    double d;  // 8 bytes\n    char c;    // 1 byte\n};',
        options: [
          '8 bytes (size of the largest member)',
          '13 bytes (sum of all members)',
          '1 byte (size of the smallest member)',
          '0 bytes until assigned',
        ],
        correctIndex: 0,
        explanation: 'A union shares a single overlapping memory block equal to its largest member.',
        xp: 20,
      },
    ],
  },
  {
    id: 'cpp',
    language: 'C++',
    badge: 'C++',
    accentColor: '#8E51FF',
    title: 'C++ Starter Drill',
    subtitle: 'cout <<, cin >>, std::vector, and references',
    questions: [
      {
        id: 'cpp-d-1',
        type: 'fill-blank',
        prompt: 'Send text to the console output stream in C++.',
        codeBefore: 'std::cout ',
        codeAfter: ' "Hello, C++!" << std::endl;',
        choices: ['<<', '>>', '->', '::'],
        correctChoice: '<<',
        explanation: 'cout uses the << insertion operator pointing data toward the screen.',
        xp: 15,
      },
      {
        id: 'cpp-d-2',
        type: 'arrange',
        prompt: 'Read an integer from keyboard input into age using cin.',
        tokens: ['age', '>>', ';', 'std::cin'],
        correctOrder: ['std::cin', '>>', 'age', ';'],
        explanation: 'cin >> extracts user input directly into age without needing &age.',
        xp: 20,
      },
      {
        id: 'cpp-d-3',
        type: 'fill-blank',
        prompt: 'Append 42 to the end of a std::vector<int>.',
        codeBefore: 'std::vector<int> nums = {10, 20};\nnums.',
        codeAfter: '(42);',
        choices: ['push_back', 'append', 'add', 'insert_end'],
        correctChoice: 'push_back',
        explanation: 'std::vector::push_back() appends an element to the end in amortized O(1).',
        xp: 15,
      },
      {
        id: 'cpp-d-4',
        type: 'mcq',
        prompt: 'What is the default member visibility inside a C++ class?',
        codeSnippet: 'class Vault {\n    int pin = 1234;\n};',
        options: ['private', 'public', 'protected', 'global'],
        correctIndex: 0,
        explanation: 'C++ class members default to private (whereas struct members default to public).',
        xp: 15,
      },
      {
        id: 'cpp-d-5',
        type: 'fill-blank',
        prompt: 'Pass a large std::string without copying or modifying it.',
        codeBefore: 'void printName(const std::string ',
        codeAfter: ' name) {\n    std::cout << name;\n}',
        choices: ['&', '*', '&&', '[]'],
        correctChoice: '&',
        explanation: 'A const reference (const std::string&) avoids copies while keeping the string read-only.',
        xp: 15,
      },
    ],
  },
  {
    id: 'python',
    language: 'Python',
    badge: 'PY',
    accentColor: '#10B981',
    title: 'Python Starter Drill',
    subtitle: 'print(), input(), int(), range(), and f-strings',
    questions: [
      {
        id: 'py-d-1',
        type: 'fill-blank',
        prompt: 'Enable inline variable interpolation inside this Python string.',
        codeBefore: 'xp = 50\nprint(',
        codeAfter: '"Earned +{xp} XP!")',
        choices: ['f', 'r', 'b', '$'],
        correctChoice: 'f',
        explanation: 'Prefixing a string with f creates an f-string that evaluates {xp} inline.',
        xp: 15,
      },
      {
        id: 'py-d-2',
        type: 'arrange',
        prompt: 'Read the user’s age from input() and convert it to an integer.',
        tokens: ['int(', 'input("Age: ")', 'age', '=', ')'],
        correctOrder: ['age', '=', 'int(', 'input("Age: ")', ')'],
        explanation: 'input() always returns a string, so wrap it in int(...) for math.',
        xp: 20,
      },
      {
        id: 'py-d-3',
        type: 'mcq',
        prompt: 'What numbers does range(1, 4) produce?',
        codeSnippet: 'for i in range(1, 4):\n    print(i)',
        options: ['1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4'],
        correctIndex: 0,
        explanation: 'range(start, stop) includes start and stops right before stop.',
        xp: 15,
      },
      {
        id: 'py-d-4',
        type: 'fill-blank',
        prompt: 'Add "Rust" to the end of the skills list.',
        codeBefore: 'skills = ["C", "Python"]\nskills.',
        codeAfter: '("Rust")',
        choices: ['append', 'push_back', 'push', 'add'],
        correctChoice: 'append',
        explanation: 'list.append(item) adds an item to the end of a Python list in place.',
        xp: 15,
      },
      {
        id: 'py-d-5',
        type: 'mcq',
        prompt: 'Which character MUST end an if, for, or def header line in Python?',
        codeSnippet: 'if score >= 90?\n    print("Pass")',
        options: [': (colon)', '; (semicolon)', '{ (opening brace)', '-> (arrow)'],
        correctIndex: 0,
        explanation: 'Python blocks begin with a colon : followed by 4-space indented lines.',
        xp: 15,
      },
    ],
  },
  {
    id: 'javascript',
    language: 'JavaScript',
    badge: 'JS',
    accentColor: '#F59E0B',
    title: 'JavaScript Starter Drill',
    subtitle: 'console.log(), const/let, arrow functions, and array methods',
    questions: [
      {
        id: 'js-d-1',
        type: 'fill-blank',
        prompt: 'Print a message to the browser console or Node terminal.',
        codeBefore: 'const lang = "JS";\n',
        codeAfter: '(`Hello, ${lang}!`);',
        choices: ['console.log', 'print', 'printf', 'cout'],
        correctChoice: 'console.log',
        explanation: 'console.log() outputs values and template literals (`...`) to the console.',
        xp: 15,
      },
      {
        id: 'js-d-2',
        type: 'arrange',
        prompt: 'Write a one-line ES6 arrow function that doubles a number.',
        tokens: ['(n)', '=>', 'const', 'n * 2;', 'double', '='],
        correctOrder: ['const', 'double', '=', '(n)', '=>', 'n * 2;'],
        explanation: 'Arrow functions without curly braces implicitly return the expression after =>.',
        xp: 20,
      },
      {
        id: 'js-d-3',
        type: 'mcq',
        prompt: 'Which keyword should you use by default when a binding will NOT be reassigned?',
        options: ['const', 'let', 'var', 'static'],
        correctIndex: 0,
        explanation: 'Prefer const by default; use let only when you need to reassign the variable.',
        xp: 15,
      },
      {
        id: 'js-d-4',
        type: 'fill-blank',
        prompt: 'Keep only scores greater than or equal to 50 without mutating the array.',
        codeBefore: 'const scores = [20, 65, 90];\nconst passed = scores.',
        codeAfter: '((s) => s >= 50);',
        choices: ['filter', 'map', 'reduce', 'push'],
        correctChoice: 'filter',
        explanation: '.filter() returns a new array containing only items matching the condition.',
        xp: 15,
      },
      {
        id: 'js-d-5',
        type: 'fill-blank',
        prompt: 'Compare both value AND data type strictly without coercion.',
        codeBefore: 'if (count ',
        codeAfter: ' 10) {\n  console.log("Exact match");\n}',
        choices: ['===', '==', '=', '!='],
        correctChoice: '===',
        explanation: 'Strict equality (===) checks value and type without implicit type conversion.',
        xp: 15,
      },
    ],
  },
]

/**
 * Converts a course lesson's quiz questions into DuolingoDrillQuestion items,
 * mixing in matching interactive fill-in-the-blank / arrange-the-code drills for built-in tracks.
 */
export function buildLessonDrillQuestions(
  course: { id?: string; language?: string } | null,
  lesson: {
    id?: string
    title?: string
    xpReward?: number
    questions?: Array<{
      id?: string
      question: string
      options: string[]
      correctIndex: number
      explanation?: string
    }>
  } | null,
): DuolingoDrillQuestion[] {
  const baseMcqs: DuolingoDrillQuestion[] = (lesson?.questions || []).map(
    (q, idx) => ({
      id: q.id || `lesson-q-${idx}`,
      type: 'mcq',
      prompt: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation || 'Spot on! Correct answer.',
      xp: 15,
    }),
  )

  const lang = (course?.language || '').trim().toLowerCase()
  const lessonId = (lesson?.id || '').toLowerCase()

  // Pair built-in lessons with interactive fill-blank / arrange drills so every unit feels Duolingo-style
  let trackId: DrillTrackId | null = null
  if (lang === 'c' || course?.id === 'c-lang') {
    trackId =
      lessonId === 'c-1' || lessonId === 'c-2' ? 'c-basics' : 'c-memory'
  } else if (lang === 'c++' || course?.id === 'cpp-lang') {
    trackId = 'cpp'
  } else if (lang === 'python' || course?.id === 'python-lang') {
    trackId = 'python'
  } else if (lang === 'javascript' || course?.id === 'js-lang') {
    trackId = 'javascript'
  }

  if (!trackId) {
    return baseMcqs
  }

  const track = QUIZ_DRILL_TRACKS.find((t) => t.id === trackId)
  if (!track) return baseMcqs

  // Pick 2 interactive non-MCQ drills (fill-blank + arrange) from the matching track
  const interactiveBonus = track.questions
    .filter((q) => q.type !== 'mcq')
    .slice(0, 2)

  return [...interactiveBonus, ...baseMcqs]
}
