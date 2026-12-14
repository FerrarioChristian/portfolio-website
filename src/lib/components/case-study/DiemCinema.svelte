<script lang="ts">
  import { getLocale } from '$lib/i18n/locale.svelte';

  let locale = $derived(getLocale());
  let previewTheme = $state<'auto' | 'light' | 'dark'>('auto');
  let lightbox = $state<{ light: string; dark: string; alt: string; caption: string } | null>(null);

  function openLightbox(light: string, dark: string, alt: string, caption: string) {
    lightbox = { light, dark, alt, caption };
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && lightbox) {
      e.stopPropagation();
      lightbox = null;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="flex flex-col gap-[6rem] pb-[4rem]">
  <!-- HERO -->
  <section class="text-center max-w-[58rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4.2rem] font-bold tracking-tight mb-[1.5rem] leading-[1.08] dark:text-white">
      {#if locale === 'en'}
        A Personal Daily OS for<br/>Time, Focus &amp; Habits.
      {:else}
        Un Daily OS per il Tempo,<br/>la Concentrazione e le Abitudini.
      {/if}
    </h2>
    <p class="text-[1.15rem] lg:text-[1.35rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-8">
      {#if locale === 'en'}
        The rebranded, ground-up evolution of <em>TimeTrack v0</em>, <strong>Diem</strong> is a self-hosted personal productivity workspace built with <strong>TypeScript</strong>, <strong>SvelteKit 5 (Runes)</strong>, <strong>Bun</strong>, and <strong>PostgreSQL 17</strong> — unifying live tracking, cascade day reflow, cyclic routines, 5-language localization, a built-in MCP server, and docs at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
      {:else}
        Evoluzione e rebrand completo di <em>TimeTrack v0</em>, <strong>Diem</strong> è un workspace personale self-hosted costruito con <strong>TypeScript</strong>, <strong>SvelteKit 5 (Runes)</strong>, <strong>Bun</strong> e <strong>PostgreSQL 17</strong> — che unisce tracking live, day reflow a cascata, routine cicliche, localizzazione in 5 lingue, server MCP integrato e documentazione su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
      {/if}
    </p>

    <!-- Preview Theme Peek Control -->
    <div class="inline-flex items-center gap-1 p-1 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-zinc-950 text-xs">
      <span class="px-2.5 text-gray-400 dark:text-zinc-500 font-mono uppercase tracking-wider">
        {locale === 'en' ? 'UI Theme' : 'Tema UI'}
      </span>
      {#each (['auto', 'light', 'dark'] as const) as mode}
        <button
          type="button"
          class="interactable px-3 py-1 rounded-full font-medium transition-colors cursor-pointer {previewTheme === mode ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
          data-type="action"
          onclick={() => previewTheme = mode}
        >
          {mode === 'auto' ? 'Auto' : mode === 'light' ? 'Light' : 'Dark'}
        </button>
      {/each}
    </div>
  </section>

  <!-- 01. FULL-BLEED CINEMA: TODAY COMMAND CENTER -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500 mb-3">
          01 / Today Command Center
        </span>
        <h3 class="text-[2rem] lg:text-[2.6rem] font-bold tracking-tight leading-tight dark:text-white">
          {#if locale === 'en'}
            Frictionless Execution &amp;<br/>Concurrent Tracking
          {:else}
            Esecuzione Senza Attriti &amp;<br/>Tracking Concorrente
          {/if}
        </h3>
      </div>
      <div class="lg:col-span-7 flex flex-col gap-4">
        <p class="text-[1.08rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Framed inside the redesigned <strong>shadcn inset shell</strong>, <strong>Today</strong> keeps remaining awake hours, scheduled load, and free buffer visible in real time via <code>DailyBudgetCard</code>. A persistent header timer pill tracks concurrent activities (with optional Pomodoro intervals), paired with Vim traversal (<code>j</code>/<code>k</code>) and Linear single-key actions (<code>S</code>, <code>C</code>, <code>X</code>, <code>Mod+K</code>).
          {:else}
            Ospitata nella nuova <strong>shadcn inset shell</strong>, la vista <strong>Today</strong> mostra in tempo reale ore di veglia residue, carico pianificato e margine libero tramite <code>DailyBudgetCard</code>. Un timer persistente nell'header supporta tracciamento parallelo e Pomodoro, affiancato da navigazione Vim (<code>j</code>/<code>k</code>) e scorciatoie dirette in stile Linear (<code>S</code>, <code>C</code>, <code>X</code>, <code>Mod+K</code>).
          {/if}
        </p>
      </div>
    </div>

    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="interactable cursor-pointer group relative"
      data-type="inspect"
      role="button"
      tabindex="0"
      onclick={() => openLightbox('/assets/projects/diem/cover-light.jpg', '/assets/projects/diem/cover-dark.jpg', 'Diem Today Command Center', locale === 'en' ? 'Today Command Center — Live waking budget, persistent timer pill & Quick Start' : 'Today Command Center — Budget di veglia live, timer persistente e Quick Start')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/cover-light.jpg', '/assets/projects/diem/cover-dark.jpg', 'Diem Today Command Center', 'Today Command Center'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/cover-light.jpg" alt="Diem Today Command Center (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/cover-dark.jpg" alt="Diem Today Command Center (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else}
        <img src="/assets/projects/diem/cover-light.jpg" alt="Diem Today Command Center (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl block dark:hidden" />
        <img src="/assets/projects/diem/cover-dark.jpg" alt="Diem Today Command Center (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl hidden dark:block" />
      {/if}
    </div>
  </section>

  <!-- 02. FULL-BLEED CINEMA: TOMORROW PLANNER, REFLOW & PARALLEL TASKS -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500 mb-3">
          02 / Tomorrow Planner
        </span>
        <h3 class="text-[2rem] lg:text-[2.6rem] font-bold tracking-tight leading-tight dark:text-white">
          {#if locale === 'en'}
            Capacity Balancing,<br/>Day Reflow &amp; Parallel Tasks
          {:else}
            Bilanciamento Carico,<br/>Day Reflow &amp; Task Paralleli
          {/if}
        </h3>
      </div>
      <div class="lg:col-span-7 flex flex-col gap-4">
        <p class="text-[1.08rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            <strong>Tomorrow</strong> separates planning from execution: balance projects, routines, and events with 1-click <strong>Day Reflow</strong>, cascade shifts, inline swap, and explicit support for <em>intentionally parallel tasks</em>. The <em>Unfinished Today</em> inbox and overnight <code>day-cycle</code> engine keep late-night schedules clean.
          {:else}
            <strong>Tomorrow</strong> separa nettamente pianificazione ed esecuzione: bilancia progetti, routine ed eventi con <strong>Day Reflow</strong> in 1 click, ricalcolo a cascata, scambio inline e supporto esplicito ai <em>task intenzionalmente paralleli</em>. La coda <em>Unfinished Today</em> e il motore <code>day-cycle</code> mantengono pulito anche il lavoro notturno.
          {/if}
        </p>
      </div>
    </div>

    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="interactable cursor-pointer group relative"
      data-type="inspect"
      role="button"
      tabindex="0"
      onclick={() => openLightbox('/assets/projects/diem/tomorrow-light.jpg', '/assets/projects/diem/tomorrow-dark.jpg', 'Diem Tomorrow Planner', locale === 'en' ? 'Tomorrow Planner — Capacity strip, Day Reflow, overlap detection & Unfinished Today triage' : 'Tomorrow Planner — Barra capacità, Day Reflow, rilevamento conflitti e triage serale')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/tomorrow-light.jpg', '/assets/projects/diem/tomorrow-dark.jpg', 'Diem Tomorrow Planner', 'Tomorrow Planner'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/tomorrow-light.jpg" alt="Diem Tomorrow Planner (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/tomorrow-dark.jpg" alt="Diem Tomorrow Planner (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else}
        <img src="/assets/projects/diem/tomorrow-light.jpg" alt="Diem Tomorrow Planner (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl block dark:hidden" />
        <img src="/assets/projects/diem/tomorrow-dark.jpg" alt="Diem Tomorrow Planner (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl hidden dark:block" />
      {/if}
    </div>
  </section>

  <!-- 03. ASYMMETRIC WIDE 8/4: UNIFIED CALENDAR -->
  <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="interactable cursor-pointer lg:col-span-8 order-2 lg:order-1"
      data-type="inspect"
      role="button"
      tabindex="0"
      onclick={() => openLightbox('/assets/projects/diem/calendar-light.jpg', '/assets/projects/diem/calendar-dark.jpg', 'Diem Unified Calendar', locale === 'en' ? 'Unified Weekly Time-Grid — Activity Blocks, Todos, Projected Routines & Events' : 'Calendario Settimanale Unificato — Activity Block, Todo, Routine ed Eventi')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/calendar-light.jpg', '/assets/projects/diem/calendar-dark.jpg', 'Diem Unified Calendar', 'Unified Calendar'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/calendar-light.jpg" alt="Diem Weekly Calendar (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/calendar-dark.jpg" alt="Diem Weekly Calendar (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl" />
      {:else}
        <img src="/assets/projects/diem/calendar-light.jpg" alt="Diem Weekly Calendar (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl block dark:hidden" />
        <img src="/assets/projects/diem/calendar-dark.jpg" alt="Diem Weekly Calendar (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl hidden dark:block" />
      {/if}
    </div>
    <div class="lg:col-span-4 order-1 lg:order-2 flex flex-col gap-4">
      <span class="font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500">
        03 / Calendar &amp; Time-Grid
      </span>
      <h3 class="text-[1.9rem] lg:text-[2.2rem] font-bold tracking-tight leading-tight dark:text-white">
        {#if locale === 'en'}
          One Unified Weekly Canvas
        {:else}
          Un'Unica Griglia Settimanale
        {/if}
      </h3>
      <p class="text-[1.02rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        {#if locale === 'en'}
          The hourly week grid (<code>wakeTime</code> &ndash; <code>bedTime</code>) merges <strong>Activity Blocks</strong>, <strong>Activity Todos</strong>, <strong>Projected Routines</strong>, and <strong>Events</strong> into a single scannable canvas, with context menus and <code>DayAgendaSheet</code> for rapid rescheduling.
        {:else}
          La time-grid oraria (<code>wakeTime</code> &ndash; <code>bedTime</code>) unisce <strong>Activity Block</strong>, <strong>Activity Todo</strong>, <strong>Routine proiettate</strong> ed <strong>Eventi</strong> in un solo colpo d'occhio, con menu contestuali e <code>DayAgendaSheet</code> per riprogrammare all'istante.
        {/if}
      </p>
    </div>
  </section>

  <!-- 04. FULL-BLEED CINEMA: CYCLIC ROUTINES & HEATMAP -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500 mb-3">
          04 / Routines &amp; Consistency
        </span>
        <h3 class="text-[2rem] lg:text-[2.6rem] font-bold tracking-tight leading-tight dark:text-white">
          {#if locale === 'en'}
            Guided Session Runner &amp;<br/>26-Week Heatmap
          {:else}
            Session Runner Guidato &amp;<br/>Heatmap a 26 Settimane
          {/if}
        </h3>
      </div>
      <div class="lg:col-span-7">
        <p class="text-[1.08rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Floating intervals or fixed ISO weekday habits grouped into composable checklists. Run them in <em>Calibration Mode</em> (1-click estimate tuning) or <em>Flow Mode</em> (auto-advancing countdown), backed by timezone-safe <code>YYYY-MM-DD</code> streaks and atomic 1-click undo.
          {:else}
            Abitudini a intervalli mobili o su giorni ISO fissi, organizzate in gruppi con checklist. Eseguibili in <em>Calibration Mode</em> (taratura stime in 1 click) o <em>Flow Mode</em> (countdown automatico), con streak su date locali <code>YYYY-MM-DD</code> e undo atomico.
          {/if}
        </p>
      </div>
    </div>

    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="interactable cursor-pointer"
      data-type="inspect"
      role="button"
      tabindex="0"
      onclick={() => openLightbox('/assets/projects/diem/routines-light.jpg', '/assets/projects/diem/routines-dark.jpg', 'Diem Consistency Heatmap', locale === 'en' ? '26-Week Consistency Heatmap — Filterable per routine with live streak calculation' : 'Heatmap di Costanza a 26 Settimane — Filtrabile per routine con streak in tempo reale')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/routines-light.jpg', '/assets/projects/diem/routines-dark.jpg', 'Diem Consistency Heatmap', 'Consistency Heatmap'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/routines-light.jpg" alt="Diem Routines Heatmap (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/routines-dark.jpg" alt="Diem Routines Heatmap (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl" />
      {:else}
        <img src="/assets/projects/diem/routines-light.jpg" alt="Diem Routines Heatmap (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl block dark:hidden" />
        <img src="/assets/projects/diem/routines-dark.jpg" alt="Diem Routines Heatmap (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-2xl hidden dark:block" />
      {/if}
    </div>
  </section>

  <!-- 05. ASYMMETRIC WIDE 4/8: RETROSPECTIVE ANALYTICS -->
  <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
    <div class="lg:col-span-4 flex flex-col gap-4">
      <span class="font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500">
        05 / Retrospective Analytics
      </span>
      <h3 class="text-[1.9rem] lg:text-[2.2rem] font-bold tracking-tight leading-tight dark:text-white">
        {#if locale === 'en'}
          Wall-Clock Merging &amp; Midnight Splitting
        {:else}
          Wall-Clock Merging &amp; Taglio a Mezzanotte
        {/if}
      </h3>
      <p class="text-[1.02rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        {#if locale === 'en'}
          Separates merged elapsed time (<em>Wall-Clock Tracked</em>) from per-activity multitasking totals (<em>Attributed Activity Time</em>). Cross-midnight sessions split cleanly at local <code>00:00</code> (<code>splitSessionByDay</code>), driving interactive <strong>LayerChart</strong> breakdowns, cognitive focus splits, and sleep trends.
        {:else}
          Distingue il tempo reale trascorso (<em>Wall-Clock Tracked</em> con merge di intervalli) dal tempo attribuito alle singole attività. Le sessioni oltre la mezzanotte vengono suddivise alle <code>00:00</code> locali (<code>splitSessionByDay</code>), alimentando grafici <strong>LayerChart</strong>, ripartizione cognitiva e trend del sonno.
        {/if}
      </p>
    </div>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
      class="interactable cursor-pointer lg:col-span-8"
      data-type="inspect"
      role="button"
      tabindex="0"
      onclick={() => openLightbox('/assets/projects/diem/stats-light.jpg', '/assets/projects/diem/stats-dark.jpg', 'Diem Retrospective Analytics', locale === 'en' ? 'Retrospective Analytics — Wall-Clock vs Attributed Time, LayerChart & Focus Distribution' : 'Analitiche Retrospettive — Wall-Clock vs Attributed Time, LayerChart e Focus')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/stats-light.jpg', '/assets/projects/diem/stats-dark.jpg', 'Diem Retrospective Analytics', 'Retrospective Analytics'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/stats-light.jpg" alt="Diem Statistics (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/stats-dark.jpg" alt="Diem Statistics (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl" />
      {:else}
        <img src="/assets/projects/diem/stats-light.jpg" alt="Diem Statistics (Light)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl block dark:hidden" />
        <img src="/assets/projects/diem/stats-dark.jpg" alt="Diem Statistics (Dark)" class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 shadow-xl hidden dark:block" />
      {/if}
    </div>
  </section>

  <!-- UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[2rem] p-8 sm:p-12 lg:p-[4rem] text-center mt-4">
    <h3 class="text-[2.2rem] lg:text-[2.5rem] font-bold tracking-tight mb-4 dark:text-white">
      {locale === 'en' ? 'Under the Hood' : 'Sotto il Cofano'}
    </h3>
    <p class="text-[1.1rem] lg:text-[1.2rem] text-gray-500 dark:text-gray-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-12">
      {locale === 'en'
        ? 'Architectural evolution from Java/Spring Boot to SvelteKit 5, 5-language i18n, pure domain modeling, MCP tooling, and documentation.'
        : 'Dalla riscrittura da Java/Spring Boot alle scelte ingegneristiche su SvelteKit 5, i18n multilingua, dominio puro, MCP e documentazione.'}
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[60rem] mx-auto">
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-blue-500">
          {locale === 'en' ? 'SvelteKit 5 Runes, Inset Shell & 5 Locales' : 'SvelteKit 5 Runes, Inset Shell & 5 Lingue'}
        </h4>
        <p class="text-[1.02rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Built on <strong>Bun</strong> and <strong>Svelte 5</strong> (strict Runes mode), <strong>Tailwind CSS v4</strong>, and <code>shadcn-svelte</code> inset shell. Compile-time type-safe localization across <strong>5 languages</strong> (EN, IT, FR, DE, ES) via <strong>Paraglide JS</strong>.
          {:else}
            Costruito su <strong>Bun</strong> e <strong>Svelte 5</strong> (Runes rigorose), <strong>Tailwind CSS v4</strong> e shell inset <code>shadcn-svelte</code>. Localizzazione compile-time type-safe in <strong>5 lingue</strong> (EN, IT, FR, DE, ES) con <strong>Paraglide JS</strong>.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-emerald-500">
          {locale === 'en' ? 'PostgreSQL 17, Drizzle ORM & Security' : 'PostgreSQL 17, Drizzle ORM & Sicurezza'}
        </h4>
        <p class="text-[1.02rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Stateful PostgreSQL sessions (SHA-256 <code>HttpOnly</code> cookies) and salted <code>scrypt</code> verification via <code>timingSafeEqual</code>. Strict <code>userId</code> scoping, partial unique indexes for concurrent timers, and automatic container-boot migrations.
          {:else}
            Sessioni stateful PostgreSQL (cookie <code>HttpOnly</code> SHA-256) e <code>scrypt</code> + <code>timingSafeEqual</code>. Isolamento rigoroso per <code>userId</code>, indici parziali unici per timer concorrenti e migrazioni automatiche all'avvio Docker.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-violet-500">
          {locale === 'en' ? 'Pure Domain Engine & Schedule Reflow' : 'Motore di Dominio Puro & Schedule Reflow'}
        </h4>
        <p class="text-[1.02rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Recurrence rules, calendar projections, cascade reflow &amp; parallel-task scheduling (<code>schedule-reorder.ts</code>), overnight day-cycle, and midnight splitting live in zero-dependency TypeScript modules tested by <code>bun test</code>.
          {:else}
            Ricorrenze, proiezioni calendario, reflow a cascata e task paralleli (<code>schedule-reorder.ts</code>), ciclo notturno e splitting a mezzanotte vivono in moduli TypeScript puri testati con <code>bun test</code>.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-cyan-500">
          {locale === 'en' ? 'MCP Server & Documentation Portal' : 'Server MCP & Sito Documentazione'}
        </h4>
        <p class="text-[1.02rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Dual-transport (<code>stdio</code> &amp; Streamable HTTP) <strong>Model Context Protocol (MCP)</strong> server with scoped Personal Access Tokens, paired with the MDsveX documentation site at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
          {:else}
            Server <strong>Model Context Protocol (MCP)</strong> dual-transport (<code>stdio</code> e Streamable HTTP) con Personal Access Token a scope granulari, affiancato dal portale MDsveX su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
          {/if}
        </p>
      </div>
    </div>
  </section>
</div>

<!-- Fullscreen Lightbox Overlay -->
{#if lightbox}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div
    class="fixed inset-0 z-[70] bg-black/85 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 gap-4"
    onclick={() => lightbox = null}
  >
    <div class="w-full max-w-[96rem] flex items-center justify-between text-white/80 text-xs sm:text-sm px-2">
      <span>{lightbox.caption}</span>
      <button
        type="button"
        class="interactable px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium cursor-pointer"
        data-type="action"
        onclick={() => lightbox = null}
      >
        ESC / {locale === 'en' ? 'Close' : 'Chiudi'}
      </button>
    </div>
    <div class="w-full max-w-[96rem] max-h-[85vh] flex items-center justify-center" onclick={(e) => e.stopPropagation()}>
      {#if previewTheme === 'light'}
        <img src={lightbox.light} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto rounded-2xl border border-white/15 shadow-2xl" />
      {:else if previewTheme === 'dark'}
        <img src={lightbox.dark} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto rounded-2xl border border-white/15 shadow-2xl" />
      {:else}
        <img src={lightbox.light} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto rounded-2xl border border-white/15 shadow-2xl block dark:hidden" />
        <img src={lightbox.dark} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto rounded-2xl border border-white/15 shadow-2xl hidden dark:block" />
      {/if}
    </div>
  </div>
{/if}
