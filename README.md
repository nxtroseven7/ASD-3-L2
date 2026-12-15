# DSA3 — Lab Work & Exercises

[![Language](https://img.shields.io/badge/Language-C%20%2F%20C%2B%2B-00599C?style=flat-square&logo=c%2B%2B&logoColor=white)](https://en.cppreference.com/)
[![Level](https://img.shields.io/badge/Level-L2%20Computer%20Science-2ea44f?style=flat-square)]()
[![University](https://img.shields.io/badge/Institution-ESST-blue?style=flat-square)]()
[![Semester](https://img.shields.io/badge/Semester-3-orange?style=flat-square)]()

> Practical lab implementations (**TP**) and **Travaux dirigés (TD)** for the **Data Structures & Algorithms 3 (DSA3)** module at **École Supérieure des Sciences et Technologies (ESST)**, supervised by **Dr. B. Bessaa**. Solutions use **C**, **C++**, and USTHB-style algorithm pseudocode.

---

## Website

This repository includes a bilingual English/French [Astro Starlight website](site/) that presents
TD Series 0–4 and TP Labs 2–4 as individual exercise pages. Each page shows the exercise prompt;
worked solutions can be revealed on demand. The site also provides downloadable subject PDFs,
English/French navigation, and a searchable exercise index.

Algorithm and code solutions are imported from files in `TD Exercices/` and `TP Exercices/`.
Written analyses, such as the Series 1 complexity answers, are included on their exercise pages.

## Download PDFs

The source PDFs are stored in the folders below. Select a link to open or download the subject:

| Course | Subject | PDF |
| :--- | :--- | :--- |
| TD | Series 0 — Basics revision | [Download PDF](<TD Exercices/ASD-3-Serie-0/Series 0_revision-2027.pdf>) |
| TD | Series 1 — Algorithm Complexity | [Download PDF](<TD Exercices/Complexity/Series 1_Complexity-2027.pdf>) |
| TD | Series 2 — Linked Lists | [Download PDF](<TD Exercices/Linked Lists/Series 2 DynamicStructures-2027.pdf>) |
| TD | Series 3 — Stacks and Queues | [Download PDF](<TD Exercices/Stack And Queues Algorithm/Series 3 Stacks-and-Queues2027.pdf>) |
| TD | Series 4 — Recursion | [Download PDF](<TD Exercices/Recursion/Series 4 Recursion-2027.pdf>) |
| TP | Lab 2 — Linked Lists | [Download PDF](<TP Exercices/TP Lab 2/Lab-2.pdf>) |
| TP | Lab 3 — Stacks and Queues | [Download PDF](<TP Exercices/TP Lab 3/Lab-3.pdf>) |
| TP | Lab 4 — Recursion | [Download PDF](<TP Exercices/TP Lab 4/Lab-4.pdf>) |

The PDFs are also available from the website’s [English downloads page](site/src/content/docs/downloads.mdx)
and [French downloads page](site/src/content/docs/fr/downloads.mdx).

### Adding a series or lab to the website

1. Add an overview page and one page per exercise under `site/src/content/docs/td/` or
   `site/src/content/docs/tp/`.
2. Wrap each solution in `<Solution>...</Solution>` and show source files with
   `<SolutionFile file="path/from/repository/root" />`.
   On Series 1 pages, include the complexity analysis directly in the solution rather than adding
   a second disclosure button.
3. Add the sidebar group in `site/astro.config.mjs`, a homepage card in
   `site/src/content/docs/index.mdx`, and the subject PDF mapping in `site/scripts/copy-subjects.ts`.

See [`site/AGENTS.md`](site/AGENTS.md) for page templates and detailed website-maintenance guidance.

---

## Repository Structure

```text
ASD3-L2/
├── TD Exercices/
│   ├── ASD-3-Serie-0/
│   │   ├── Exo1.algo–Exo4.algo
│   │   └── Series 0_revision-2027.pdf
│   ├── Complexity/
│   │   ├── Exo6.algo–Exo10.algo   # Algorithm answers for exercises 6–10
│   │   └── Series 1_Complexity-2027.pdf
│   ├── Linked Lists/
│   │   ├── Exo1.algo–Exo6.algo
│   │   └── Series 2 DynamicStructures-2027.pdf
│   ├── Stack And Queues Algorithm/
│   │   ├── Exo1.algo–Exo9.algo
│   │   └── Series 3 Stacks-and-Queues2027.pdf
│   └── Recursion/
│       ├── Exo1.algo–Exo9.algo
│       └── Series 4 Recursion-2027.pdf
├── TP Exercices/
│   ├── TP Lab 2/                   # Linked-list C sources and Lab-2.pdf
│   ├── TP Lab 3/                   # Stack/queue C sources and Lab-3.pdf
│   └── TP Lab 4/                   # Recursion C/C++ sources and Lab-4.pdf
├── site/
│   ├── src/content/docs/td/        # English TD overviews and exercise pages
│   ├── src/content/docs/fr/td/     # French TD overviews and exercise pages
│   └── scripts/copy-subjects.ts    # Copies all subject PDFs for website downloads
└── README.md
```

---

## Practical Labs (`TP Exercices`)

### TP Lab 2 — Linked Lists
*Subject reference:* `TP Exercices/TP Lab 2/Lab-2.pdf`

**Website pages:** [English](site/src/content/docs/tp/lab-2/) · [Français](site/src/content/docs/fr/tp/lab-2/)

| File | Data Structure | Key Operations Implemented |
| :--- | :--- | :--- |
| **`main.c`** | Singly Linked List | LIFO & FIFO creation, display, delete by value, remove duplicates, prefix check |
| **`main2.c`** | Doubly Linked List | Creation, display, delete by value, right rotation, suffix check |
| **`main3.c`** | Circular Linked List | Iterative word transformation (`A -> BAC`, `B -> CAB`, `C -> empty`) with step-by-step display |

---

### TP Lab 3 — Stacks & Queues
*Subject reference:* `TP Exercices/TP Lab 3/Lab-3.pdf`

**Website pages:** [English](site/src/content/docs/tp/lab-3/) · [Français](site/src/content/docs/fr/tp/lab-3/)

| File | Description |
| :--- | :--- |
| **`Lab2-1.c` – `Lab2-3.c`** | Linked list prerequisite/reference implementations |
| **`Lab3-1.c`** | **Stacks:** Create, display, count occurrences, delete multiples of a value, reverse last `K` elements, prefix check |
| **`Lab3-2.c`** | **Queues:** Create, display, count occurrences, delete multiples of a value, reverse last `K` elements, prefix check |
| **`Lab3-3.c`** | **Queue Algorithm:** Reverses the first `K` elements of a queue |

---

### TP Lab 4 — Recursion
*Subject reference:* `TP Exercices/TP Lab 4/Lab-4.pdf`

**Website pages:** [English](site/src/content/docs/tp/lab-4/) · [Français](site/src/content/docs/fr/tp/lab-4/)

| File | Focus | Recursive Functions Implemented |
| :--- | :--- | :--- |
| **`Lab4-1.cpp`** | Integers | Display even digits of `n` (right to left), binary-to-decimal conversion, GCD, and LCM |
| **`Lab4-2.cpp`** | Linked Lists | Display elements of `L` in reverse order, sum of first `K` elements, sum of last `K` elements |
| **`Lab4-3.c`** | Stacks | `InsertBottom` (insert `V` at bottom of stack) and `ReverseStack` (using `InsertBottom`) |
| **`LibStackQueue.c`** | Helper Library | Shared stack and queue primitives used by `Lab4-3.c` (and Lab 3 files) |

---

## Travaux dirigés (`TD Exercices`)

### Series 0 — Reminders on Basics of Algorithms
*Subject reference:* `TD Exercices/ASD-3-Serie-0/Series 0_revision-2027.pdf`

**Website pages:** [English](site/src/content/docs/td/series-0/) · [Français](site/src/content/docs/fr/td/series-0/)

| File | Focus | Key Concepts & Operations |
| :--- | :--- | :--- |
| **`Exo1.algo`** | Numerical Methods | Iterative approximation of the cubic root of a real number $A \ge 0$ |
| **`Exo2.algo`** | 1D Arrays | Removing all null (`0`) values from an integer array |
| **`Exo3.algo`** | Pointers & Parameter Passing | Tracing list mutations with pass-by-value (`I/`) and pass-by-reference (`IO/`) parameters |
| **`Exo4.algo`** | Linked Lists & Strings | Detecting palindrome words, detaching nodes, and building a list in reverse order |

### Series 1 — Algorithms Complexity
*Subject reference:* `TD Exercices/Complexity/Series 1_Complexity-2027.pdf`

Ten exercises on Big-O properties and proofs, algorithm comparisons, loop iteration counts,
factorial sums, binary search, array algorithms, LCM, and digit sums. Algorithm solutions are in
`Exo6.algo`–`Exo10.algo`; the analysis exercises are answered on the website.

**File locations:** Algorithm answers are in `TD Exercices/Complexity/`. The exercise pages,
including written answers for exercises 1–5, are in
[`site/src/content/docs/td/complexity/`](site/src/content/docs/td/complexity/) and
[`site/src/content/docs/fr/td/complexity/`](site/src/content/docs/fr/td/complexity/).

### Series 2 — Linked Lists
*Subject reference:* `TD Exercices/Linked Lists/Series 2 DynamicStructures-2027.pdf`

Six exercises covering singly, doubly, and circular linked lists, including searching, suffix and
prefix checks, rotations, word transformations, and list operations.

**Solution files:** `TD Exercices/Linked Lists/Exo1.algo`–`Exo6.algo`

**Website pages:** [English](site/src/content/docs/td/linked-lists/) · [Français](site/src/content/docs/fr/td/linked-lists/)

### Series 3 — Stacks and Queues
*Subject reference:* `TD Exercices/Stack And Queues Algorithm/Series 3 Stacks-and-Queues2027.pdf`

Nine USTHB-style algorithm exercises covering stack and queue operations, balanced delimiters,
sequence checks, recursive processing, and sorting. The pseudocode sources are in `.algo` files.

**Solution files:** `TD Exercices/Stack And Queues Algorithm/Exo1.algo`–`Exo9.algo`

**Website pages:** [English](site/src/content/docs/td/stack-queues/) · [Français](site/src/content/docs/fr/td/stack-queues/)

### Series 4 — Recursion
*Subject reference:* `TD Exercices/Recursion/Series 4 Recursion-2027.pdf`

Nine recursive exercises on numbers, arrays, words, linked lists, queues, and stacks. The
pseudocode solutions are provided as individual `.algo` files.

**Solution files:** `TD Exercices/Recursion/Exo1.algo`–`Exo9.algo`

**Website pages:** [English](site/src/content/docs/td/recursion/) · [Français](site/src/content/docs/fr/td/recursion/)
