<script lang="ts">
  import { getLocale } from '$lib/i18n/locale.svelte';

  let locale = $derived(getLocale());
  let activeScreen = $state(0);
  let previewTheme = $state<'auto' | 'light' | 'dark'>('auto');

  const screens = [
    {
      id: 'today',
      num: '01',
      label: { it: 'Today', en: 'Today' },
      title: { it: 'Today Command Center & Tracking Concorrente', en: 'Today Command Center & Concurrent Tracking' },
      summary: {
        it: 'Shell inset shadcn, budget di veglia live (DailyBudgetCard), timer persistente nell\'header con Pomodoro e scorciatoie Vim + Linear (S, C, X, Mod+K).',
        en: 'Shadcn inset shell, live waking budget (DailyBudgetCard), persistent header timer pill with Pomodoro, and Vim + Linear shortcuts (S, C, X, Mod+K).'
      },
      pills: ['DailyBudgetCard', 'Live Timer Pill', 'Pomodoro', 'Mod+K'],
      light: '/assets/projects/diem/cover-light.jpg',
      dark: '/assets/projects/diem/cover-dark.jpg'
    },
    {
      id: 'tomorrow',
      num: '02',
      label: { it: 'Tomorrow', en: 'Tomorrow' },
      title: { it: 'Pianificazione Serale, Day Reflow & Task Paralleli', en: 'Evening Planning, Day Reflow & Parallel Tasks' },
      summary: {
        it: 'Bilanciamento capacità (Light → Overbooked), Day Reflow in 1 click, ricalcolo a cascata, task intenzionalmente paralleli e triage serale Unfinished Today.',
        en: 'Capacity balancing (Light → Overbooked), 1-click Day Reflow, cascade shifts, intentionally overlapping parallel tasks, and Unfinished Today triage.'
      },
      pills: ['Day Reflow', 'Parallel Tasks', 'Cascade Shift', 'Overnight Cycle'],
      light: '/assets/projects/diem/tomorrow-light.jpg',
      dark: '/assets/projects/diem/tomorrow-dark.jpg'
    },
    {
      id: 'calendar',
      num: '03',
      label: { it: 'Calendario', en: 'Calendar' },
      title: { it: 'Time-Grid Settimanale Unificata', en: 'Unified Weekly Time-Grid' },
      summary: {
        it: 'Activity Block, Activity Todo, Routine proiettate ed Eventi sulla stessa griglia oraria (wakeTime–bedTime) con menu contestuali e DayAgendaSheet.',
        en: 'Activity Blocks, Activity Todos, Projected Routines, and Events on one hourly grid (wakeTime–bedTime) with context menus and DayAgendaSheet.'
      },
      pills: ['Week & Month', 'DayAgendaSheet', 'Context Menus', '4 Unified Entities'],
      light: '/assets/projects/diem/calendar-light.jpg',
      dark: '/assets/projects/diem/calendar-dark.jpg'
    },
    {
      id: 'routines',
      num: '04',
      label: { it: 'Routine', en: 'Routines' },
      title: { it: 'Session Runner & Heatmap a 26 Settimane', en: 'Session Runner & 26-Week Heatmap' },
      summary: {
        it: 'Intervalli mobili o giorni ISO fissi, Session Runner a doppia modalità (Calibration & Flow), heatmap stile GitHub e undo atomico collegato alle sessioni.',
        en: 'Floating intervals or ISO weekdays, dual-mode Session Runner (Calibration & Flow), GitHub-style heatmap, and atomic 1-click undo.'
      },
      pills: ['26w Heatmap', 'Calibration Mode', 'Flow Mode', 'Atomic Undo'],
      light: '/assets/projects/diem/routines-light.jpg',
      dark: '/assets/projects/diem/routines-dark.jpg'
    },
    {
      id: 'stats',
      num: '05',
      label: { it: 'Statistiche', en: 'Statistics' },
      title: { it: 'Analitiche Retrospettive & Taglio a Mezzanotte', en: 'Retrospective Analytics & Midnight Splitting' },
      summary: {
        it: 'Distinzione tra Wall-Clock Tracked (intervalli fusi) e Attributed Time, splitting esatto alle 00:00 locali, grafici LayerChart, focus cognitivo e trend sonno.',
        en: 'Separates Wall-Clock Tracked (merged intervals) from Attributed Time, exact local 00:00 splitting, LayerChart breakdowns, cognitive focus, and sleep trends.'
      },
      pills: ['Wall-Clock Merge', '00:00 Split', 'LayerChart', 'Sleep Trends'],
      light: '/assets/projects/diem/stats-light.jpg',
      dark: '/assets/projects/diem/stats-dark.jpg'
    }
  ] as const;

  let current = $derived(screens[activeScreen] ?? screens[0]);
</script>

