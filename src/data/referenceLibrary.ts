export type ReferenceLanguageId = 'c' | 'cpp' | 'python' | 'javascript' | 'rust' | 'sql'

export interface ReferenceParameter {
  name: string
  role: string
  description: string
}

export interface ReferenceComparisonTable {
  headers: [string, string, string]
  rows: Array<[string, string, string]>
}

export interface ReferenceEntry {
  id: string
  title: string
  category: string
  badge: string
  keywords: string[]
  summary: string
  syntax: string
  parameters: ReferenceParameter[]
  sampleCode: string
  expectedOutput: string
  tip: string
  comparisonTable?: ReferenceComparisonTable
}

export interface ReferenceLanguageCollection {
  id: ReferenceLanguageId
  name: string
  badge: string
  accentColor: string
  tagline: string
  quickSuggestions: string[]
  entries: ReferenceEntry[]
}

export const REFERENCE_LIBRARY: ReferenceLanguageCollection[] = [
  {
    id: 'c',
    name: 'C',
    badge: 'C',
    accentColor: '#3B82F6',
    tagline:
      'Complete C standard library reference (<stdio.h>, <string.h>, <stdlib.h>, <math.h>), arrays, pointers, structs, unions, and enums.',
    quickSuggestions: ['scanf', 'strcmp', 'malloc', '2D', 'dangling', 'typedef', 'union'],
    entries: [
      // ==================== <stdio.h> ====================
      {
        id: 'c-printf',
        title: 'printf()',
        category: '<stdio.h> Functions',
        badge: '<stdio.h>',
        keywords: ['printf', 'stdio.h', 'output', 'format', '%d', '%f', '%s', '%c'],
        summary:
          'Writes formatted text and variable values to standard output (console).',
        syntax: 'int printf(const char *format, ...);',
        parameters: [
          {
            name: 'format',
            role: 'Format string',
            description:
              'Literal text containing placeholders like %d (int), %.2f (float), %c (char), %s (string), and \\n.',
          },
          {
            name: '...',
            role: 'Arguments',
            description:
              'Values matched left-to-right against each format specifier in format.',
          },
          {
            name: 'return',
            role: 'int',
            description:
              'Number of characters printed (or a negative number on error).',
          },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int level = 5;\n    float accuracy = 96.45f;\n    printf("Level %d | Accuracy: %.1f%%\\n", level, accuracy);\n    return 0;\n}`,
        expectedOutput: 'Level 5 | Accuracy: 96.5%',
        tip: 'printf() never adds a newline automatically—append \\n at the end, and always match each specifier to the exact argument type.',
      },
      {
        id: 'c-scanf',
        title: 'scanf()',
        category: '<stdio.h> Functions',
        badge: '<stdio.h>',
        keywords: ['scanf', 'stdio.h', 'input', '&', 'address-of', '%d'],
        summary:
          'Reads formatted input from the keyboard (stdin) and stores it at the provided variable addresses.',
        syntax: 'int scanf(const char *format, &variable, ...);',
        parameters: [
          {
            name: 'format',
            role: 'Format string',
            description:
              'Expected input types such as "%d", "%f", " %c" (leading space skips whitespace), or "%19s".',
          },
          {
            name: '&variable',
            role: 'Memory address',
            description:
              'Pointer to the destination variable (strings/arrays already decay to addresses, so omit & for char[]).',
          },
          {
            name: 'return',
            role: 'int',
            description:
              'Count of input items successfully parsed and assigned.',
          },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int age = 0;\n    printf("Enter age: ");\n    if (scanf("%d", &age) == 1) {\n        printf("Saved age: %d\\n", age);\n    }\n    return 0;\n}`,
        expectedOutput: 'Enter age: 21\nSaved age: 21',
        tip: 'Forgetting & on non-array variables (scanf("%d", age)) causes undefined behavior or a Segmentation Fault. For strings, always cap width like "%31s" to avoid buffer overflow.',
      },
      {
        id: 'c-fgets',
        title: 'fgets()',
        category: '<stdio.h> Functions',
        badge: '<stdio.h>',
        keywords: ['fgets', 'stdio.h', 'line', 'input', 'string', 'spaces', 'stdin'],
        summary:
          'Safely reads an entire line of text (including spaces) up to size - 1 characters from a stream.',
        syntax: 'char *fgets(char *buffer, int size, FILE *stream);',
        parameters: [
          {
            name: 'buffer',
            role: 'char *',
            description: 'Destination char array where the line will be stored.',
          },
          {
            name: 'size',
            role: 'int',
            description:
              'Maximum bytes to write including the trailing null terminator \'\\0\' (use sizeof(buffer)).',
          },
          {
            name: 'stream',
            role: 'FILE *',
            description: 'Input source such as stdin or an open FILE pointer.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[40];\n    fgets(name, sizeof(name), stdin);\n    name[strcspn(name, "\\n")] = '\\0'; // strip trailing newline\n    printf("Hello, %s!\\n", name);\n    return 0;\n}`,
        expectedOutput: 'Hello, Ada Lovelace!',
        tip: 'Unlike scanf("%s"), fgets() reads spaces safely and prevents buffer overflows. Remember it keeps the trailing \'\\n\', which strcspn(name, "\\n") strips cleanly.',
      },
      {
        id: 'c-puts',
        title: 'puts()',
        category: '<stdio.h> Functions',
        badge: '<stdio.h>',
        keywords: ['puts', 'stdio.h', 'print', 'string', 'newline'],
        summary:
          'Prints a null-terminated string to stdout and automatically appends a newline (\\n).',
        syntax: 'int puts(const char *str);',
        parameters: [
          {
            name: 'str',
            role: 'const char *',
            description: 'Null-terminated string to print.',
          },
          {
            name: 'return',
            role: 'int',
            description: 'Non-negative value on success, or EOF on error.',
          },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    puts("Line 1");\n    puts("Line 2");\n    return 0;\n}`,
        expectedOutput: 'Line 1\nLine 2',
        tip: 'puts() is faster and safer than printf(str) for plain strings because it never interprets % characters as format specifiers.',
      },
      {
        id: 'c-getchar',
        title: 'getchar()',
        category: '<stdio.h> Functions',
        badge: '<stdio.h>',
        keywords: ['getchar', 'stdio.h', 'char', 'EOF', 'input'],
        summary:
          'Reads and returns the next single character from stdin as an int (or EOF at end-of-input).',
        syntax: 'int getchar(void);',
        parameters: [
          {
            name: 'void',
            role: 'None',
            description: 'Takes no parameters; reads directly from stdin.',
          },
          {
            name: 'return',
            role: 'int',
            description:
              'Unsigned char cast to int (0..255), or EOF (-1) when input ends.',
          },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int ch = getchar();\n    if (ch != EOF) {\n        printf("Char: %c (ASCII %d)\\n", ch, ch);\n    }\n    return 0;\n}`,
        expectedOutput: 'Char: A (ASCII 65)',
        tip: 'Store getchar() in an int (not char) so it can reliably hold EOF (-1) without colliding with valid byte values.',
      },
      {
        id: 'c-fopen-fclose',
        title: 'fopen() / fclose()',
        category: '<stdio.h> Functions',
        badge: '<stdio.h>',
        keywords: ['fopen', 'fclose', 'FILE', 'file', 'read', 'write', 'stdio.h'],
        summary:
          'Opens a file on disk returning a FILE* handle, and closes it to flush buffers and release OS resources.',
        syntax: 'FILE *fopen(const char *filename, const char *mode);\nint fclose(FILE *stream);',
        parameters: [
          {
            name: 'filename',
            role: 'const char *',
            description: 'Path to the file (e.g., "notes.txt").',
          },
          {
            name: 'mode',
            role: 'const char *',
            description:
              '"r" (read), "w" (write/overwrite), "a" (append), or binary "rb"/"wb".',
          },
          {
            name: 'stream',
            role: 'FILE *',
            description: 'File pointer returned by fopen(); NULL if opening failed.',
          },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("log.txt", "w");\n    if (fp == NULL) {\n        puts("Could not open file.");\n        return 1;\n    }\n    fprintf(fp, "Session saved!\\n");\n    fclose(fp);\n    puts("File written and closed.");\n    return 0;\n}`,
        expectedOutput: 'File written and closed.',
        tip: 'Always check if (fp == NULL) before reading/writing, and always call fclose(fp) so buffered writes are actually flushed to disk.',
      },

      // ==================== <string.h> ====================
      {
        id: 'c-strlen',
        title: 'strlen()',
        category: '<string.h> Functions',
        badge: '<string.h>',
        keywords: ['strlen', 'string.h', 'length', 'size_t', 'null terminator'],
        summary:
          'Counts and returns the number of characters in a string before the null terminator \'\\0\'.',
        syntax: 'size_t strlen(const char *str);',
        parameters: [
          {
            name: 'str',
            role: 'const char *',
            description: 'Null-terminated string to measure.',
          },
          {
            name: 'return',
            role: 'size_t',
            description:
              'Character count excluding \'\\0\' (print with "%zu").',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[] = "Code";\n    printf("strlen=%zu, sizeof=%zu\\n", strlen(word), sizeof(word));\n    return 0;\n}`,
        expectedOutput: 'strlen=4, sizeof=5',
        tip: 'strlen() walks memory until it hits \'\\0\' (O(n)) and does NOT count \'\\0\', whereas sizeof(word) includes the \'\\0\' byte.',
      },
      {
        id: 'c-strcpy',
        title: 'strcpy()',
        category: '<string.h> Functions',
        badge: '<string.h>',
        keywords: ['strcpy', 'strncpy', 'string.h', 'copy', 'string'],
        summary:
          'Copies a null-terminated source string (including \'\\0\') into a destination char array.',
        syntax: 'char *strcpy(char *dest, const char *src);',
        parameters: [
          {
            name: 'dest',
            role: 'char *',
            description:
              'Writable destination buffer large enough to hold src + \'\\0\'.',
          },
          {
            name: 'src',
            role: 'const char *',
            description: 'Null-terminated source string to copy from.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char dest[16];\n    strcpy(dest, "Hello C");\n    printf("%s\\n", dest);\n    return 0;\n}`,
        expectedOutput: 'Hello C',
        tip: 'In C you cannot assign strings with dest = "Hello C"; after declaration—use strcpy() (or snprintf(dest, sizeof(dest), "%s", src) for guaranteed bounds safety).',
      },
      {
        id: 'c-strcat',
        title: 'strcat()',
        category: '<string.h> Functions',
        badge: '<string.h>',
        keywords: ['strcat', 'strncat', 'string.h', 'concatenate', 'append'],
        summary:
          'Appends a copy of src onto the end of dest, overwriting dest’s old \'\\0\' and adding a new \'\\0\'.',
        syntax: 'char *strcat(char *dest, const char *src);',
        parameters: [
          {
            name: 'dest',
            role: 'char *',
            description:
              'Existing null-terminated string with spare capacity for src.',
          },
          {
            name: 'src',
            role: 'const char *',
            description: 'String to append to the end of dest.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char msg[24] = "Play ";\n    strcat(msg, "& Learn");\n    printf("%s\\n", msg);\n    return 0;\n}`,
        expectedOutput: 'Play & Learn',
        tip: 'Ensure dest was sized large enough (e.g., char msg[24] = "Play ";) — char msg[] = "Play "; only allocates 6 bytes and will overflow on strcat()!',
      },
      {
        id: 'c-strcmp',
        title: 'strcmp()',
        category: '<string.h> Functions',
        badge: '<string.h>',
        keywords: ['strcmp', 'string.h', 'compare', 'equal', 'lexicographical'],
        summary:
          'Compares two strings character by character and returns 0 when they are identical.',
        syntax: 'int strcmp(const char *s1, const char *s2);',
        parameters: [
          {
            name: 's1, s2',
            role: 'const char *',
            description: 'Two null-terminated strings to compare.',
          },
          {
            name: 'return',
            role: 'int',
            description:
              '0 if equal; < 0 if s1 comes before s2; > 0 if s1 comes after s2.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[] = "gcc";\n    char b[] = "gcc";\n    if (strcmp(a, b) == 0) {\n        puts("Exact match!");\n    }\n    return 0;\n}`,
        expectedOutput: 'Exact match!',
        tip: 'Never compare strings with == (which compares memory addresses), and remember strcmp() returns 0 (falsy!) for a match—always write strcmp(a, b) == 0.',
      },

      // ==================== <stdlib.h> ====================
      {
        id: 'c-malloc',
        title: 'malloc()',
        category: '<stdlib.h> Functions',
        badge: '<stdlib.h>',
        keywords: ['malloc', 'stdlib.h', 'heap', 'dynamic memory', 'sizeof'],
        summary:
          'Allocates an uninitialized block of raw bytes on the heap and returns a void* pointer to it.',
        syntax: 'void *malloc(size_t size_in_bytes);',
        parameters: [
          {
            name: 'size_in_bytes',
            role: 'size_t',
            description:
              'Total bytes requested (commonly count * sizeof(type)).',
          },
          {
            name: 'return',
            role: 'void *',
            description:
              'Pointer to the allocated block, or NULL if allocation fails.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *nums = malloc(3 * sizeof(int));\n    if (nums == NULL) return 1;\n    nums[0] = 10; nums[1] = 20; nums[2] = 30;\n    printf("%d %d %d\\n", nums[0], nums[1], nums[2]);\n    free(nums);\n    return 0;\n}`,
        expectedOutput: '10 20 30',
        tip: 'Memory from malloc() contains uninitialized garbage bytes—always check for NULL and pair every malloc() with free().',
      },
      {
        id: 'c-calloc',
        title: 'calloc()',
        category: '<stdlib.h> Functions',
        badge: '<stdlib.h>',
        keywords: ['calloc', 'stdlib.h', 'zero-initialized', 'heap', 'array'],
        summary:
          'Allocates heap memory for an array of elements and zero-initializes every byte to 0.',
        syntax: 'void *calloc(size_t num_items, size_t item_size);',
        parameters: [
          {
            name: 'num_items',
            role: 'size_t',
            description: 'Number of elements to allocate.',
          },
          {
            name: 'item_size',
            role: 'size_t',
            description: 'Size in bytes of each element (e.g., sizeof(int)).',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *zeros = calloc(4, sizeof(int));\n    if (!zeros) return 1;\n    printf("Initial: %d, %d\\n", zeros[0], zeros[3]);\n    free(zeros);\n    return 0;\n}`,
        expectedOutput: 'Initial: 0, 0',
        tip: 'Choose calloc() over malloc() when you want a clean zeroed array without calling memset() manually.',
      },
      {
        id: 'c-realloc',
        title: 'realloc()',
        category: '<stdlib.h> Functions',
        badge: '<stdlib.h>',
        keywords: ['realloc', 'stdlib.h', 'resize', 'heap', 'dynamic array'],
        summary:
          'Resizes an existing heap allocation to a new byte size while preserving existing data.',
        syntax: 'void *realloc(void *ptr, size_t new_size_in_bytes);',
        parameters: [
          {
            name: 'ptr',
            role: 'void *',
            description:
              'Pointer previously returned by malloc/calloc/realloc (or NULL).',
          },
          {
            name: 'new_size_in_bytes',
            role: 'size_t',
            description: 'Desired new total size in bytes.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *arr = malloc(2 * sizeof(int));\n    arr[0] = 5; arr[1] = 10;\n    int *tmp = realloc(arr, 3 * sizeof(int));\n    if (tmp != NULL) {\n        arr = tmp;\n        arr[2] = 15;\n        printf("%d %d %d\\n", arr[0], arr[1], arr[2]);\n    }\n    free(arr);\n    return 0;\n}`,
        expectedOutput: '5 10 15',
        tip: 'Never write arr = realloc(arr, newSize); directly—if realloc() fails and returns NULL, you overwrite and leak your original pointer! Store into a temp pointer first.',
      },
      {
        id: 'c-free',
        title: 'free()',
        category: '<stdlib.h> Functions',
        badge: '<stdlib.h>',
        keywords: ['free', 'stdlib.h', 'deallocate', 'memory leak', 'dangling'],
        summary:
          'Returns heap memory allocated by malloc/calloc/realloc back to the allocator.',
        syntax: 'void free(void *ptr);',
        parameters: [
          {
            name: 'ptr',
            role: 'void *',
            description:
              'Heap pointer to release (calling free(NULL) is a safe no-op).',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p = malloc(sizeof(int));\n    if (p != NULL) {\n        *p = 77;\n        printf("Value: %d\\n", *p);\n        free(p);\n        p = NULL; // prevent dangling pointer\n    }\n    return 0;\n}`,
        expectedOutput: 'Value: 77',
        tip: 'Immediately set p = NULL; after free(p); — calling free() twice on the same non-null address causes a fatal double-free crash.',
      },
      {
        id: 'c-atoi',
        title: 'atoi()',
        category: '<stdlib.h> Functions',
        badge: '<stdlib.h>',
        keywords: ['atoi', 'strtol', 'stdlib.h', 'parse', 'string to int'],
        summary:
          'Parses a numeric string (like "42") and converts it into a base-10 int.',
        syntax: 'int atoi(const char *str);',
        parameters: [
          {
            name: 'str',
            role: 'const char *',
            description: 'Null-terminated string starting with optional whitespace and digits.',
          },
          {
            name: 'return',
            role: 'int',
            description: 'Converted integer, or 0 if conversion cannot start.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = atoi("250");\n    printf("Double: %d\\n", n * 2);\n    return 0;\n}`,
        expectedOutput: 'Double: 500',
        tip: 'atoi("abc") silently returns 0—for production input validation where you need error detection, prefer strtol().',
      },

      // ==================== <math.h> ====================
      {
        id: 'c-sqrt',
        title: 'sqrt()',
        category: '<math.h> Functions',
        badge: '<math.h>',
        keywords: ['sqrt', 'math.h', 'square root', 'double'],
        summary: 'Returns the non-negative square root of a double value.',
        syntax: 'double sqrt(double x);',
        parameters: [
          {
            name: 'x',
            role: 'double',
            description: 'Non-negative input value (negative values produce NaN).',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    printf("sqrt(81) = %.1f\\n", sqrt(81.0));\n    return 0;\n}`,
        expectedOutput: 'sqrt(81) = 9.0',
        tip: 'On Linux/GCC, link the math library by adding -lm at the end of your compile command: gcc main.c -lm.',
      },
      {
        id: 'c-pow',
        title: 'pow()',
        category: '<math.h> Functions',
        badge: '<math.h>',
        keywords: ['pow', 'math.h', 'exponent', 'power'],
        summary: 'Raises base to the power of exponent and returns a double.',
        syntax: 'double pow(double base, double exponent);',
        parameters: [
          { name: 'base', role: 'double', description: 'Base number.' },
          { name: 'exponent', role: 'double', description: 'Power to raise base to.' },
        ],
        sampleCode: `#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    printf("2^8 = %.0f\\n", pow(2.0, 8.0));\n    return 0;\n}`,
        expectedOutput: '2^8 = 256',
        tip: 'C has no ** exponent operator (^ is bitwise XOR!). For simple squares, x * x is faster and exact compared to pow(x, 2).',
      },
      {
        id: 'c-abs',
        title: 'abs() / fabs()',
        category: '<math.h> Functions',
        badge: '<stdlib.h> / <math.h>',
        keywords: ['abs', 'fabs', 'math.h', 'absolute value'],
        summary:
          'Returns the non-negative magnitude of a number: abs() for int (<stdlib.h>) and fabs() for double (<math.h>).',
        syntax: 'int abs(int x);\ndouble fabs(double x);',
        parameters: [
          { name: 'x', role: 'int / double', description: 'Signed input number.' },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n#include <math.h>\n\nint main(void) {\n    printf("abs(-15)=%d, fabs(-3.5)=%.1f\\n", abs(-15), fabs(-3.5));\n    return 0;\n}`,
        expectedOutput: 'abs(-15)=15, fabs(-3.5)=3.5',
        tip: 'Passing a float/double to integer abs() silently truncates the decimal part—use fabs() from <math.h> for decimals.',
      },
      {
        id: 'c-ceil-floor',
        title: 'ceil() / floor()',
        category: '<math.h> Functions',
        badge: '<math.h>',
        keywords: ['ceil', 'floor', 'math.h', 'rounding', 'up', 'down'],
        summary:
          'ceil() rounds a floating-point number UP to the nearest whole number; floor() rounds DOWN.',
        syntax: 'double ceil(double x);\ndouble floor(double x);',
        parameters: [
          { name: 'x', role: 'double', description: 'Floating-point number to round.' },
          {
            name: 'return',
            role: 'double',
            description: 'Rounded whole number returned as a double.',
          },
        ],
        sampleCode: `#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    printf("ceil(4.2)=%.0f, floor(4.9)=%.0f\\n", ceil(4.2), floor(4.9));\n    return 0;\n}`,
        expectedOutput: 'ceil(4.2)=5, floor(4.9)=4',
        tip: 'Both return double—watch negative numbers: floor(-2.3) is -3.0 (toward -∞), while ceil(-2.3) is -2.0 (toward +∞).',
      },

      // ==================== Types of Arrays ====================
      {
        id: 'c-1d-array',
        title: '1D Array',
        category: 'Types of Arrays',
        badge: 'Arrays',
        keywords: ['1D', 'array', 'index', 'traversal', 'contiguous'],
        summary:
          'A fixed-size linear sequence of same-type elements stored in contiguous memory slots (0-indexed).',
        syntax: 'type name[length] = { val0, val1, ... };',
        parameters: [
          { name: 'type', role: 'Element type', description: 'Every slot stores the same type (e.g., int).' },
          { name: 'length', role: 'Constant size', description: 'Valid indices run from 0 to length - 1.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int scores[4] = {10, 20, 30, 40};\n    int sum = 0;\n    for (int i = 0; i < 4; i++) sum += scores[i];\n    printf("Sum = %d\\n", sum);\n    return 0;\n}`,
        expectedOutput: 'Sum = 100',
        tip: 'Accessing scores[4] is out of bounds—the last valid element of an N-element array is always scores[N - 1].',
      },
      {
        id: 'c-2d-array',
        title: '2D Array / Matrix',
        category: 'Types of Arrays',
        badge: 'Arrays',
        keywords: ['2D', 'matrix', 'grid', 'rows', 'columns', 'nested loop'],
        summary:
          'A table of rows and columns stored row-by-row (row-major order) in contiguous memory.',
        syntax: 'type matrix[rows][cols] = { {r0c0, r0c1}, {r1c0, r1c1} };',
        parameters: [
          { name: 'rows', role: 'Outer index', description: 'Row index (0 to rows - 1).' },
          { name: 'cols', role: 'Inner index', description: 'Column index (0 to cols - 1); required when passing to functions.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int mat[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    for (int r = 0; r < 2; r++) {\n        for (int c = 0; c < 3; c++) printf("%d ", mat[r][c]);\n        printf("\\n");\n    }\n    return 0;\n}`,
        expectedOutput: '1 2 3 \n4 5 6 ',
        tip: 'When passing a 2D array to a function, you can omit the first dimension (int mat[][3]) but MUST specify the column count so C knows the row stride.',
      },
      {
        id: 'c-3d-array',
        title: 'Multi-dimensional Array (3D)',
        category: 'Types of Arrays',
        badge: 'Arrays',
        keywords: ['3D', 'multi-dimensional', 'tensor', 'cube', 'array'],
        summary:
          'Extends arrays to 3+ dimensions (layers × rows × columns), useful for RGB images, 3D grids, and tensors.',
        syntax: 'type cube[depth][rows][cols];',
        parameters: [
          { name: 'depth', role: 'Layer index', description: 'Selects which 2D slice/layer.' },
          { name: 'rows, cols', role: '2D coordinates', description: 'Row and column inside that layer.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int cube[2][2][2] = {\n        {{1, 2}, {3, 4}},\n        {{5, 6}, {7, 8}}\n    };\n    printf("Layer 1, Row 0, Col 1 = %d\\n", cube[1][0][1]);\n    return 0;\n}`,
        expectedOutput: 'Layer 1, Row 0, Col 1 = 6',
        tip: 'Total elements multiply quickly (depth * rows * cols). Keep large multi-dimensional buffers on the heap with malloc() rather than the limited stack.',
      },
      {
        id: 'c-char-array',
        title: 'Character Arrays / Strings',
        category: 'Types of Arrays',
        badge: 'Arrays & Strings',
        keywords: ['char array', 'string', '\\0', 'null terminator'],
        summary:
          'Strings in C are char arrays ending with a \'\\0\' null byte that marks the end of text.',
        syntax: 'char str[] = "Hello"; // 6 bytes including \'\\0\'',
        parameters: [
          { name: 'str[]', role: 'Writable array', description: 'Modifiable stack array containing characters + \'\\0\'.' },
          { name: '\'\\0\'', role: 'Null terminator', description: 'Zero byte (ASCII 0) required by all <string.h> functions.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    char lang[] = "C99";\n    lang[0] = 'c'; // mutable array\n    printf("%s (bytes: %zu)\\n", lang, sizeof(lang));\n    return 0;\n}`,
        expectedOutput: 'c99 (bytes: 4)',
        tip: 'char *p = "C99"; points to read-only literal memory (modifying p[0] crashes!), whereas char lang[] = "C99"; creates a writable copy on the stack.',
      },
      {
        id: 'c-array-of-pointers',
        title: 'Array of Pointers',
        category: 'Types of Arrays',
        badge: 'Arrays & Pointers',
        keywords: ['array of pointers', 'char *argv[]', 'ragged array', 'strings'],
        summary:
          'An array whose elements are memory addresses—commonly used to store variable-length strings (like argv[]).',
        syntax: 'const char *names[3] = {"C", "Python", "JavaScript"};',
        parameters: [
          { name: 'names[i]', role: 'Pointer element', description: 'Each slot holds the start address of a separate string or variable.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    const char *tracks[3] = {"C", "C++", "Python"};\n    for (int i = 0; i < 3; i++) {\n        printf("%d: %s\\n", i + 1, tracks[i]);\n    }\n    return 0;\n}`,
        expectedOutput: '1: C\n2: C++\n3: Python',
        tip: 'An array of char* saves RAM compared to char tracks[3][20] because short strings like "C" do not waste padded bytes.',
      },
      {
        id: 'c-array-of-structs',
        title: 'Array of Structures',
        category: 'Types of Arrays',
        badge: 'Arrays & Structs',
        keywords: ['array of structures', 'struct array', 'records', 'roster'],
        summary:
          'Stores a contiguous table of struct records where each element holds all fields of one entity.',
        syntax: 'Student roster[3] = { {1, "Ada"}, {2, "Lin"} };',
        parameters: [
          { name: 'roster[i].field', role: 'Element member', description: 'Index the array first, then use dot (.) to access a field.' },
        ],
        sampleCode: `#include <stdio.h>\n\ntypedef struct { int id; char name[16]; } Student;\n\nint main(void) {\n    Student s[2] = {{101, "Ada"}, {102, "Grace"}};\n    for (int i = 0; i < 2; i++) {\n        printf("#%d %s\\n", s[i].id, s[i].name);\n    }\n    return 0;\n}`,
        expectedOutput: '#101 Ada\n#102 Grace',
        tip: 'Because each struct sits contiguously in memory, iterating an array of structs is extremely CPU cache-friendly.',
      },

      // ==================== Pointers & Types of Pointers ====================
      {
        id: 'c-pointer-basics',
        title: 'Pointer Basics (& vs *)',
        category: 'Pointers & Types',
        badge: 'Pointers',
        keywords: ['pointer', '&', '*', 'address-of', 'dereference', 'arithmetic'],
        summary:
          'A pointer holds a memory address: & fetches a variable’s address, while * reads or mutates the value stored at that address.',
        syntax: 'int *ptr = &variable;\n*ptr = new_value;',
        parameters: [
          { name: '&variable', role: 'Address-of', description: 'Evaluates to the memory address of variable.' },
          { name: '*ptr', role: 'Dereference', description: 'Follows the address inside ptr to read/write the target value.' },
          { name: 'ptr + 1', role: 'Arithmetic', description: 'Advances by sizeof(*ptr) bytes to the next element.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int xp = 40;\n    int *p = &xp;\n    *p += 10;\n    printf("xp=%d, *p=%d\\n", xp, *p);\n    return 0;\n}`,
        expectedOutput: 'xp=50, *p=50',
        tip: 'In int *p = &xp;, the * declares pointer type; in *p = 50;, the * dereferences. Never confuse the two!',
      },
      {
        id: 'c-null-pointer',
        title: 'Null Pointer (NULL)',
        category: 'Pointers & Types',
        badge: 'Pointers',
        keywords: ['null pointer', 'NULL', '0x0', 'safe'],
        summary:
          'A pointer explicitly initialized to NULL to indicate it currently points to no valid memory.',
        syntax: 'int *p = NULL;',
        parameters: [
          { name: 'NULL', role: 'Sentinel address', description: 'Standard macro representing an empty/unassigned pointer.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int *p = NULL;\n    if (p == NULL) puts("Pointer is safely empty.");\n    return 0;\n}`,
        expectedOutput: 'Pointer is safely empty.',
        tip: 'Always guard pointer access with if (p != NULL) before dereferencing *p.',
      },
      {
        id: 'c-void-pointer',
        title: 'Void / Generic Pointer (void *)',
        category: 'Pointers & Types',
        badge: 'Pointers',
        keywords: ['void pointer', 'void *', 'generic', 'typecast'],
        summary:
          'A type-agnostic pointer capable of storing the address of any data type; must be cast before dereferencing.',
        syntax: 'void *gp = &any_var;\nint val = *(int *)gp;',
        parameters: [
          { name: 'void *', role: 'Generic address', description: 'Returned by malloc()/calloc() and used in generic C APIs like qsort().' },
          { name: '(int *)gp', role: 'Typecast', description: 'Tells the compiler how many bytes to read before dereferencing with *.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int n = 42;\n    void *vp = &n;\n    printf("Value: %d\\n", *(int *)vp);\n    return 0;\n}`,
        expectedOutput: 'Value: 42',
        tip: 'You cannot directly dereference *vp or do standard pointer arithmetic on void* until you cast it to a concrete pointer type.',
      },
      {
        id: 'c-wild-pointer',
        title: 'Wild Pointer',
        category: 'Pointers & Types',
        badge: 'Pointers · Pitfall',
        keywords: ['wild pointer', 'uninitialized', 'garbage', 'crash'],
        summary:
          'An uninitialized local pointer holding random leftover bits that point to an arbitrary memory address.',
        syntax: 'int *p; // ❌ Wild pointer\nint *p = NULL; // ✅ Safe',
        parameters: [
          { name: 'Uninitialized ptr', role: 'Danger', description: 'Contains unpredictable stack garbage instead of NULL.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int x = 15;\n    int *safe = NULL; // Never leave uninitialized!\n    safe = &x;\n    printf("Safe value: %d\\n", *safe);\n    return 0;\n}`,
        expectedOutput: 'Safe value: 15',
        tip: 'Initialize every pointer at declaration time to either NULL or a valid address (&x).',
      },
      {
        id: 'c-dangling-pointer',
        title: 'Dangling Pointer',
        category: 'Pointers & Types',
        badge: 'Pointers · Pitfall',
        keywords: ['dangling pointer', 'free', 'use-after-free', 'out of scope'],
        summary:
          'A pointer that still references memory after that memory has been freed or gone out of scope.',
        syntax: 'free(p);\np = NULL; // Eliminates dangling pointer',
        parameters: [
          { name: 'Cause 1', role: 'Heap free', description: 'Accessing p after free(p) without resetting p = NULL.' },
          { name: 'Cause 2', role: 'Stack exit', description: 'Returning &localVar from a function after its stack frame is destroyed.' },
        ],
        sampleCode: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *p = malloc(sizeof(int));\n    *p = 100;\n    free(p);\n    p = NULL; // No longer dangling!\n    puts("Freed and nullified safely.");\n    return 0;\n}`,
        expectedOutput: 'Freed and nullified safely.',
        tip: 'Resetting p = NULL immediately after free(p) turns dangerous silent memory corruption into a clean, checkable NULL state.',
      },
      {
        id: 'c-double-pointer',
        title: 'Double Pointer (int **)',
        category: 'Pointers & Types',
        badge: 'Pointers',
        keywords: ['double pointer', 'int **', 'pointer to pointer', '**pp'],
        summary:
          'A pointer variable that stores the memory address of another pointer variable.',
        syntax: 'int *p = &x;\nint **pp = &p; // **pp accesses x',
        parameters: [
          { name: '*pp', role: 'First dereference', description: 'Evaluates to pointer p (address of x).' },
          { name: '**pp', role: 'Second dereference', description: 'Evaluates to the integer value x.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int x = 99;\n    int *p = &x;\n    int **pp = &p;\n    printf("x=%d, *p=%d, **pp=%d\\n", x, *p, **pp);\n    return 0;\n}`,
        expectedOutput: 'x=99, *p=99, **pp=99',
        tip: 'Double pointers are essential when a function needs to allocate or re-point a caller’s pointer, or when building dynamic 2D matrices.',
      },
      {
        id: 'c-const-pointers',
        title: 'Constant Pointer vs. Pointer to Constant',
        category: 'Pointers & Types',
        badge: 'Pointers',
        keywords: ['const', 'const int *', 'int *const', 'constant pointer', 'pointer to constant'],
        summary:
          'Placement of const relative to * decides whether the pointed-to value is read-only or the pointer’s address is locked.',
        syntax: 'const int *pToConst = &a; // Value locked\nint *const constPtr = &a; // Address locked',
        parameters: [
          { name: 'const int *p', role: 'Pointer to const', description: 'Cannot change *p, CAN move p to another address.' },
          { name: 'int *const p', role: 'Constant pointer', description: 'CAN change *p, CANNOT move p to another address.' },
          { name: 'const int *const p', role: 'Both locked', description: 'Neither *p nor p can be modified.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint main(void) {\n    int a = 10, b = 20;\n    const int *p1 = &a;\n    p1 = &b;           // ✅ Moving p1 is allowed\n    int *const p2 = &a;\n    *p2 = 15;          // ✅ Editing *p2 is allowed\n    printf("*p1=%d, a=%d\\n", *p1, a);\n    return 0;\n}`,
        expectedOutput: '*p1=20, a=15',
        comparisonTable: {
          headers: ['Declaration', 'Can change *p (value)?', 'Can change p (address)?'],
          rows: [
            ['const int *p', 'No (Read-only target)', 'Yes (Can point elsewhere)'],
            ['int *const p', 'Yes (Mutable target)', 'No (Locked to initial address)'],
            ['const int *const p', 'No', 'No'],
          ],
        },
        tip: 'Trick: always read C pointer declarations from right to left ("int *const p" = p is a const pointer to int).',
      },
      {
        id: 'c-function-pointer',
        title: 'Function Pointer',
        category: 'Pointers & Types',
        badge: 'Pointers',
        keywords: ['function pointer', 'callback', '(*fp)', 'dispatch'],
        summary:
          'Stores the executable address of a function so functions can be passed as callbacks or stored in lookup tables.',
        syntax: 'return_type (*fp)(param_types) = &func_name;',
        parameters: [
          { name: '(*fp)', role: 'Pointer name', description: 'Parentheses are mandatory so * binds to fp, not the return type.' },
          { name: 'fp(args)', role: 'Invocation', description: 'Calls the target function through the pointer.' },
        ],
        sampleCode: `#include <stdio.h>\n\nint multiply(int a, int b) { return a * b; }\n\nint main(void) {\n    int (*op)(int, int) = multiply;\n    printf("Result: %d\\n", op(6, 7));\n    return 0;\n}`,
        expectedOutput: 'Result: 42',
        tip: 'Writing int *op(int, int); without parentheses around *op declares a function returning an int*, not a function pointer!',
      },

      // ==================== Structures, Unions & Enums ====================
      {
        id: 'c-basic-struct',
        title: 'Basic struct (. vs ->)',
        category: 'Structures, Unions & Enums',
        badge: 'struct',
        keywords: ['struct', 'structure', '.', '->', 'dot', 'arrow'],
        summary:
          'Groups heterogeneous fields into a single composite type where every member has its own dedicated memory.',
        syntax: 'struct Point { int x; int y; };\np.x = 5;        // dot on value\nptr->x = 5;     // arrow on pointer',
        parameters: [
          { name: 'p.member', role: 'Dot operator', description: 'Accesses a member of a struct variable.' },
          { name: 'ptr->member', role: 'Arrow operator', description: 'Shorthand for (*ptr).member when working with a struct pointer.' },
        ],
        sampleCode: `#include <stdio.h>\n\nstruct Point { int x; int y; };\n\nint main(void) {\n    struct Point p = {3, 4};\n    struct Point *ptr = &p;\n    ptr->x = 10;\n    printf("(%d, %d)\\n", p.x, ptr->y);\n    return 0;\n}`,
        expectedOutput: '(10, 4)',
        tip: 'Don’t forget the semicolon }; at the end of a struct definition, and always use -> (not .) on struct pointers.',
      },
      {
        id: 'c-typedef-struct',
        title: 'typedef struct',
        category: 'Structures, Unions & Enums',
        badge: 'struct',
        keywords: ['typedef', 'struct', 'alias', 'shorthand'],
        summary:
          'Creates a clean type alias so you can declare variables as Student s; instead of repeating struct Student s;.',
        syntax: 'typedef struct { int id; float gpa; } Student;',
        parameters: [
          { name: 'typedef', role: 'Type alias', description: 'Binds the final identifier (Student) as a standalone type name.' },
        ],
        sampleCode: `#include <stdio.h>\n\ntypedef struct {\n    int id;\n    float gpa;\n} Student;\n\nint main(void) {\n    Student s = {1, 3.95f};\n    printf("ID %d | GPA %.2f\\n", s.id, s.gpa);\n    return 0;\n}`,
        expectedOutput: 'ID 1 | GPA 3.95',
        tip: 'For self-referential structs (like linked lists), give the struct a tag name too: typedef struct Node { int data; struct Node *next; } Node;.',
      },
      {
        id: 'c-nested-struct',
        title: 'Nested Structure',
        category: 'Structures, Unions & Enums',
        badge: 'struct',
        keywords: ['nested structure', 'nested struct', 'composition', 'dot chain'],
        summary:
          'Embeds one structure inside another to model hierarchical records cleanly (e.g., emp.manager.email).',
        syntax: 'typedef struct { char email[32]; } Manager;\ntypedef struct { int id; Manager mgr; } Employee;',
        parameters: [
          { name: 'emp.mgr.email', role: 'Chained access', description: 'Chain . for value members and -> for pointer members.' },
        ],
        sampleCode: `#include <stdio.h>\n\ntypedef struct { char email[32]; } Manager;\ntypedef struct { int id; Manager mgr; } Employee;\n\nint main(void) {\n    Employee e = {101, {"lead@playlearn.dev"}};\n    printf("#%d -> %s\\n", e.id, e.mgr.email);\n    return 0;\n}`,
        expectedOutput: '#101 -> lead@playlearn.dev',
        tip: 'Define the inner struct (Manager) BEFORE the outer struct (Employee) so the compiler already knows its size.',
      },
      {
        id: 'c-self-ref-struct',
        title: 'Self-Referential Structure (Linked List Node)',
        category: 'Structures, Unions & Enums',
        badge: 'struct · Linked List',
        keywords: ['self-referential', 'linked list', 'node', 'next', 'struct Node *'],
        summary:
          'A structure containing a pointer to its own struct type—the foundation of linked lists, trees, and graphs.',
        syntax: 'typedef struct Node {\n    int data;\n    struct Node *next;\n} Node;',
        parameters: [
          { name: 'data', role: 'Payload', description: 'Value stored inside this node.' },
          { name: 'struct Node *next', role: 'Link pointer', description: 'Points to the next Node in memory (or NULL at the tail).' },
        ],
        sampleCode: `#include <stdio.h>\n\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node;\n\nint main(void) {\n    Node second = {20, NULL};\n    Node first = {10, &second};\n    printf("%d -> %d\\n", first.data, first.next->data);\n    return 0;\n}`,
        expectedOutput: '10 -> 20',
        tip: 'A struct cannot contain itself by VALUE (infinite size!), only a POINTER to itself (struct Node *next).',
      },
      {
        id: 'c-union',
        title: 'union (Struct vs. Union)',
        category: 'Structures, Unions & Enums',
        badge: 'union',
        keywords: ['union', 'struct vs union', 'shared memory', 'sizeof'],
        summary:
          'Overlaps all members inside one shared memory block equal to the size of its largest member—only one field is valid at a time.',
        syntax: 'union Data { int i; double d; char c; };',
        parameters: [
          { name: 'sizeof(union)', role: 'Memory footprint', description: 'Equals sizeof(largest member) rather than the sum of all members.' },
          { name: 'Active member', role: 'Exclusivity', description: 'Writing a new member overwrites the bytes of the previous member.' },
        ],
        sampleCode: `#include <stdio.h>\n\ntypedef struct { int i; double d; char c; } S;\ntypedef union  { int i; double d; char c; } U;\n\nint main(void) {\n    U u;\n    u.d = 9.75;\n    printf("struct=%zuB, union=%zuB, u.d=%.2f\\n", sizeof(S), sizeof(U), u.d);\n    return 0;\n}`,
        expectedOutput: 'struct=16B, union=8B, u.d=9.75',
        comparisonTable: {
          headers: ['Feature', 'Structure (struct)', 'Union (union)'],
          rows: [
            ['Memory Layout', 'Separate slot for each member', 'Single shared block for all members'],
            ['sizeof', 'Sum of members + alignment padding', 'Size of the single largest member'],
            ['Valid Members', 'All members valid simultaneously', 'Only one active member at a time'],
            ['Best Use Case', 'Multi-field entities (Student, Node)', 'Tagged variants, protocol packets, low-RAM flags'],
          ],
        },
        tip: 'Pair a union with an enum tag inside a struct ("tagged union") so your code always remembers which union field is currently active.',
      },
      {
        id: 'c-enum',
        title: 'enum (Named Integer Constants)',
        category: 'Structures, Unions & Enums',
        badge: 'enum',
        keywords: ['enum', 'enumeration', 'constants', 'switch'],
        summary:
          'Defines a set of readable symbolic names backed by sequential integer values (0, 1, 2... by default).',
        syntax: 'typedef enum { LOW = 1, MEDIUM = 2, HIGH = 3 } Priority;',
        parameters: [
          { name: 'Enumerators', role: 'int constants', description: 'Auto-increment by 1 from 0 or from any explicit value you assign.' },
        ],
        sampleCode: `#include <stdio.h>\n\ntypedef enum { PENDING, ACTIVE, DONE } Status;\n\nint main(void) {\n    Status s = DONE;\n    printf("Status code = %d\\n", s);\n    return 0;\n}`,
        expectedOutput: 'Status code = 2',
        tip: 'Enums are integers at runtime—print them with %d, never %s.',
      },
    ],
  },

  // ==================== C++ Starter Reference ====================
  {
    id: 'cpp',
    name: 'C++',
    badge: 'C++',
    accentColor: '#8E51FF',
    tagline:
      'Essential C++ reference for stream I/O (cout/cin), dynamic std::vector, references, and classes.',
    quickSuggestions: ['cout', 'cin', 'vector', 'reference', 'class'],
    entries: [
      {
        id: 'cpp-cout-cin',
        title: 'std::cout & std::cin',
        category: 'Input / Output (<iostream>)',
        badge: '<iostream>',
        keywords: ['cout', 'cin', '<<', '>>', 'endl', 'getline', 'iostream'],
        summary:
          'Type-safe output (cout <<) and input (cin >>) streams that automatically format variables without %d specifiers.',
        syntax: 'std::cout << "Age: " << age << std::endl;\nstd::cin >> age;',
        parameters: [
          { name: '<<', role: 'Insertion', description: 'Pushes text or variables into std::cout.' },
          { name: '>>', role: 'Extraction', description: 'Reads whitespace-delimited tokens from std::cin into a variable.' },
        ],
        sampleCode: `#include <iostream>\n\nint main() {\n    int xp = 120;\n    std::cout << "XP earned: " << xp << "\\n";\n    return 0;\n}`,
        expectedOutput: 'XP earned: 120',
        tip: 'cin >> stops at the first space; use std::getline(std::cin, line) to read a full line containing spaces.',
      },
      {
        id: 'cpp-vector',
        title: 'std::vector<T>',
        category: 'STL Containers',
        badge: '<vector>',
        keywords: ['vector', 'std::vector', 'push_back', 'size', 'at', 'dynamic array'],
        summary:
          'Contiguous, automatically resizing dynamic array that manages its own heap memory via RAII.',
        syntax: 'std::vector<int> v = {1, 2, 3};\nv.push_back(4);',
        parameters: [
          { name: 'push_back(x)', role: 'Method', description: 'Appends x to the end in amortized O(1).' },
          { name: 'at(i) / [i]', role: 'Access', description: 'at(i) checks bounds safely; [i] is unchecked.' },
          { name: 'size()', role: 'Method', description: 'Returns current element count.' },
        ],
        sampleCode: `#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums = {10, 20};\n    nums.push_back(30);\n    std::cout << "Size=" << nums.size() << " Last=" << nums.back() << "\\n";\n    return 0;\n}`,
        expectedOutput: 'Size=3 Last=30',
        tip: 'Pass vectors to functions by const std::vector<T>& to avoid copying every element.',
      },
      {
        id: 'cpp-references',
        title: 'References (&)',
        category: 'Memory & References',
        badge: 'C++ Core',
        keywords: ['reference', '&', 'alias', 'const &', 'pass by reference'],
        summary:
          'Creates a non-null, permanent alias to an existing variable—ideal for zero-copy function parameters.',
        syntax: 'void boost(int &score) { score += 50; }',
        parameters: [
          { name: 'T &ref', role: 'Mutable ref', description: 'Must be bound at initialization; edits affect the original variable.' },
          { name: 'const T &ref', role: 'Read-only ref', description: 'Avoids copying large objects like std::string while preventing edits.' },
        ],
        sampleCode: `#include <iostream>\n\nvoid addBonus(int &xp) { xp += 25; }\n\nint main() {\n    int score = 100;\n    addBonus(score);\n    std::cout << score << "\\n";\n    return 0;\n}`,
        expectedOutput: '125',
        tip: 'Unlike pointers, references cannot be nullptr and cannot be reseated to another variable after binding.',
      },
      {
        id: 'cpp-classes',
        title: 'class & Encapsulation',
        category: 'Object-Oriented C++',
        badge: 'OOP',
        keywords: ['class', 'constructor', 'public', 'private', 'RAII'],
        summary:
          'Bundles private state and public methods together with constructors and deterministic RAII destructors.',
        syntax: 'class Hero {\n    int xp_;\npublic:\n    explicit Hero(int xp) : xp_(xp) {}\n};',
        parameters: [
          { name: 'private:', role: 'Default access', description: 'Members are hidden outside the class unless marked public.' },
          { name: 'public:', role: 'API section', description: 'Constructors and methods callable by external code.' },
        ],
        sampleCode: `#include <iostream>\n\nclass Hero {\n    int xp_;\npublic:\n    explicit Hero(int xp) : xp_(xp) {}\n    int xp() const { return xp_; }\n};\n\nint main() {\n    Hero h(250);\n    std::cout << "Hero XP: " << h.xp() << "\\n";\n    return 0;\n}`,
        expectedOutput: 'Hero XP: 250',
        tip: 'Mark read-only getter methods as const (int xp() const) so they can be called on const references.',
      },
    ],
  },

  // ==================== Python Starter Reference ====================
  {
    id: 'python',
    name: 'Python',
    badge: 'PY',
    accentColor: '#10B981',
    tagline:
      'Quick Python reference for essential built-in functions (len, range, append) and core collections (list, dict, tuple, set).',
    quickSuggestions: ['len', 'range', 'append', 'list', 'dict', 'tuple', 'set'],
    entries: [
      {
        id: 'py-len',
        title: 'len()',
        category: 'Built-in Functions',
        badge: 'Built-in',
        keywords: ['len', 'length', 'count', 'size'],
        summary:
          'Returns the number of items in a string, list, tuple, dict, or set in O(1) time.',
        syntax: 'len(collection)',
        parameters: [
          { name: 'collection', role: 'Sized object', description: 'Any sequence or collection (str, list, dict, set, tuple).' },
        ],
        sampleCode: `langs = ["C", "C++", "Python", "JS"]\nprint(len(langs), len("Python"))`,
        expectedOutput: '4 6',
        tip: 'len() runs in O(1) because Python collections store their current length internally.',
      },
      {
        id: 'py-range',
        title: 'range()',
        category: 'Built-in Functions',
        badge: 'Built-in',
        keywords: ['range', 'loop', 'for', 'step', 'sequence'],
        summary:
          'Produces a memory-efficient lazy sequence of integers from start up to (but not including) stop.',
        syntax: 'range(start, stop, step)',
        parameters: [
          { name: 'start', role: 'int (default 0)', description: 'First integer generated.' },
          { name: 'stop', role: 'int (exclusive)', description: 'Loop stops right before reaching this value.' },
          { name: 'step', role: 'int (default 1)', description: 'Increment between numbers (can be negative).' },
        ],
        sampleCode: `for n in range(2, 10, 2):\n    print(n, end=" ")`,
        expectedOutput: '2 4 6 8 ',
        tip: 'Remember stop is exclusive: range(1, 5) yields 1, 2, 3, 4 (not 5).',
      },
      {
        id: 'py-append',
        title: 'list.append()',
        category: 'Built-in Functions',
        badge: 'List Method',
        keywords: ['append', 'list', 'add', 'extend', 'mutate'],
        summary:
          'Adds a single item to the end of a list in place and returns None.',
        syntax: 'my_list.append(item)',
        parameters: [
          { name: 'item', role: 'Any', description: 'Element appended as one entry at the end of the list.' },
        ],
        sampleCode: `nums = [10, 20]\nnums.append(30)\nprint(nums)`,
        expectedOutput: '[10, 20, 30]',
        tip: 'Never write nums = nums.append(30) — append() mutates in place and returns None!',
      },
      {
        id: 'py-lists',
        title: 'Lists ([...])',
        category: 'Data Structures',
        badge: 'Mutable Sequence',
        keywords: ['list', 'slice', 'comprehension', 'mutable'],
        summary:
          'Ordered, mutable dynamic arrays supporting slicing, negative indexing, and list comprehensions.',
        syntax: 'items = [1, 2, 3]\nsquares = [x * x for x in items]',
        parameters: [
          { name: 'items[-1]', role: 'Negative index', description: 'Accesses the last element cleanly.' },
          { name: 'items[a:b]', role: 'Slice', description: 'Returns a new sub-list from index a up to b - 1.' },
        ],
        sampleCode: `scores = [10, 20, 30, 40]\ndoubled = [s * 2 for s in scores if s >= 20]\nprint(doubled)`,
        expectedOutput: '[40, 60, 80]',
        tip: 'Use b = a.copy() when cloning a list so mutating b doesn’t accidentally mutate a.',
      },
      {
        id: 'py-dicts',
        title: 'Dictionaries ({k: v})',
        category: 'Data Structures',
        badge: 'Hash Map',
        keywords: ['dict', 'dictionary', 'get', 'items', 'keys'],
        summary:
          'Key-value hash table providing O(1) average lookup, insertion, and updates.',
        syntax: 'user = {"name": "Ada", "xp": 150}\nval = user.get("xp", 0)',
        parameters: [
          { name: 'd.get(k, default)', role: 'Safe lookup', description: 'Returns default instead of raising KeyError when k is missing.' },
          { name: 'd.items()', role: 'Iteration', description: 'Yields (key, value) pairs in insertion order.' },
        ],
        sampleCode: `profile = {"lang": "Python", "level": 4}\nprint(profile.get("level", 1), profile.get("badge", "New"))`,
        expectedOutput: '4 New',
        tip: 'Prefer .get(key, default) over d[key] whenever a key might not exist.',
      },
      {
        id: 'py-tuples-sets',
        title: 'Tuples ((...)) & Sets ({...})',
        category: 'Data Structures',
        badge: 'Immutable / Unique',
        keywords: ['tuple', 'set', 'immutable', 'unique', 'deduplicate'],
        summary:
          'Tuples are immutable ordered records; Sets are unordered collections of unique elements with O(1) membership checks.',
        syntax: 'point = (10, 20)\nunique_tags = {"c", "py", "c"}',
        parameters: [
          { name: 'tuple', role: 'Immutable', description: 'Fixed after creation; valid as a dict key.' },
          { name: 'set', role: 'Unique hash set', description: 'Automatically removes duplicates; supports union (|) and intersection (&).' },
        ],
        sampleCode: `pt = (3, 4)\ntags = {"c", "python", "c"}\nprint(pt[0], len(tags), "python" in tags)`,
        expectedOutput: '3 2 True',
        tip: 'Use set() (not {}) to create an empty set, and add a trailing comma (5,) for a 1-item tuple.',
      },
    ],
  },

  // ==================== JavaScript Starter Reference ====================
  {
    id: 'javascript',
    name: 'JavaScript',
    badge: 'JS',
    accentColor: '#F59E0B',
    tagline:
      'Essential JavaScript reference for console logging, higher-order array methods (map/filter/reduce), arrays, and objects.',
    quickSuggestions: ['console.log', 'map', 'filter', 'reduce', 'array', 'object'],
    entries: [
      {
        id: 'js-console-log',
        title: 'console.log()',
        category: 'Console & Output',
        badge: 'Web / Node API',
        keywords: ['console.log', 'print', 'debug', 'template literal'],
        summary:
          'Prints values, objects, or formatted template strings to the browser DevTools or Node terminal.',
        syntax: 'console.log(value1, value2, ...);',
        parameters: [
          { name: '...values', role: 'Any', description: 'One or more values separated by commas.' },
        ],
        sampleCode: `const lang = "JS";\nconst xp = 50;\nconsole.log(\`Track: \${lang} (+\${xp} XP)\`);`,
        expectedOutput: 'Track: JS (+50 XP)',
        tip: 'Use backticks (`...`)—not single or double quotes—whenever embedding ${variables} inside a string.',
      },
      {
        id: 'js-map-filter-reduce',
        title: '.map() / .filter() / .reduce()',
        category: 'Array Methods',
        badge: 'Higher-Order',
        keywords: ['map', 'filter', 'reduce', 'array', 'functional', 'pipeline'],
        summary:
          'Declarative non-mutating array transformers: .map() transforms each item, .filter() keeps matches, and .reduce() folds into one value.',
        syntax: 'arr.filter(fn).map(fn).reduce((acc, cur) => ..., initial)',
        parameters: [
          { name: '.map(fn)', role: 'Transform', description: 'Returns a new array of the same length with transformed items.' },
          { name: '.filter(fn)', role: 'Select', description: 'Returns a new array containing only items where fn returns truthy.' },
          { name: '.reduce(fn, init)', role: 'Aggregate', description: 'Accumulates all items into a single number, object, or array.' },
        ],
        sampleCode: `const xpList = [20, 35, 15, 40];\nconst total = xpList\n  .filter((x) => x >= 20)\n  .map((x) => x + 5)\n  .reduce((sum, x) => sum + x, 0);\nconsole.log(total);`,
        expectedOutput: '110',
        tip: 'Always pass an initial value (like 0) as the second argument to .reduce() so it never throws on an empty array.',
      },
      {
        id: 'js-arrays',
        title: 'Arrays ([...])',
        category: 'Data Structures',
        badge: 'ES6+',
        keywords: ['array', 'spread', 'push', 'length', 'index'],
        summary:
          'Dynamic 0-indexed ordered lists with spread cloning ([...arr]) and rich functional utilities.',
        syntax: 'const items = [10, 20, 30];\nconst next = [...items, 40];',
        parameters: [
          { name: '[...items]', role: 'Spread clone', description: 'Creates a shallow copy without mutating the original array.' },
          { name: 'items.length', role: 'Property', description: 'Current number of elements.' },
        ],
        sampleCode: `const langs = ["C", "Python"];\nconst updated = [...langs, "JS"];\nconsole.log(updated.join(" · "));`,
        expectedOutput: 'C · Python · JS',
        tip: 'Avoid mutating arrays directly inside React state—prefer spread ([...arr, item]) or .filter() / .map().',
      },
      {
        id: 'js-objects',
        title: 'Objects ({...}) & Destructuring',
        category: 'Data Structures',
        badge: 'ES6+',
        keywords: ['object', 'destructuring', 'optional chaining', '?.', 'keys'],
        summary:
          'Dynamic key-value records supporting destructuring, spread merging ({ ...a, ...b }), and optional chaining (?.).',
        syntax: 'const { name, xp = 0 } = user;\nconst level = user?.stats?.level ?? 1;',
        parameters: [
          { name: '{ name } = obj', role: 'Destructuring', description: 'Extracts named properties into local constants.' },
          { name: '?. / ??', role: 'Safe access', description: 'Guards missing nested properties and falls back on null/undefined.' },
        ],
        sampleCode: `const user = { name: "Sam", stats: { level: 7 } };\nconst { name, stats: { level } } = user;\nconsole.log(\`\${name}: Level \${level}\`);`,
        expectedOutput: 'Sam: Level 7',
        tip: 'Objects are compared by reference ({ a: 1 } === { a: 1 } is false), and const obj locks the reference, not its inner fields.',
      },
    ],
  },

  // ==================== Rust Reference ====================
  {
    id: 'rust',
    name: 'Rust',
    badge: 'RS',
    accentColor: '#F97316',
    tagline:
      'Systems programming reference for output macros, ownership, vectors, and pattern matching.',
    quickSuggestions: ['println!', 'let mut', 'Vec', 'match'],
    entries: [
      {
        id: 'rs-println',
        title: 'println!()',
        category: 'Console & Output',
        badge: 'Macro',
        keywords: ['println!', 'println', 'print!', 'output', 'format', 'Display', '{:?}'],
        summary:
          'Formats and writes text with a trailing newline to standard output (checked at compile time).',
        syntax: 'println!("value: {}", value);',
        parameters: [
          {
            name: 'value',
            role: 'Argument',
            description: 'Expression formatted with Display (or {:?} for Debug).',
          },
        ],
        sampleCode: `fn main() {\n    let value = 42;\n    println!("value: {}", value);\n}`,
        expectedOutput: 'value: 42',
        tip: 'The ! marks println! as a macro—forgetting ! causes a compile error.',
      },
      {
        id: 'rs-let-mut',
        title: 'let / mut',
        category: 'Variables & Mutability',
        badge: 'Rust Core',
        keywords: ['let', 'mut', 'let mut', 'immutable', 'shadowing', 'binding'],
        summary:
          'Declares a variable binding. Bindings are immutable by default unless marked with mut.',
        syntax: 'let mut count = 0;',
        parameters: [
          {
            name: 'mut',
            role: 'Keyword',
            description: 'Allows mutating the binding after initialization.',
          },
        ],
        sampleCode: `fn main() {\n    let mut count = 0;\n    count += 1;\n    println!("count: {}", count);\n}`,
        expectedOutput: 'count: 1',
        tip: 'Use shadowing (`let x = x + 1;`) when you want to transform a value or even change its type while keeping the binding immutable.',
      },
      {
        id: 'rs-vec',
        title: 'Vec<T>',
        category: 'Collections',
        badge: 'std::vec',
        keywords: ['Vec', 'vec!', 'vector', 'push', 'collections', 'slice'],
        summary:
          'Heap-allocated, growable contiguous array that frees its memory automatically when dropped.',
        syntax: 'let mut nums = vec![1, 2, 3];',
        parameters: [
          {
            name: 'vec![]',
            role: 'Macro',
            description: 'Allocates a growable vector initialized with the given elements.',
          },
        ],
        sampleCode: `fn main() {\n    let mut nums = vec![1, 2, 3];\n    nums.push(4);\n    println!("{:?} (len={})", nums, nums.len());\n}`,
        expectedOutput: '[1, 2, 3, 4] (len=4)',
        tip: 'Pass `&[T]` slices instead of `Vec<T>` to functions that only need to read elements.',
      },
      {
        id: 'rs-match',
        title: 'match',
        category: 'Control Flow',
        badge: 'Pattern Matching',
        keywords: ['match', 'pattern', 'exhaustive', 'arm', 'switch'],
        summary:
          'Exhaustive pattern-matching expression that guarantees every possible case is handled at compile time.',
        syntax: 'match value {\n    1 => "one",\n    _ => "other",\n}',
        parameters: [
          {
            name: 'pattern => expr',
            role: 'Match arm',
            description: 'Matches a value or destructures an enum/tuple and returns the arm expression.',
          },
          {
            name: '_',
            role: 'Wildcard',
            description: 'Catch-all arm matching any remaining values.',
          },
        ],
        sampleCode: `fn main() {\n    let code = 200;\n    let status = match code {\n        200 => "OK",\n        404 => "Not Found",\n        _ => "Other",\n    };\n    println!("{}", status);\n}`,
        expectedOutput: 'OK',
        tip: 'Unlike switch in C/C++/JS, match arms never fall through and must cover every possible value.',
      },
    ],
  },

  // ==================== SQL Reference ====================
  {
    id: 'sql',
    name: 'SQL',
    badge: 'SQL',
    accentColor: '#38BDF8',
    tagline:
      'Relational database query reference for SELECT, WHERE, INSERT, UPDATE, JOIN, and GROUP BY. Sample outputs are shown statically (no live SQL execution engine is bundled).',
    quickSuggestions: ['SELECT', 'INSERT INTO', 'INNER JOIN', 'GROUP BY'],
    entries: [
      {
        id: 'sql-select-where',
        title: 'SELECT ... WHERE',
        category: 'Querying Data',
        badge: 'DQL',
        keywords: ['SELECT', 'FROM', 'WHERE', 'ORDER BY', 'LIMIT', 'filter', 'sort'],
        summary:
          'Retrieves chosen columns from a table, filters rows with WHERE, and orders results predictably.',
        syntax: 'SELECT col1, col2 FROM table_name WHERE condition ORDER BY col1 DESC LIMIT 10;',
        parameters: [
          {
            name: 'col1, col2',
            role: 'Column list',
            description: 'Columns to return in the result table.',
          },
          {
            name: 'condition',
            role: 'Predicate',
            description: 'Boolean filter (e.g., xp >= 300 AND active = TRUE).',
          },
        ],
        sampleCode: `SELECT name, xp\nFROM students\nWHERE xp >= 300\nORDER BY xp DESC\nLIMIT 5;`,
        expectedOutput: 'name  | xp\nAda   | 420\nGrace | 380',
        tip: 'Always include ORDER BY when row sequence matters — tables have no guaranteed default order.',
      },
      {
        id: 'sql-insert',
        title: 'INSERT INTO',
        category: 'Modifying Data',
        badge: 'DML',
        keywords: ['INSERT', 'INTO', 'VALUES', 'create', 'add row'],
        summary:
          'Adds one or more new rows into a relational table using explicitly named columns.',
        syntax: "INSERT INTO table_name (col1, col2) VALUES (val1, val2);",
        parameters: [
          {
            name: '(col1, col2)',
            role: 'Column names',
            description: 'Explicit list of columns receiving values.',
          },
          {
            name: 'VALUES (...)',
            role: 'Row values',
            description: 'Values matching the column order and types.',
          },
        ],
        sampleCode: `INSERT INTO students (id, name, xp)\nVALUES (3, 'Linus', 250);`,
        expectedOutput: '1 row inserted',
        tip: 'Listing column names explicitly protects your query if new optional columns are added later.',
      },
      {
        id: 'sql-update-delete',
        title: 'UPDATE / DELETE',
        category: 'Modifying Data',
        badge: 'DML',
        keywords: ['UPDATE', 'SET', 'DELETE', 'WHERE', 'modify', 'remove'],
        summary:
          'Updates existing rows or deletes matching rows. Always test your WHERE condition with SELECT first.',
        syntax: 'UPDATE table_name SET col = new_val WHERE id = 3;',
        parameters: [
          {
            name: 'SET col = new_val',
            role: 'Assignment',
            description: 'Column(s) and new value expressions to apply.',
          },
          {
            name: 'WHERE condition',
            role: 'Safety filter',
            description: 'Restricts which rows are changed or removed.',
          },
        ],
        sampleCode: `UPDATE students\nSET xp = xp + 50\nWHERE id = 3;\n\nDELETE FROM students\nWHERE id = 99;`,
        expectedOutput: '1 row updated; 0 rows deleted',
        tip: 'Omitting WHERE updates or deletes every row in the entire table!',
      },
      {
        id: 'sql-inner-join',
        title: 'INNER JOIN / LEFT JOIN',
        category: 'Joins & Keys',
        badge: 'Relational',
        keywords: ['JOIN', 'INNER JOIN', 'LEFT JOIN', 'ON', 'FOREIGN KEY', 'combine'],
        summary:
          'Combines related rows across two tables by matching a foreign key to a primary key.',
        syntax: 'SELECT a.col, b.col FROM table_a a INNER JOIN table_b b ON a.id = b.a_id;',
        parameters: [
          {
            name: 'ON a.id = b.a_id',
            role: 'Join condition',
            description: 'Defines how rows from both tables match up.',
          },
        ],
        sampleCode: `SELECT s.name, e.course_name, e.score\nFROM students s\nLEFT JOIN enrollments e\n  ON s.id = e.student_id;`,
        expectedOutput: 'name  | course_name | score\nAda   | Python      | 95\nGrace | NULL        | NULL',
        tip: 'Use LEFT JOIN when you want to keep unmatched rows from the left table (with NULLs on the right).',
      },
      {
        id: 'sql-group-by',
        title: 'GROUP BY / HAVING',
        category: 'Aggregation',
        badge: 'Analytics',
        keywords: ['GROUP BY', 'HAVING', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX'],
        summary:
          'Groups rows sharing column values and computes summary metrics, filtering groups with HAVING.',
        syntax: 'SELECT group_col, COUNT(*) FROM table_name GROUP BY group_col HAVING COUNT(*) >= 2;',
        parameters: [
          {
            name: 'GROUP BY group_col',
            role: 'Bucket key',
            description: 'Column(s) defining each summary group.',
          },
          {
            name: 'HAVING condition',
            role: 'Group filter',
            description: 'Filters groups after aggregate functions are computed.',
          },
        ],
        sampleCode: `SELECT track, COUNT(*) AS learners\nFROM enrollments\nGROUP BY track\nHAVING COUNT(*) >= 2\nORDER BY learners DESC;`,
        expectedOutput: 'track  | learners\nPython | 14\nSQL    | 9',
        tip: 'Use WHERE to filter rows before grouping and HAVING to filter aggregated group totals.',
      },
    ],
  },
]
