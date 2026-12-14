<script lang="ts">
  import DiemCinema from '$lib/components/case-study/DiemCinema.svelte';
  import DiemStageBento from '$lib/components/case-study/DiemStageBento.svelte';

  let layout = $state<'cinema' | 'stage' | 'classic'>('cinema');
</script>

<!-- Experiment Switcher Bar -->
<div class="flex justify-center mb-12">
  <div class="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950 text-xs">
    <span class="px-3 text-gray-400 dark:text-zinc-500 font-mono uppercase tracking-wider">Layout</span>
    <button
      type="button"
      class="interactable px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer {layout === 'cinema' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
      data-type="action"
      onclick={() => layout = 'cinema'}
    >
      V1 · Cinema Full-Width
    </button>
    <button
      type="button"
      class="interactable px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer {layout === 'stage' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
      data-type="action"
      onclick={() => layout = 'stage'}
    >
      V2 · Stage &amp; Bento
    </button>
    <button
      type="button"
      class="interactable px-3.5 py-1.5 rounded-full font-medium transition-colors cursor-pointer {layout === 'classic' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
      data-type="action"
      onclick={() => layout = 'classic'}
    >
      Classic
    </button>
  </div>
</div>

{#if layout === 'cinema'}
  <DiemCinema />
{:else if layout === 'stage'}
  <DiemStageBento />
{:else}
<div class="flex flex-col gap-[6rem] pb-[4rem]">

  <!-- HERO -->
  <section class="text-center max-w-[54rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      A Personal Daily OS for<br/>Time, Focus &amp; Habits.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
      The rebranded, ground-up evolution of the legacy Java/Spring Boot <em>TimeTrack v0</em> edition, <strong>Diem</strong> is a self-hosted, multi-user personal productivity workspace built with <strong>TypeScript</strong>, <strong>SvelteKit 5 (Runes)</strong>, <strong>Bun</strong>, and <strong>PostgreSQL 17</strong>. It unifies real-time execution, capacity-aware planning with automatic day reflow and parallel tasks, cyclic routines, 5-language localization, a built-in MCP server for AI agents, and a dedicated presentation &amp; documentation site at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
    </p>
  </section>

  <!-- 1. IMAGE LEFT: TODAY COMMAND CENTER -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/diem/cover-light.jpg"
      alt="Diem Today view in light mode showing inset shell, daily waking budget, active session, and agenda"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/cover-dark.jpg"
      alt="Diem Today view in dark mode showing inset shell, daily waking budget, active session, and agenda"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Today Command Center &amp;<br/>Concurrent Tracking
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Framed inside the redesigned <strong>shadcn inset shell</strong>, the <strong>Today</strong> workspace is engineered for frictionless execution. At the top, <code>DailyBudgetCard</code> computes live remaining awake hours, upcoming scheduled load, and free buffer until bedtime.
      </p>
      <ul class="flex flex-col gap-[1.25rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Persistent Timer &amp; Pomodoro:</strong>
          A global header pill surfaces the live session at all times (with optional Pomodoro focus intervals), supporting concurrent multi-activity tracking guarded by partial unique SQL indexes.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Keyboard-First Ergonomics:</strong>
          Vim-style traversal (<code>j</code>/<code>k</code>, <code>g g</code>) paired with Linear-inspired single-key actions (<code>S</code> to start/stop, <code>C</code> for Pomodoro, <code>X</code> to complete, and <code>Mod+K</code> for the Command Palette).
        </li>
      </ul>
    </div>
  </section>

  <!-- 2. IMAGE RIGHT: TOMORROW PLANNER, REFLOW & PARALLEL TASKS -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Evening Planning,<br/>Day Reflow &amp; Parallel Tasks
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        The <strong>Tomorrow</strong> view cleanly separates planning from execution, helping shape a realistic next day by balancing project blocks, projected routines, and external events.
      </p>
      <ul class="flex flex-col gap-[1.25rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Cascade Reschedule, Reflow &amp; Parallel Tasks:</strong>
          Built-in schedule reordering supports cascade shifts, 1-click <strong>Day Reflow</strong>, inline swapping between adjacent blocks, and explicit support for <em>intentionally overlapping (parallel) tasks</em> without false conflict warnings.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Evening Triage &amp; Overnight Day-Cycle:</strong>
          An <em>Unfinished Today</em> inbox prevents incomplete items from silently spilling into tomorrow, while the overnight <code>day-cycle</code> engine keeps the active day open up to two hours past bedtime.
        </li>
      </ul>
    </div>
    <img
      src="/assets/projects/diem/tomorrow-light.jpg"
      alt="Diem Tomorrow planner in light mode showing capacity budget strip, Reflow action, and overlap detection"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/tomorrow-dark.jpg"
      alt="Diem Tomorrow planner in dark mode showing capacity budget strip, Reflow action, and overlap detection"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
  </section>

  <!-- 3. IMAGE LEFT: UNIFIED CALENDAR & WEEK TIME-GRID -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/diem/calendar-light.jpg"
      alt="Diem unified weekly time-grid calendar in light mode"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/calendar-dark.jpg"
      alt="Diem unified weekly time-grid calendar in dark mode"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Unified Calendar &amp;<br/>Hourly Week Grid
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Both the hourly week grid (<code>wakeTime</code> &ndash; <code>bedTime</code>) and month overview unify four distinct entities under one mental model: <strong>Activity Blocks</strong>, <strong>Activity Todos</strong>, <strong>Projected Routines</strong>, and <strong>Events</strong>.
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        Available time slots stand out at a glance, while context menus on blocks, empty hour slots, and day headers allow instant scheduling, rescheduling, or inspection inside <code>DayAgendaSheet</code>.
      </p>
    </div>
  </section>

  <!-- 4. IMAGE RIGHT: CYCLIC ROUTINES & CONSISTENCY HEATMAP -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Cyclic Routines &amp;<br/>Consistency Heatmap
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Habits support both floating intervals (<em>every N days after completion</em>) and fixed ISO weekday schedules, organized into composable <strong>Routine Groups</strong> with multi-step checklists and redesigned detail views.
      </p>
      <ul class="flex flex-col gap-[1.25rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Dual-Mode Session Runner:</strong>
          <em>Calibration Mode</em> times steps with a live delta against estimates and 1-click duration calibration, while <em>Flow Mode</em> runs an auto-advancing countdown.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">26-Week Heatmap &amp; Atomic Undo:</strong>
          Completions persist real local dates (<code>YYYY-MM-DD</code>) to eliminate UTC midnight drift, power a filterable GitHub-style consistency heatmap, and link to activity sessions with atomic 1-click undo.
        </li>
      </ul>
    </div>
    <img
      src="/assets/projects/diem/routines-light.jpg"
      alt="Diem 26-week routine consistency heatmap in light mode"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/routines-dark.jpg"
      alt="Diem 26-week routine consistency heatmap in dark mode"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
  </section>

  <!-- 5. IMAGE LEFT: RETROSPECTIVE ANALYTICS -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/diem/stats-light.jpg"
      alt="Diem retrospective statistics in light mode with LayerChart category bars and focus distribution"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/stats-dark.jpg"
      alt="Diem retrospective statistics in dark mode with LayerChart category bars and focus distribution"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Retrospective Analytics &amp;<br/>Midnight Session Splitting
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Analytics across <strong>Today</strong>, <strong>This Week</strong>, <strong>Last 30 Days</strong>, and custom date ranges cleanly separate true elapsed time (<em>Wall-Clock Tracked</em> via interval merging) from per-activity totals (<em>Attributed Activity Time</em>).
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        Sessions spanning midnight are split precisely at local <code>00:00</code> (<code>splitSessionByDay</code>), driving interactive <strong>LayerChart</strong> category breakdowns, cognitive focus splits, and sleep trend correlation.
      </p>
    </div>
  </section>

  <!-- BOX FINALE: UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Under the Hood</h3>
    <p class="text-[1.2rem] text-gray-500 dark:text-gray-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-[4rem]">
      Architectural evolution from Java/Spring Boot to SvelteKit 5, 5-language i18n, pure domain modeling, MCP tooling, and documentation.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-blue-500">
          SvelteKit 5 Runes, Inset Shell &amp; 5 Locales
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Built on <strong>Bun</strong> and <strong>Svelte 5</strong> (strict Runes mode with <code>$state</code>, <code>$derived</code>, and <code>$effect</code>), <strong>Tailwind CSS v4</strong>, and <code>shadcn-svelte</code> (inset shell). Compile-time type-safe localization across <strong>5 languages</strong> (EN, IT, FR, DE, ES) via <strong>Paraglide JS</strong> with live switching in Settings.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-emerald-500">
          PostgreSQL 17, Drizzle ORM &amp; Security
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Stateful PostgreSQL sessions (SHA-256 hashed <code>HttpOnly</code> cookies) and salted <code>scrypt</code> password verification via <code>timingSafeEqual</code>. Every service enforces strict <code>userId</code> scoping and foreign-key ownership checks, backed by partial unique indexes for concurrent timers and automatic container-boot migrations.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-violet-500">
          Pure Domain Engine &amp; Schedule Reflow
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Core algorithms &mdash; recurrence evaluation, calendar projections, cascade reflow and parallel-task scheduling (<code>schedule-reorder.ts</code>), overnight day-cycle resolution, and midnight splitting on <code>YYYY-MM-DD</code> dates &mdash; live in zero-dependency TypeScript modules verified in milliseconds by <code>bun test</code>.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-cyan-500">
          MCP Server &amp; Documentation Site
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Ships a dual-transport (<code>stdio</code> &amp; Streamable HTTP) <strong>Model Context Protocol (MCP)</strong> server with scoped Personal Access Tokens for read, timer, and planning tools, paired with a dedicated MDsveX presentation and documentation portal at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
        </p>
      </div>
    </div>
  </section>

</div>
{/if}
