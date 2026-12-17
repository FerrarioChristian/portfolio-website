import type { Localized } from '$lib/i18n/locale.svelte';

export interface Project {
  slug: string;
  title: string;
  imageLight: string;
  imageDark: string;
  github: string;
  demo: string;
  technologies: string[];
  description: Localized<string>;
  isFeatured: boolean;
  isMinor?: boolean;
  report?: string;
  docs?: string;
  category?: string;
  highlight?: Localized<string> | string;
  icon?: string;
}

export const projects: Project[] = [
  {
    slug: 'omnideps',
    title: 'Omnideps',
    icon: 'account_tree',
    imageLight: '/assets/projects/omnideps/cover.jpg',
    imageDark: '/assets/projects/omnideps/cover.jpg',
    github: 'https://github.com/FerrarioChristian/omnideps',
    demo: 'https://omnideps.ferraa.it',
    technologies: ['Rust', 'Tree-sitter', 'Rayon', 'Axum', 'Cytoscape.js', 'SvelteKit', 'Tailwind CSS'],
    description: {
      it: 'Analizzatore architetturale poliglotta ad altissime prestazioni scritto in Rust. Parsing CST multi-thread con Tree-sitter, risoluzione dei simboli cross-file e sintesi di grafi di dipendenza interattivi tramite motore web Cytoscape integrato.',
      en: 'A high-performance polyglot architectural dependency analyzer written in Rust. Multi-threaded CST parsing with Tree-sitter, cross-file symbol resolution, and dependency graph synthesis with an embedded Cytoscape web engine.'
    },
    isFeatured: true,
    category: 'Compilers & Systems',
    highlight: {
      it: 'Analisi Poliglotta & Grafo Unificato in Rust',
      en: 'Polyglot AST Analysis & Unified Graph in Rust'
    },
    report: '/theses/thesis-magistrale.pdf'
  },
  {
    slug: 'diem',
    title: 'Diem',
    icon: 'timer',
    imageLight: '/assets/projects/diem/cover.jpg',
    imageDark: '/assets/projects/diem/cover.jpg',
    github: 'https://github.com/FerrarioChristian/timetrack',
    demo: 'https://diem.ferraa.it',
    docs: 'https://docs.diem.ferraa.it',
    technologies: ['SvelteKit 5', 'TypeScript', 'Bun', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS v4', 'shadcn-svelte', 'MCP'],
    description: {
      it: 'Workspace personale di produttività e time tracking multi-utente (evoluzione e rebrand di TimeTrack), riscritto da zero in TypeScript e SvelteKit 5 (Runes). Unisce centro di comando Today, pianificatore serale con reflow e task paralleli, routine cicliche con heatmap, localizzazione in 5 lingue, server MCP per agenti AI e sito di documentazione dedicato.',
      en: 'Self-hosted, multi-user personal productivity and time-tracking workspace (rebranded evolution of TimeTrack), rewritten from scratch in TypeScript and SvelteKit 5 (Runes). Unifies a real-time Today command center, overnight-aware planner with day reflow and parallel tasks, cyclic routines with heatmaps, 5-language localization, a built-in MCP server, and a dedicated docs site.'
    },
    isFeatured: true,
    category: 'Full-Stack Web',
    highlight: {
      it: 'Personal Daily OS in SvelteKit 5, TypeScript & MCP',
      en: 'Personal Daily OS in SvelteKit 5, TypeScript & MCP'
    }
  },
  {
    slug: 'sportrack',
    title: 'Sportrack',
    icon: 'fitness_center',
    imageLight: '/assets/projects/sportrack/cover.jpg',
    imageDark: '/assets/projects/sportrack/cover.jpg',
    github: 'https://github.com/FerrarioChristian/sportrack',
    demo: '',
    technologies: ['Java', 'Android', 'Room SQLite', 'Material Design 3', 'Retrofit', 'Gemini AI'],
    description: {
      it: 'Applicazione Android per il tracciamento e la gestione delle sessioni sportive con database locale e raccomandazioni nutrizionali tramite Gemini AI.',
      en: 'Android application for sports tracking and management with local database and Gemini AI diet recommendations.'
    },
    isFeatured: true,
    category: 'Mobile & AI',
    highlight: {
      it: 'Fitness su Android & Gemini AI',
      en: 'Android Fitness & Gemini AI'
    },
    report: '/reports/sportrack.pdf'
  },
  {
    slug: 'jpeg-converter',
    title: 'DCT Image Compressor',
    icon: 'compress',
    imageLight: '/assets/projects/jpeg-converter/cover.jpg',
    imageDark: '/assets/projects/jpeg-converter/cover.jpg',
    github: 'https://github.com/FerrarioChristian/jpeg-converter',
    demo: '',
    technologies: ['Python', 'NumPy', 'SciPy', 'CustomTkinter', 'Image Processing'],
    description: {
      it: 'Case study scientifico per la simulazione della compressione JPEG tramite 2D DCT da zero. Stima entropica di Huffman, metriche PSNR/MSE in tempo reale e moderna GUI Dark-Mode.',
      en: 'A scientific case study simulating JPEG compression via 2D DCT from scratch. Features Huffman entropy estimation, real-time PSNR/MSE metrics, and a modern Dark-Mode GUI.'
    },
    isFeatured: true,
    category: 'Scientific Computing',
    highlight: {
      it: 'Compressione 2D DCT & Analisi da Zero',
      en: '2D DCT Compression & Analysis from Scratch'
    },
    report: '/reports/jpeg-converter.pdf'
  },
  {
    slug: 'assettocorsa-rpm-led',
    title: 'Assetto Corsa RPM LEDs',
    icon: 'speed',
    imageLight: '/assets/projects/assetto-corsa/cover.jpg',
    imageDark: '/assets/projects/assetto-corsa/cover.jpg',
    github: 'https://github.com/FerrarioChristian/AssettoCorsaRPM-LED',
    demo: '',
    technologies: ['Rust', 'ESP32', 'WLED', 'UDP / HTTP', 'egui', 'mDNS', 'Shared Memory'],
    description: {
      it: 'Applicazione Rust (CLI + GUI nativa in egui) che legge in tempo reale la Shared Memory di Assetto Corsa, rileva automaticamente il limitatore di ogni auto e pilota strisce LED ESP32/WLED via UDP con barre progressive F1/GT3, isteresi anti-sfarfallio e auto-discovery mDNS.',
      en: 'Modular Rust application (CLI + native egui GUI) that reads Assetto Corsa Windows Shared Memory in real time, auto-detects each car’s rev limiter, and drives ESP32/WLED LED strips over UDP with F1/GT3 progressive bars, anti-flicker hysteresis, and mDNS auto-discovery.'
    },
    isFeatured: true,
    category: 'Systems & Embedded',
    highlight: {
      it: 'Telemetria Rust, GUI Nativa & WLED ESP32',
      en: 'Real-Time Rust Telemetry, Native GUI & ESP32 WLED'
    }
  },
  {
    slug: 'svelte-unused-components',
    title: 'Svelte Unused Components (suc)',
    icon: 'terminal',
    imageLight: '/assets/projects/svelte-unused-components/cover-light.jpg',
    imageDark: '/assets/projects/svelte-unused-components/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/svelte-unused-components',
    demo: '',
    technologies: ['Go', 'Pure-Go Lexer/Parser', 'Reachability Graph', 'SvelteKit / Vite', 'CLI'],
    description: {
      it: 'Analizzatore statico pure-Go a zero dipendenze esterne per rilevare componenti .svelte morti o irraggiungibili in codebase Svelte 3/4/5, SvelteKit e Vite, tramite lexer JS/TS dedicato e grafo delle dipendenze symbol-aware.',
      en: 'Zero-dependency, pure-Go static analyzer that detects dead or unreachable .svelte components across Svelte 3/4/5, SvelteKit, and Vite codebases using a custom JS/TS lexer/parser and a symbol-aware reachability graph.'
    },
    isFeatured: true,
    isMinor: false,
    category: 'Developer Tooling',
    highlight: {
      it: 'Lexer Pure-Go & Reachability Graph per SvelteKit',
      en: 'Pure-Go Lexer & Reachability Graph for SvelteKit'
    }
  },
  {
    slug: 'snake',
    title: 'Snakey',
    icon: 'sports_esports',
    imageLight: '/assets/projects/snakey/cover-light.jpg',
    imageDark: '/assets/projects/snakey/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/snakey2-with-pipeline',
    demo: 'https://snakey.ferraa.it',
    technologies: ['Node.js', 'Socket.io', 'React', 'Docker', 'Nginx', 'GitHub Actions', 'Vitest'],
    description: {
      it: 'Piattaforma multiplayer 1v1 in tempo reale con architettura server-authoritative, matchmaking a stanze, spettatori e pipeline CI/CD automatizzata per il deployment.',
      en: 'Real-time 1v1 multiplayer platform featuring server-authoritative state, room matchmaking, spectator mode, and automated CI/CD pipeline for the deployment.'
    },
    isFeatured: true,
    isMinor: false,
    category: 'Developer Tooling',
    highlight: {
      it: 'Lexer Pure-Go & Reachability Graph per SvelteKit',
      en: 'Pure-Go Lexer & Reachability Graph for SvelteKit'
    }
  },
  {
    slug: 'iot-lab-course',
    title: 'Smart Museum Case',
    icon: 'sensors',
    imageLight: '/assets/projects/smart-museum-case/cover.jpg',
    imageDark: '/assets/projects/smart-museum-case/cover.jpg',
    github: 'https://github.com/FerrarioChristian/IoT-lab-course',
    demo: '',
    technologies: ['C++', 'ESP8266', 'MQTT', 'InfluxDB', 'WoT', 'Telegram API'],
    description: {
      it: 'Sistema IoT decentralizzato e a basso consumo energetico per il monitoraggio ambientale e la sicurezza fisica in contesti museali.',
      en: 'A decentralized, low-power IoT system for museum environmental monitoring and physical security.'
    },
    isFeatured: true,
    report: '/reports/smart-museum-case.pdf',
    category: 'IoT & Embedded',
    highlight: {
      it: 'IoT Decentralizzato & Sicurezza Museale',
      en: 'Decentralized Museum IoT & Security'
    }
  },
  {
    slug: 'machine-learning',
    title: 'Machine Learning Models Evaluation',
    icon: 'psychology',
    imageLight: '/assets/projects/machine-learning/cover-light.jpg',
    imageDark: '/assets/projects/machine-learning/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/machine-learning',
    demo: '',
    technologies: ['Python', 'scikit-learn', 'Pandas', 'MLP Neural Networks', 'Decision Trees', 'Matplotlib'],
    description: {
      it: 'Studio scientifico e benchmark comparativo tra Alberi Decisionali (White-Box) e Reti Neurali MLP su due problemi reali: rischio di default creditizio e performance accademica studentesca.',
      en: 'Scientific benchmark and comparative evaluation of Decision Trees (White-Box) vs MLP Neural Networks across credit card default risk and student academic performance classification.'
    },
    isFeatured: false,
    report: '/reports/machine-learning.pdf',
    category: 'Data Science & ML',
    highlight: {
      it: 'Benchmark Comparativo & Fairness Audit',
      en: 'Comparative Benchmark & Fairness Audit'
    }
  },

  {
    slug: 'snake',
    title: 'Snakey',
    icon: 'sports_esports',
    imageLight: '/assets/projects/snakey/cover-light.jpg',
    imageDark: '/assets/projects/snakey/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/snakey2-with-pipeline',
    demo: 'https://snakey.ferraa.it',
    technologies: ['Node.js', 'Socket.io', 'React', 'Docker', 'Nginx', 'GitHub Actions', 'Vitest'],
    description: {
      it: 'Piattaforma multiplayer 1v1 in tempo reale con architettura server-authoritative, matchmaking a stanze, spettatori e pipeline CI/CD automatizzata per il deployment.',
      en: 'Real-time 1v1 multiplayer platform featuring server-authoritative state, room matchmaking, spectator mode, and automated CI/CD pipeline for the deployment.'
    },
    isFeatured: false,
    category: 'Full-Stack & DevOps',
    highlight: {
      it: 'Multiplayer Real-Time & Pipeline CI/CD',
      en: 'Real-Time Multiplayer & CI/CD Pipeline'
    }
  },
  {
    slug: 'sudoku-solver',
    title: 'Sudoku Solver',
    icon: 'grid_on',
    imageLight: '/assets/projects/sudoku-solver/cover-light.jpg',
    imageDark: '/assets/projects/sudoku-solver/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/sudoku-solver',
    demo: '',
    technologies: ['C++', 'Qt Framework', 'OOP', 'Backtracking DFS'],
    description: {
      it: 'Applicazione GUI in C++/Qt per la risoluzione di Sudoku. Algoritmo di Backtracking DFS visualizzato e animato in tempo reale.',
      en: 'A C++/Qt GUI application that solves Sudoku puzzles. Demonstrates algorithmic problem-solving with real-time visual Backtracking.'
    },
    isFeatured: false,
    category: 'Algorithms & GUI'
  },
  {
    slug: 'timetrack-v0',
    title: 'TimeTrack v0',
    icon: 'schedule',
    imageLight: '/assets/projects/timetrack/cover.jpg',
    imageDark: '/assets/projects/timetrack/cover.jpg',
    github: 'https://github.com/FerrarioChristian/timetrack-v0',
    demo: 'https://timetrack-java.ferraa.it',
    technologies: ['Java', 'Spring Boot', 'Thymeleaf', 'Chart.js'],
    description: {
      it: 'Versione legacy (v0) in Java/Spring Boot. Progetto non più mantenuto, sostituito da Diem — una nuova versione riscritta da zero in TypeScript e SvelteKit 5.',
      en: 'Legacy (v0) version built with Java/Spring Boot. No longer maintained and superseded by Diem — a brand-new, ground-up rewrite in TypeScript and SvelteKit 5.'
    },
    isFeatured: false,
    isMinor: false,
    category: 'Full-Stack Web (Legacy)',
    highlight: {
      it: 'Versione Legacy Java/Spring Boot (Sostituita da Diem)',
      en: 'Legacy Java/Spring Boot Version (Superseded by Diem)'
    }
  },
  {
    slug: 'iterative-linear-solver',
    title: 'Sparse Iterative Solvers',
    icon: 'functions',
    imageLight: '/assets/projects/iterative-linear-solver/cover-light.jpg',
    imageDark: '/assets/projects/iterative-linear-solver/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/iterative-linear-solver',
    demo: '',
    technologies: ['Python', 'SciPy', 'NumPy', 'Matplotlib', 'Scientific Computing'],
    description: {
      it: 'Libreria Python per la risoluzione di sistemi lineari sparsi su larga scala tramite metodi iterativi (Jacobi, Gauss-Seidel, Gradiente Coniugato).',
      en: 'Python library for solving large-scale sparse linear systems using iterative methods (Jacobi, Gauss-Seidel, Conjugate Gradient).'
    },
    isFeatured: false,
    category: 'Scientific Computing',
    highlight: {
      it: 'Metodi Iterativi su Matrici Sparse',
      en: 'Sparse Matrix Iterative Solvers'
    },
    report: '/reports/iterative-linear-solver.pdf'
  },
  {
    slug: 'large-scale',
    title: 'E-Commerce Data Warehouse',
    icon: 'database',
    imageLight: '/assets/projects/large-scale/cover-light.jpg',
    imageDark: '/assets/projects/large-scale/cover-dark.jpg',
    github: 'https://github.com/FerrarioChristian/large-scale',
    demo: '',
    report: '/reports/large-scale.pdf',
    technologies: ['DuckDB', 'dbt', 'SQL', 'PostgreSQL', 'ELT', 'Tableau'],
    description: {
      it: 'Pipeline ELT end-to-end e Data Warehouse (Star Schema) progettato con DuckDB e dbt per analizzare vendite e-commerce multi-canale.',
      en: 'End-to-end ELT pipeline and Data Warehouse (Star Schema) built to analyze multi-channel e-commerce sales.'
    },
    isMinor: false,
    isFeatured: false,
    category: 'Data Engineering'
  },

  {
    slug: 'prolog-json-parser',
    title: 'Prolog JSON Parser',
    imageLight: '/assets/project-wip.jpg',
    imageDark: '/assets/project-wip-dark.jpg',
    github: 'https://github.com/FerrarioChristian/prolog-json-parser',
    demo: '',
    technologies: ['Prolog'],
    description: {
      it: 'Parser e serializzatore JSON custom in SWI-Prolog. Applicazione pratica di programmazione logica, unificazione di termini e risoluzione ricorsiva.',
      en: 'A custom JSON parser and serializer written in SWI-Prolog. Demonstrates the application of logic programming, term unification, and recursive resolution for data parsing.'
    },
    isFeatured: false,
    isMinor: true
  },
  {
    slug: 'lisp-json-parser',
    title: 'Lisp JSON Parser',
    imageLight: '/assets/project-wip.jpg',
    imageDark: '/assets/project-wip-dark.jpg',
    github: 'https://github.com/FerrarioChristian/lisp-json-parser',
    demo: '',
    technologies: ['Common Lisp'],
    description: {
      it: 'Parser e serializzatore JSON ricorsivo a discesa privo di dipendenze esterne, sviluppato interamente in Common Lisp con principi funzionali.',
      en: 'Custom, dependency-free JSON parser and serializer written entirely in Common Lisp. Demonstrates recursive descent parsing and functional programming fundamentals.'
    },
    isFeatured: false,
    isMinor: true
  },
  {
    slug: 'cpp-binarysearchtree',
    title: 'C++ Binary Search Tree',
    imageLight: '/assets/project-wip.jpg',
    imageDark: '/assets/project-wip-dark.jpg',
    github: 'https://github.com/FerrarioChristian/cpp-binarysearchtree',
    demo: '',
    technologies: ['C++'],
    description: {
      it: 'Implementazione di un albero binario di ricerca generico a template in C++. Iteratori custom, funtori di confronto e robusta gestione manuale della memoria.',
      en: 'A generic, template-based Binary Search Tree implementation in C++. Features custom iterators, functor-based comparisons, and robust manual memory management.'
    },
    isFeatured: false,
    isMinor: true
  },
  {
    slug: 'cpp-sparsematrix',
    title: 'C++ Sparse Matrix',
    imageLight: '/assets/project-wip.jpg',
    imageDark: '/assets/project-wip-dark.jpg',
    github: 'https://github.com/FerrarioChristian/cpp-sparsematrix',
    demo: '',
    technologies: ['C++'],
    description: {
      it: 'Contenitore 2D generico a template per matrici sparse in C++. Gestione dinamica della memoria per valori non-default, iteratori forward custom e funtori di uguaglianza.',
      en: 'A generic, template-based 2D Sparse Matrix container in C++. Features dynamic memory management for non-default entries, custom forward iterators, and equality functors.'
    },
    isFeatured: false,
    isMinor: true
  },

  {
    slug: 'java-multiplayer-snake',
    title: 'Java Multiplayer Snake',
    imageLight: '/assets/project-wip.jpg',
    imageDark: '/assets/project-wip-dark.jpg',
    github: 'https://github.com/FerrarioChristian/java-multiplayer-snake',
    demo: '',
    technologies: ['Java', 'Swing', 'JavaFX'],
    description: {
      it: 'Classico gioco Snake 2D con modalità multiplayer locale. Sviluppato in Java sfruttando Swing, AWT e JavaFX.',
      en: 'Classic 2D Snake game with local multiplayer mode. Developed in Java using Swing, AWT, and JavaFX.'
    },
    isFeatured: false,
    isMinor: true
  },
  {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    imageLight: '/assets/project-wip.jpg',
    imageDark: '/assets/project-wip-dark.jpg',
    github: 'https://github.com/FerrarioChristian/portfolio-website',
    demo: 'https://www.ferraa.it',
    technologies: ['SvelteKit', 'TailwindCSS'],
    description: {
      it: 'Sito portfolio personale sviluppato con SvelteKit 5 e Svelte Runes, Tailwind CSS v4, dark mode nativa e design reattivo con scroll snapping.',
      en: 'Personal portfolio website featuring dark mode, scroll snapping, and responsive design.'
    },
    isFeatured: false,
    isMinor: true
  }
];