<div class="flex flex-col gap-[5.5rem] pb-[4rem]">
  <!-- HERO -->
  <section class="text-center max-w-[58rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4.2rem] font-bold tracking-tight mb-[1.5rem] leading-[1.08] dark:text-white">
      {#if locale === 'en'}
        A Personal Daily OS for<br/>Time, Focus &amp; Habits.
      {:else}
        Un Daily OS per il Tempo,<br/>la Concentrazione e le Abitudini.
      {/if}
    </h2>
    <p class="text-[1.15rem] lg:text-[1.35rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
      {#if locale === 'en'}
        Explore all five workspaces of <strong>Diem</strong> at full Retina scale — rebuilt from <em>TimeTrack v0</em> with TypeScript, SvelteKit 5 Runes, Bun, PostgreSQL 17, 5-language Paraglide i18n, and an integrated MCP server. Full documentation at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
      {:else}
        Esplora le cinque viste di <strong>Diem</strong> a piena scala Retina — riscritto da <em>TimeTrack v0</em> con TypeScript, SvelteKit 5 Runes, Bun, PostgreSQL 17, i18n in 5 lingue e server MCP integrato. Documentazione completa su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
      {/if}
    </p>
  </section>

  <!-- INTERACTIVE FULL-WIDTH APP STAGE -->
  <section class="flex flex-col gap-5">
    <!-- Top Controls: Screen Tabs + Theme Peek -->
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-1.5">
        {#each screens as screen, idx}
          <button
            type="button"
            class="interactable px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer
              {activeScreen === idx
                ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                : 'bg-white dark:bg-black text-gray-600 dark:text-zinc-400 border-gray-200 dark:border-white/10 hover:border-gray-400 dark:hover:border-white/30'}"
            data-type="action"
            onclick={() => activeScreen = idx}
          >
            <span class="font-mono text-[0.7rem] opacity-60 mr-1.5">{screen.num}</span>
            {locale === 'en' ? screen.label.en : screen.label.it}
          </button>
        {/each}
      </div>

      <div class="inline-flex items-center gap-1 p-1 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950 text-xs">
        {#each (['auto', 'light', 'dark'] as const) as mode}
          <button
            type="button"
            class="interactable px-2.5 py-1 rounded-full font-medium transition-colors cursor-pointer {previewTheme === mode ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
            data-type="action"
            onclick={() => previewTheme = mode}
          >
            {mode === 'auto' ? 'Auto' : mode === 'light' ? 'Light' : 'Dark'}
          </button>
        {/each}
      </div>
    </div>

    <!-- Huge 100%-Width Retina Screenshot -->
    <div class="w-full">
      {#if previewTheme === 'light'}
        <img src={current.light} alt={locale === 'en' ? current.title.en : current.title.it} class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else if previewTheme === 'dark'}
        <img src={current.dark} alt={locale === 'en' ? current.title.en : current.title.it} class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else}
        <img src={current.light} alt={locale === 'en' ? current.title.en : current.title.it} class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl block dark:hidden" />
        <img src={current.dark} alt={locale === 'en' ? current.title.en : current.title.it} class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl hidden dark:block" />
      {/if}
    </div>

    <!-- Stage Caption & Feature Strip -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-2 px-1">
      <div class="lg:col-span-7">
        <h3 class="text-[1.4rem] sm:text-[1.7rem] font-bold tracking-tight dark:text-white mb-1.5">
          {locale === 'en' ? current.title.en : current.title.it}
        </h3>
        <p class="text-[1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {locale === 'en' ? current.summary.en : current.summary.it}
        </p>
      </div>
      <div class="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
        {#each current.pills as pill}
          <span class="px-3 py-1 rounded-full text-xs font-mono bg-gray-50 dark:bg-zinc-950 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-zinc-300">
            {pill}
          </span>
        {/each}
      </div>
    </div>
  </section>

  <!-- CREATIVE ARCHITECTURAL BENTO GRID -->
  <section class="flex flex-col gap-8">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <span class="block font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500 mb-2">
          {locale === 'en' ? 'Architecture & Engineering' : 'Architettura & Ingegneria'}
        </span>
        <h3 class="text-[2rem] lg:text-[2.6rem] font-bold tracking-tight dark:text-white">
          {locale === 'en' ? 'Built Like a Local-First Tool' : 'Ingegnerizzato come un Tool Nativo'}
        </h3>
      </div>
      <a
        href="https://docs.diem.ferraa.it"
        target="_blank"
        rel="noopener noreferrer"
        class="interactable inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 text-black dark:text-white hover:opacity-75"
        data-type="external"
      >
        {locale === 'en' ? 'Explore docs.diem.ferraa.it →' : 'Esplora docs.diem.ferraa.it →'}
      </a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
      <!-- Tile 1 (7 cols) -->
      <div class="md:col-span-7 rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-black p-8 flex flex-col justify-between gap-6">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs uppercase tracking-widest text-blue-500 font-semibold">
            SvelteKit 5 · Bun · Paraglide JS
          </span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-mono border border-gray-200 dark:border-white/10 text-gray-600 dark:text-zinc-300">
            5 Locales
          </span>
        </div>
        <div>
          <h4 class="text-[1.45rem] font-bold tracking-tight dark:text-white mb-2.5">
            {locale === 'en' ? 'Strict Svelte 5 Runes & 5-Language i18n' : 'Svelte 5 Runes & Localizzazione in 5 Lingue'}
          </h4>
          <p class="text-[1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            {#if locale === 'en'}
              Complete rewrite from Java/Spring Boot to TypeScript, <strong>Svelte 5 Runes</strong> (<code>$state</code>, <code>$derived</code>, <code>$effect</code>), <strong>Tailwind CSS v4</strong>, and <code>shadcn-svelte</code> inset shell — with compile-time type-safe localization across English, Italian, French, German, and Spanish.
            {:else}
              Riscrittura integrale da Java/Spring Boot a TypeScript, <strong>Svelte 5 Runes</strong> (<code>$state</code>, <code>$derived</code>, <code>$effect</code>), <strong>Tailwind CSS v4</strong> e shell inset <code>shadcn-svelte</code> — con localizzazione compile-time type-safe in inglese, italiano, francese, tedesco e spagnolo.
            {/if}
          </p>
        </div>
      </div>

      <!-- Tile 2 (5 cols) -->
      <div class="md:col-span-5 rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-black p-8 flex flex-col justify-between gap-6">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs uppercase tracking-widest text-cyan-500 font-semibold">
            AI-Native MCP
          </span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-mono border border-gray-200 dark:border-white/10 text-gray-600 dark:text-zinc-300">
            stdio / HTTP
          </span>
        </div>
        <div>
          <h4 class="text-[1.45rem] font-bold tracking-tight dark:text-white mb-2.5">
            {locale === 'en' ? 'Built-In MCP Server' : 'Server MCP Integrato'}
          </h4>
          <p class="text-[1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            {#if locale === 'en'}
              Dual-transport <strong>Model Context Protocol</strong> server protected by scoped Personal Access Tokens, letting AI agents read agendas, start timers, and plan tomorrow safely.
            {:else}
              Server <strong>Model Context Protocol</strong> dual-transport protetto da Personal Access Token a scope granulari, per consentire ad agenti AI di leggere l'agenda, avviare timer e pianificare.
            {/if}
          </p>
        </div>
      </div>

      <!-- Tile 3 (5 cols) -->
      <div class="md:col-span-5 rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-black p-8 flex flex-col justify-between gap-6">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs uppercase tracking-widest text-violet-500 font-semibold">
            Pure Domain · bun test
          </span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-mono border border-gray-200 dark:border-white/10 text-gray-600 dark:text-zinc-300">
            00:00 Split
          </span>
        </div>
        <div>
          <h4 class="text-[1.45rem] font-bold tracking-tight dark:text-white mb-2.5">
            {locale === 'en' ? 'Schedule Reflow & Temporal Accuracy' : 'Schedule Reflow & Precisione Temporale'}
          </h4>
          <p class="text-[1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            {#if locale === 'en'}
              Zero-dependency TypeScript domain modules power cascade reflow, parallel tasks (<code>schedule-reorder.ts</code>), overnight day-cycle rollover, and exact midnight session splitting on <code>YYYY-MM-DD</code> dates.
            {:else}
              Moduli TypeScript puri senza dipendenze dal DB gestiscono reflow a cascata, task paralleli (<code>schedule-reorder.ts</code>), ciclo notturno e taglio esatto a mezzanotte su date <code>YYYY-MM-DD</code>.
            {/if}
          </p>
        </div>
      </div>

      <!-- Tile 4 (7 cols) -->
      <div class="md:col-span-7 rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-black p-8 flex flex-col justify-between gap-6">
        <div class="flex items-center justify-between">
          <span class="font-mono text-xs uppercase tracking-widest text-emerald-500 font-semibold">
            PostgreSQL 17 · Drizzle ORM
          </span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-mono border border-gray-200 dark:border-white/10 text-gray-600 dark:text-zinc-300">
            Multi-Tenant
          </span>
        </div>
        <div>
          <h4 class="text-[1.45rem] font-bold tracking-tight dark:text-white mb-2.5">
            {locale === 'en' ? 'Hardened Multi-Tenant Security & Docker Self-Hosting' : 'Sicurezza Multi-Tenant & Self-Hosting Docker'}
          </h4>
          <p class="text-[1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            {#if locale === 'en'}
              Stateful SHA-256 <code>HttpOnly</code> sessions, salted <code>scrypt</code> + <code>timingSafeEqual</code> passwords, strict <code>userId</code> ownership checks on every service, partial unique indexes for concurrent timers, and automatic migrations on Docker startup.
            {:else}
              Sessioni stateful SHA-256 <code>HttpOnly</code>, password cifrate con <code>scrypt</code> + <code>timingSafeEqual</code>, isolamento rigoroso per <code>userId</code> in ogni service, indici parziali unici per timer concorrenti e migrazioni automatiche all'avvio Docker.
            {/if}
          </p>
        </div>
      </div>
    </div>
  </section>
</div>
