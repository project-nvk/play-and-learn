export type SupportedBasicsLanguageId =
  | 'c'
  | 'cpp'
  | 'python'
  | 'javascript'
  | 'rust'
  | 'sql'

export type BasicsFilterTabId =
  | 'all'
  | 'syntax'
  | 'arrays-strings'
  | 'pointers'
  | 'structs-unions'

export interface BasicsFilterTab {
  id: BasicsFilterTabId
  label: string
}

export interface TokenBreakdown {
  token: string
  whatItDoes: string
  whyNeeded: string
}

export interface AnatomyLine {
  lineNumber: number
  code: string
  summaryTitle: string
  whatItDoes: string
  whyNeeded: string
  tokens?: TokenBreakdown[]
}

export interface CoreConceptCardData {
  id: string
  category:
    | 'Headers / Imports'
    | 'Output (Printing to Screen)'
    | 'Input (Reading from User)'
    | 'Variables & Data Types'
    | 'Conditions (if / else)'
    | 'Loops (for / while)'
    | 'Functions'
  keywords: string[]
  explanation: string
  codeSnippet: string
  sampleOutput: string
  commonMistake: string
}

export interface MemoryCellVisual {
  label: string
  value: string
  address?: string
  highlight?: 'accent' | 'emerald' | 'amber' | 'rose'
}

export interface PointerNodeVisual {
  name: string
  address?: string
  holds: string
  arrowLabel?: string
  tone?: 'purple' | 'emerald' | 'amber' | 'rose' | 'cyan'
}

export interface MemoryVisualBox {
  title: string
  caption: string
  kind: 'contiguous-cells' | 'pointer-chain' | 'split-blocks'
  cells?: MemoryCellVisual[]
  chain?: PointerNodeVisual[]
  leftBlock?: {
    heading: string
    badge: string
    slots: string[]
    footnote: string
    tone: 'emerald' | 'purple' | 'cyan'
  }
  rightBlock?: {
    heading: string
    badge: string
    slots: string[]
    footnote: string
    tone: 'amber' | 'rose' | 'purple'
  }
}

export interface ComparisonTableData {
  headers: [string, string, string]
  rows: Array<[string, string, string]>
}

export interface DeepDiveSubCard {
  id: string
  badge: string
  title: string
  keywords: string[]
  explanation: string
  codeSnippet: string
  visualNote: string
  commonMistake: string
}

export interface IntermediateConceptCardData {
  id: string
  filterGroup: Exclude<BasicsFilterTabId, 'all' | 'syntax'>
  badge: string
  title: string
  keywords: string[]
  explanation: string
  codeSnippet: string
  sampleOutput: string
  memoryVisual: MemoryVisualBox
  comparisonTable?: ComparisonTableData
  subCards?: DeepDiveSubCard[]
  commonMistake: string
}

export interface RecallFlashcard {
  id: string
  question: string
  codeHint?: string
  options: string[]
  correctIndex: number
  answerSummary: string
}

export interface AdvancedQuickCheck {
  title: string
  subtitle: string
  questions: RecallFlashcard[]
}

export interface LanguageBasicsGuide {
  id: SupportedBasicsLanguageId
  courseId: string
  name: string
  badge: string
  fileName: string
  accentColor: string
  tagline: string
  filterTabs: BasicsFilterTab[]
  quickSearchSuggestions: string[]
  starterProgramOutput: string
  anatomyLines: AnatomyLine[]
  concepts: CoreConceptCardData[]
  intermediateSectionTitle: string
  intermediateSectionSubtitle: string
  intermediateConcepts: IntermediateConceptCardData[]
  flashcards: RecallFlashcard[]
  advancedQuickCheck?: AdvancedQuickCheck
}

