<div class="flex flex-col gap-[6rem] pb-[4rem] mt-[2rem]">

  <!-- HERO -->
  <section class="text-center max-w-[54rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      Zero Dead Components.<br/>Zero Dependencies.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
      In large SvelteKit and Vite applications, unused <code>.svelte</code> files silently accumulate behind barrel exports, refactored routes, and dead component cycles. <strong>suc</strong> (<code>svelte-unused-components</code>) is a production-grade static analyzer written in <strong>100% pure Go</strong> (<code>CGO_ENABLED=0</code>): it tokenizes Svelte, mdsvex, HTML, TypeScript, and JavaScript modules, resolves framework aliases, and runs symbol-aware reachability analysis in milliseconds.
    </p>
  </section>

  <!-- 1. FEATURE: PURE-GO LEXER & PARSER PIPELINE -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Pipeline Visual Card -->
    <div class="order-2 md:order-1 bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <span class="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono">Pure-Go Analysis Pipeline</span>
        </div>
        <span class="text-[0.7rem] uppercase tracking-wider text-orange-400 bg-orange-950/60 border border-orange-800/60 px-2 py-0.5 rounded font-mono font-semibold">
          CGO_ENABLED=0
        </span>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded">01</span>
            <span class="text-xs font-semibold text-zinc-200">Config &amp; Alias Discovery</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">JSONC + JS Configs</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Auto-detects project root within <code class="text-zinc-300">.git</code> bounds and loads <code class="text-zinc-300">svelte.config.*</code>, <code class="text-zinc-300">vite.config.*</code>, <code class="text-zinc-300">tsconfig</code> extends chains, and <code class="text-zinc-300">package.json</code> subpath <code class="text-zinc-300">#imports</code>.
        </p>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded">02</span>
            <span class="text-xs font-semibold text-zinc-200">Multi-Script &amp; JS/TS Lexer</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">GOMAXPROCS Pool</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Extracts <code class="text-zinc-300">&lt;script module&gt;</code>, Svelte 5 <code class="text-zinc-300">generics</code>, <code class="text-zinc-300">.svelte.ts</code> runes, <code class="text-zinc-300">.svx</code>, and <code class="text-zinc-300">index.html</code> while ignoring comments, template literals, and regexes.
        </p>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">03</span>
            <span class="text-xs font-semibold text-zinc-200">Symbol-Aware Reachability BFS</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">Barrel &amp; Cycle Safe</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Starts from SvelteKit routes, hooks, Vite inputs, or package exports; tracks individual symbols through pure barrel files and flags dead cycles.
        </p>
      </div>

      <div class="flex items-center justify-between bg-zinc-900/40 border border-zinc-800/60 rounded-xl px-3.5 py-2 text-xs text-zinc-400">
        <span>Benchmark (Apple M1, 500 components):</span>
        <span class="font-mono text-emerald-400 font-semibold">~9.65 ms / run</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Real Lexical Parsing,<br/>Zero Regex Fragility
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Naive dead-code scripts rely on basename substring searches (<code class="text-zinc-700 dark:text-zinc-300">Button.svelte</code> matching <code class="text-zinc-700 dark:text-zinc-300">UsedButton.svelte</code>, commented imports, or colliding file names across folders) and miss TypeScript loaders or barrel re-exports.
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        <strong>suc</strong> implements a dedicated pure-Go lexer and parser without spinning up Node.js or external CGO toolchains. Every file is tokenized accurately across comments, nested template strings, regex literals, dynamic <code class="text-zinc-700 dark:text-zinc-300">import()</code> expressions, and Vite <code class="text-zinc-700 dark:text-zinc-300">import.meta.glob</code> patterns.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Svelte 5 &amp; SvelteKit Native:</strong> Handles multiple <code class="text-zinc-700 dark:text-zinc-300">&lt;script&gt;</code> blocks, <code class="text-zinc-700 dark:text-zinc-300">generics="T extends ..."</code> attributes, <code class="text-zinc-700 dark:text-zinc-300">.svelte.ts</code> rune modules, and <code class="text-zinc-700 dark:text-zinc-300">+page@layout.svelte</code> routes.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Subdirectory Scoping:</strong> Running <code class="text-zinc-700 dark:text-zinc-300">suc ./src/lib/legacy</code> still builds the full repository graph so imports from <code class="text-zinc-700 dark:text-zinc-300">src/routes</code> are never lost.
        </li>
      </ul>
    </div>
  </section>

  <!-- 2. FEATURE: SYMBOL-AWARE BARRELS & REACHABILITY GRAPH -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Text Left -->
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Symbol-Aware Barrels<br/>&amp; Dead Cycle Detection
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        UI libraries such as <code>shadcn-svelte</code> re-export dozens of components from barrel files (<code>index.ts</code>). If a page imports only <code>{'{'} Button {'}'}</code> from the barrel, every unimported sibling re-exported alongside it would look "used" to a file-level scanner.
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        <strong>suc</strong> tracks re-exported symbol bindings per barrel and traverses the graph only from true application entry points—catching both partially unused barrels and mutually importing dead cycles (<code class="text-zinc-700 dark:text-zinc-300">A &harr; B</code>).
      </p>
      <ul class="flex flex-col gap-[1.2rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Actionable Reason Classification:</strong> Every report specifies whether a component is <code>unreferenced</code>, <code>unreachable</code>, <code>only_in_barrels</code>, or <code>only_in_tests</code>.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Validated on Production Codebases:</strong> Tested directly against Diem (472 source files, 295 components, Node <code>#lib/*</code> imports), accurately isolating the 4 genuinely unused sub-components in 63 ms.
        </li>
      </ul>
    </div>

    <!-- Visual Graph Card -->
    <div class="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <span class="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono">Reachability Graph</span>
        <div class="flex gap-1.5 text-[0.65rem] font-mono">
          <span class="px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">Reachable</span>
          <span class="px-1.5 py-0.5 rounded bg-red-950/60 border border-red-800/60 text-red-400">Pruned</span>
        </div>
      </div>

      <div class="relative bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4 h-64 overflow-hidden flex items-center justify-center">
        <svg class="absolute inset-0 w-full h-full pointer-events-none">
          <line x1="110" y1="45" x2="220" y2="95" stroke="#38bdf8" stroke-width="1.8" />
          <line x1="220" y1="95" x2="340" y2="50" stroke="#4ade80" stroke-width="2" />
          <line x1="220" y1="95" x2="340" y2="145" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,4" />
          <line x1="85" y1="195" x2="205" y2="195" stroke="#f87171" stroke-width="1.5" stroke-dasharray="3,3" />
        </svg>

        <div class="absolute left-5 top-5 bg-zinc-800 border border-cyan-500/50 rounded-lg px-2.5 py-1.5 text-xs shadow-lg">
          <div class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span class="font-mono font-semibold text-zinc-100">+page.svelte</span>
          </div>
          <span class="text-[0.6rem] text-cyan-300 font-mono">entry • import {'{'} Button {'}'}</span>
        </div>

        <div class="absolute left-36 top-20 bg-zinc-800 border border-zinc-600 rounded-lg px-2.5 py-1.5 text-xs shadow-lg">
          <div class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
            <span class="font-mono font-semibold text-zinc-100">ui/index.ts</span>
          </div>
          <span class="text-[0.6rem] text-zinc-400 font-mono">pure barrel</span>
        </div>

        <div class="absolute right-5 top-5 bg-zinc-800 border border-emerald-500/50 rounded-lg px-2.5 py-1.5 text-xs shadow-lg">
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span class="font-mono font-bold text-white">Button.svelte</span>
          </div>
          <span class="text-[0.6rem] text-emerald-300 font-mono">symbol reached</span>
        </div>

        <div class="absolute right-5 top-28 bg-zinc-900 border border-amber-500/50 rounded-lg px-2.5 py-1.5 text-xs opacity-90">
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-amber-400"></span>
            <span class="font-mono font-semibold text-amber-200">ScrollArea.svelte</span>
          </div>
          <span class="text-[0.6rem] text-amber-400 font-mono">only_in_barrels</span>
        </div>

        <div class="absolute left-5 bottom-4 bg-zinc-900 border border-red-500/50 rounded-lg px-2.5 py-1.5 text-xs opacity-90">
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-red-400"></span>
            <span class="font-mono font-semibold text-red-200">CycleA &harr; CycleB</span>
          </div>
          <span class="text-[0.6rem] text-red-400 font-mono">unreachable cycle</span>
        </div>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3 flex justify-between items-center text-xs">
        <span class="text-zinc-400">Fallback mode without entry points:</span>
        <span class="text-cyan-400 font-mono font-medium">--mode=unreferenced -r</span>
      </div>
    </div>
  </section>

  <!-- 3. FEATURE: CI/CD WORKFLOW & TERMINAL OUTPUT -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Terminal Preview Card -->
    <div class="order-2 md:order-1 bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white font-mono">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-500/80"></span>
          <span class="w-3 h-3 rounded-full bg-green-500/80"></span>
        </div>
        <span class="text-xs text-zinc-400">suc — zsh</span>
      </div>

      <div class="space-y-2 text-xs leading-relaxed">
        <p class="text-zinc-400">
          <span class="text-emerald-400">&dollar;</span> suc --fail-on-unused ~/Developing/timetrack
        </p>
        <p class="text-red-400 font-semibold">
          Found 4 unused Svelte component(s) (295 components scanned across 472 files in 63ms):
        </p>
        <div class="mt-2 pt-2 border-t border-zinc-800 space-y-1.5 text-[0.72rem]">
          <p class="text-zinc-200">
            src/lib/components/ui/calendar/calendar-heading.svelte
            <span class="text-amber-400 block pl-3">(only re-exported by unused barrel: .../calendar/index.ts)</span>
          </p>
          <p class="text-zinc-200">
            src/lib/components/ui/scroll-area/scroll-area-scrollbar.svelte
            <span class="text-zinc-400 block pl-3">(only imported by unused files: .../scroll-area.svelte)</span>
          </p>
        </div>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3 flex items-center justify-between text-xs">
        <span class="text-zinc-400">Formats: <code class="text-zinc-200">text | plain | json</code></span>
        <span class="text-emerald-400 font-bold">Exit 0 / 1 / 2</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Built for CI/CD<br/>&amp; Everyday Workflows
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Designed as a drop-in quality gate: run locally with colorized diagnostics (<code class="text-zinc-700 dark:text-zinc-300">-v</code> prints discovered configs, aliases, and entry points to <code>stderr</code>) or wire it into GitHub Actions with <code class="text-zinc-700 dark:text-zinc-300">--fail-on-unused</code> and structured JSON output.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Ignore Rules &amp; Respectful Defaults:</strong> Automatically honors <code>.gitignore</code>, <code>.sucignore</code>, custom <code>-i</code> files, and repeatable <code>--ignore</code> / <code>--entry</code> globs.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Test &amp; Story Isolation:</strong> Components imported solely by <code>*.test.*</code>, <code>*.spec.*</code>, or <code>*.stories.svelte</code> are flagged by default (and opt-in via <code>--include-tests</code> / <code>--include-stories</code>).
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Published on npm &amp; GitHub Releases:</strong> Available immediately via <code class="text-zinc-700 dark:text-zinc-300">npx svelte-unused-components</code> or <code class="text-zinc-700 dark:text-zinc-300">bunx svelte-unused-components</code> (with SHA256-verified binary caching) as well as <code class="text-zinc-700 dark:text-zinc-300">go install</code>.
        </li>
      </ul>
    </div>
  </section>

  <!-- 4. UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Under the Hood</h3>
    <p class="text-[1.2rem] text-gray-500 dark:text-gray-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-[4rem]">
      Clean Go package boundaries under <code>internal/</code>, verified with the Go race detector and standard benchmarks.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-cyan-500">
          internal/parser &amp; config
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          State-machine JS/TS lexer (disambiguating regex literals from division and nested <code>${'{'}...{'}'}</code> templates), Svelte/mdsvex scanner, JSONC comment stripper, and config object extractor.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-orange-500">
          internal/resolver
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          In-memory resolution across <code>$lib</code>, <code>tsconfig</code> paths, Vite/SvelteKit aliases, Node <code>#imports</code>, TypeScript <code>.js</code>&rarr;<code>.ts</code> / <code>.svelte.js</code>&rarr;<code>.svelte.ts</code> remapping, and <code>import.meta.glob</code>.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-emerald-500">
          internal/graph &amp; analyzer
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Bounded lock-free worker pool (<code>atomic.Int64</code> over <code>GOMAXPROCS</code>), deterministic sorted output, and symbol-level BFS reachability traversal.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-purple-500">
          Race-Tested &amp; Benchmarked
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Full unit and end-to-end SvelteKit/Vite/library fixture test suite passing under <code>go test -race</code>, achieving <strong>2.39 ms</strong> on 100 components and <strong>9.65 ms</strong> on 500 components.
        </p>
      </div>
    </div>
  </section>

</div>
