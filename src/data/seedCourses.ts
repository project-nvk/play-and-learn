export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation?: string
}

export interface Lesson {
  id: string
  title: string
  summary: string
  videoUrl?: string
  codeSample?: string
  duration: string
  xpReward: number
  tags: string[]
  questions: QuizQuestion[]
}

export interface Course {
  id: string
  title: string
  language: string
  badge: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  accentColor: string
  description: string
  isCustom?: boolean
  createdBy?: string
  lessons: Lesson[]
}

export const DEFAULT_ENROLLED_COURSE_IDS = [
  'c-lang',
  'cpp-lang',
  'python-lang',
  'js-lang',
]

export const SEED_COURSES: Course[] = [
  {
    id: 'c-lang',
    title: 'C Systems Foundations',
    language: 'C',
    badge: 'C',
    difficulty: 'Beginner',
    accentColor: '#3B82F6',
    description:
      'Master low-level memory, pointers, stack vs. heap allocation, and blazing-fast systems programming in C.',
    lessons: [
      {
        id: 'c-1',
        title: 'Variables, Types & printf',
        summary:
          'Understand primitive data types in C (int, char, float, double), format specifiers, and how values sit in contiguous bytes of memory.',
        codeSample: `#include <stdio.h>\n\nint main(void) {\n    int score = 100;\n    char grade = 'A';\n    printf("Score: %d (%c)\\n", score, grade);\n    return 0;\n}`,
        duration: '3:15',
        xpReward: 30,
        tags: ['Types', 'printf', 'stdio.h'],
        questions: [
          {
            id: 'c-1-q1',
            question: 'Which format specifier prints a signed decimal integer with printf?',
            options: ['%c', '%d', '%f', '%s'],
            correctIndex: 1,
            explanation: '%d (or %i) formats a signed base-10 integer in printf.',
          },
          {
            id: 'c-1-q2',
            question: 'What value should main() return to signal successful execution?',
            options: ['0', '1', '-1', 'NULL'],
            correctIndex: 0,
            explanation: 'Returning 0 from main() tells the OS the program exited cleanly.',
          },
        ],
      },
      {
        id: 'c-2',
        title: 'Control Flow & Loops',
        summary:
          'Write deterministic branches and tight iteration loops using if/else, switch statements, for, and while constructs.',
        codeSample: `int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n    sum += i;\n}\n// sum == 15`,
        duration: '4:05',
        xpReward: 35,
        tags: ['Loops', 'Branching', 'switch'],
        questions: [
          {
            id: 'c-2-q1',
            question: 'In C, what prevents execution from falling through to the next case in a switch block?',
            options: ['stop;', 'exit;', 'break;', 'continue;'],
            correctIndex: 2,
            explanation: 'A break; statement exits the enclosing switch block immediately.',
          },
          {
            id: 'c-2-q2',
            question: 'How many times does for (int i = 0; i < 4; i++) execute its body?',
            options: ['3 times', '4 times', '5 times', 'Infinite'],
            correctIndex: 1,
            explanation: 'i takes values 0, 1, 2, and 3 — executing 4 times total.',
          },
        ],
      },
      {
        id: 'c-3',
        title: 'Pointers & Memory Addresses',
        summary:
          'Demystify the address-of (&) and dereference (*) operators to inspect and mutate variables directly through memory addresses.',
        codeSample: `int hp = 80;\nint *ptr = &hp;\n*ptr = 100; // mutates hp via pointer`,
        duration: '5:20',
        xpReward: 40,
        tags: ['Pointers', 'Memory', 'Dereference'],
        questions: [
          {
            id: 'c-3-q1',
            question: 'Which operator retrieves the memory address of a variable x in C?',
            options: ['*x', '&x', '->x', '@x'],
            correctIndex: 1,
            explanation: 'The unary & (address-of) operator returns the memory address of x.',
          },
          {
            id: 'c-3-q2',
            question: 'If int *p = &x;, what does *p = 42; do?',
            options: [
              'Changes the address stored in p to 42',
              'Assigns 42 to the integer x pointed to by p',
              'Allocates 42 bytes on the heap',
              'Causes a syntax error',
            ],
            correctIndex: 1,
            explanation: 'Dereferencing p with *p accesses and updates the target variable x.',
          },
        ],
      },
      {
        id: 'c-4',
        title: 'Arrays & Null-Terminated Strings',
        summary:
          'Learn how C represents strings as char arrays ending with \\0 and why array names decay into pointers to their first element.',
        codeSample: `char lang[] = "C99";\n// Stored bytes: 'C', '9', '9', '\\0' (4 bytes)`,
        duration: '4:40',
        xpReward: 40,
        tags: ['Arrays', 'Strings', 'Null Byte'],
        questions: [
          {
            id: 'c-4-q1',
            question: 'How many bytes are allocated for char word[] = "Hi"; in C?',
            options: ['2 bytes', '3 bytes', '4 bytes', '8 bytes'],
            correctIndex: 1,
            explanation: '"Hi" stores \'H\', \'i\', plus the trailing null terminator \'\\0\' (3 bytes).',
          },
        ],
      },
      {
        id: 'c-5',
        title: 'Structs & Dynamic Heap Memory',
        summary:
          'Bundle related fields with struct and manage dynamic lifetimes safely using malloc(), sizeof(), and free().',
        codeSample: `typedef struct { int x; int y; } Point;\nPoint *p = malloc(sizeof(Point));\nif (p != NULL) {\n    p->x = 10;\n    free(p);\n}`,
        duration: '5:50',
        xpReward: 50,
        tags: ['struct', 'malloc', 'free'],
        questions: [
          {
            id: 'c-5-q1',
            question: 'Which function releases heap memory previously allocated by malloc()?',
            options: ['delete()', 'clear()', 'free()', 'release()'],
            correctIndex: 2,
            explanation: 'Every malloc/calloc allocation should be paired with free() to prevent memory leaks.',
          },
          {
            id: 'c-5-q2',
            question: 'Which operator accesses a struct field through a pointer p?',
            options: ['p.field', 'p->field', 'p::field', 'p=>field'],
            correctIndex: 1,
            explanation: 'p->field is shorthand for (*p).field when working with struct pointers.',
          },
        ],
      },
    ],
  },
  {
    id: 'cpp-lang',
    title: 'Modern C++ & OOP',
    language: 'C++',
    badge: 'C++',
    difficulty: 'Intermediate',
    accentColor: '#8E51FF',
    description:
      'Build high-performance software with C++ classes, RAII resource safety, STL containers, and modern smart pointers.',
    lessons: [
      {
        id: 'cpp-1',
        title: 'References, Streams & auto',
        summary:
          'Write expressive C++ using std::cout, std::string, type deduction with auto, and non-null aliases via references (&).',
        codeSample: `#include <iostream>\n#include <string>\n\nvoid boost(int &xp) { xp += 50; }\n\nint main() {\n    auto score = 100;\n    boost(score);\n    std::cout << score << "\\n"; // 150\n}`,
        duration: '3:50',
        xpReward: 30,
        tags: ['References', 'iostream', 'auto'],
        questions: [
          {
            id: 'cpp-1-q1',
            question: 'Why pass a large std::string as const std::string& to a function?',
            options: [
              'To force a deep copy on every call',
              'To avoid copying while preventing modification',
              'Because C++ forbids passing strings by value',
              'To allocate the string on the heap',
            ],
            correctIndex: 1,
            explanation: 'A const reference avoids expensive copies while guaranteeing read-only access.',
          },
        ],
      },
      {
        id: 'cpp-2',
        title: 'Classes, Constructors & RAII',
        summary:
          'Encapsulate state and invariants inside classes and tie resource lifetimes automatically to object scope (RAII).',
        codeSample: `class Player {\n    int xp_;\npublic:\n    explicit Player(int xp) : xp_(xp) {}\n    int xp() const { return xp_; }\n};`,
        duration: '4:45',
        xpReward: 35,
        tags: ['Classes', 'RAII', 'Encapsulation'],
        questions: [
          {
            id: 'cpp-2-q1',
            question: 'What is the default member visibility inside a C++ class?',
            options: ['public', 'private', 'protected', 'internal'],
            correctIndex: 1,
            explanation: 'Members of a C++ class are private by default (unlike struct, where they default to public).',
          },
          {
            id: 'cpp-2-q2',
            question: 'When does a stack-allocated C++ object run its destructor?',
            options: [
              'Only when garbage collection runs',
              'Automatically when it goes out of scope',
              'Only when free() is called manually',
              'At program startup',
            ],
            correctIndex: 1,
            explanation: 'Deterministic destruction on scope exit is the foundation of RAII in C++.',
          },
        ],
      },
      {
        id: 'cpp-3',
        title: 'STL Vectors & Unordered Maps',
        summary:
          'Use std::vector for contiguous dynamic arrays and std::unordered_map for O(1) average hash-table lookups.',
        codeSample: `#include <vector>\nstd::vector<int> nums = {2, 4, 6};\nnums.push_back(8);`,
        duration: '4:30',
        xpReward: 40,
        tags: ['STL', 'std::vector', 'Hash Map'],
        questions: [
          {
            id: 'cpp-3-q1',
            question: 'Which method appends an element to the end of a std::vector?',
            options: ['append()', 'add()', 'push_back()', 'insert_end()'],
            correctIndex: 2,
            explanation: 'push_back() (or emplace_back()) appends an item to the end of a std::vector.',
          },
        ],
      },
      {
        id: 'cpp-4',
        title: 'Polymorphism & Virtual Methods',
        summary:
          'Design extensible hierarchies with virtual functions, override checks, and virtual destructors.',
        codeSample: `struct Shape {\n    virtual double area() const = 0;\n    virtual ~Shape() = default;\n};`,
        duration: '5:10',
        xpReward: 45,
        tags: ['virtual', 'override', 'Abstract'],
        questions: [
          {
            id: 'cpp-4-q1',
            question: 'What does appending = 0 to a virtual method declaration create?',
            options: [
              'A static method',
              'A pure virtual function (making the class abstract)',
              'A method that returns zero',
              'A final method that cannot be overridden',
            ],
            correctIndex: 1,
            explanation: 'virtual T fn() = 0; declares a pure virtual method that derived classes must implement.',
          },
        ],
      },
      {
        id: 'cpp-5',
        title: 'Templates & Smart Pointers',
        summary:
          'Eliminate raw memory leaks using std::unique_ptr, std::make_unique, and generic compile-time templates.',
        codeSample: `auto ptr = std::make_unique<Player>(250);\n// Automatically deleted when ptr leaves scope`,
        duration: '5:35',
        xpReward: 50,
        tags: ['unique_ptr', 'Templates', 'Modern C++'],
        questions: [
          {
            id: 'cpp-5-q1',
            question: 'Which smart pointer enforces exclusive ownership of a heap object?',
            options: ['std::shared_ptr', 'std::weak_ptr', 'std::unique_ptr', 'std::auto_ptr'],
            correctIndex: 2,
            explanation: 'std::unique_ptr cannot be copied (only moved), guaranteeing single-owner zero-overhead safety.',
          },
        ],
      },
    ],
  },
  {
    id: 'python-lang',
    title: 'Pythonic Coding & Algorithms',
    language: 'Python',
    badge: 'PY',
    difficulty: 'Beginner',
    accentColor: '#10B981',
    description:
      'Write clean, idiomatic Python—from dynamic types and list comprehensions to generators, decorators, and OOP.',
    lessons: [
      {
        id: 'py-1',
        title: 'Variables, f-Strings & Slicing',
        videoUrl: 'https://www.youtube.com/watch?v=kqtD5dpn9C8',
        summary:
          'Explore Python dynamic typing, expressive f-string formatting, and zero-indexed sequence slicing.',
        codeSample: `name = "Ada"\nlang = "Python"\nprint(f"{name} codes in {lang[:2]}!") # Ada codes in Py!`,
        duration: '2:55',
        xpReward: 25,
        tags: ['f-strings', 'Slicing', 'Basics'],
        questions: [
          {
            id: 'py-1-q1',
            question: 'What does "Python"[::-1] evaluate to?',
            options: ['"Python"', '"nohtyP"', '"P"', 'IndexError'],
            correctIndex: 1,
            explanation: 'A slice step of -1 reverses the sequence in Python.',
          },
          {
            id: 'py-1-q2',
            question: 'Which prefix creates an interpolated formatted string literal in Python 3?',
            options: ['r"..."', 'b"..."', 'f"..."', 's"..."'],
            correctIndex: 2,
            explanation: 'f-strings (f"Hello {name}") evaluate embedded expressions inline.',
          },
        ],
      },
      {
        id: 'py-2',
        title: 'Lists, Dicts & Comprehensions',
        videoUrl: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
        summary:
          'Transform and filter data concisely with list/dict comprehensions, tuple unpacking, and hashable dictionary keys.',
        codeSample: `squares = [n * n for n in range(6) if n % 2 == 0]\n# [0, 4, 16]`,
        duration: '4:15',
        xpReward: 35,
        tags: ['Lists', 'Dicts', 'Comprehensions'],
        questions: [
          {
            id: 'py-2-q1',
            question: 'What is the output of [x * 2 for x in [1, 2, 3]]?',
            options: ['[1, 2, 3, 1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', '(2, 4, 6)'],
            correctIndex: 1,
            explanation: 'The list comprehension multiplies each item by 2, producing [2, 4, 6].',
          },
          {
            id: 'py-2-q2',
            question: 'Which method safely fetches a key from a dict without raising KeyError?',
            options: ['d.fetch(key)', 'd.get(key)', 'd.find(key)', 'd.lookup(key)'],
            correctIndex: 1,
            explanation: 'dict.get(key, default) returns None (or default) when the key is missing.',
          },
        ],
      },
      {
        id: 'py-3',
        title: 'Functions, *args & Decorators',
        videoUrl: 'https://www.youtube.com/watch?v=9Os0o3wzS_I',
        summary:
          'Treat functions as first-class objects, accept flexible keyword arguments, and wrap behavior cleanly with @decorators.',
        codeSample: `def greet(user: str, *tags: str) -> str:\n    return f"Hi {user} ({', '.join(tags)})"`,
        duration: '4:50',
        xpReward: 40,
        tags: ['Functions', '*args', 'Decorators'],
        questions: [
          {
            id: 'py-3-q1',
            question: 'Why should you avoid def add_item(x, items=[]): in Python?',
            options: [
              'Lists are immutable in Python',
              'Default mutable arguments are shared across calls',
              'Python does not allow default parameters',
              'It causes a SyntaxError',
            ],
            correctIndex: 1,
            explanation: 'Default argument objects are evaluated once at function definition time and persist across calls.',
          },
        ],
      },
      {
        id: 'py-4',
        title: 'Context Managers & Exceptions',
        videoUrl: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
        summary:
          'Handle errors gracefully with try/except/finally and guarantee file/resource cleanup using the with statement.',
        codeSample: `with open("notes.txt", "r", encoding="utf-8") as f:\n    lines = [line.strip() for line in f]`,
        duration: '3:55',
        xpReward: 35,
        tags: ['with', 'try/except', 'File I/O'],
        questions: [
          {
            id: 'py-4-q1',
            question: 'What does with open("data.json") as f: guarantee?',
            options: [
              'The file is automatically closed even if an exception occurs',
              'The JSON is parsed automatically',
              'The file is locked forever',
              'Exceptions inside the block are silently ignored',
            ],
            correctIndex: 0,
            explanation: 'Context managers always invoke __exit__(), closing the file deterministically.',
          },
        ],
      },
      {
        id: 'py-5',
        title: 'Classes, Dataclasses & Generators',
        videoUrl: 'https://www.youtube.com/watch?v=rfscVS0vtbw',
        summary:
          'Stream large datasets lazily with yield generators and model clean domain objects with @dataclass.',
        codeSample: `from dataclasses import dataclass\n\n@dataclass\nclass Badge:\n    title: str\n    xp: int = 50`,
        duration: '4:40',
        xpReward: 45,
        tags: ['dataclass', 'yield', 'OOP'],
        questions: [
          {
            id: 'py-5-q1',
            question: 'What does a Python function containing the yield keyword return when called?',
            options: ['A list', 'A generator iterator', 'A tuple', 'None'],
            correctIndex: 1,
            explanation: 'Functions using yield produce lazy generator iterators that compute values on demand.',
          },
        ],
      },
    ],
  },
  {
    id: 'js-lang',
    title: 'Modern JavaScript (ES6+)',
    language: 'JavaScript',
    badge: 'JS',
    difficulty: 'Beginner',
    accentColor: '#F59E0B',
    description:
      'Build interactive apps with ES6+ syntax, closures, array pipelines, Promises, async/await, and the Event Loop.',
    lessons: [
      {
        id: 'js-1',
        title: 'let, const & Arrow Functions',
        summary:
          'Prefer block-scoped bindings over var, avoid accidental hoisting bugs, and write concise lexical-this arrow functions.',
        codeSample: `const double = (n) => n * 2;\nconst scores = [10, 20, 30];\nconsole.log(double(scores[1])); // 40`,
        duration: '3:10',
        xpReward: 25,
        tags: ['ES6', 'const', 'Arrow Functions'],
        questions: [
          {
            id: 'js-1-q1',
            question: 'Which statement about const in JavaScript is true?',
            options: [
              'It makes object properties deeply immutable',
              'The variable identifier cannot be reassigned',
              'It is function-scoped like var',
              'It can be declared without an initial value',
            ],
            correctIndex: 1,
            explanation: 'const prevents reassigning the binding itself, though properties of an assigned object can still change.',
          },
          {
            id: 'js-1-q2',
            question: 'Which equality operator checks value AND type without coercion?',
            options: ['==', '===', '=', '~='],
            correctIndex: 1,
            explanation: 'Strict equality (===) compares both type and value without implicit type coercion.',
          },
        ],
      },
      {
        id: 'js-2',
        title: 'Array Pipelines: map, filter, reduce',
        summary:
          'Transform immutable collections declaratively using .map(), .filter(), .find(), and .reduce().',
        codeSample: `const totalXp = lessons\n  .filter((l) => l.done)\n  .reduce((sum, l) => sum + l.xp, 0);`,
        duration: '4:10',
        xpReward: 35,
        tags: ['map', 'filter', 'reduce'],
        questions: [
          {
            id: 'js-2-q1',
            question: 'What does [1, 2, 3, 4].filter((n) => n > 2) return?',
            options: ['[3, 4]', '3', '[false, false, true, true]', '[1, 2]'],
            correctIndex: 0,
            explanation: 'Array.prototype.filter returns a new array containing all elements where the predicate is truthy.',
          },
        ],
      },
      {
        id: 'js-3',
        title: 'Destructuring, Spread & Optional Chaining',
        summary:
          'Unpack nested objects and arrays cleanly and guard nullable lookups using ?. and nullish coalescing (??).',
        codeSample: `const { name, streak = 1 } = user;\nconst theme = settings?.ui?.theme ?? 'dark';`,
        duration: '3:45',
        xpReward: 35,
        tags: ['Destructuring', 'Spread', '??'],
        questions: [
          {
            id: 'js-3-q1',
            question: 'How does a ?? "fallback" differ from a || "fallback"?',
            options: [
              '?? only falls back when a is null or undefined (preserving 0 and "")',
              '?? only works on numbers',
              'They behave identically for all values',
              '?? mutates variable a in place',
            ],
            correctIndex: 0,
            explanation: 'Nullish coalescing (??) treats 0, false, and "" as valid defined values.',
          },
        ],
      },
      {
        id: 'js-4',
        title: 'Promises, Async/Await & Fetch',
        summary:
          'Coordinate asynchronous requests cleanly with async/await, try/catch error handling, and parallel Promise.all().',
        codeSample: `const [profile, courses] = await Promise.all([\n  fetchProfile(id),\n  fetchCourses(),\n]);`,
        duration: '5:05',
        xpReward: 45,
        tags: ['Promises', 'async/await', 'Promise.all'],
        questions: [
          {
            id: 'js-4-q1',
            question: 'Why use Promise.all([reqA(), reqB()]) instead of awaiting reqA() then reqB()?',
            options: [
              'To run independent async requests concurrently and avoid waterfalls',
              'Because await only works once per function',
              'To ignore rejected promises automatically',
              'To execute JavaScript on multiple OS threads',
            ],
            correctIndex: 0,
            explanation: 'Starting independent promises together eliminates sequential network waterfalls.',
          },
        ],
      },
      {
        id: 'js-5',
        title: 'Closures & The Event Loop',
        summary:
          'Understand lexical scope retention in closures and how the Call Stack, Microtask Queue, and Macrotask Queue schedule work.',
        codeSample: `function createCounter() {\n  let count = 0;\n  return () => ++count;\n}`,
        duration: '4:55',
        xpReward: 50,
        tags: ['Closures', 'Event Loop', 'Microtasks'],
        questions: [
          {
            id: 'js-5-q1',
            question: 'Which queue drains first right after the current synchronous call stack clears?',
            options: [
              'setTimeout macrotask queue',
              'Promise microtask queue',
              'requestAnimationFrame queue',
              'DOM resize queue',
            ],
            correctIndex: 1,
            explanation: 'All queued microtasks (Promise callbacks) execute before the next macrotask (setTimeout).',
          },
        ],
      },
    ],
  },
]
