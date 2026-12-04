/**
 * The public GCSE topic pages (/gcse-python and /gcse-python/<slug>), which
 * search engines can read without an account. Each page is named the way
 * students and teachers search: everyday Python words first ("for and while
 * loops"), then GCSE. The specification's own term (Iteration) is still on
 * the page, for teachers who search that. Check Google Search Console for
 * the searches people actually used, and tune titles here.
 */

export type TopicPage = {
  /** The topic key in game.ts / src/content. */
  topic: string;
  /** The address: /gcse-python/<slug>. */
  slug: string;
  /** The heading on the page and on its tile. */
  heading: string;
  /** The title in the browser tab and in Google. */
  title: string;
  /** The description under the title in Google. */
  description: string;
  /** The opening paragraph on the page. */
  intro: string;
};

export const TOPIC_PAGES_PATH = "/gcse-python";

export const TOPIC_PAGES: TopicPage[] = [
  {
    topic: "getting-started",
    slug: "print-and-input",
    heading: "Python print() and input()",
    title: "Python print() and input() for Beginners – GCSE",
    description:
      "Start Python for GCSE computer science (OCR and AQA): print(), input(), variables and joining text, with worked examples and auto-marked tasks.",
    intro:
      "The very first steps in Python for GCSE: writing your first line of code, showing output with print(), asking for input with input(), storing values in variables and joining text together.",
  },
  {
    topic: "fundamentals",
    slug: "variables-and-data-types",
    heading: "Python variables and data types",
    title: "Python Variables, Data Types and Casting – GCSE",
    description:
      "Variables, integers, reals, strings and Booleans, and casting with int(), float() and str() for GCSE computer science (OCR and AQA), with auto-marked tasks.",
    intro:
      "Variables and data types for GCSE: the naming rules and exam vocabulary, the four data types (integer, real, string and Boolean), and casting between them so input becomes the type you need.",
  },
  {
    topic: "sequencing",
    slug: "sequence-and-arithmetic",
    heading: "Python sequence and arithmetic operators",
    title: "Python Sequence and Arithmetic Operators (DIV, MOD) – GCSE",
    description:
      "Sequence, arithmetic operators, integer division (DIV) and modulus (MOD), and rounding in Python for GCSE computer science (OCR and AQA), with auto-marked tasks.",
    intro:
      "Sequence for GCSE: programs that run step by step from input to output, arithmetic operators including integer division (DIV, //) and modulus (MOD, %), rounding, and longer exam-style problems.",
  },
  {
    topic: "selection",
    slug: "if-statements",
    heading: "Python if, elif and else statements",
    title: "Python if, elif and else Statements – GCSE Practice",
    description:
      "Selection in Python for GCSE computer science (OCR and AQA): if, elif and else, comparison operators and logical operators (and, or, not), with auto-marked tasks.",
    intro:
      "Selection for GCSE: making a program choose between paths with if, elif and else, comparison operators, and combining conditions with and, or and not, up to exam-style boundary problems.",
  },
  {
    topic: "iteration",
    slug: "for-and-while-loops",
    heading: "Python for and while loops",
    title: "Python for and while Loops – GCSE Iteration Practice",
    description:
      "Count-controlled (for) and condition-controlled (while) loops for GCSE computer science (OCR and AQA): lessons, worked examples, auto-marked tasks and exam questions.",
    intro:
      "Iteration for GCSE: count-controlled (for) and condition-controlled (while) loops, running totals, sentinel values, validation and exam-style problems, with every task marked as you go.",
  },
  {
    topic: "combining-techniques",
    slug: "loops-and-if-statements-together",
    heading: "Loops and if statements together",
    title: "Python Programming Problems: Loops and if Together – GCSE",
    description:
      "GCSE Python problems that combine sequence, selection and iteration (OCR and AQA): loops with decisions inside, building up results, and exam-style programming questions.",
    intro:
      "Putting sequence, selection and iteration together, as GCSE programming questions do: loops with decisions inside them, building a result step by step, and longer exam-style problems.",
  },
  {
    topic: "lists",
    slug: "lists-and-arrays",
    heading: "Python lists and 2D arrays",
    title: "Python Lists and 2D Arrays – GCSE Practice",
    description:
      "Lists (arrays) in Python for GCSE computer science (OCR and AQA): indexing, looping through a list, totals, searching and 2D lists, with auto-marked tasks.",
    intro:
      "Lists and arrays for GCSE: making and indexing lists, looping through them, totalling and searching, and 2D lists (arrays of arrays) for tables of data.",
  },
  {
    topic: "strings",
    slug: "string-manipulation",
    heading: "Python string manipulation and slicing",
    title: "Python String Manipulation and Slicing – GCSE",
    description:
      "String handling in Python for GCSE computer science (OCR and AQA): indexing, slicing, len(), upper(), lower(), concatenation and building strings, with auto-marked tasks.",
    intro:
      "String manipulation for GCSE: indexing and slicing, string methods like upper() and lower(), finding the length, and building new strings from old ones.",
  },
  {
    topic: "functions",
    slug: "functions-and-procedures",
    heading: "Python functions and procedures",
    title: "Python Functions and Procedures (Subprograms) – GCSE",
    description:
      "Subprograms in Python for GCSE computer science (OCR and AQA): writing and calling functions and procedures, parameters, return values and scope, with auto-marked tasks.",
    intro:
      "Subprograms for GCSE: writing and calling functions and procedures, passing parameters, returning values, and local and global scope.",
  },
  {
    topic: "files",
    slug: "file-handling",
    heading: "Python file handling: read and write files",
    title: "Python File Handling: Read and Write Text Files – GCSE",
    description:
      "File handling in Python for GCSE computer science (OCR and AQA): opening, writing, reading and processing text files, with auto-marked tasks and exam questions.",
    intro:
      "File handling for GCSE: opening a text file, writing to it, reading it back line by line, and processing what's inside.",
  },
  {
    topic: "searching-sorting",
    slug: "searching-and-sorting-algorithms",
    heading: "Linear search, binary search, bubble sort and merge sort",
    title: "Linear Search, Binary Search, Bubble Sort and Merge Sort in Python – GCSE",
    description:
      "Searching and sorting algorithms for GCSE computer science (OCR and AQA): trace them, write them in Python and practise exam-style questions with mark schemes.",
    intro:
      "The searching and sorting algorithms on the GCSE specifications: linear search, binary search, bubble sort, insertion sort and merge sort. Trace them, compare them and write them in Python.",
  },
  {
    topic: "robust-programs",
    slug: "validation-and-testing",
    heading: "Input validation, defensive design and testing",
    title: "Input Validation, Defensive Design and Testing in Python – GCSE",
    description:
      "Robust programs for GCSE computer science (OCR and AQA): input validation, authentication, maintainable code, testing, and normal, boundary and erroneous test data.",
    intro:
      "Robust programs for GCSE: defensive design and input validation, authentication, writing maintainable code, finding errors, and choosing normal, boundary and erroneous test data.",
  },
  {
    topic: "databases",
    slug: "sql",
    heading: "SQL SELECT, WHERE and ORDER BY",
    title: "SQL SELECT, WHERE and ORDER BY – GCSE (AQA)",
    description:
      "SQL for AQA GCSE computer science: SELECT, FROM, WHERE and ORDER BY on a real sample database, with queries marked as you go and exam-style questions.",
    intro:
      "Databases and SQL for AQA GCSE: querying a table with SELECT and FROM, then filtering and sorting results with WHERE and ORDER BY, on a real database in your browser.",
  },
  {
    topic: "capstone",
    slug: "projects",
    heading: "GCSE Python projects",
    title: "GCSE Python Projects: Programming Challenges",
    description:
      "Longer Python programming projects for GCSE computer science (OCR and AQA) that combine everything from variables to files, broken into parts and marked as you go.",
    intro:
      "Bigger programming projects for GCSE, each broken into parts, that bring together everything from variables and loops to lists, functions and files.",
  },
];

export function topicPageBySlug(slug: string): TopicPage | null {
  return TOPIC_PAGES.find((p) => p.slug === slug) ?? null;
}

export function topicPagePath(topic: string): string | null {
  const page = TOPIC_PAGES.find((p) => p.topic === topic);
  return page ? `${TOPIC_PAGES_PATH}/${page.slug}` : null;
}