export const LANGUAGE_BASICS: LanguageBasicsGuide[] = [
  {
    id: 'c',
    courseId: 'c-lang',
    name: 'C',
    badge: 'C',
    fileName: 'hello_input.c',
    accentColor: '#3B82F6',
    tagline:
      'Explicit types, format specifiers (%d, %f, %c, %s), contiguous arrays, pointers, structs, and unions.',
    filterTabs: [
      { id: 'all', label: 'All' },
      { id: 'syntax', label: 'Syntax' },
      { id: 'arrays-strings', label: 'Arrays & Strings' },
      { id: 'pointers', label: 'Pointers' },
      { id: 'structs-unions', label: 'Structs & Unions' },
    ],
    quickSearchSuggestions: [
      'scanf',
      '%d',
      'pointer',
      'dangling',
      'void',
      'typedef',
      '->',
      'union',
    ],
    starterProgramOutput:
      'Hello, World!\nEnter a whole number: 42\nYou entered: 42',
    anatomyLines: [
      {
        lineNumber: 1,
        code: '#include <stdio.h>',
        summaryTitle: 'Standard Input / Output Header',
        whatItDoes:
          'Pulls in C’s Standard Input/Output library (<stdio.h>) before your code compiles.',
        whyNeeded:
          'Without <stdio.h>, the compiler does not recognize printf() or scanf() and fails to build.',
        tokens: [
          {
            token: '#include',
            whatItDoes:
              'Preprocessor directive that copies declarations from a header file.',
            whyNeeded: 'Gives your file access to built-in C library functions.',
          },
          {
            token: '<stdio.h>',
            whatItDoes: 'Stands for "Standard Input Output Header".',
            whyNeeded:
              'Declares screen printing (printf) and keyboard reading (scanf).',
          },
        ],
      },
      {
        lineNumber: 2,
        code: 'int main(void) {',
        summaryTitle: 'Program Entry Point',
        whatItDoes:
          'Defines the main() function where execution always starts, returning an int status code.',
        whyNeeded:
          'Every standalone C program must have one main() function so the operating system knows where to begin.',
        tokens: [
          {
            token: 'int',
            whatItDoes:
              'Declares that main() sends back a whole-number exit code when finished.',
            whyNeeded:
              'The OS checks this integer (0 = success, non-zero = error).',
          },
          {
            token: 'main()',
            whatItDoes: 'The reserved starting function name in C.',
            whyNeeded: 'Your program cannot start running without main.',
          },
        ],
      },
      {
        lineNumber: 3,
        code: '    int x = 0;',
        summaryTitle: 'Declare & Initialize an Integer Variable',
        whatItDoes:
          'Reserves 4 bytes of memory named x to hold a whole number and initializes it to 0.',
        whyNeeded:
          'In C, uninitialized local variables hold leftover garbage bytes until you assign a value.',
        tokens: [
          {
            token: 'int x',
            whatItDoes: 'Creates an integer variable named x.',
            whyNeeded:
              'C requires declaring a variable’s exact data type before using it.',
          },
        ],
      },
      {
        lineNumber: 4,
        code: '    printf("Hello, World!\\nEnter a whole number: ");',
        summaryTitle: 'Print Formatted Text to Screen',
        whatItDoes:
          'Displays "Hello, World!" followed by a newline (\\n) and a prompt asking for input.',
        whyNeeded:
          'C does not print anything automatically; printf() writes text to standard output.',
        tokens: [
          {
            token: 'printf(...)',
            whatItDoes:
              'Stands for "print formatted"—writes text and values to the console.',
            whyNeeded: 'Shows messages and results to the user.',
          },
          {
            token: '\\n',
            whatItDoes: 'Escape sequence for a newline break.',
            whyNeeded:
              'printf() does NOT add a new line automatically at the end.',
          },
        ],
      },
      {
        lineNumber: 5,
        code: '    scanf("%d", &x);',
        summaryTitle: 'Read User Input into a Memory Address',
        whatItDoes:
          'Waits for the user to type a whole number ("%d") and writes it into the memory address of x (&x).',
        whyNeeded:
          'scanf needs &x (address-of x) so it knows the exact memory slot where the typed value should be stored.',
        tokens: [
          {
            token: '"%d"',
            whatItDoes:
              'Format specifier for a decimal integer (%f = float, %c = single char, %s = string).',
            whyNeeded:
              'Tells C how to interpret the raw characters typed on the keyboard.',
          },
          {
            token: '&x',
            whatItDoes:
              'The & (address-of) operator passes the memory location of x.',
            whyNeeded:
              'Passing x instead of &x passes its value (0) rather than its location, crashing the program!',
          },
        ],
      },
      {
        lineNumber: 6,
        code: '    printf("You entered: %d\\n", x);',
        summaryTitle: 'Print a Variable Using a Format Specifier',
        whatItDoes:
          'Replaces the %d placeholder inside the text with the current value stored in x.',
        whyNeeded:
          'In C you cannot join strings and numbers with +; placeholders (%d, %f, %c, %s) insert variables cleanly.',
        tokens: [
          {
            token: '%d, %f, %c, %s',
            whatItDoes: '%d = int, %f = float, %c = char, %s = text string.',
            whyNeeded:
              'Each C data type uses its own matching format placeholder.',
          },
        ],
      },
      {
        lineNumber: 7,
        code: '    return 0;',
        summaryTitle: 'Exit Status Code',
        whatItDoes: 'Ends main() and sends 0 back to the operating system.',
        whyNeeded:
          'By convention, returning 0 tells the OS and terminal scripts "everything ran without errors."',
        tokens: [
          {
            token: 'return 0;',
            whatItDoes: 'Terminates main() and reports exit status 0.',
            whyNeeded: 'Matches the int return type promised in int main().',
          },
        ],
      },
      {
        lineNumber: 8,
        code: '}',
        summaryTitle: 'Closing Curly Brace',
        whatItDoes: 'Marks the end of the main() function block.',
        whyNeeded: 'Every opening { in C must be paired with a matching }.',
      },
    ],
    concepts: [
      {
        id: 'c-headers',
        category: 'Headers / Imports',
        keywords: ['#include', 'stdio.h', 'stdlib.h', 'stdbool.h', 'header'],
        explanation:
          'Header files (#include <...>) tell the C compiler about standard functions like printf, malloc, or bool before you call them.',
        codeSnippet: `#include <stdio.h>\n#include <stdbool.h>\n\n// Now printf() and bool true/false are ready to use`,
        sampleOutput: 'Compiled cleanly with stdio.h and stdbool.h loaded.',
        commonMistake:
          'Adding a semicolon after #include <stdio.h>; — preprocessor lines starting with # never end with a semicolon.',
      },
      {
        id: 'c-output',
        category: 'Output (Printing to Screen)',
        keywords: ['printf', '%d', '%f', '%c', '%s', '\\n', 'print'],
        explanation:
          'Use printf() with format specifiers (%d for int, %.2f for float, %c for char, %s for string) to print variables.',
        codeSnippet: `int level = 3;\nfloat rate = 98.5f;\nprintf("Level %d (%.1f%%)\\n", level, rate);`,
        sampleOutput: 'Level 3 (98.5%)',
        commonMistake:
          'Using the wrong specifier (like %d for a float) prints scrambled numbers because C reads the raw bytes differently.',
      },
      {
        id: 'c-input',
        category: 'Input (Reading from User)',
        keywords: ['scanf', '&', 'address-of', '%d', '%s', 'input'],
        explanation:
          'Use scanf() with a format specifier and the & address-of operator so C can store keyboard input inside your variable.',
        codeSnippet: `int age = 0;\nscanf("%d", &age);\nprintf("Saved age: %d\\n", age);`,
        sampleOutput: 'Saved age: 21',
        commonMistake:
          'Forgetting the & in scanf("%d", age); — without &, C tries to write to memory address 0 and crashes (Segmentation Fault).',
      },
      {
        id: 'c-variables',
        category: 'Variables & Data Types',
        keywords: ['int', 'float', 'double', 'char', 'char[]', 'types'],
        explanation:
          'Every C variable must declare its fixed data type up front (int, float, double, char) and end statements with a semicolon.',
        codeSnippet: `int xp = 120;\nchar rank = 'S';\nchar name[] = "Ada";\nprintf("%s: %d XP (%c)\\n", name, xp, rank);`,
        sampleOutput: 'Ada: 120 XP (S)',
        commonMistake:
          'Using double quotes for a single char ("S" instead of \'S\') — single quotes are for 1 char, double quotes are for char[] strings.',
      },
      {
        id: 'c-conditions',
        category: 'Conditions (if / else)',
        keywords: ['if', 'else', '==', '>=', 'condition'],
        explanation:
          'Wrap conditions inside parentheses if (...) and use == to compare equality between two values.',
        codeSnippet: `int score = 85;\nif (score >= 80) {\n    printf("Passed!\\n");\n} else {\n    printf("Try again\\n");\n}`,
        sampleOutput: 'Passed!',
        commonMistake:
          'Writing if (score = 80) with a single = assigns 80 to score (always true!) instead of comparing with ==.',
      },
      {
        id: 'c-loops',
        category: 'Loops (for / while)',
        keywords: ['for', 'while', 'i++', 'loop'],
        explanation:
          'A for (start; condition; step) loop repeats a block a known number of times while while (...) repeats until a condition turns false.',
        codeSnippet: `for (int i = 1; i <= 3; i++) {\n    printf("Step %d ", i);\n}`,
        sampleOutput: 'Step 1 Step 2 Step 3',
        commonMistake:
          'Off-by-one loop bounds (like i <= 3 on a 3-item array indexed 0, 1, 2) reads past the end of the array.',
      },
      {
        id: 'c-functions',
        category: 'Functions',
        keywords: ['function', 'return', 'void', 'parameters'],
        explanation:
          'Specify the return type before the function name (or void if nothing is returned) and list typed parameters inside parentheses.',
        codeSnippet: `int addXp(int base, int bonus) {\n    return base + bonus;\n}\n// addXp(100, 25) -> 125`,
        sampleOutput: '125',
        commonMistake:
          'Calling a function above where it is defined without a prototype declaration at the top of the file.',
      },
    ],
    intermediateSectionTitle:
      'Intermediate / Core Data & Memory in C',
    intermediateSectionSubtitle:
      'Visualizing contiguous arrays, null-terminated strings, pointer addresses, all 7 pointer types, structs, unions, and enums.',
    intermediateConcepts: [
      {
        id: 'c-arrays-1d-2d',
        filterGroup: 'arrays-strings',
        badge: 'Arrays',
        title: '1. Arrays (1D & 2D Matrices)',
        keywords: [
          'array',
          '1D',
          '2D',
          'matrix',
          'contiguous',
          '0-based',
          'arr[row][col]',
          'index',
        ],
        explanation:
          'An array stores multiple items of the same type side-by-side in contiguous RAM slots—giving instant O(1) lookup via 0-based index math (base_address + index * sizeof(type)), even for 2D matrices (arr[row][col]) laid out row-by-row.',
        codeSnippet: `int arr[4] = {10, 20, 30, 40}; // 0-based: indices 0..3\nfor (int i = 0; i < 4; i++) {\n    printf("%d ", arr[i]);\n}\n\nint grid[2][3] = {{1, 2, 3}, {4, 5, 6}};\nprintf("\\nRow 1, Col 2: %d\\n", grid[1][2]); // 6`,
        sampleOutput: '10 20 30 40 \nRow 1, Col 2: 6',
        memoryVisual: {
          title: 'Contiguous Memory Layout (int = 4 bytes per slot)',
          caption:
            'Because cells touch back-to-back with zero gaps, C jumps straight to arr[2] by calculating 0x1000 + (2 × 4) = 0x1008.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'arr[0]', value: '10', address: '0x1000', highlight: 'accent' },
            { label: 'arr[1]', value: '20', address: '0x1004', highlight: 'accent' },
            { label: 'arr[2]', value: '30', address: '0x1008', highlight: 'emerald' },
            { label: 'arr[3]', value: '40', address: '0x100C', highlight: 'accent' },
            { label: 'arr[4] ⛔', value: '???', address: '0x1010', highlight: 'rose' },
          ],
        },
        commonMistake:
          'Out-of-bounds access: for int arr[4], valid indices are 0 to 3 (n - 1). Accessing arr[4] reads or overwrites adjacent stack memory silently without a compiler error!',
      },
      {
        id: 'c-strings-char-arrays',
        filterGroup: 'arrays-strings',
        badge: 'Strings',
        title: '2. Strings (Character Arrays & <string.h>)',
        keywords: [
          'string',
          'char[]',
          '\\0',
          'null terminator',
          'string.h',
          'strlen',
          'strcpy',
          'strcmp',
          'strcat',
        ],
        explanation:
          'C has no built-in string keyword—a string is a contiguous 1-byte char array terminated by a hidden null character (\'\\0\') that tells functions in <string.h> (strlen, strcpy, strcmp, strcat) where the text stops.',
        codeSnippet: `#include <string.h>\n\nchar str[12] = "Hello";      // 6 bytes: 'H','e','l','l','o','\\0'\nstrcat(str, " C");           // str is now "Hello C"\nif (strcmp(str, "Hello C") == 0) {\n    printf("Len: %zu | Match!\\n", strlen(str)); // Len: 7\n}`,
        sampleOutput: 'Len: 7 | Match!',
        memoryVisual: {
          title: 'char str[] = "Hello"; (1 byte per char + hidden \'\\0\')',
          caption:
            'strlen("Hello") returns 5 (visible chars), while sizeof(str) is 6 bytes because of the mandatory trailing \'\\0\'.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'str[0]', value: "'H'", address: '0x2000', highlight: 'accent' },
            { label: 'str[1]', value: "'e'", address: '0x2001', highlight: 'accent' },
            { label: 'str[2]', value: "'l'", address: '0x2002', highlight: 'accent' },
            { label: 'str[3]', value: "'l'", address: '0x2003', highlight: 'accent' },
            { label: 'str[4]', value: "'o'", address: '0x2004', highlight: 'accent' },
            { label: 'str[5]', value: "'\\0'", address: '0x2005', highlight: 'amber' },
          ],
        },
        commonMistake:
          'Comparing two strings with if (str1 == str2) — in C, == compares their memory addresses (almost always false!), not their letters. Always use if (strcmp(str1, str2) == 0).',
      },
      {
        id: 'c-pointers-basics',
        filterGroup: 'pointers',
        badge: 'Pointers',
        title: '3. Pointers Basics (&, *, and Pointer Arithmetic)',
        keywords: [
          'pointer',
          'address-of',
          'dereference',
          '&',
          '*',
          'pointer arithmetic',
          'ptr++',
          'sizeof',
        ],
        explanation:
          'A pointer is simply a variable whose value is the memory address of another variable: &x fetches an address ("where x lives"), *ptr dereferences that address ("value inside x"), and ptr++ jumps forward by sizeof(*ptr) bytes.',
        codeSnippet: `int nums[2] = {50, 90};\nint *ptr = &nums[0];   // declaration: ptr holds address of nums[0]\n*ptr = 55;             // dereference: changes nums[0] to 55\nptr++;                 // advances +4 bytes (sizeof(int)) to &nums[1]\nprintf("nums[0]=%d, *ptr=%d\\n", nums[0], *ptr);`,
        sampleOutput: 'nums[0]=55, *ptr=90',
        memoryVisual: {
          title: 'Address-Of (&) vs. Dereference (*) & ptr++ Step',
          caption:
            'ptr stores 0x1000. Reading *ptr follows the arrow to 0x1000 (55). Running ptr++ adds sizeof(int) = 4 bytes -> 0x1004 (90).',
          kind: 'pointer-chain',
          chain: [
            {
              name: 'int *ptr',
              address: 'at 0x5000',
              holds: '0x1000',
              arrowLabel: '*ptr (dereference)',
              tone: 'purple',
            },
            {
              name: 'nums[0]',
              address: 'at 0x1000',
              holds: '55',
              arrowLabel: 'ptr++ (+4B)',
              tone: 'emerald',
            },
            {
              name: 'nums[1]',
              address: 'at 0x1004',
              holds: '90',
              tone: 'cyan',
            },
          ],
        },
        commonMistake:
          'Confusing int *p = &x; (where * is part of the type declaration "p is an int-pointer") with *p = 10; (where * dereferences p). Writing *p = &x; tries to store an address inside an integer!',
      },
      {
        id: 'c-types-of-pointers',
        filterGroup: 'pointers',
        badge: '7 Types',
        title: '4. Types of Pointers in C (Complete Breakdown)',
        keywords: [
          'types of pointers',
          'null pointer',
          'NULL',
          'void pointer',
          'void *',
          'generic pointer',
          'wild pointer',
          'dangling pointer',
          'const pointer',
          'pointer to const',
          'int *const',
          'const int *',
          'double pointer',
          'int **',
          'function pointer',
        ],
        explanation:
          'C pointers take specialized forms depending on initialization, mutability, indirection level, or target—use the sub-tabs below to inspect all 7 essential pointer categories.',
        codeSnippet: `int x = 42;\nint *safe = NULL;              // 1. Null pointer\nvoid *gen = &x;                // 2. Void/generic pointer -> *(int *)gen\nconst int *pConst = &x;        // 5a. Pointer to const (value locked)\nint *const constP = &x;        // 5b. Constant pointer (address locked)\nint **pp = &constP;            // 6. Double pointer (**pp == 42)`,
        sampleOutput: '*(int *)gen = 42 | **pp = 42',
        memoryVisual: {
          title: 'Double Indirection & Pointer Safety Map',
          caption:
            'Always initialize pointers to NULL or a valid address (&x), and reset freed pointers to NULL to prevent wild or dangling crashes.',
          kind: 'pointer-chain',
          chain: [
            {
              name: 'int **pp',
              address: 'at 0x6000',
              holds: '0x5000',
              arrowLabel: '*pp',
              tone: 'amber',
            },
            {
              name: 'int *p',
              address: 'at 0x5000',
              holds: '0x1000',
              arrowLabel: '**pp / *p',
              tone: 'purple',
            },
            {
              name: 'int x',
              address: 'at 0x1000',
              holds: '42',
              tone: 'emerald',
            },
          ],
        },
        subCards: [
          {
            id: 'ptr-null',
            badge: 'NULL',
            title: 'Null Pointer',
            keywords: ['null', 'NULL', '0x0', 'safe pointer'],
            explanation:
              'Initialized explicitly to NULL (address 0) to guarantee it points to nothing until assigned a real target.',
            codeSnippet: `int *p = NULL;\nif (p != NULL) {\n    printf("%d", *p); // Safely skipped!\n}`,
            visualNote: '[ int *p : 0x0 (NULL) ] ──▶ ⛔ Nowhere (safe to test with if (p != NULL))',
            commonMistake:
              'Dereferencing *p before checking if (p != NULL) triggers an immediate Segmentation Fault.',
          },
          {
            id: 'ptr-void',
            badge: 'void *',
            title: 'Void / Generic Pointer',
            keywords: ['void', 'void *', 'generic', 'typecast', 'malloc'],
            explanation:
              'A universal pointer (void *p) that can hold the address of ANY data type, but must be cast to a concrete pointer type before dereferencing.',
            codeSnippet: `int score = 99;\nvoid *gp = &score;\nprintf("%d\\n", *(int *)gp); // cast void* -> int* first`,
            visualNote: '[ void *gp : 0x1004 ] ──(cast to int *)──▶ [ 99 (4 bytes) ]',
            commonMistake:
              'Writing *gp directly without casting (*(int *)gp) — fails to compile because C doesn’t know how many bytes void occupies.',
          },
          {
            id: 'ptr-wild',
            badge: 'Wild ⚠️',
            title: 'Wild Pointer',
            keywords: ['wild', 'uninitialized', 'garbage address'],
            explanation:
              'An uninitialized local pointer (int *p;) containing leftover random garbage bits that point to an arbitrary, illegal memory address.',
            codeSnippet: `int *wild;        // ❌ BAD: holds random garbage address!\nint *clean = NULL; // ✅ FIX: initialize to NULL or &var`,
            visualNote: '[ int *wild : 0x7FA3?? ] ──▶ 💥 Random OS/Program RAM',
            commonMistake:
              'Writing *wild = 10; right after int *wild; corrupts random memory or crashes instantly.',
          },
          {
            id: 'ptr-dangling',
            badge: 'Dangling ⚠️',
            title: 'Dangling Pointer',
            keywords: ['dangling', 'free', 'out of scope', 'use after free'],
            explanation:
              'A pointer that still holds the old address of heap memory after free(p) was called, or points to a local stack variable after its function returned.',
            codeSnippet: `int *p = malloc(sizeof(int));\nfree(p);   // memory returned to OS\np = NULL;  // ✅ FIX: clear dangling address immediately!`,
            visualNote: '[ int *p : 0x3040 ] ──▶ 🗑️ Freed / Deallocated Block',
            commonMistake:
              'Returning &localVar from a function — localVar is destroyed when the function exits, leaving the caller with a dangling pointer!',
          },
          {
            id: 'ptr-const',
            badge: 'const *',
            title: 'Const Pointer vs. Pointer to Const',
            keywords: ['const', 'const int *', 'int *const', 'constant pointer', 'pointer to constant'],
            explanation:
              'Read right-to-left: "const int *p" means pointer to a constant int (value locked, address can move); "int *const p" means constant pointer to int (address locked, value can change).',
            codeSnippet: `const int *pToConst = &a; // *pToConst = 5 ❌ | pToConst = &b ✅\nint *const constPtr = &a; // *constPtr = 5 ✅ | constPtr = &b ❌`,
            visualNote: 'const int *p: [Addr 🔓 | Val 🔒]   vs.   int *const p: [Addr 🔒 | Val 🔓]',
            commonMistake:
              'Placing const before int when you meant to lock the pointer address itself instead of the integer value.',
          },
          {
            id: 'ptr-double',
            badge: 'int **',
            title: 'Double Pointer (Pointer to Pointer)',
            keywords: ['double pointer', 'int **', 'pointer to pointer', '**pp'],
            explanation:
              'Stores the address of another pointer variable (int **pp = &p;). Used for 2D dynamic matrices and updating a caller’s pointer inside a function.',
            codeSnippet: `int val = 7;\nint *p = &val;\nint **pp = &p;\nprintf("%d\\n", **pp); // dereferences twice -> 7`,
            visualNote: '[ pp ] ──▶ [ p ] ──▶ [ val = 7 ]',
            commonMistake:
              'Using a single *pp expecting the integer — *pp gives the inner pointer address; **pp gives the integer.',
          },
          {
            id: 'ptr-function',
            badge: '(*fp)()',
            title: 'Function Pointer',
            keywords: ['function pointer', 'callback', '(*fp)'],
            explanation:
              'Holds the executable code address of a function matching a specific parameter & return signature, enabling callbacks and plugin tables in C.',
            codeSnippet: `int add(int a, int b) { return a + b; }\nint (*fp)(int, int) = &add;\nprintf("Sum: %d\\n", fp(12, 8)); // 20`,
            visualNote: '[ fp : 0x4011A0 ] ──▶ ⚙️ Code Segment: int add(int, int)',
            commonMistake:
              'Omitting parentheses around *fp — int *fp(int, int); declares a function returning int*, NOT a function pointer!',
          },
        ],
        commonMistake:
          'Forgetting p = NULL; after free(p); — leaving p non-null tricks later if (p != NULL) checks into dereferencing freed memory.',
      },
      {
        id: 'c-structures',
        filterGroup: 'structs-unions',
        badge: 'struct',
        title: '5. Structures (struct, typedef, ->, Nested & Arrays)',
        keywords: [
          'struct',
          'structure',
          'typedef',
          'dot',
          'arrow',
          '.',
          '->',
          'nested struct',
          'array of structures',
        ],
        explanation:
          'A struct bundles different data types under one custom record where EVERY member gets its own dedicated memory slot; access fields with . on a struct value or -> on a struct pointer.',
        codeSnippet: `typedef struct { char email_id[40]; } Manager;\ntypedef struct {\n    int id;\n    float gpa;\n    Manager manager; // Nested struct\n} Employee;\n\nEmployee team[2] = {{101, 3.9f, {"lead@dev.io"}}, {102, 3.7f, {"cto@dev.io"}}};\nEmployee *ptr = &team[0];\nprintf("%d | %s\\n", ptr->id, team[0].manager.email_id);`,
        sampleOutput: '101 | lead@dev.io',
        memoryVisual: {
          title: 'Separate Dedicated Memory per Member + Pointer Arrow (->)',
          caption:
            'Every member inside a struct lives at its own offset simultaneously. ptr->id is clean shorthand for (*ptr).id.',
          kind: 'contiguous-cells',
          cells: [
            { label: '.id (4B)', value: '101', address: 'offset +0', highlight: 'emerald' },
            { label: '.gpa (4B)', value: '3.9', address: 'offset +4', highlight: 'accent' },
            {
              label: '.manager.email_id (40B)',
              value: '"lead@dev.io"',
              address: 'offset +8',
              highlight: 'amber',
            },
          ],
        },
        commonMistake:
          'Using the dot operator on a struct pointer (ptr.id) instead of the arrow operator (ptr->id), or writing *ptr.id without parentheses ((*ptr).id) because . binds tighter than *!',
      },
      {
        id: 'c-unions-vs-structs',
        filterGroup: 'structs-unions',
        badge: 'union',
        title: '6. Unions (union) & Struct vs. Union Comparison',
        keywords: [
          'union',
          'struct vs union',
          'shared memory',
          'sizeof(union)',
          'memory overlap',
          'comparison',
        ],
        explanation:
          'Unlike a struct, all members of a union overlap inside the SAME single memory block sized to its largest member (sizeof(largest))—saving RAM when a value only ever holds one representation at a time.',
        codeSnippet: `typedef struct { int i; double d; char c; } AsStruct; // >= 16 bytes (all separate)\ntypedef union  { int i; double d; char c; } AsUnion;  // 8 bytes (shared block!)\n\nAsUnion u;\nu.i = 10;\nu.d = 3.14; // Overwrites the shared 8-byte block (u.i is no longer 10!)\nprintf("Struct: %zuB | Union: %zuB | u.d=%.2f\\n", sizeof(AsStruct), sizeof(AsUnion), u.d);`,
        sampleOutput: 'Struct: 16B | Union: 8B | u.d=3.14',
        memoryVisual: {
          title: 'Separate Memory (struct) vs. Shared Single Block (union)',
          caption:
            'In AsStruct, i, d, and c sit in separate rooms. In AsUnion, i, d, and c share the exact same 8-byte room starting at offset +0.',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'struct AsStruct',
            badge: 'sizeof = 16 Bytes',
            slots: ['[ int i : 4B ]', '[ pad : 4B ]', '[ double d : 8B ]', '[ char c : 1B + pad ]'],
            footnote: 'All 3 members store independent values simultaneously.',
            tone: 'emerald',
          },
          rightBlock: {
            heading: 'union AsUnion',
            badge: 'sizeof = 8 Bytes (max member)',
            slots: ['[ Shared 8-Byte Block: int i (4B) | double d (8B) | char c (1B) ]'],
            footnote: 'Only ONE member holds a valid value at any moment.',
            tone: 'amber',
          },
        },
        comparisonTable: {
          headers: ['Feature', 'Structure (struct)', 'Union (union)'],
          rows: [
            [
              'Memory Allocation',
              'Separate memory slot allocated for every member',
              'Single shared memory block overlapped by all members',
            ],
            [
              'Total Size (sizeof)',
              'Sum of all members’ sizes (+ alignment padding)',
              'Size of the single LARGEST member',
            ],
            [
              'Active Values',
              'All members hold valid values at the same time',
              'Only ONE member holds a valid value at a time',
            ],
            [
              'Modifying a Member',
              'Never affects sibling members',
              'Overwrites the shared bytes used by all other members',
            ],
            [
              'Best Use Case',
              'Entity records (Student, Employee, Point)',
              'Memory-tight variant packets, hardware registers, tagged values',
            ],
          ],
        },
        commonMistake:
          'Setting u.i = 42; then u.d = 9.5; and reading u.i expecting 42 — writing u.d overwrote the shared bytes, so u.i now prints meaningless bit patterns!',
      },
      {
        id: 'c-enums-bonus',
        filterGroup: 'structs-unions',
        badge: 'Bonus · enum',
        title: '7. Enums (enum) — Named Integer Constants',
        keywords: ['enum', 'enumeration', 'constants', 'tagged union', 'status'],
        explanation:
          'An enum assigns readable uppercase names to sequential integer constants (0, 1, 2... or custom integers), replacing magic numbers in switch blocks and tagged unions.',
        codeSnippet: `typedef enum {\n    PENDING = 0,\n    RUNNING = 1,\n    SUCCESS = 2\n} JobState;\n\nJobState s = SUCCESS;\nprintf("State code: %d\\n", s); // 2`,
        sampleOutput: 'State code: 2',
        memoryVisual: {
          title: 'Compile-Time Named Integer Mapping',
          caption:
            'Under the hood, an enum variable is stored as an integer—giving zero-overhead human readability.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'PENDING', value: '0', highlight: 'amber' },
            { label: 'RUNNING', value: '1', highlight: 'accent' },
            { label: 'SUCCESS', value: '2', highlight: 'emerald' },
          ],
        },
        commonMistake:
          'Trying to print an enum’s name with printf("%s", s); — enums are integers in C, so "%s" treats 2 as memory address 0x2 and crashes! Print with "%d" or map via a string array.',
      },
    ],
    flashcards: [
      {
        id: 'c-fc-1',
        question: 'What does the & symbol do inside scanf("%d", &age);?',
        codeHint: 'scanf("%d", &age);',
        options: [
          'Multiplies age by 2',
          'Passes the memory address of age so scanf knows where to store the input',
          'Converts age into a text string',
        ],
        correctIndex: 1,
        answerSummary:
          '&age means "address of age"—telling scanf the exact memory slot to write the user’s number into.',
      },
      {
        id: 'c-fc-2',
        question:
          'Which format specifier prints a single character vs. a decimal integer in printf()?',
        codeHint: 'printf("Grade: ? | Score: ?", grade, score);',
        options: [
          '%c for a character, %d for an integer',
          '%s for a character, %f for an integer',
          '%d for both characters and integers',
        ],
        correctIndex: 0,
        answerSummary:
          '%c prints a single char (\'A\'), %d prints an int (100), %f prints a float, and %s prints a string.',
      },
      {
        id: 'c-fc-3',
        question:
          'Why do we put #include <stdio.h> at the very top of a C file?',
        options: [
          'To automatically run the program twice as fast',
          'To import declarations for standard I/O functions like printf() and scanf()',
          'To create a global variable named stdio',
        ],
        correctIndex: 1,
        answerSummary:
          '<stdio.h> provides the function signatures for printf() and scanf() so the compiler knows how to call them.',
      },
    ],
    advancedQuickCheck: {
      title: 'Pointers, Structs & Unions Quick Check (5 Questions)',
      subtitle:
        'Test your C memory mastery: sizeof predictions, pointer lifetimes, const rules, and . vs ->.',
      questions: [
        {
          id: 'c-adv-1',
          question:
            'Assume int = 4B, double = 8B, char = 1B. What is sizeof(union Packet) for union Packet { int id; double rate; char flag; };?',
          codeHint: 'union Packet { int id; double rate; char flag; };',
          options: [
            '13 bytes (4 + 8 + 1)',
            '8 bytes — equal to its single largest member (double)',
            '1 byte — equal to its smallest member (char)',
          ],
          correctIndex: 1,
          answerSummary:
            'A union shares one overlapping block sized to its largest member (double = 8 bytes), whereas a struct allocates separate space for every member (>= 13 bytes, typically 16 with alignment).',
        },
        {
          id: 'c-adv-2',
          question:
            'After calling free(ptr); without setting ptr = NULL;, what kind of pointer is ptr?',
          codeHint: 'int *ptr = malloc(sizeof(int));\nfree(ptr); // ptr still holds old address',
          options: [
            'A void pointer',
            'A dangling pointer (points to deallocated memory)',
            'A constant pointer',
          ],
          correctIndex: 1,
          answerSummary:
            'ptr becomes a dangling pointer because its target block was freed. Always set ptr = NULL; right after free(ptr);.',
        },
        {
          id: 'c-adv-3',
          question:
            'Given Employee *empPtr where Employee has a nested struct member "Manager manager" (not a pointer) containing "email_id", how do you access email_id?',
          codeHint: 'Employee *empPtr = &team[0];',
          options: [
            'empPtr.manager.email_id',
            'empPtr->manager.email_id',
            'empPtr->manager->email_id',
          ],
          correctIndex: 1,
          answerSummary:
            'Use -> for the pointer (empPtr->manager) and . for the nested struct value inside it (.email_id).',
        },
        {
          id: 'c-adv-4',
          question:
            'Which declaration locks the pointer’s ADDRESS so it can never point elsewhere, while still allowing *p = 99;?',
          codeHint: 'const int *a = &x;   vs.   int *const b = &x;',
          options: [
            'int *const b = &x; (constant pointer to mutable int)',
            'const int *a = &x; (pointer to constant int)',
            'void *b = &x;',
          ],
          correctIndex: 0,
          answerSummary:
            'Reading right-to-left: int *const b means "b is a constant pointer to an int"—address is locked, *b value is editable.',
        },
        {
          id: 'c-adv-5',
          question:
            'If int arr[4] starts at address 0x1000 (with 4-byte ints) and int *p = arr;, what address is p + 2?',
          codeHint: 'int *p = arr; // p == 0x1000',
          options: [
            '0x1002 (+2 bytes)',
            '0x1008 (+2 * sizeof(int) = +8 bytes, pointing to arr[2])',
            '0x1016',
          ],
          correctIndex: 1,
          answerSummary:
            'Pointer arithmetic scales automatically by sizeof(*p): p + 2 advances 2 * 4 = 8 bytes from 0x1000 to 0x1008 (&arr[2]).',
        },
      ],
    },
  },
  {
    id: 'cpp',
    courseId: 'cpp-lang',
    name: 'C++',
    badge: 'C++',
    fileName: 'hello_input.cpp',
    accentColor: '#8E51FF',
    tagline:
      'Type-safe streams (cout << and cin >>), std::vector, references, smart pointers, and OOP.',
    filterTabs: [
      { id: 'all', label: 'All' },
      { id: 'syntax', label: 'Syntax' },
      { id: 'arrays-strings', label: 'Arrays & Vectors' },
      { id: 'pointers', label: 'Refs & Smart Pointers' },
      { id: 'structs-unions', label: 'struct vs class' },
    ],
    quickSearchSuggestions: [
      'cout',
      'cin',
      'vector',
      'reference',
      'unique_ptr',
      'struct vs class',
    ],
    starterProgramOutput:
      'Hello, World!\nEnter your age: 19\nNext year you will be 20',
    anatomyLines: [
      {
        lineNumber: 1,
        code: '#include <iostream>',
        summaryTitle: 'Input / Output Stream Library',
        whatItDoes:
          'Imports C++’s standard stream library (<iostream>) giving you cout, cin, and endl.',
        whyNeeded:
          'Without <iostream>, C++ does not know how to stream data to the screen or read from the keyboard.',
        tokens: [
          {
            token: '<iostream>',
            whatItDoes: 'Input-Output Stream header for C++.',
            whyNeeded:
              'Replaces C’s <stdio.h> with type-safe cout and cin objects.',
          },
        ],
      },
      {
        lineNumber: 2,
        code: 'using namespace std;',
        summaryTitle: 'Bring Standard Namespace into Scope',
        whatItDoes:
          'Lets you write cout, cin, string, and endl directly without prefixing every one with std::.',
        whyNeeded:
          'All C++ standard library tools live inside the std namespace; you must either use std::cout or declare using namespace std;.',
        tokens: [
          {
            token: 'namespace std',
            whatItDoes:
              'The "standard" folder/scope that holds C++ built-in utilities.',
            whyNeeded:
              'Prevents naming collisions between standard tools and your own variables.',
          },
        ],
      },
      {
        lineNumber: 3,
        code: 'int main() {',
        summaryTitle: 'Main Entry Point',
        whatItDoes:
          'Starts program execution and promises to return an integer exit code.',
        whyNeeded:
          'Just like C, every C++ executable starts running inside main().',
      },
      {
        lineNumber: 4,
        code: '    int age = 0;',
        summaryTitle: 'Typed Integer Variable',
        whatItDoes: 'Creates an integer variable named age initialized to 0.',
        whyNeeded:
          'Gives cin a clean, typed variable to store the user’s number into.',
      },
      {
        lineNumber: 5,
        code: '    cout << "Hello, World!" << endl;',
        summaryTitle: 'Stream Output with cout << and endl',
        whatItDoes:
          'Sends "Hello, World!" to the console output stream (cout) and starts a new line (endl).',
        whyNeeded:
          'The << arrows point toward cout—showing data flowing into the screen output stream.',
        tokens: [
          {
            token: 'cout <<',
            whatItDoes: 'Character Output stream + insertion operator (<<).',
            whyNeeded:
              'Automatically detects data types—no %d or %s format codes needed!',
          },
          {
            token: 'endl',
            whatItDoes:
              'Outputs a newline character and flushes the output buffer.',
            whyNeeded: 'Moves the cursor to the next line cleanly.',
          },
        ],
      },
      {
        lineNumber: 6,
        code: '    cout << "Enter your age: ";',
        summaryTitle: 'Inline Prompt Without Newline',
        whatItDoes:
          'Prints the prompt and leaves the cursor on the same line for typing.',
        whyNeeded:
          'Omitting endl lets the user type their answer right next to the prompt.',
      },
      {
        lineNumber: 7,
        code: '    cin >> age;',
        summaryTitle: 'Stream Input with cin >>',
        whatItDoes:
          'Reads the user’s typed number from keyboard input (cin) directly into age.',
        whyNeeded:
          'Notice the >> arrows point INTO age—and unlike C’s scanf, C++ references mean you do NOT need &age!',
        tokens: [
          {
            token: 'cin >>',
            whatItDoes: 'Character Input stream + extraction operator (>>).',
            whyNeeded:
              'Type-safely parses keyboard input straight into your variable.',
          },
        ],
      },
      {
        lineNumber: 8,
        code: '    cout << "Next year you will be " << age + 1 << endl;',
        summaryTitle: 'Chain Multiple Values with <<',
        whatItDoes:
          'Chains text, math (age + 1), and a newline together in one readable output statement.',
        whyNeeded:
          'Chaining << lets you mix strings and numbers effortlessly on a single line.',
      },
      {
        lineNumber: 9,
        code: '    return 0;\n}',
        summaryTitle: 'Clean Exit & Closing Brace',
        whatItDoes: 'Signals successful completion (0) and closes main().',
        whyNeeded: 'Completes the main() function block cleanly.',
      },
    ],
    concepts: [
      {
        id: 'cpp-headers',
        category: 'Headers / Imports',
        keywords: [
          '#include',
          'iostream',
          'string',
          'vector',
          'using namespace std',
          'std::',
        ],
        explanation:
          'Include C++ headers like <iostream>, <string>, and <vector> without a .h suffix and access items via std:: or using namespace std;.',
        codeSnippet: `#include <iostream>\n#include <string>\n\nstd::string title = "C++ Basics";`,
        sampleOutput: 'Loaded <iostream> and <string> from namespace std.',
        commonMistake:
          'Forgetting std:: (writing string or cout without using namespace std; or std:: prefix) causes an "undeclared identifier" error.',
      },
      {
        id: 'cpp-output',
        category: 'Output (Printing to Screen)',
        keywords: ['cout', '<<', 'endl', 'print', 'std::cout'],
        explanation:
          'Use std::cout << value to push text, numbers, or variables to the screen without worrying about format specifiers.',
        codeSnippet: `int xp = 250;\nstd::cout << "Earned " << xp << " XP!" << std::endl;`,
        sampleOutput: 'Earned 250 XP!',
        commonMistake:
          'Pointing the arrows the wrong way (cout >> xp instead of cout << xp) — remember arrows point toward cout when outputting!',
      },
      {
        id: 'cpp-input',
        category: 'Input (Reading from User)',
        keywords: ['cin', '>>', 'getline', 'input', 'std::cin'],
        explanation:
          'Use std::cin >> variable for single words/numbers, or std::getline(std::cin, text) to read an entire line with spaces.',
        codeSnippet: `std::string name;\nstd::cin >> name; // or std::getline(std::cin, name);`,
        sampleOutput: 'Reads user text directly into std::string name.',
        commonMistake:
          'Using cin >> fullName for "Ada Lovelace" — cin >> stops at the first space, reading only "Ada"! Use getline() for full sentences.',
      },
      {
        id: 'cpp-variables',
        category: 'Variables & Data Types',
        keywords: ['int', 'double', 'bool', 'std::string', 'auto'],
        explanation:
          'C++ provides rich built-in types including bool, double, std::string, and auto type deduction when initialized right away.',
        codeSnippet: `int streak = 7;\nbool active = true;\nauto lang = std::string("C++20");`,
        sampleOutput: 'streak=7, active=true, lang="C++20"',
        commonMistake:
          'Writing auto x; without an initial value — the compiler needs a value on the right side to deduce what type auto is.',
      },
      {
        id: 'cpp-conditions',
        category: 'Conditions (if / else)',
        keywords: ['if', 'else if', 'else', 'bool', '&&', '||'],
        explanation:
          'Branch execution with if, else if, and else using boolean comparisons (==, !=, >=) and logical operators (&&, ||).',
        codeSnippet: `int level = 5;\nif (level >= 5) {\n    std::cout << "Pro League";\n} else {\n    std::cout << "Starter League";\n}`,
        sampleOutput: 'Pro League',
        commonMistake:
          'Chaining comparisons mathematically like if (1 < level < 10) — in C++, write if (level > 1 && level < 10) instead.',
      },
      {
        id: 'cpp-loops',
        category: 'Loops (for / while)',
        keywords: ['for', 'while', 'range-based for', 'vector'],
        explanation:
          'In addition to classic for and while loops, modern C++ supports clean range-based loops: for (int n : numbers).',
        codeSnippet: `for (int n : {10, 20, 30}) {\n    std::cout << n << " ";\n}`,
        sampleOutput: '10 20 30',
        commonMistake:
          'Modifying elements in for (auto item : vec) expecting vec to change — use a reference for (auto &item : vec) to mutate in place.',
      },
      {
        id: 'cpp-functions',
        category: 'Functions',
        keywords: ['function', 'reference', 'const &', 'return'],
        explanation:
          'C++ functions support pass-by-value and pass-by-reference (&), letting you avoid slow copies of large strings or vectors.',
        codeSnippet: `void greet(const std::string &user) {\n    std::cout << "Hi, " << user << "!\\n";\n}`,
        sampleOutput: 'Hi, Coder!',
        commonMistake:
          'Forgetting a return statement inside a non-void C++ function causes undefined behavior!',
      },
    ],
    intermediateSectionTitle:
      'Intermediate / Core Data & Memory in C++',
    intermediateSectionSubtitle:
      'Dynamic std::vector buffers, References (&) vs. Pointers (*), RAII Smart Pointers (unique_ptr), and struct vs. class.',
    intermediateConcepts: [
      {
        id: 'cpp-arrays-vector',
        filterGroup: 'arrays-strings',
        badge: 'std::vector',
        title: '1. Arrays & Dynamic std::vector<T>',
        keywords: ['array', 'std::vector', 'vector', 'push_back', '.at()', 'size'],
        explanation:
          'Prefer std::vector<T> over raw C arrays in C++: it stores elements contiguously on the heap for cache speed, resizes automatically on push_back(), and cleans up its own memory on scope exit.',
        codeSnippet: `#include <vector>\n\nstd::vector<int> scores = {80, 90};\nscores.push_back(100);\nstd::cout << "Count: " << scores.size() << " | Last: " << scores.at(2);`,
        sampleOutput: 'Count: 3 | Last: 100',
        memoryVisual: {
          title: 'Stack Handle -> Contiguous Resizable Heap Buffer',
          caption:
            'scores.at(i) checks bounds safely (throwing std::out_of_range), unlike raw scores[i].',
          kind: 'contiguous-cells',
          cells: [
            { label: '[0]', value: '80', address: 'heap +0', highlight: 'accent' },
            { label: '[1]', value: '90', address: 'heap +4', highlight: 'accent' },
            { label: '[2]', value: '100', address: 'heap +8', highlight: 'emerald' },
            { label: 'capacity', value: '(spare)', address: 'heap +12', highlight: 'amber' },
          ],
        },
        commonMistake:
          'Passing a huge std::vector by value (void fn(std::vector<int> v)) copies every element—pass by const std::vector<int>& instead!',
      },
      {
        id: 'cpp-refs-vs-pointers',
        filterGroup: 'pointers',
        badge: '& vs *',
        title: '2. References (&) vs. Pointers (*)',
        keywords: ['reference', 'pointer', '&', '*', 'alias', 'nullptr'],
        explanation:
          'A C++ reference (int &ref = x;) is a permanent, non-null alias bound to an existing variable, whereas a pointer (int *p = &x;) holds a memory address that can be nullptr or reassigned.',
        codeSnippet: `int hp = 100;\nint &ref = hp;     // Permanent alias (cannot be null or rebound)\nint *ptr = nullptr; // Nullable pointer\nptr = &hp;\nref += 25;         // Directly updates hp to 125`,
        sampleOutput: 'hp = 125, *ptr = 125',
        memoryVisual: {
          title: 'Alias Reference vs. Reassignable Pointer',
          caption:
            'Use references (&) by default for function parameters; use pointers (*) only when "no object" (nullptr) or rebinding is needed.',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'Reference (int &ref = hp)',
            badge: 'Never Null',
            slots: ['Same identity as hp (0x1000)', 'Cannot be rebound to another int'],
            footnote: 'Clean syntax: ref += 25; (no * needed)',
            tone: 'emerald',
          },
          rightBlock: {
            heading: 'Pointer (int *ptr = &hp)',
            badge: 'Can be nullptr',
            slots: ['Own slot storing 0x1000', 'Can reassign ptr = &other;'],
            footnote: 'Requires *ptr dereference & nullptr check',
            tone: 'purple',
          },
        },
        commonMistake:
          'Using C’s NULL or 0 instead of C++’s type-safe nullptr keyword when initializing empty pointers.',
      },
      {
        id: 'cpp-smart-pointers',
        filterGroup: 'pointers',
        badge: 'unique_ptr',
        title: '3. Smart Pointers Overview (std::unique_ptr)',
        keywords: ['smart pointer', 'unique_ptr', 'make_unique', 'shared_ptr', 'RAII', 'memory'],
        explanation:
          'std::unique_ptr<T> wraps a heap pointer with exclusive ownership and automatically deletes the object when the unique_ptr leaves scope—eliminating memory leaks and dangling manual deletes.',
        codeSnippet: `#include <memory>\n\nauto hero = std::make_unique<int>(500);\nstd::cout << "Hero XP: " << *hero << "\\n";\n// Automatically freed at '}' — zero manual delete!`,
        sampleOutput: 'Hero XP: 500',
        memoryVisual: {
          title: 'RAII Scoped Ownership (std::unique_ptr)',
          caption:
            'unique_ptr cannot be accidentally copied (only moved via std::move), preventing double-free bugs.',
          kind: 'pointer-chain',
          chain: [
            {
              name: 'unique_ptr<int>',
              address: 'stack scope',
              holds: '0x9000',
              arrowLabel: 'owns exclusively',
              tone: 'purple',
            },
            {
              name: 'Heap int',
              address: 'at 0x9000',
              holds: '500',
              arrowLabel: 'auto-deleted on }',
              tone: 'emerald',
            },
          ],
        },
        commonMistake:
          'Calling raw new/delete manually in modern C++ instead of std::make_unique<T>()—if an exception throws before delete, raw pointers leak!',
      },
      {
        id: 'cpp-struct-vs-class',
        filterGroup: 'structs-unions',
        badge: 'struct / class',
        title: '4. struct vs. class in C++',
        keywords: ['struct', 'class', 'public', 'private', 'encapsulation'],
        explanation:
          'In C++, struct and class have identical capabilities (both support constructors, methods, and inheritance)—the ONLY technical difference is default access: struct members default to public, while class members default to private.',
        codeSnippet: `struct Point { int x; int y; }; // x, y are public by default\nclass BankVault {\n    int pin = 1234;             // private by default!\npublic:\n    bool check(int p) const { return p == pin; }\n};`,
        sampleOutput: 'Point{x,y} public | BankVault::pin private',
        memoryVisual: {
          title: 'Default Visibility Rule in C++',
          caption:
            'Convention: use struct for plain data bundles (Point, Config) and class for objects enforcing private invariants.',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'struct Point',
            badge: 'Default: public',
            slots: ['p.x = 10; ✅ Accessible outside', 'Methods & ctors allowed'],
            footnote: 'Ideal for passive data aggregates',
            tone: 'cyan',
          },
          rightBlock: {
            heading: 'class BankVault',
            badge: 'Default: private',
            slots: ['v.pin ❌ Hidden outside class', 'public: API methods guard state'],
            footnote: 'Ideal for encapsulated domain objects',
            tone: 'purple',
          },
        },
        commonMistake:
          'Forgetting the trailing semicolon }; after a struct or class definition in C++!',
      },
    ],
    flashcards: [
      {
        id: 'cpp-fc-1',
        question: 'Which direction do the stream arrows point for cout vs. cin?',
        codeHint: 'cout ? "Hi";   cin ? age;',
        options: [
          'cout << (arrows into cout) and cin >> (arrows into the variable)',
          'cout >> and cin <<',
          'Both use <<',
        ],
        correctIndex: 0,
        answerSummary:
          'cout << pushes data into the output screen; cin >> extracts keyboard input into your variable.',
      },
      {
        id: 'cpp-fc-2',
        question: 'What happens if you omit "using namespace std;" in C++?',
        options: [
          'You cannot print anything in C++',
          'You simply prefix standard library items with std:: (like std::cout and std::string)',
          'Your variables become global automatically',
        ],
        correctIndex: 1,
        answerSummary:
          'Explicitly writing std::cout and std::string works everywhere and is actually preferred in large C++ projects!',
      },
      {
        id: 'cpp-fc-3',
        question:
          'Do you need the & address-of operator when reading an integer with cin >> age;?',
        codeHint: 'int age = 0; cin >> age;',
        options: [
          'Yes, just like C scanf',
          'No — cin >> takes age by C++ reference automatically',
          'Only on Windows',
        ],
        correctIndex: 1,
        answerSummary:
          'C++ operator>> uses references under the hood, so cin >> age updates age directly and safely without &.',
      },
    ],
  },
  {
    id: 'python',
    courseId: 'python-lang',
    name: 'Python',
    badge: 'PY',
    fileName: 'hello_input.py',
    accentColor: '#10B981',
    tagline:
      'Clean readable syntax, lists, tuples, dicts, sets, and object references under the hood.',
    filterTabs: [
      { id: 'all', label: 'All' },
      { id: 'syntax', label: 'Syntax' },
      { id: 'arrays-strings', label: 'Lists & Tuples' },
      { id: 'structs-unions', label: 'Dicts & Sets' },
      { id: 'pointers', label: 'Mutability & Refs' },
    ],
    quickSearchSuggestions: [
      'input',
      'f-string',
      'list',
      'tuple',
      'dict',
      'set',
      'mutable',
    ],
    starterProgramOutput:
      'Hello, World!\nEnter your score: 95\nScore 95: Honor Roll!',
    anatomyLines: [
      {
        lineNumber: 1,
        code: '# Greet the user and read their score',
        summaryTitle: 'Single-Line Comment (#)',
        whatItDoes:
          'Everything after # on a line is a human-readable note ignored by Python.',
        whyNeeded: 'Documents why code exists without affecting execution.',
        tokens: [
          {
            token: '# comment',
            whatItDoes: 'Starts an inline or full-line comment in Python.',
            whyNeeded: 'Python uses # instead of // for comments.',
          },
        ],
      },
      {
        lineNumber: 2,
        code: 'print("Hello, World!")',
        summaryTitle: 'Built-in print() Function',
        whatItDoes:
          'Prints "Hello, World!" to the console and automatically adds a newline at the end.',
        whyNeeded:
          'No imports, main() boilerplate, or semicolons needed—Python scripts run top to bottom.',
        tokens: [
          {
            token: 'print(...)',
            whatItDoes: 'Displays any values passed inside parentheses.',
            whyNeeded:
              'Automatically converts numbers/objects to text and appends \\n.',
          },
        ],
      },
      {
        lineNumber: 3,
        code: 'raw_score = input("Enter your score: ")',
        summaryTitle: 'Read Keyboard Text with input()',
        whatItDoes:
          'Displays the prompt, waits for the user to press Enter, and returns what they typed as a string (str).',
        whyNeeded:
          'input() ALWAYS returns text (e.g., "95"), even when the user types digits.',
        tokens: [
          {
            token: 'input(...)',
            whatItDoes: 'Prompts the user and captures a line of text.',
            whyNeeded: 'Lets interactive scripts accept live user answers.',
          },
        ],
      },
      {
        lineNumber: 4,
        code: 'score = int(raw_score)',
        summaryTitle: 'Convert String to Number (int / float)',
        whatItDoes:
          'Converts the text string "95" into an actual integer 95 (use float(...) for decimals like 3.14).',
        whyNeeded:
          'You cannot compare a string "95" >= 90 with a number in Python—converting with int() enables math and comparisons.',
        tokens: [
          {
            token: 'int(...) / float(...)',
            whatItDoes:
              'Type-casting functions turning numeric strings into whole numbers or decimals.',
            whyNeeded:
              'Prevents TypeError when adding or comparing user input with numbers.',
          },
        ],
      },
      {
        lineNumber: 5,
        code: 'if score >= 90:',
        summaryTitle: 'Condition Header Ending with Colon (:)',
        whatItDoes:
          'Checks whether score is at least 90 and opens an indented block with a colon (:).',
        whyNeeded:
          'In Python, the trailing colon : announces that an indented block of code follows.',
      },
      {
        lineNumber: 6,
        code: '    print(f"Score {score}: Honor Roll!")',
        summaryTitle: '4-Space Indentation & f-String Interpolation',
        whatItDoes:
          'Runs inside the if-block (because it is indented 4 spaces) and plugs {score} directly into the string.',
        whyNeeded:
          'Python uses indentation instead of { } braces to group blocks, and f"..." strings cleanly inject variables.',
        tokens: [
          {
            token: '4-space indentation',
            whatItDoes:
              'Leading spaces tell Python which lines belong inside the if/for/def block.',
            whyNeeded:
              'Missing or uneven indentation raises an IndentationError.',
          },
          {
            token: 'f"{score}"',
            whatItDoes:
              'An f-string evaluates any expression inside { } inline.',
            whyNeeded:
              'Much cleaner and safer than concatenating "Score " + str(score).',
          },
        ],
      },
    ],
    concepts: [
      {
        id: 'py-imports',
        category: 'Headers / Imports',
        keywords: ['import', 'from', 'math', 'random', 'module'],
        explanation:
          'Basic functions like print() and input() work immediately; use import or from ... import ... for extra batteries like math or json.',
        codeSnippet: `import math\nfrom random import randint\n\nprint(math.sqrt(16), randint(1, 10))`,
        sampleOutput: '4.0 7',
        commonMistake:
          'Naming your own file math.py or random.py — Python imports your local file instead of the built-in module!',
      },
      {
        id: 'py-output',
        category: 'Output (Printing to Screen)',
        keywords: ['print', 'f-string', 'f"', 'end='],
        explanation:
          'Prefix strings with f (like f"Hi {name}") to embed variables and math directly inside curly braces.',
        codeSnippet: `name = "Grace"\nxp = 40\nprint(f"{name} earned +{xp * 2} XP!")`,
        sampleOutput: 'Grace earned +80 XP!',
        commonMistake:
          'Writing "Hi {name}" without the leading f — Python prints the literal characters {name} instead of the variable’s value.',
      },
      {
        id: 'py-input',
        category: 'Input (Reading from User)',
        keywords: ['input', 'int', 'float', 'str'],
        explanation:
          'Wrap input() inside int(...) or float(...) whenever you need to do arithmetic on what the user typed.',
        codeSnippet: `price = float(input("Price: "))\nprint(f"With tax: {price * 1.1:.2f}")`,
        sampleOutput: 'With tax: 11.00',
        commonMistake:
          'Doing age = input("Age: ") and then age + 1 — raises TypeError because input() returns a string, not an int!',
      },
      {
        id: 'py-variables',
        category: 'Variables & Data Types',
        keywords: ['int', 'float', 'str', 'bool', 'True', 'False', 'list'],
        explanation:
          'Assign variables directly with = without type keywords; Python infers int, float, str, bool (True/False), or list dynamically.',
        codeSnippet: `count = 3\nis_ready = True\nlangs = ["C", "Python", "JS"]`,
        sampleOutput: 'count=3, is_ready=True, len(langs)=3',
        commonMistake:
          'Writing lowercase true or false — Python booleans must be capitalized: True and False (plus None).',
      },
      {
        id: 'py-conditions',
        category: 'Conditions (if / else)',
        keywords: ['if', 'elif', 'else', 'and', 'or', 'not', ':'],
        explanation:
          'Use if, elif, and else followed by a colon (:) and plain English boolean keywords (and, or, not).',
        codeSnippet: `xp = 150\nif xp >= 200:\n    print("Gold")\nelif xp >= 100:\n    print("Silver")\nelse:\n    print("Bronze")`,
        sampleOutput: 'Silver',
        commonMistake:
          'Forgetting the colon : at the end of if/elif/else or writing "else if" instead of Python’s elif.',
      },
      {
        id: 'py-loops',
        category: 'Loops (for / while)',
        keywords: ['for', 'in', 'range', 'while', 'loop'],
        explanation:
          'Iterate over collections with for item in list: or repeat N times with for i in range(N):.',
        codeSnippet: `for i in range(1, 4):\n    print(f"Unit {i}")`,
        sampleOutput: 'Unit 1\nUnit 2\nUnit 3',
        commonMistake:
          'Expecting range(1, 4) to include 4 — range(start, stop) stops right BEFORE the stop number (producing 1, 2, 3).',
      },
      {
        id: 'py-functions',
        category: 'Functions',
        keywords: ['def', 'return', 'indentation', 'function'],
        explanation:
          'Define reusable functions with the def keyword, parameter names, a trailing colon :, and an indented body.',
        codeSnippet: `def calc_bonus(xp):\n    return xp + 25\n\nprint(calc_bonus(100))`,
        sampleOutput: '125',
        commonMistake:
          'Unindenting return too far or forgetting return (in Python, a function without return gives back None).',
      },
    ],
    intermediateSectionTitle:
      'Intermediate / Core Data & Memory in Python',
    intermediateSectionSubtitle:
      'Lists vs. Tuples, O(1) Dictionaries & Sets, and how Python object references and mutability work under the hood.',
    intermediateConcepts: [
      {
        id: 'py-lists-tuples',
        filterGroup: 'arrays-strings',
        badge: 'list / tuple',
        title: '1. Lists vs. Tuples (Mutable vs. Immutable Sequences)',
        keywords: ['list', 'tuple', 'append', 'slice', 'immutable', 'sequence'],
        explanation:
          'Lists ([...]) are dynamic, mutable arrays of object references you can grow or edit, whereas Tuples ((...)) are fixed, immutable records safe to use as dictionary keys.',
        codeSnippet: `skills = ["C", "Python"]\nskills.append("JS")          # Mutable list\ncoords = (10, 20)            # Immutable tuple\nprint(skills[-1], coords[0])`,
        sampleOutput: 'JS 10',
        memoryVisual: {
          title: 'Mutable List vs. Locked Tuple',
          caption:
            'Negative indices like skills[-1] count backward from the end of any sequence.',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'list: ["C", "Python", "JS"]',
            badge: 'Mutable',
            slots: ['.append(), .pop(), skills[0] = "C++"', 'Cannot be a dict key'],
            footnote: 'Dynamic over-allocated pointer array',
            tone: 'emerald',
          },
          rightBlock: {
            heading: 'tuple: (10, 20)',
            badge: 'Immutable',
            slots: ['Fixed slots after creation', 'Hashable — valid dict/set key!'],
            footnote: 'Compact fixed-size memory block',
            tone: 'amber',
          },
        },
        commonMistake:
          'Writing single_tuple = (5) without a trailing comma — (5) is just the integer 5 in parentheses! Write (5,) for a 1-item tuple.',
      },
      {
        id: 'py-dicts-sets',
        filterGroup: 'structs-unions',
        badge: 'dict / set',
        title: '2. Dictionaries & Sets (Hash-Table O(1) Lookups)',
        keywords: ['dict', 'dictionary', 'set', 'hash', 'key', 'value', '.get()'],
        explanation:
          'Dictionaries ({k: v}) map unique hashable keys to values in O(1) average time, while Sets ({a, b}) store unique unordered items for instant membership testing (x in my_set) and deduplication.',
        codeSnippet: `user = {"name": "Ada", "xp": 300}\ntags = {"python", "c", "python"} # duplicates auto-removed!\nprint(user.get("xp", 0), len(tags))`,
        sampleOutput: '300 2',
        memoryVisual: {
          title: 'Hash Bucket Lookup (O(1) Average)',
          caption:
            'hash("xp") jumps straight to the bucket slot without scanning every item.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'hash("name")', value: '"Ada"', highlight: 'emerald' },
            { label: 'hash("xp")', value: '300', highlight: 'accent' },
            { label: 'set tags', value: '{"python","c"}', highlight: 'amber' },
          ],
        },
        commonMistake:
          'Writing empty = {} expecting an empty set — {} creates an empty dict! Always use set() to create an empty set.',
      },
      {
        id: 'py-mutability-references',
        filterGroup: 'pointers',
        badge: 'References',
        title: '3. Mutability & Object References Under the Hood',
        keywords: ['mutability', 'reference', 'alias', 'copy', 'id()', 'is vs =='],
        explanation:
          'Every Python variable is really a reference (pointer label) to a heap object: assigning b = a does NOT copy a list—both names point to the exact same list in memory until you clone with a.copy() or a[:]!',
        codeSnippet: `a = [1, 2]\nb = a          # Alias! Both point to the SAME list object\nc = a.copy()   # Independent shallow copy\nb.append(3)\nprint("a:", a, "| c:", c)`,
        sampleOutput: 'a: [1, 2, 3] | c: [1, 2]',
        memoryVisual: {
          title: 'Name Binding & Aliasing in Python Memory',
          caption:
            'Use == to check equal values, and "is" only to check if two variables point to the exact same memory object (like x is None).',
          kind: 'pointer-chain',
          chain: [
            {
              name: 'names a & b',
              holds: 'id 0x7F10',
              arrowLabel: 'both reference',
              tone: 'purple',
            },
            {
              name: 'List Object',
              address: '0x7F10',
              holds: '[1, 2, 3]',
              tone: 'emerald',
            },
            {
              name: 'c = a.copy()',
              address: '0x7F90 (new)',
              holds: '[1, 2]',
              tone: 'cyan',
            },
          ],
        },
        commonMistake:
          'Creating a 2D grid with grid = [[0] * 3] * 3 — all 3 rows alias the SAME inner list! Use [[0] * 3 for _ in range(3)] instead.',
      },
    ],
    flashcards: [
      {
        id: 'py-fc-1',
        question:
          'What data type does input("Enter a number: ") ALWAYS return in Python?',
        codeHint: 'x = input("Enter a number: ")',
        options: [
          'An integer (int)',
          'A text string (str) — wrap with int(...) or float(...) for numbers',
          'A boolean (bool)',
        ],
        correctIndex: 1,
        answerSummary:
          'input() always returns a str (like "42"). Use int(input(...)) or float(input(...)) before doing math.',
      },
      {
        id: 'py-fc-2',
        question:
          'How does Python know which lines belong inside an if statement or function?',
        options: [
          'Curly braces { }',
          'A trailing colon (:) followed by consistent indentation (4 spaces)',
          'Semicolons at the end of every line',
        ],
        correctIndex: 1,
        answerSummary:
          'Python uses a colon : and indentation (4 spaces per block) instead of curly braces.',
      },
      {
        id: 'py-fc-3',
        question: 'What does the leading f do in f"Score: {points}"?',
        codeHint: 'print(f"Score: {points}")',
        options: [
          'Formats the string as a float',
          'Creates an f-string that replaces {points} with the variable’s live value',
          'Writes the message to a file',
        ],
        correctIndex: 1,
        answerSummary:
          'f-strings evaluate expressions inside { } directly inside the string.',
      },
    ],
  },
  {
    id: 'javascript',
    courseId: 'js-lang',
    name: 'JavaScript',
    badge: 'JS',
    fileName: 'hello_input.js',
    accentColor: '#F59E0B',
    tagline:
      'Modern let/const bindings, arrays, objects, destructuring, and reference vs. value memory semantics.',
    filterTabs: [
      { id: 'all', label: 'All' },
      { id: 'syntax', label: 'Syntax' },
      { id: 'arrays-strings', label: 'Arrays' },
      { id: 'structs-unions', label: 'Objects & Destructuring' },
      { id: 'pointers', label: 'Reference vs Value' },
    ],
    quickSearchSuggestions: [
      'const',
      'let',
      '=>',
      'destructuring',
      'spread',
      'reference',
      'map',
    ],
    starterProgramOutput:
      'Hello, World!\nWelcome, Alex! Bonus XP: 130',
    anatomyLines: [
      {
        lineNumber: 1,
        code: 'console.log("Hello, World!");',
        summaryTitle: 'Log Output to Console',
        whatItDoes:
          'Prints "Hello, World!" to the browser DevTools console or Node.js terminal.',
        whyNeeded:
          'console.log(...) is JavaScript’s universal way to display values and inspect program state.',
        tokens: [
          {
            token: 'console.log(...)',
            whatItDoes: 'Outputs one or more values to the console.',
            whyNeeded:
              'Essential for displaying messages and debugging variables.',
          },
        ],
      },
      {
        lineNumber: 2,
        code: 'let rawName = prompt("Enter your name:");',
        summaryTitle: 'Browser User Input & Mutable Binding (let)',
        whatItDoes:
          'Opens an input dialog in the browser via prompt(...) and stores the result in a mutable let variable.',
        whyNeeded:
          'let declares a block-scoped variable that you are allowed to reassign if needed.',
        tokens: [
          {
            token: 'let',
            whatItDoes:
              'Declares a block-scoped variable whose value can change later.',
            whyNeeded:
              'Modern replacement for var that prevents leaky scope bugs.',
          },
          {
            token: 'prompt(...)',
            whatItDoes:
              'Shows a browser dialog box asking the user for text input.',
            whyNeeded:
              'Returns the user’s typed string (or null if they press Cancel).',
          },
        ],
      },
      {
        lineNumber: 3,
        code: 'const user = rawName || "Alex";',
        summaryTitle: 'Constant Binding (const) & Fallback',
        whatItDoes:
          'Creates a constant binding user that cannot be reassigned, defaulting to "Alex" if input was empty.',
        whyNeeded:
          'Prefer const by default so readers know the identifier user never gets overwritten.',
        tokens: [
          {
            token: 'const',
            whatItDoes: 'Declares a read-only variable reference.',
            whyNeeded:
              'Prevents accidental reassignment bugs across your file.',
          },
        ],
      },
      {
        lineNumber: 4,
        code: 'function formatWelcome(name) {\n    return `Welcome, ${name}!`;\n}',
        summaryTitle: 'Classic Function & Template Literal (`${x}`)',
        whatItDoes:
          'Defines a reusable function formatWelcome() returning an interpolated backtick template literal.',
        whyNeeded:
          'Backticks (`...`) let you embed ${name} directly without clunky "Welcome, " + name + "!" quotes.',
        tokens: [
          {
            token: 'function name() {}',
            whatItDoes: 'Declares a named reusable function.',
            whyNeeded:
              'Organizes logic so you can call it multiple times with different inputs.',
          },
          {
            token: '`${name}`',
            whatItDoes:
              'Template literal placeholder inside backticks (` `).',
            whyNeeded:
              'Interpolates variables and expressions cleanly inside strings.',
          },
        ],
      },
      {
        lineNumber: 5,
        code: 'const addBonus = (xp) => xp + 30;',
        summaryTitle: 'ES6 Arrow Function (() => {})',
        whatItDoes:
          'Defines a concise one-line arrow function that takes xp and implicitly returns xp + 30.',
        whyNeeded:
          'Arrow functions keep callbacks and helper expressions compact and preserve surrounding this context.',
        tokens: [
          {
            token: '(xp) => xp + 30',
            whatItDoes:
              'Arrow function syntax; single expressions after => return automatically.',
            whyNeeded:
              'Used constantly in modern JS and React (.map, .filter, event handlers).',
          },
        ],
      },
      {
        lineNumber: 6,
        code: 'console.log(`${formatWelcome(user)} Bonus XP: ${addBonus(100)}`);',
        summaryTitle: 'Call Functions Inside a Template Literal',
        whatItDoes:
          'Calls both functions inside a template string and logs the combined greeting and XP result.',
        whyNeeded:
          'Shows how any JavaScript expression—including function calls—works inside ${...}.',
      },
    ],
    concepts: [
      {
        id: 'js-imports',
        category: 'Headers / Imports',
        keywords: ['import', 'export', 'from', 'module'],
        explanation:
          'Modern JavaScript shares code across files using ES Modules: export values from one file and import them in another.',
        codeSnippet: `import { useState } from "react";\nexport const MAX_XP = 150;`,
        sampleOutput: 'Imported useState and exported MAX_XP = 150.',
        commonMistake:
          'Mixing default imports (import App from "./App") with named curly-brace imports (import { App } from "./App").',
      },
      {
        id: 'js-output',
        category: 'Output (Printing to Screen)',
        keywords: ['console.log', 'template literal', 'backticks', '`${x}`'],
        explanation:
          'Use console.log() with backtick template literals (`Hello ${name}`) to print clean formatted messages.',
        codeSnippet: `const lang = "JavaScript";\nconsole.log(\`Learning \${lang} in 2026!\`);`,
        sampleOutput: 'Learning JavaScript in 2026!',
        commonMistake:
          'Using regular single quotes \'Hello ${lang}\' instead of backticks `Hello ${lang}` — ${...} only works inside backticks (`)!',
      },
      {
        id: 'js-input',
        category: 'Input (Reading from User)',
        keywords: ['prompt', 'Number(', 'input', 'onChange'],
        explanation:
          'Use prompt() for quick browser popups (wrapping in Number(...) for math), or <input onChange={...} /> in real web apps.',
        codeSnippet: `const qty = Number(prompt("Quantity:") || "3");\nconsole.log(\`Total: \${qty * 10} XP\`);`,
        sampleOutput: 'Total: 30 XP',
        commonMistake:
          'Adding raw prompt() input like "5" + 2 — JavaScript glues them into the string "52" unless you convert with Number("5")!',
      },
      {
        id: 'js-variables',
        category: 'Variables & Data Types',
        keywords: [
          'const',
          'let',
          'var',
          'number',
          'string',
          'boolean',
          'object',
        ],
        explanation:
          'Use const by default for variables that won’t be reassigned, let when a counter or state changes, and avoid legacy var.',
        codeSnippet: `const title = "JS Track";\nlet streak = 4;\nstreak += 1;`,
        sampleOutput: 'title="JS Track", streak=5',
        commonMistake:
          'Trying to reassign a const variable (const count = 1; count = 2;) throws a TypeError at runtime.',
      },
      {
        id: 'js-conditions',
        category: 'Conditions (if / else)',
        keywords: ['if', 'else', '===', '!==', '??'],
        explanation:
          'Always use strict equality (=== and !==) inside if / else conditions so JavaScript checks both value and data type.',
        codeSnippet: `const input = 10;\nif (input === 10) {\n  console.log("Exact number match!");\n}`,
        sampleOutput: 'Exact number match!',
        commonMistake:
          'Using loose equality == (where "10" == 10 and 0 == false evaluate to true due to unexpected type coercion).',
      },
      {
        id: 'js-loops',
        category: 'Loops (for / while)',
        keywords: ['for', 'for...of', 'while', '.map'],
        explanation:
          'Loop cleanly over array items with for (const item of array) or transform arrays with .map() and .filter().',
        codeSnippet: `const scores = [10, 20, 30];\nfor (const s of scores) {\n  console.log(s * 2);\n}`,
        sampleOutput: '20\n40\n60',
        commonMistake:
          'Using for...in on an array instead of for...of — for...in loops over string index keys ("0", "1") rather than the values!',
      },
      {
        id: 'js-functions',
        category: 'Functions',
        keywords: ['function', 'arrow', '=>', 'return'],
        explanation:
          'Write either function name(a, b) { return a + b; } or concise arrow functions const name = (a, b) => a + b;.',
        codeSnippet: `const doubleXp = (xp) => xp * 2;\nconsole.log(doubleXp(45));`,
        sampleOutput: '90',
        commonMistake:
          'Adding curly braces to an arrow function (xp) => { xp * 2 } without the return keyword — braces require an explicit return!',
      },
    ],
    intermediateSectionTitle:
      'Intermediate / Core Data & Memory in JavaScript',
    intermediateSectionSubtitle:
      'Dynamic arrays & pipelines, objects & destructuring, and primitive value copies vs. heap object references.',
    intermediateConcepts: [
      {
        id: 'js-arrays-pipelines',
        filterGroup: 'arrays-strings',
        badge: 'Array',
        title: '1. Dynamic Arrays & Immutable Pipelines',
        keywords: ['array', 'map', 'filter', 'spread', '[...arr]', 'push'],
        explanation:
          'JavaScript arrays grow dynamically and shine with non-mutating methods (.map, .filter) and spread syntax ([...arr, item])—critical for predictable state updates in React.',
        codeSnippet: `const base = [10, 20, 30];\nconst boosted = [...base, 40].map((n) => n + 5);\nconsole.log(base.length, boosted.join(", "));`,
        sampleOutput: '3 15, 25, 35, 45',
        memoryVisual: {
          title: 'Original Array Unchanged vs. New Mapped Array',
          caption:
            '.map() and [...base] allocate a fresh array rather than mutating base in place.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'boosted[0]', value: '15', highlight: 'accent' },
            { label: 'boosted[1]', value: '25', highlight: 'accent' },
            { label: 'boosted[2]', value: '35', highlight: 'accent' },
            { label: 'boosted[3]', value: '45', highlight: 'emerald' },
          ],
        },
        commonMistake:
          'Calling arr.sort() directly in React state — .sort() mutates the original array in place (and sorts numbers alphabetically unless given (a, b) => a - b!). Use arr.toSorted((a, b) => a - b).',
      },
      {
        id: 'js-objects-destructuring',
        filterGroup: 'structs-unions',
        badge: '{ } Object',
        title: '2. Objects, Nested Access & Destructuring',
        keywords: ['object', 'destructuring', 'optional chaining', '?.', 'spread'],
        explanation:
          'Objects store key-value properties (like dynamic structs); destructuring unpacks fields into clean local variables in one line, including nested objects and default fallbacks.',
        codeSnippet: `const coder = { name: "Lin", stats: { level: 9, xp: 1350 } };\nconst { name, stats: { level }, badge = "JS" } = coder;\nconsole.log(\`\${name} (\${badge}) — Lvl \${level}\`);`,
        sampleOutput: 'Lin (JS) — Lvl 9',
        memoryVisual: {
          title: 'Nested Property Graph & Optional Chaining (?.)',
          caption:
            'coder?.stats?.level safely returns undefined instead of crashing if stats is missing.',
          kind: 'pointer-chain',
          chain: [
            {
              name: 'coder',
              holds: '{ name, stats }',
              arrowLabel: '.stats',
              tone: 'amber',
            },
            {
              name: 'stats',
              holds: '{ level: 9, xp: 1350 }',
              tone: 'emerald',
            },
          ],
        },
        commonMistake:
          'Comparing two objects with { a: 1 } === { a: 1 } — returns false because === compares object memory references, not their inner properties!',
      },
      {
        id: 'js-ref-vs-value',
        filterGroup: 'pointers',
        badge: 'Val vs Ref',
        title: '3. Reference vs. Value Types in Memory',
        keywords: ['reference', 'value', 'primitive', 'heap', 'stack', 'const object', 'clone'],
        explanation:
          'Primitives (number, string, boolean, null, undefined) copy independent values, while Objects, Arrays, and Functions copy heap references—which is why const user = {} locks the reference but still lets you edit user.xp = 50!',
        codeSnippet: `let a = 10;\nlet b = a; b = 99;               // Value copy: a stays 10\n\nconst obj1 = { xp: 10 };\nconst obj2 = obj1; obj2.xp = 99; // Reference copy: obj1.xp is now 99!\nconst clone = { ...obj1 };       // Shallow clone at new address`,
        sampleOutput: 'a=10 | obj1.xp=99',
        memoryVisual: {
          title: 'Stack Primitives (Copied) vs. Heap Objects (Shared Reference)',
          caption:
            'Use spread ({ ...obj }) or structuredClone(obj) when you want an independent copy instead of an alias.',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'Primitives (Value Copy)',
            badge: 'Independent',
            slots: ['a = 10 (own slot)', 'b = 99 (separate copy)'],
            footnote: 'Changing b never touches a',
            tone: 'emerald',
          },
          rightBlock: {
            heading: 'Objects / Arrays (Reference Copy)',
            badge: 'Shared Heap Addr',
            slots: ['obj1 ──▶ 0x8A20 { xp: 99 }', 'obj2 ──▶ 0x8A20 (same object!)'],
            footnote: 'Mutating obj2.xp mutates obj1.xp',
            tone: 'amber',
          },
        },
        commonMistake:
          'Assuming const arr = [1, 2]; makes the array immutable — const only prevents reassigning arr = [...], while arr.push(3) still mutates the heap array!',
      },
    ],
    flashcards: [
      {
        id: 'js-fc-1',
        question:
          'Which quote character is required for JavaScript template literals like `${user}`?',
        codeHint: 'console.log(`Hello, ${user}!`);',
        options: [
          "Single quotes (' ')",
          'Double quotes (" ")',
          'Backticks (` `)',
        ],
        correctIndex: 2,
        answerSummary:
          'Template literals must be wrapped in backticks (`Hello, ${user}!`) to evaluate ${...} expressions.',
      },
      {
        id: 'js-fc-2',
        question: 'When should you choose const vs. let in modern JavaScript?',
        options: [
          'Use const by default; use let only when the variable needs to be reassigned',
          'Use let for strings and const for numbers',
          'They behave identically',
        ],
        correctIndex: 0,
        answerSummary:
          'const prevents reassigning the variable identifier, while let is used for values like counters that get reassigned.',
      },
      {
        id: 'js-fc-3',
        question: 'What does const add = (a, b) => { a + b }; return?',
        codeHint: 'const add = (a, b) => { a + b };',
        options: [
          'The sum of a and b',
          'undefined — curly braces {} in an arrow function require an explicit return keyword',
          'A syntax error',
        ],
        correctIndex: 1,
        answerSummary:
          'Write either (a, b) => a + b (implicit return) or (a, b) => { return a + b; }.',
      },
    ],
  },
  {
    id: 'rust',
    courseId: 'rust-lang',
    name: 'Rust',
    badge: 'RS',
    fileName: 'hello_rust.rs',
    accentColor: '#F97316',
    tagline:
      'Immutable-by-default let bindings, mut, shadowing, println!, arrays [T; N], Vec<T>, slices &[T], borrowing (&T / &mut T), smart pointers, and struct + impl.',
    filterTabs: [
      { id: 'all', label: 'All' },
      { id: 'syntax', label: 'Syntax' },
      { id: 'arrays-strings', label: 'Arrays & Vectors' },
      { id: 'pointers', label: 'Refs & Smart Pointers' },
      { id: 'structs-unions', label: 'struct vs class' },
    ],
    quickSearchSuggestions: [
      'let',
      'mut',
      'shadowing',
      'println!',
      'Vec',
      '&[T]',
      '&mut',
      'Box',
      'Rc',
      'impl',
    ],
    starterProgramOutput:
      'Hello, Rust!\nScore: 42 (after shadowing: 43)',
    anatomyLines: [
      {
        lineNumber: 1,
        code: 'fn main() {',
        summaryTitle: 'Program Entry Point',
        whatItDoes: 'Defines the main function where every Rust executable begins running.',
        whyNeeded: 'The Rust compiler requires a main() function as the starting point of a binary crate.',
        tokens: [
          {
            token: 'fn',
            whatItDoes: 'Declares a new function.',
            whyNeeded: 'Short keyword used for every function signature in Rust.',
          },
          {
            token: 'main()',
            whatItDoes: 'Entry function with no parameters.',
            whyNeeded: 'The OS launches this function first when you run the binary.',
          },
        ],
      },
      {
        lineNumber: 2,
        code: '    let mut score = 40;',
        summaryTitle: 'Mutable Binding',
        whatItDoes: 'Creates a mutable integer binding initialized to 40.',
        whyNeeded: 'Bindings are immutable by default; adding mut opts in to changing the value later.',
        tokens: [
          {
            token: 'let',
            whatItDoes: 'Introduces a new variable binding.',
            whyNeeded: 'Rust binds names to values with explicit mutability rules.',
          },
          {
            token: 'mut',
            whatItDoes: 'Allows score to be reassigned.',
            whyNeeded: 'Without mut, score += 2 would fail to compile.',
          },
        ],
      },
      {
        lineNumber: 3,
        code: '    score += 2;',
        summaryTitle: 'Mutating the Binding',
        whatItDoes: 'Adds 2 to score in place, updating it from 40 to 42.',
        whyNeeded: 'Demonstrates safe in-place updates on a mut binding.',
      },
      {
        lineNumber: 4,
        code: '    let next = score + 1; // shadowing example below',
        summaryTitle: 'Immutable Binding & Expression',
        whatItDoes: 'Binds next to the result of score + 1 without allowing future mutation.',
        whyNeeded: 'Keeps derived values immutable and predictable.',
      },
      {
        lineNumber: 5,
        code: '    println!("Hello, Rust!");',
        summaryTitle: 'Formatted Console Output Macro',
        whatItDoes: 'Prints text followed by a newline to stdout.',
        whyNeeded: 'The ! marks println! as a macro, enabling compile-time format string checks.',
        tokens: [
          {
            token: 'println!',
            whatItDoes: 'Standard output macro.',
            whyNeeded: 'Checks format placeholders like {} at compile time.',
          },
        ],
      },
      {
        lineNumber: 6,
        code: '    println!("Score: {} (after shadowing: {})", score, next);',
        summaryTitle: 'Placeholder Formatting',
        whatItDoes: 'Substitutes {} placeholders with score and next values.',
        whyNeeded: 'Safe, fast formatting without printf format-specifier mismatches.',
      },
      {
        lineNumber: 7,
        code: '}',
        summaryTitle: 'End of main()',
        whatItDoes: 'Closes the main block and drops all local bindings in reverse order.',
        whyNeeded: 'Rust automatically frees resources at scope exit (RAII / Drop).',
      },
    ],
    concepts: [
      {
        id: 'rs-imports',
        category: 'Headers / Imports',
        keywords: ['use', 'std', 'io', 'prelude', 'crate'],
        explanation:
          'Rust automatically brings the standard prelude (String, Vec, Option, Result, println!) into scope. Use `use` to import anything else like `std::io`.',
        codeSnippet: 'use std::io;\nuse std::collections::HashMap;\n\nfn main() {\n    let mut map = HashMap::new();\n    map.insert("lang", "Rust");\n}',
        sampleOutput: '(Compiles cleanly with std::collections::HashMap in scope)',
        commonMistake:
          'Trying to use `io::stdin()` without `use std::io;` or qualifying it as `std::io::stdin()`.',
      },
      {
        id: 'rs-output',
        category: 'Output (Printing to Screen)',
        keywords: ['println!', 'print!', 'debug', '{:?}', 'format'],
        explanation:
          'Use `println!` for a line with a newline and `print!` without one. `{}` formats Display types and `{:?}` prints debug representations.',
        codeSnippet: 'let lang = "Rust";\nlet nums = [1, 2, 3];\nprintln!("Hello, {}!", lang);\nprintln!("Debug array: {:?}", nums);',
        sampleOutput: 'Hello, Rust!\nDebug array: [1, 2, 3]',
        commonMistake:
          'Forgetting the `!` exclamation mark: writing `println(...)` instead of the macro `println!(...)`.',
      },
      {
        id: 'rs-input',
        category: 'Input (Reading from User)',
        keywords: ['stdin', 'read_line', 'trim', 'parse', 'Result'],
        explanation:
          'Read user input into a mutable `String` buffer via `std::io::stdin().read_line(&mut buf)`, then `.trim()` and `.parse()` if you need a number.',
        codeSnippet: 'use std::io;\n\nlet mut line = String::new();\nio::stdin().read_line(&mut line).expect("Failed to read");\nlet age: i32 = line.trim().parse().expect("Enter a number");\nprintln!("Age: {}", age);',
        sampleOutput: '25\nAge: 25',
        commonMistake:
          'Forgetting `.trim()` before `.parse()`—the trailing newline `\\n` causes integer parsing to fail.',
      },
      {
        id: 'rs-variables',
        category: 'Variables & Data Types',
        keywords: ['let', 'mut', 'shadowing', 'i32', 'f64', 'bool', 'str'],
        explanation:
          'Bindings created with `let` are **immutable by default**. Add `mut` to reassign in place, or **shadow** with a new `let` (which can even change the type!).',
        codeSnippet: 'let x = 5;            // immutable i32\nlet x = x + 1;        // shadowing (new binding = 6)\nlet x = "six";        // shadowing can change type!\nlet mut count = 0;    // mutable binding\ncount += 1;',
        sampleOutput: 'x = "six", count = 1',
        commonMistake:
          'Trying to reassign an immutable `let` binding (`x = 6;`) without `mut` or a new `let` keyword.',
      },
      {
        id: 'rs-conditions',
        category: 'Conditions (if / else)',
        keywords: ['if', 'else', 'match', 'bool', 'expression'],
        explanation:
          'In Rust, `if` conditions must evaluate to a strict `bool` (no truthy integers!) and `if / else` is an expression that can return a value.',
        codeSnippet: 'let score = 88;\nlet grade = if score >= 90 {\n    "A"\n} else if score >= 80 {\n    "B"\n} else {\n    "C"\n};\nprintln!("Grade: {}", grade);',
        sampleOutput: 'Grade: B',
        commonMistake:
          'Writing `if score { ... }` with an integer—Rust forbids implicit int-to-bool conversion.',
      },
      {
        id: 'rs-loops',
        category: 'Loops (for / while)',
        keywords: ['loop', 'while', 'for', 'range', 'iter'],
        explanation:
          'Rust provides `for x in 0..5`, `while cond`, and infinite `loop { ... }` (which can even return a value with `break val;`).',
        codeSnippet: 'for i in 1..=3 {\n    println!("Step {}", i);\n}\nlet mut n = 2;\nwhile n > 0 {\n    n -= 1;\n}',
        sampleOutput: 'Step 1\nStep 2\nStep 3',
        commonMistake:
          'Confusing `0..3` (exclusive: 0, 1, 2) with `0..=3` (inclusive: 0, 1, 2, 3).',
      },
      {
        id: 'rs-functions',
        category: 'Functions',
        keywords: ['fn', 'return', 'expression', 'signature'],
        explanation:
          'Parameter and return types are always explicit in `fn` signatures. The final expression without a semicolon is returned automatically.',
        codeSnippet: 'fn add(a: i32, b: i32) -> i32 {\n    a + b // no semicolon = return value\n}\n\nfn main() {\n    println!("{}", add(3, 4));\n}',
        sampleOutput: '7',
        commonMistake:
          'Adding a trailing semicolon (`a + b;`) on the last line—that turns it into a statement returning `()` instead of `i32`.',
      },
    ],
    intermediateSectionTitle:
      'Arrays & Vectors, Borrowing & Smart Pointers, and struct vs class',
    intermediateSectionSubtitle:
      'Understand how Rust achieves zero-cost memory safety without a garbage collector.',
    intermediateConcepts: [
      {
        id: 'rs-arrays-vectors',
        filterGroup: 'arrays-strings',
        badge: 'Memory Layout',
        title: 'Fixed Arrays [T; N], Vectors Vec<T>, and Slices &[T]',
        keywords: ['array', '[T; N]', 'Vec', 'vector', 'slice', '&[T]'],
        explanation:
          'Use `[T; N]` for fixed-size stack arrays known at compile time, `Vec<T>` for growable heap lists, and `&[T]` slices to borrow a contiguous view without copying.',
        codeSnippet:
          'let fixed: [i32; 3] = [10, 20, 30];\nlet mut nums: Vec<i32> = vec![10, 20];\nnums.push(30);\nlet view: &[i32] = &nums[1..3];\nprintln!("{:?} | slice: {:?}", fixed, view);',
        sampleOutput: '[10, 20, 30] | slice: [20, 30]',
        memoryVisual: {
          title: 'Vec<i32> (Stack Header -> Heap Buffer)',
          caption:
            'A Vec stores (ptr, len, cap) on the stack and owns its contiguous elements on the heap.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'nums[0]', value: '10', address: 'heap+0', highlight: 'accent' },
            { label: 'nums[1]', value: '20', address: 'heap+4', highlight: 'emerald' },
            { label: 'nums[2]', value: '30', address: 'heap+8', highlight: 'emerald' },
            { label: 'spare', value: '—', address: 'cap slot', highlight: 'amber' },
          ],
        },
        comparisonTable: {
          headers: ['Type', 'Storage & Size', 'When to Use'],
          rows: [
            ['[T; N]', 'Stack, fixed length N at compile time', 'Small constant-size buffers'],
            ['Vec<T>', 'Heap buffer, dynamically growable', 'General lists owned by a variable'],
            ['&[T]', 'Borrowed fat pointer (ptr + len)', 'Read-only function parameters without copying'],
          ],
        },
        commonMistake:
          'Taking `Vec<i32>` by value in a helper function when you only need to read elements—prefer `&[i32]`.',
      },
      {
        id: 'rs-borrowing-smart-pointers',
        filterGroup: 'pointers',
        badge: 'Ownership & Safety',
        title: 'Borrowing (&T / &mut T) and Smart Pointers (Box, Rc, Arc)',
        keywords: ['borrow', '&T', '&mut T', 'reference', 'Box', 'Rc', 'Arc', 'smart pointer'],
        explanation:
          'Rust enforces **one ownership rule** at compile time: either **any number of immutable borrows (`&T`)** OR **exactly one mutable borrow (`&mut T`)** at a time. When you need heap allocation or shared ownership, use `Box<T>`, `Rc<T>`, or thread-safe `Arc<T>`.',
        codeSnippet:
          'use std::rc::Rc;\n\nlet mut val = 10;\nlet r1 = &val;           // immutable borrow ok\nlet r2 = &val;           // multiple &T ok\nprintln!("{} {}", r1, r2);\nlet m = &mut val;        // exclusive mutable borrow\n*m += 5;\n\nlet boxed = Box::new(99);\nlet shared = Rc::new(String::from("data"));\nlet shared_clone = Rc::clone(&shared);',
        sampleOutput: '10 10 (val is now 15; shared strong_count = 2)',
        memoryVisual: {
          title: 'Borrow Checker & Smart Pointer Ownership',
          caption:
            'Only one owner frees heap memory automatically when the last handle leaves scope.',
          kind: 'pointer-chain',
          chain: [
            { name: 'val', address: 'stack', holds: '15', arrowLabel: '&mut', tone: 'emerald' },
            { name: 'boxed', address: 'stack -> heap', holds: 'Box<i32>', arrowLabel: 'owns', tone: 'cyan' },
            { name: 'shared', address: 'Rc', holds: 'count: 2', tone: 'amber' },
          ],
        },
        subCards: [
          {
            id: 'rs-box',
            badge: 'Single Owner',
            title: 'Box<T>',
            keywords: ['Box', 'heap', 'recursive'],
            explanation: 'Stores a value on the heap with a single owner. Ideal for large structs or recursive types like linked lists.',
            codeSnippet: 'let b = Box::new(42);\nprintln!("{}", b);',
            visualNote: 'Stack holds 1 pointer -> heap holds value; freed on drop.',
            commonMistake: 'Using Box when a normal stack value already fits cleanly.',
          },
          {
            id: 'rs-rc-arc',
            badge: 'Shared Ownership',
            title: 'Rc<T> & Arc<T>',
            keywords: ['Rc', 'Arc', 'thread', 'clone'],
            explanation: '`Rc<T>` counts references on a single thread. `Arc<T>` uses atomic reference counting so data can be shared safely across threads.',
            codeSnippet: 'use std::sync::Arc;\nlet data = Arc::new(vec![1, 2, 3]);\nlet copy = Arc::clone(&data);',
            visualNote: 'Arc::clone increments a thread-safe counter instead of deep-copying data.',
            commonMistake: 'Trying to send `Rc<T>` across threads—the compiler rejects it and guides you to `Arc<T>`.',
          },
        ],
        commonMistake:
          'Holding an active `&T` immutable reference while simultaneously creating a `&mut T` mutable reference to the same value.',
      },
      {
        id: 'rs-struct-vs-class',
        filterGroup: 'structs-unions',
        badge: 'Data & Behavior',
        title: 'struct + impl vs. class (No class Keyword in Rust)',
        keywords: ['struct', 'impl', 'enum', 'trait', 'class', 'OOP', 'self'],
        explanation:
          'Rust has **no `class` keyword** and no classical inheritance. Instead, you define data with `struct` (or sum types with `enum`), attach methods in `impl` blocks, and share behavior with `trait`s.',
        codeSnippet:
          'struct Player {\n    name: String,\n    xp: u32,\n}\n\nimpl Player {\n    fn new(name: &str) -> Self {\n        Self { name: name.to_string(), xp: 0 }\n    }\n    fn add_xp(&mut self, amount: u32) {\n        self.xp += amount;\n    }\n}',
        sampleOutput: 'Player { name: "Ada", xp: 25 }',
        memoryVisual: {
          title: 'Composition Over Inheritance',
          caption: 'Rust separates data layout (`struct`) from behavior (`impl` & `trait`).',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'struct Player',
            badge: 'Data Only',
            slots: ['name: String', 'xp: u32'],
            footnote: 'Zero hidden vtable or base-class overhead.',
            tone: 'emerald',
          },
          rightBlock: {
            heading: 'impl & trait',
            badge: 'Behavior',
            slots: ['fn new() -> Self', 'fn add_xp(&mut self)', 'trait Display / Clone'],
            footnote: 'Add methods or implement traits separately.',
            tone: 'purple',
          },
        },
        comparisonTable: {
          headers: ['Concept', 'OOP class (C++/Java)', 'Rust Equivalent'],
          rows: [
            ['Object state', 'class fields', 'struct fields'],
            ['Methods', 'inside class { ... }', 'impl Type { ... } block'],
            ['Polymorphism', 'inheritance / virtual', 'trait + enum + match'],
          ],
        },
        commonMistake:
          'Forgetting `&mut self` on a method that modifies a field—writing `&self` makes the method read-only.',
      },
    ],
    flashcards: [
      {
        id: 'rs-fc-1',
        question: 'Which statement about `let` bindings in Rust is true?',
        options: [
          'They are mutable by default',
          'They are immutable by default unless declared with `let mut`',
          'They cannot be shadowed',
        ],
        correctIndex: 1,
        answerSummary:
          'Rust defaults to immutability; use `mut` to mutate in place or re-declare with `let` to shadow.',
      },
      {
        id: 'rs-fc-2',
        question: 'Which borrowing rule does the Rust compiler enforce?',
        options: [
          'Unlimited mutable references simultaneously',
          'Either any number of `&T` immutable borrows OR one `&mut T` mutable borrow',
          'References require manual free()',
        ],
        correctIndex: 1,
        answerSummary:
          'This single rule prevents data races and dangling references at compile time.',
      },
      {
        id: 'rs-fc-3',
        question: 'How does Rust model object-oriented behavior without a `class` keyword?',
        options: [
          'Using `struct` for data, `impl` for methods, and `trait` / `enum` for polymorphism',
          'Using `defclass` macros',
          'Rust does not support methods on custom types',
        ],
        correctIndex: 0,
        answerSummary:
          'Rust favors composition: `struct` holds fields, `impl` attaches methods, and `trait` defines shared interfaces.',
      },
    ],
    advancedQuickCheck: {
      title: 'Rust Ownership & Memory Quick Check',
      subtitle: 'Verify your intuition on slices, smart pointers, and `impl`.',
      questions: [
        {
          id: 'rs-adv-1',
          question: 'Which smart pointer should you pick for shared read-only ownership across multiple threads?',
          options: ['Box<T>', 'Rc<T>', 'Arc<T>'],
          correctIndex: 2,
          answerSummary:
            '`Arc<T>` uses atomic reference counting and is safe to send/share across threads.',
        },
        {
          id: 'rs-adv-2',
          question: 'What happens if you put a semicolon on the last line of `fn add(a: i32, b: i32) -> i32 { a + b; }`?',
          options: [
            'It returns a + b normally',
            'Compile error: expected `i32`, found `()`',
            'It runs slightly faster',
          ],
          correctIndex: 1,
          answerSummary:
            'A trailing semicolon turns the expression into a statement evaluating to unit `()`.',
        },
      ],
    },
  },
  {
    id: 'sql',
    courseId: '',
    name: 'SQL',
    badge: 'SQL',
    fileName: 'queries.sql',
    accentColor: '#38BDF8',
    tagline:
      'Query, filter, join, and summarize relational tables with SELECT, WHERE, GROUP BY, JOIN, INSERT, UPDATE, and DELETE.',
    filterTabs: [
      { id: 'all', label: 'All' },
      { id: 'syntax', label: 'Syntax' },
      { id: 'arrays-strings', label: 'Tables & Rows' },
      { id: 'pointers', label: 'Keys & Joins' },
      { id: 'structs-unions', label: 'Schema & Design' },
    ],
    quickSearchSuggestions: [
      'SELECT',
      'WHERE',
      'JOIN',
      'GROUP BY',
      'INSERT',
      'UPDATE',
      'DELETE',
      'PRIMARY KEY',
      'FOREIGN KEY',
      'ORDER BY',
    ],
    starterProgramOutput:
      'name     | xp\n---------|-----\nAda      | 420\nGrace    | 380',
    anatomyLines: [
      {
        lineNumber: 1,
        code: 'SELECT name, xp',
        summaryTitle: 'Choose Output Columns',
        whatItDoes: 'Specifies which columns to return in the result table.',
        whyNeeded: 'Picking only the columns you need keeps queries readable and fast compared to SELECT *.',
        tokens: [
          {
            token: 'SELECT',
            whatItDoes: 'Starts a read query.',
            whyNeeded: 'Tells the database engine to retrieve matching data.',
          },
          {
            token: 'name, xp',
            whatItDoes: 'Column list separated by commas.',
            whyNeeded: 'Defines the shape of each output row.',
          },
        ],
      },
      {
        lineNumber: 2,
        code: 'FROM students',
        summaryTitle: 'Target Table',
        whatItDoes: 'Names the relational table holding the records.',
        whyNeeded: 'SQL must know which table stores the columns requested in SELECT.',
        tokens: [
          {
            token: 'FROM',
            whatItDoes: 'Identifies the source table.',
            whyNeeded: 'Required whenever querying stored rows.',
          },
        ],
      },
      {
        lineNumber: 3,
        code: 'WHERE xp >= 300',
        summaryTitle: 'Row Filter Condition',
        whatItDoes: 'Keeps only students whose xp value is 300 or higher.',
        whyNeeded: 'Filters rows before sorting or returning results.',
        tokens: [
          {
            token: 'WHERE',
            whatItDoes: 'Applies a boolean condition to every row.',
            whyNeeded: 'Without WHERE, the query returns every row in the table.',
          },
        ],
      },
      {
        lineNumber: 4,
        code: 'ORDER BY xp DESC',
        summaryTitle: 'Sort Order',
        whatItDoes: 'Sorts matching rows from highest xp to lowest xp.',
        whyNeeded: 'Relational tables have no guaranteed row order unless you add ORDER BY.',
        tokens: [
          {
            token: 'DESC',
            whatItDoes: 'Descending order (highest first).',
            whyNeeded: 'Use ASC (default) for lowest-to-highest sorting.',
          },
        ],
      },
      {
        lineNumber: 5,
        code: 'LIMIT 5;',
        summaryTitle: 'Row Cap & Statement Terminator',
        whatItDoes: 'Returns at most 5 rows and ends the SQL statement with a semicolon.',
        whyNeeded: 'Prevents huge result sets and cleanly separates multiple SQL statements.',
      },
    ],
    concepts: [
      {
        id: 'sql-schema-setup',
        category: 'Headers / Imports',
        keywords: ['CREATE TABLE', 'USE', 'schema', 'table', 'database', 'DDL'],
        explanation:
          'SQL works inside a database schema rather than importing code files. Use `CREATE TABLE` to define columns, types, and keys before storing rows.',
        codeSnippet:
          'CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name VARCHAR(80) NOT NULL,\n  xp INT DEFAULT 0\n);',
        sampleOutput: 'Table "students" created (columns: id, name, xp)',
        commonMistake:
          'Forgetting `PRIMARY KEY` on an ID column, allowing duplicate or NULL row identifiers.',
      },
      {
        id: 'sql-output-select',
        category: 'Output (Printing to Screen)',
        keywords: ['SELECT', 'FROM', 'DISTINCT', 'AS', 'alias', 'query'],
        explanation:
          'Instead of `print()`, SQL retrieves tabular results with `SELECT ... FROM`. Use `AS` for readable column aliases and `DISTINCT` to remove duplicate values.',
        codeSnippet:
          'SELECT DISTINCT name AS student_name, xp\nFROM students\nORDER BY xp DESC;',
        sampleOutput: 'student_name | xp\nAda          | 420\nGrace        | 380',
        commonMistake:
          'Using `SELECT *` in production queries when only two columns are needed.',
      },
      {
        id: 'sql-input-insert',
        category: 'Input (Reading from User)',
        keywords: ['INSERT', 'VALUES', 'UPDATE', 'DELETE', 'DML', 'CRUD'],
        explanation:
          'Add new rows with `INSERT INTO`, modify existing rows with `UPDATE ... SET`, and remove rows with `DELETE FROM`. Always double-check your `WHERE` clause before updates or deletes!',
        codeSnippet:
          "INSERT INTO students (id, name, xp)\nVALUES (3, 'Linus', 250);\n\nUPDATE students\nSET xp = xp + 50\nWHERE id = 3;",
        sampleOutput: '1 row inserted, 1 row updated (Linus xp: 300)',
        commonMistake:
          'Running `UPDATE` or `DELETE` without a `WHERE` clause — it modifies or deletes every single row in the table.',
      },
      {
        id: 'sql-types',
        category: 'Variables & Data Types',
        keywords: ['INT', 'VARCHAR', 'TEXT', 'BOOLEAN', 'DATE', 'DECIMAL', 'NULL', 'NOT NULL'],
        explanation:
          'Every column declares a fixed data type (`INT`, `DECIMAL`, `VARCHAR`, `TEXT`, `BOOLEAN`, `DATE`). `NULL` represents a missing or unknown value — not zero or an empty string.',
        codeSnippet:
          'CREATE TABLE courses (\n  id INT PRIMARY KEY,\n  title VARCHAR(120) NOT NULL,\n  rating DECIMAL(3, 1),\n  is_active BOOLEAN DEFAULT TRUE\n);',
        sampleOutput: 'Schema validated: 4 typed columns',
        commonMistake:
          'Checking `rating = NULL` instead of `rating IS NULL` — comparisons with `=` against NULL never match.',
      },
      {
        id: 'sql-conditions',
        category: 'Conditions (if / else)',
        keywords: ['WHERE', 'AND', 'OR', 'IN', 'BETWEEN', 'LIKE', 'CASE', 'WHEN'],
        explanation:
          'Filter rows using `WHERE` with `AND`, `OR`, `IN`, `BETWEEN`, and `LIKE`. Use `CASE WHEN ... THEN ... ELSE ... END` for conditional labels inside `SELECT`.',
        codeSnippet:
          "SELECT name,\n  CASE\n    WHEN xp >= 400 THEN 'Gold'\n    WHEN xp >= 200 THEN 'Silver'\n    ELSE 'Starter'\n  END AS tier\nFROM students\nWHERE name LIKE 'A%';",
        sampleOutput: 'name | tier\nAda  | Gold',
        commonMistake:
          'Mixing `AND` and `OR` without parentheses — `AND` evaluates before `OR`, which can return unexpected rows.',
      },
      {
        id: 'sql-set-based',
        category: 'Loops (for / while)',
        keywords: ['set-based', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT', 'batch'],
        explanation:
          'SQL is **declarative and set-based**: instead of writing a `for` loop to inspect rows one by one, you describe the result set you want and let the query engine group and filter rows efficiently.',
        codeSnippet:
          'SELECT track, COUNT(*) AS learners\nFROM enrollments\nGROUP BY track\nHAVING COUNT(*) >= 2\nORDER BY learners DESC;',
        sampleOutput: 'track  | learners\nPython | 14\nSQL    | 9',
        commonMistake:
          'Filtering aggregated values (like `COUNT(*)`) in `WHERE` instead of `HAVING` — `WHERE` runs before grouping.',
      },
      {
        id: 'sql-functions',
        category: 'Functions',
        keywords: ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'UPPER', 'LOWER', 'COALESCE'],
        explanation:
          'SQL provides built-in aggregate functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) that summarize groups of rows, plus scalar functions like `LOWER()` and `COALESCE()` for handling NULLs.',
        codeSnippet:
          'SELECT\n  COUNT(*) AS total_students,\n  AVG(xp) AS avg_xp,\n  MAX(xp) AS top_xp,\n  COALESCE(SUM(xp), 0) AS total_xp\nFROM students;',
        sampleOutput: 'total_students | avg_xp | top_xp | total_xp\n3              | 366.7  | 420    | 1100',
        commonMistake:
          'Selecting a non-grouped column alongside `COUNT(*)` or `AVG()` without listing it in `GROUP BY`.',
      },
    ],
    intermediateSectionTitle:
      'Relational Tables, Primary/Foreign Keys & JOINs, and Normalization',
    intermediateSectionSubtitle:
      'See how relational databases link tables cleanly without duplicating data. (Sample outputs are shown statically — this guide has no live SQL execution engine.)',
    intermediateConcepts: [
      {
        id: 'sql-tables-rows',
        filterGroup: 'arrays-strings',
        badge: 'Relational Model',
        title: 'Tables, Rows, Columns, and Constraints',
        keywords: ['table', 'row', 'column', 'UNIQUE', 'NOT NULL', 'DEFAULT', 'CHECK'],
        explanation:
          'A relational table stores entities as **rows (records)** and attributes as **columns (fields)**. Constraints like `NOT NULL`, `UNIQUE`, `DEFAULT`, and `CHECK` guard data quality right inside the database.',
        codeSnippet:
          'CREATE TABLE enrollments (\n  id INT PRIMARY KEY,\n  student_id INT NOT NULL,\n  course_name VARCHAR(80) NOT NULL,\n  score INT CHECK (score BETWEEN 0 AND 100)\n);',
        sampleOutput: 'Constraint active: score must stay between 0 and 100',
        memoryVisual: {
          title: 'students Table Layout',
          caption:
            'Each row shares identical typed columns, and the PRIMARY KEY uniquely identifies every record.',
          kind: 'contiguous-cells',
          cells: [
            { label: 'PK: id', value: '1', address: 'NOT NULL', highlight: 'amber' },
            { label: 'name', value: '"Ada"', address: 'VARCHAR', highlight: 'accent' },
            { label: 'xp', value: '420', address: 'INT', highlight: 'emerald' },
            { label: 'active', value: 'TRUE', address: 'BOOL', highlight: 'emerald' },
          ],
        },
        comparisonTable: {
          headers: ['Constraint', 'Rule Enforced', 'Example'],
          rows: [
            ['PRIMARY KEY', 'Unique + NOT NULL row identity', 'id INT PRIMARY KEY'],
            ['UNIQUE', 'No duplicate values in column', 'email VARCHAR(120) UNIQUE'],
            ['CHECK', 'Custom boolean validation', 'CHECK (xp >= 0)'],
          ],
        },
        commonMistake:
          'Relying only on frontend form checks instead of enforcing integrity rules with database constraints.',
      },
      {
        id: 'sql-keys-joins',
        filterGroup: 'pointers',
        badge: 'Relationships',
        title: 'Primary Keys, Foreign Keys, and INNER / LEFT JOIN',
        keywords: ['JOIN', 'INNER JOIN', 'LEFT JOIN', 'FOREIGN KEY', 'PRIMARY KEY', 'ON'],
        explanation:
          'A **foreign key** links a row in one table to the **primary key** of another — just like a safe pointer between tables. `INNER JOIN` returns matching rows from both tables; `LEFT JOIN` keeps every row from the left table even when no match exists.',
        codeSnippet:
          'SELECT s.name, e.course_name, e.score\nFROM students s\nLEFT JOIN enrollments e\n  ON s.id = e.student_id\nORDER BY s.name;',
        sampleOutput:
          'name  | course_name | score\nAda   | Python      | 95\nGrace | NULL        | NULL',
        memoryVisual: {
          title: 'Foreign Key Reference Chain',
          caption:
            'enrollments.student_id points directly to students.id so names never need to be duplicated.',
          kind: 'pointer-chain',
          chain: [
            { name: 'students', address: 'PK', holds: 'id = 1', arrowLabel: '1 : N', tone: 'emerald' },
            { name: 'enrollments', address: 'FK', holds: 'student_id = 1', arrowLabel: 'ON id', tone: 'cyan' },
            { name: 'result row', address: 'JOIN', holds: 'Ada · Python', tone: 'amber' },
          ],
        },
        comparisonTable: {
          headers: ['Join Type', 'Matched Rows', 'Unmatched Rows'],
          rows: [
            ['INNER JOIN', 'Included', 'Excluded from both tables'],
            ['LEFT JOIN', 'Included', 'Left kept with NULLs on right'],
            ['RIGHT JOIN', 'Included', 'Right kept with NULLs on left'],
          ],
        },
        commonMistake:
          'Forgetting the `ON s.id = e.student_id` condition — producing a Cartesian product that multiplies every row by every other row.',
      },
      {
        id: 'sql-schema-design',
        filterGroup: 'structs-unions',
        badge: 'Database Design',
        title: 'Flat Table vs Normalized Relational Schema',
        keywords: ['normalization', 'schema', 'duplication', 'index', 'design'],
        explanation:
          'Keeping everything in one giant spreadsheet table causes repeated data and update bugs. **Normalization** splits concepts into clean linked tables so updating a student name happens in one single row.',
        codeSnippet:
          '-- Instead of repeating student_email on every enrollment:\nCREATE TABLE students (id INT PRIMARY KEY, email VARCHAR(120) UNIQUE);\nCREATE TABLE enrollments (\n  id INT PRIMARY KEY,\n  student_id INT REFERENCES students(id),\n  course_id INT\n);',
        sampleOutput: 'Normalized schema: single source of truth for student email',
        memoryVisual: {
          title: 'Normalization Split',
          caption: 'Separate entities avoid redundant copies and contradictory edits.',
          kind: 'split-blocks',
          leftBlock: {
            heading: 'One Flat Table',
            badge: 'Risky',
            slots: ['name repeated 20x', 'email update misses rows', 'NULL-heavy columns'],
            footnote: 'Leads to update and delete anomalies.',
            tone: 'cyan',
          },
          rightBlock: {
            heading: 'Normalized Tables',
            badge: 'Recommended',
            slots: ['students (1 row each)', 'courses (1 row each)', 'enrollments (links IDs)'],
            footnote: 'Clean updates and strict referential integrity.',
            tone: 'emerald',
          },
        },
        commonMistake:
          'Deleting a student record without checking foreign key references (`ON DELETE CASCADE` or `RESTRICT`).',
      },
    ],
    flashcards: [
      {
        id: 'sql-fc-1',
        question: 'Which SQL clause filters groups AFTER `GROUP BY` has run?',
        options: ['WHERE', 'HAVING', 'ORDER BY'],
        correctIndex: 1,
        answerSummary:
          '`WHERE` filters individual rows before grouping; `HAVING` filters grouped aggregates such as `COUNT(*) >= 2`.',
      },
      {
        id: 'sql-fc-2',
        question: 'How do you check whether a column `rating` has a missing (NULL) value in SQL?',
        options: ['WHERE rating = NULL', 'WHERE rating == NULL', 'WHERE rating IS NULL'],
        correctIndex: 2,
        answerSummary:
          'NULL represents an unknown value, so always use `IS NULL` or `IS NOT NULL`.',
      },
      {
        id: 'sql-fc-3',
        question: 'What does `LEFT JOIN` do when a row in the left table has no matching row in the right table?',
        options: [
          'Drops the row completely',
          'Keeps the left row and fills the right table columns with NULL',
          'Raises a syntax error',
        ],
        correctIndex: 1,
        answerSummary:
          '`LEFT JOIN` preserves every row from the left table, using `NULL` placeholders where no match exists.',
      },
    ],
    advancedQuickCheck: {
      title: 'SQL Queries & Joins Quick Check',
      subtitle: 'Verify your understanding of safe updates, joins, and aggregation.',
      questions: [
        {
          id: 'sql-adv-1',
          question: 'What happens if you run `UPDATE students SET xp = 0;` without a `WHERE` clause?',
          options: [
            'Nothing changes',
            'Only the first row is updated',
            'Every row in the students table has its xp set to 0',
          ],
          correctIndex: 2,
          answerSummary:
            'Without a `WHERE` clause, `UPDATE` and `DELETE` affect every single row in the target table.',
        },
        {
          id: 'sql-adv-2',
          question: 'Which clause guarantees rows appear from highest score to lowest score?',
          options: ['GROUP BY score', 'ORDER BY score DESC', 'LIMIT score DESC'],
          correctIndex: 1,
          answerSummary:
            '`ORDER BY score DESC` sorts results in descending order (highest first).',
        },
      ],
    },
  },
]

export function resolveBasicsLanguageId(
  courseOrLang?: string | null,
): SupportedBasicsLanguageId {
  if (!courseOrLang) return 'c'
  const norm = courseOrLang.trim().toLowerCase()
  if (norm === 'cpp' || norm === 'c++' || norm === 'cpp-lang') return 'cpp'
  if (norm === 'python' || norm === 'py' || norm === 'python-lang')
    return 'python'
  if (
    norm === 'javascript' ||
    norm === 'js' ||
    norm === 'js-lang' ||
    norm === 'typescript'
  ) {
    return 'javascript'
  }
  if (
    norm === 'rust' ||
    norm === 'rs' ||
    norm === 'rust-lang'
  ) {
    return 'rust'
  }
  if (
    norm === 'sql' ||
    norm === 'sqlite' ||
    norm === 'postgresql' ||
    norm === 'mysql' ||
    norm === 'sql-lang'
  ) {
    return 'sql'
  }
  return 'c'
}
