<div class="flex flex-col gap-[6rem] pb-[4rem] mt-[2rem]">

  <!-- HERO -->
  <section class="text-center max-w-[54rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      Zero Componenti Morti.<br/>Zero Dipendenze.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
      Nelle applicazioni SvelteKit e Vite che crescono nel tempo, file <code>.svelte</code> inutilizzati si accumulano silenziosamente dietro barrel export, rotte rifattorizzate e cicli morti. <strong>suc</strong> (<code>svelte-unused-components</code>) è un analizzatore statico per la produzione scritto in <strong>100% pure Go</strong> (<code>CGO_ENABLED=0</code>): tokenizza moduli Svelte, mdsvex, HTML, TypeScript e JavaScript, risolve alias del framework ed esegue analisi di raggiungibilità symbol-aware in pochi millisecondi.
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
          <span class="text-[0.65rem] text-zinc-400 font-mono">JSONC + Config JS</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Individua la root entro il confine <code class="text-zinc-300">.git</code> e carica <code class="text-zinc-300">svelte.config.*</code>, <code class="text-zinc-300">vite.config.*</code>, catene <code class="text-zinc-300">extends</code> di <code class="text-zinc-300">tsconfig</code> e subpath <code class="text-zinc-300">#imports</code> di <code class="text-zinc-300">package.json</code>.
        </p>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded">02</span>
            <span class="text-xs font-semibold text-zinc-200">Lexer Multi-Script &amp; JS/TS</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">Worker Pool GOMAXPROCS</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Estrae <code class="text-zinc-300">&lt;script module&gt;</code>, attributi <code class="text-zinc-300">generics</code> di Svelte 5, moduli <code class="text-zinc-300">.svelte.ts</code>, <code class="text-zinc-300">.svx</code> e <code class="text-zinc-300">index.html</code> ignorando commenti, stringhe e regex.
        </p>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">03</span>
            <span class="text-xs font-semibold text-zinc-200">Reachability BFS Symbol-Aware</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">Barrel &amp; Cycle Safe</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Parte da rotte SvelteKit, hook, input Vite o export di libreria; propaga i singoli simboli nei barrel puri e smaschera i cicli morti.
        </p>
      </div>

      <div class="flex items-center justify-between bg-zinc-900/40 border border-zinc-800/60 rounded-xl px-3.5 py-2 text-xs text-zinc-400">
        <span>Benchmark (Apple M1, 500 componenti):</span>
        <span class="font-mono text-emerald-400 font-semibold">~9,65 ms / esecuzione</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Parsing Lessicale Reale,<br/>Addio Regex Fragili
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Gli script ingenui basati su sottostringhe del basename soffrono di falsi negativi (<code class="text-zinc-700 dark:text-zinc-300">Button.svelte</code> che fa match dentro <code class="text-zinc-700 dark:text-zinc-300">UsedButton.svelte</code>, import commentati o collisioni tra cartelle) e si perdono i componenti caricati da file TypeScript o barrel.
      </p>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        <strong>suc</strong> implementa un lexer e un parser dedicati in pure Go senza dipendere da Node.js o binding CGO. Tokenizza con precisione commenti, template literal annidati, regex literal, <code class="text-zinc-700 dark:text-zinc-300">import()</code> dinamici e pattern <code class="text-zinc-700 dark:text-zinc-300">import.meta.glob</code> di Vite.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Nativo per Svelte 5 &amp; SvelteKit:</strong> Gestisce più blocchi <code class="text-zinc-700 dark:text-zinc-300">&lt;script&gt;</code>, attributi <code class="text-zinc-700 dark:text-zinc-300">generics="T extends ..."</code>, moduli rune <code class="text-zinc-700 dark:text-zinc-300">.svelte.ts</code> e rotte <code class="text-zinc-700 dark:text-zinc-300">+page@layout.svelte</code>.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Scoping su Sottocartelle:</strong> Eseguendo <code class="text-zinc-700 dark:text-zinc-300">suc ./src/lib/legacy</code> costruisce comunque il grafo dell'intero repository per non perdere gli import provenienti da <code class="text-zinc-700 dark:text-zinc-300">src/routes</code>.
        </li>
      </ul>
    </div>
  </section>

  <!-- 2. FEATURE: SYMBOL-AWARE BARRELS & REACHABILITY GRAPH -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Text Left -->
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Barrel Symbol-Aware<br/>&amp; Rilevamento Cicli Morti
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Librerie UI come <code>shadcn-svelte</code> riesportano decine di componenti da file barrel (<code>index.ts</code>). Se una pagina importa soltanto <code>{'{'} Button {'}'}</code> dal barrel, un analizzatore a livello di file considererebbe usati anche tutti gli altri componenti riesportati nello stesso <code>index.ts</code>.
      </p>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        <strong>suc</strong> traccia i singoli simboli riesportati attraverso i barrel puri e avvia la visita solo dai veri entry point applicativi, smascherando sia export inutilizzati nei barrel sia cicli morti isolati (<code class="text-zinc-700 dark:text-zinc-300">A &harr; B</code>).
      </p>
      <ul class="flex flex-col gap-[1.2rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Classificazione Chiara del Motivo:</strong> Ogni risultato indica se il componente è <code>unreferenced</code>, <code>unreachable</code>, <code>only_in_barrels</code> o <code>only_in_tests</code>.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Validato su Codebase Reali:</strong> Testato su Diem (472 file sorgenti, 295 componenti, Node subpath <code>#lib/*</code>), isolando in 63 ms gli unici 4 sotto-componenti UI realmente inutilizzati.
        </li>
      </ul>
    </div>

    <!-- Visual Graph Card -->
    <div class="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <span class="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono">Reachability Graph</span>
        <div class="flex gap-1.5 text-[0.65rem] font-mono">
          <span class="px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">Raggiunto</span>
          <span class="px-1.5 py-0.5 rounded bg-red-950/60 border border-red-800/60 text-red-400">Scartato</span>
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
          <span class="text-[0.6rem] text-zinc-400 font-mono">barrel puro</span>
        </div>

        <div class="absolute right-5 top-5 bg-zinc-800 border border-emerald-500/50 rounded-lg px-2.5 py-1.5 text-xs shadow-lg">
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span class="font-mono font-bold text-white">Button.svelte</span>
          </div>
          <span class="text-[0.6rem] text-emerald-300 font-mono">simbolo raggiunto</span>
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
          <span class="text-[0.6rem] text-red-400 font-mono">ciclo irraggiungibile</span>
        </div>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3 flex justify-between items-center text-xs">
        <span class="text-zinc-400">Fallback senza entry point:</span>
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
        <span class="text-zinc-400">Formati: <code class="text-zinc-200">text | plain | json</code></span>
        <span class="text-emerald-400 font-bold">Exit 0 / 1 / 2</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Progettato per CI/CD<br/>e Workflow Quotidiani
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Pensato come quality gate immediato: eseguilo in locale con diagnostica dettagliata (<code class="text-zinc-700 dark:text-zinc-300">-v</code> stampa config, alias ed entry point su <code>stderr</code>) oppure integralo in GitHub Actions con <code class="text-zinc-700 dark:text-zinc-300">--fail-on-unused</code> e output JSON strutturato.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Regole di Ignore Flessibili:</strong> Rispetta automaticamente <code>.gitignore</code>, <code>.sucignore</code>, file <code>-i</code> personalizzati e glob ripetibili <code>--ignore</code> / <code>--entry</code>.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Isolamento Test &amp; Stories:</strong> I componenti importati solo da <code>*.test.*</code>, <code>*.spec.*</code> o <code>*.stories.svelte</code> vengono segnalati di default (configurabile con <code>--include-tests</code> / <code>--include-stories</code>).
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Pubblicato su npm &amp; GitHub Releases:</strong> Eseguibile al volo senza Go installato tramite <code class="text-zinc-700 dark:text-zinc-300">npx svelte-unused-components</code> o <code class="text-zinc-700 dark:text-zinc-300">bunx svelte-unused-components</code> (con verifica SHA256 automatica) oltre a <code class="text-zinc-700 dark:text-zinc-300">go install</code>.
        </li>
      </ul>
    </div>
  </section>

  <!-- 4. UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Sotto il Cofano</h3>
    <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-[4rem]">
      Architettura pulita sotto <code>internal/</code>, verificata con il race detector e i benchmark standard di Go.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-cyan-500">
          internal/parser &amp; config
        </h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Lexer JS/TS a stati (distingue regex literal da divisioni e template <code>${'{'}...{'}'}</code> annidati), scanner Svelte/mdsvex, rimozione commenti JSONC ed estrattore per config JS/TS.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-orange-500">
          internal/resolver
        </h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Risoluzione in-memory per <code>$lib</code>, path di <code>tsconfig</code>, alias Vite/SvelteKit, <code>#imports</code> di Node, remapping TypeScript <code>.js</code>&rarr;<code>.ts</code> / <code>.svelte.js</code>&rarr;<code>.svelte.ts</code> e <code>import.meta.glob</code>.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-emerald-500">
          internal/graph &amp; analyzer
        </h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Worker pool limitato e lock-free (<code>atomic.Int64</code> su <code>GOMAXPROCS</code>), output deterministico ordinato e visita BFS a livello di singolo simbolo.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-purple-500">
          Test -race &amp; Benchmark
        </h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Suite completa di unit test ed end-to-end su fixture SvelteKit/Vite/librerie verificata con <code>go test -race</code>: <strong>2,39 ms</strong> su 100 componenti e <strong>9,65 ms</strong> su 500 componenti.
        </p>
      </div>
    </div>
  </section>

</div>
