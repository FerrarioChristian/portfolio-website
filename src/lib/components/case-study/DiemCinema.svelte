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

<div class="flex flex-col gap-[6.5rem] pb-[4rem]">
  <!-- HERO -->
  <section class="text-center max-w-[58rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4.2rem] font-bold tracking-tight mb-[1.5rem] leading-[1.08] dark:text-white">
      {#if locale === 'en'}
        A Personal Workspace for<br/>Time, Focus &amp; Habits.
      {:else}
        Un Workspace Personale per<br/>Tempo, Concentrazione e Abitudini.
      {/if}
    </h2>
    <p class="text-[1.15rem] lg:text-[1.35rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-8">
      {#if locale === 'en'}
        Born as a complete ground-up rewrite of the university project <em>TimeTrack v0</em> into a long-term product, <strong>Diem</strong> is a self-hosted personal productivity workspace built with <strong>TypeScript</strong>, <strong>SvelteKit 5 (Runes)</strong>, <strong>Bun</strong>, and <strong>PostgreSQL 17</strong> — unifying live tracking, cascade day reflow, cyclic routines, 5-language localization, a built-in MCP server, and docs at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
      {:else}
        Nato come riscrittura completa da zero del progetto universitario <em>TimeTrack v0</em> in un progetto a lungo termine, <strong>Diem</strong> è un workspace personale self-hosted costruito con <strong>TypeScript</strong>, <strong>SvelteKit 5 (Runes)</strong>, <strong>Bun</strong> e <strong>PostgreSQL 17</strong> — che unisce tracking live, day reflow a cascata, routine cicliche, localizzazione in 5 lingue, server MCP integrato e documentazione su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
      {/if}
    </p>

    <!-- Preview Theme Peek Control -->
    <div class="inline-flex items-center gap-1 p-1 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-950 text-xs">
      <span class="px-2.5 text-zinc-400 dark:text-zinc-500 font-mono uppercase tracking-wider">
        {locale === 'en' ? 'UI Theme' : 'Tema UI'}
      </span>
      {#each (['auto', 'light', 'dark'] as const) as mode}
        <button
          type="button"
          class="interactable px-3 py-1 rounded-full font-medium transition-colors cursor-pointer {previewTheme === mode ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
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
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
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
      <div class="lg:col-span-7">
        <p class="text-[1.08rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Framed inside the redesigned <strong>shadcn inset shell</strong>, <strong>Today</strong> surfaces your remaining awake hours, scheduled load, active tracking session, and Quick Start favorites in one distraction-free command center.
          {:else}
            Ospitata nella nuova <strong>shadcn inset shell</strong>, la vista <strong>Today</strong> mette in primo piano ore di veglia residue, carico pianificato, sessione attiva e preferiti <em>Quick Start</em> in un unico centro di comando privo di distrazioni.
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
      onclick={() => openLightbox('/assets/projects/diem/cover-light.jpg', '/assets/projects/diem/cover-dark.jpg', 'Diem Today Command Center', locale === 'en' ? 'Today Command Center — Live waking budget, persistent timer pill & Quick Start' : 'Today Command Center — Budget di veglia live, timer persistente e Quick Start')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/cover-light.jpg', '/assets/projects/diem/cover-dark.jpg', 'Diem Today Command Center', 'Today Command Center'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/cover-light.jpg" alt="Diem Today Command Center (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/cover-dark.jpg" alt="Diem Today Command Center (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else}
        <img src="/assets/projects/diem/cover-light.jpg" alt="Diem Today Command Center (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl block dark:hidden radius-card" />
        <img src="/assets/projects/diem/cover-dark.jpg" alt="Diem Today Command Center (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl hidden dark:block radius-card" />
      {/if}
    </div>

    <!-- Deep-Dive Details Below Image -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200/80 dark:border-white/10">
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Persistent Header Timer, Pomodoro & Concurrency' : 'Timer Persistente, Pomodoro & Concorrenza'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            A global pill in the top header keeps active timers reachable from every route and integrates configurable Pomodoro focus blocks with automatic session wrap-up. Multiple distinct activities can be tracked in parallel, while a partial unique SQL index on <code>activity_sessions</code> prevents duplicate running timers on the same activity.
          {:else}
            Una pillola globale nell'header mantiene i timer sempre raggiungibili da qualunque pagina e integra blocchi Pomodoro configurabili con chiusura assistita della sessione. È possibile tracciare più attività distinte in parallelo, mentre un indice SQL parziale unico su <code>activity_sessions</code> impedisce duplicati sulla stessa attività.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Linear-Style Shortcuts & Vim Navigation' : 'Scorciatoie Linear-Style & Navigazione Vim'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Designed for mouse-optional execution via a single typed registry (<code>SHORTCUT_DEFS</code>): traverse lists with <code>j</code>/<code>k</code> and <code>g g</code>, start or stop timers directly with <code>S</code>, launch a 25m Pomodoro with <code>C</code>, complete tasks with <code>X</code>, undo toasts with <code>U</code>, or jump anywhere with <code>Mod+K</code>.
          {:else}
            Progettata per operare interamente da tastiera grazie a un registro tipizzato unico (<code>SHORTCUT_DEFS</code>): scorri le righe con <code>j</code>/<code>k</code> e <code>g g</code>, avvia o ferma i timer con <code>S</code>, apri un Pomodoro con <code>C</code>, completa con <code>X</code>, annulla l'ultimo toast con <code>U</code> o apri la Command Palette con <code>Mod+K</code>.
          {/if}
        </p>
      </div>
    </div>
  </section>

  <!-- 02. FULL-BLEED CINEMA: TOMORROW PLANNER, REFLOW & PARALLEL TASKS -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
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
      <div class="lg:col-span-7">
        <p class="text-[1.08rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            <strong>Tomorrow</strong> separates planning from execution: a live capacity strip balances projects, routines, and events while flagging time-block overlaps and surfacing unfinished items from today.
          {:else}
            <strong>Tomorrow</strong> separa nettamente pianificazione ed esecuzione: la barra di capacità bilancia progetti, routine ed eventi evidenziando eventuali conflitti orari e raccogliendo i task incompiuti della giornata corrente.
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
      onclick={() => openLightbox('/assets/projects/diem/tomorrow-light.jpg', '/assets/projects/diem/tomorrow-dark.jpg', 'Diem Tomorrow Planner', locale === 'en' ? 'Tomorrow Planner — Capacity strip, Day Reflow, overlap detection & Unfinished Today triage' : 'Tomorrow Planner — Barra capacità, Day Reflow, rilevamento conflitti e triage serale')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/tomorrow-light.jpg', '/assets/projects/diem/tomorrow-dark.jpg', 'Diem Tomorrow Planner', 'Tomorrow Planner'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/tomorrow-light.jpg" alt="Diem Tomorrow Planner (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/tomorrow-dark.jpg" alt="Diem Tomorrow Planner (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else}
        <img src="/assets/projects/diem/tomorrow-light.jpg" alt="Diem Tomorrow Planner (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl block dark:hidden radius-card" />
        <img src="/assets/projects/diem/tomorrow-dark.jpg" alt="Diem Tomorrow Planner (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl hidden dark:block radius-card" />
      {/if}
    </div>

    <!-- Deep-Dive Details Below Image -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200/80 dark:border-white/10">
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Cascade Reschedule, Day Reflow & Parallel Tasks' : 'Cascade Reschedule, Day Reflow & Task Paralleli'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Powered by <code>schedule-reorder.ts</code>, the planner supports 1-click <strong>Day Reflow</strong> to pack or shift blocks cleanly, inline swaps between adjacent items, and explicit <em>parallel task</em> flags (e.g. listening to a podcast during a low-focus chore) that suppress false overlap warnings while keeping real collisions visible.
          {:else}
            Basato su <code>schedule-reorder.ts</code>, il pianificatore supporta <strong>Day Reflow</strong> in 1 click per compattare o traslare i blocchi, scambi inline tra elementi adiacenti e un flag esplicito per i <em>task paralleli</em> (es. ascoltare un podcast durante attività a basso focus) che elimina i falsi avvisi di sovrapposizione preservando i conflitti reali.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Evening Triage & Overnight Day-Cycle' : 'Triage Serale & Ciclo Notturno'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Unfinished items from today wait in the dedicated <em>Unfinished Today</em> inbox so you deliberately Move or Skip them instead of letting yesterday's backlog silently pollute tomorrow. For night owls whose bedtime wraps past midnight, <code>day-cycle.ts</code> keeps the active day open until two hours past bedtime.
          {:else}
            I task non completati oggi confluiscono nella coda <em>Unfinished Today</em> per decidere consapevolmente se spostarli o saltarli, evitando l'accumulo silenzioso di arretrati. Per chi lavora dopo la mezzanotte, <code>day-cycle.ts</code> mantiene attiva la giornata fino a due ore oltre l'orario di sonno impostato.
          {/if}
        </p>
      </div>
    </div>
  </section>

  <!-- 03. FULL-BLEED CINEMA: UNIFIED CALENDAR -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
          03 / Calendar &amp; Time-Grid
        </span>
        <h3 class="text-[2rem] lg:text-[2.6rem] font-bold tracking-tight leading-tight dark:text-white">
          {#if locale === 'en'}
            Unified Calendar &amp;<br/>Hourly Week Grid
          {:else}
            Calendario Unificato &amp;<br/>Time-Grid Settimanale
          {/if}
        </h3>
      </div>
      <div class="lg:col-span-7">
        <p class="text-[1.08rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            The hourly week grid (<code>wakeTime</code> &ndash; <code>bedTime</code>) and month overview bring all planned blocks, todos, projected routines, and events onto one clear timeline where free slots stand out immediately.
          {:else}
            La griglia settimanale oraria (<code>wakeTime</code> &ndash; <code>bedTime</code>) e la vista mensile riuniscono blocchi pianificati, todo, routine proiettate ed eventi su una sola timeline dove gli slot liberi emergono all'istante.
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
      onclick={() => openLightbox('/assets/projects/diem/calendar-light.jpg', '/assets/projects/diem/calendar-dark.jpg', 'Diem Unified Calendar', locale === 'en' ? 'Unified Weekly Time-Grid — Activity Blocks, Todos, Projected Routines & Events' : 'Calendario Settimanale Unificato — Activity Block, Todo, Routine ed Eventi')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/calendar-light.jpg', '/assets/projects/diem/calendar-dark.jpg', 'Diem Unified Calendar', 'Unified Calendar'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/calendar-light.jpg" alt="Diem Weekly Calendar (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/calendar-dark.jpg" alt="Diem Weekly Calendar (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else}
        <img src="/assets/projects/diem/calendar-light.jpg" alt="Diem Weekly Calendar (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl block dark:hidden radius-card" />
        <img src="/assets/projects/diem/calendar-dark.jpg" alt="Diem Weekly Calendar (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl hidden dark:block radius-card" />
      {/if}
    </div>

    <!-- Deep-Dive Details Below Image -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200/80 dark:border-white/10">
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Four Core Entities, One Mental Model' : 'Quattro Entità, Un Solo Modello Mentale'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            <strong>Activity Blocks</strong> (dedicated time targets without creating formal tasks), <strong>Activity Todos</strong>, <strong>Projected Routines</strong>, and external <strong>Events</strong> share consistent terminology, focus-level dots, and period KPIs across Week, Month, Tomorrow, and Today.
          {:else}
            <strong>Activity Block</strong> (blocchi di tempo dedicati senza creare task formali), <strong>Activity Todo</strong>, <strong>Routine proiettate</strong> ed <strong>Eventi</strong> condividono terminologia, indicatori di focus e KPI di periodo coerenti tra Settimana, Mese, Tomorrow e Today.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Context Menus & DayAgendaSheet' : 'Menu Contestuali & DayAgendaSheet'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Right-clicking any empty hour slot, timed block, or day header opens contextual actions to schedule, move, postpone, or adjust duration immediately. Clicking a day opens <code>DayAgendaSheet</code> for a full breakdown of planned vs tracked work without leaving the calendar.
          {:else}
            Il click destro su slot orari vuoti, blocchi o intestazioni giorno apre azioni contestuali per creare, spostare, posticipare o modificare durate all'istante. Cliccando un giorno si apre <code>DayAgendaSheet</code> con il confronto completo tra pianificato e tracciato senza abbandonare la vista.
          {/if}
        </p>
      </div>
    </div>
  </section>

  <!-- 04. FULL-BLEED CINEMA: CYCLIC ROUTINES & HEATMAP -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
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
        <p class="text-[1.08rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            The redesigned Routines Statistics view tracks on-time rates, weekly completion duration, and a 26-week GitHub-style Consistency Heatmap filterable down to individual habits with live streak recalculation.
          {:else}
            La vista Statistiche delle Routine monitora puntualità, tempo reale settimanale e una Heatmap di Costanza su 26 settimane in stile GitHub filtrabile per singola abitudine con ricalcolo istantaneo delle streak.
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
        <img src="/assets/projects/diem/routines-light.jpg" alt="Diem Routines Heatmap (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/routines-dark.jpg" alt="Diem Routines Heatmap (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else}
        <img src="/assets/projects/diem/routines-light.jpg" alt="Diem Routines Heatmap (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl block dark:hidden radius-card" />
        <img src="/assets/projects/diem/routines-dark.jpg" alt="Diem Routines Heatmap (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl hidden dark:block radius-card" />
      {/if}
    </div>

    <!-- Deep-Dive Details Below Image -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200/80 dark:border-white/10">
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Dual-Mode Guided Session Runner' : 'Session Runner Guidato a Doppia Modalità'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Routines support floating intervals (<code>DAYS_INTERVAL</code>) or fixed ISO weekdays (<code>WEEKLY_DAYS</code>), grouped into playlists with composable checklist steps. Run them in <em>Calibration Mode</em> (stopwatch with real vs estimated delta and 1-click estimate update) or <em>Flow Mode</em> (auto-advancing countdown with <code>+1 min</code> extend).
          {:else}
            Le routine supportano intervalli mobili (<code>DAYS_INTERVAL</code>) o giorni ISO fissi (<code>WEEKLY_DAYS</code>), raggruppabili in playlist con checklist multi-step. Si eseguono in <em>Calibration Mode</em> (cronometro con delta rispetto alla stima e calibrazione in 1 click) oppure in <em>Flow Mode</em> (countdown automatico con estensione <code>+1 min</code>).
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Timezone-Safe Streaks & Atomic Undo' : 'Streak Timezone-Safe & Undo Atomico'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Every completion persists a local calendar date (<code>YYYY-MM-DD</code>) alongside its UTC timestamp so heatmaps never drift across midnight. Completing a routine linked to an activity automatically logs a linked <code>activity_session</code> that can be reverted atomically in one click.
          {:else}
            Ogni completamento salva la data locale reale (<code>YYYY-MM-DD</code>) accanto al timestamp UTC così la heatmap non subisce mai derive da fuso orario. Completare una routine associata a un'attività registra automaticamente una <code>activity_session</code> collegata, annullabile atomicamente in un solo click.
          {/if}
        </p>
      </div>
    </div>
  </section>

  <!-- 05. FULL-BLEED CINEMA: RETROSPECTIVE ANALYTICS -->
  <section class="flex flex-col gap-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
      <div class="lg:col-span-5">
        <span class="block font-mono text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
          05 / Retrospective Analytics
        </span>
        <h3 class="text-[2rem] lg:text-[2.6rem] font-bold tracking-tight leading-tight dark:text-white">
          {#if locale === 'en'}
            Wall-Clock Merging &amp;<br/>Midnight Splitting
          {:else}
            Wall-Clock Merging &amp;<br/>Taglio a Mezzanotte
          {/if}
        </h3>
      </div>
      <div class="lg:col-span-7">
        <p class="text-[1.08rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Retrospective analytics across Today, This Week, Last 30 Days, and custom ranges pair interactive <strong>LayerChart</strong> category bars with cognitive focus splits, top activities, and sleep trends.
          {:else}
            Le statistiche retrospettive su Today, This Week, Last 30 Days e intervalli personalizzati affiancano i grafici interattivi <strong>LayerChart</strong> per categoria alla distribuzione del focus cognitivo, top attività e trend del sonno.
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
      onclick={() => openLightbox('/assets/projects/diem/stats-light.jpg', '/assets/projects/diem/stats-dark.jpg', 'Diem Retrospective Analytics', locale === 'en' ? 'Retrospective Analytics — Wall-Clock vs Attributed Time, LayerChart & Focus Distribution' : 'Analitiche Retrospettive — Wall-Clock vs Attributed Time, LayerChart e Focus')}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox('/assets/projects/diem/stats-light.jpg', '/assets/projects/diem/stats-dark.jpg', 'Diem Retrospective Analytics', 'Retrospective Analytics'); } }}
    >
      {#if previewTheme === 'light'}
        <img src="/assets/projects/diem/stats-light.jpg" alt="Diem Statistics (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else if previewTheme === 'dark'}
        <img src="/assets/projects/diem/stats-dark.jpg" alt="Diem Statistics (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl radius-card" />
      {:else}
        <img src="/assets/projects/diem/stats-light.jpg" alt="Diem Statistics (Light)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl block dark:hidden radius-card" />
        <img src="/assets/projects/diem/stats-dark.jpg" alt="Diem Statistics (Dark)" class="w-full h-auto object-cover border border-zinc-200 dark:border-white/10 shadow-2xl hidden dark:block radius-card" />
      {/if}
    </div>

    <!-- Deep-Dive Details Below Image -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200/80 dark:border-white/10">
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Wall-Clock Tracked vs Attributed Activity Time' : 'Wall-Clock Tracked vs Attributed Activity Time'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            When two activities run concurrently, naive sums inflate your day beyond 24 hours. Diem computes both <em>Wall-Clock Tracked</em> (via pure interval merging) and <em>Attributed Activity Time</em>, while <code>splitSessionByDay</code> slices cross-midnight sessions precisely at local <code>00:00</code> so historical charts never shift.
          {:else}
            Quando due attività girano in parallelo, sommare ingenuamente le durate altera il totale giornaliero. Diem calcola separatamente il <em>Wall-Clock Tracked</em> (tramite merge di intervalli) e l'<em>Attributed Activity Time</em>, mentre <code>splitSessionByDay</code> taglia le sessioni a cavallo della mezzanotte esattamente alle <code>00:00</code> locali.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-semibold text-zinc-900 dark:text-white mb-2">
          {locale === 'en' ? 'Focus Hierarchy & Non-Warning Color System' : 'Gerarchia Focus & Palette Non-Warning'}
        </h4>
        <p class="text-[1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            To avoid visual collisions, red/amber/green dots are reserved strictly for cognitive focus tiers (<em>Deep Focus</em>, <em>Medium Focus</em>, <em>No Brain</em>) and conflict alerts, while category charts use a curated 8-color non-warning palette alongside 7-day sleep averages.
          {:else}
            Per evitare collisioni visive, i pallini rosso/ambra/verde sono riservati esclusivamente ai tre livelli di focus cognitivo (<em>Deep Focus</em>, <em>Medium Focus</em>, <em>No Brain</em>) e agli avvisi di conflitto, mentre i grafici di categoria adottano una palette dedicata a 8 colori non-warning affiancata alle medie del sonno.
          {/if}
        </p>
      </div>
    </div>
  </section>

  <!-- UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2rem] p-8 sm:p-12 lg:p-[4rem] text-center mt-4">
    <h3 class="text-[2.2rem] lg:text-[2.5rem] font-bold tracking-tight mb-4 dark:text-white">
      {locale === 'en' ? 'Under the Hood' : 'Sotto il Cofano'}
    </h3>
    <p class="text-[1.1rem] lg:text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-12">
      {locale === 'en'
        ? 'Architectural evolution from Java/Spring Boot to SvelteKit 5, 5-language i18n, pure domain modeling, MCP tooling, and documentation.'
        : 'Dalla riscrittura da Java/Spring Boot alle scelte ingegneristiche su SvelteKit 5, i18n multilingua, dominio puro, MCP e documentazione.'}
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[60rem] mx-auto">
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-blue-500">
          {locale === 'en' ? 'SvelteKit 5 Runes, Inset Shell & 5 Locales' : 'SvelteKit 5 Runes, Inset Shell & 5 Lingue'}
        </h4>
        <p class="text-[1.02rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Built on <strong>Bun</strong> and <strong>Svelte 5</strong> (strict Runes mode with <code>$state</code>, <code>$derived</code>, <code>$effect</code>), <strong>Tailwind CSS v4</strong>, and <code>shadcn-svelte</code> inset shell. Compile-time type-safe localization across <strong>5 languages</strong> (EN, IT, FR, DE, ES) via <strong>Paraglide JS</strong> with live switching in Settings.
          {:else}
            Costruito su <strong>Bun</strong> e <strong>Svelte 5</strong> (Runes rigorose con <code>$state</code>, <code>$derived</code>, <code>$effect</code>), <strong>Tailwind CSS v4</strong> e shell inset <code>shadcn-svelte</code>. Localizzazione compile-time type-safe in <strong>5 lingue</strong> (EN, IT, FR, DE, ES) con <strong>Paraglide JS</strong> e selettore live in Settings.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-emerald-500">
          {locale === 'en' ? 'PostgreSQL 17, Drizzle ORM & Security' : 'PostgreSQL 17, Drizzle ORM & Sicurezza'}
        </h4>
        <p class="text-[1.02rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Stateful PostgreSQL sessions (SHA-256 <code>HttpOnly</code> cookies) and salted <code>scrypt</code> verification via <code>timingSafeEqual</code>. Strict <code>userId</code> scoping and foreign-key ownership checks in every service, partial unique indexes for concurrent timers, and automatic migrations on Docker boot.
          {:else}
            Sessioni stateful PostgreSQL (cookie <code>HttpOnly</code> SHA-256) e password cifrate con <code>scrypt</code> + <code>timingSafeEqual</code>. Isolamento rigoroso per <code>userId</code> e verifica ownership di ogni foreign key nei service, indici parziali unici per timer concorrenti e migrazioni automatiche all'avvio Docker.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-violet-500">
          {locale === 'en' ? 'Pure Domain Engine & Schedule Reflow' : 'Motore di Dominio Puro & Schedule Reflow'}
        </h4>
        <p class="text-[1.02rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Recurrence rules, calendar projections, cascade reflow &amp; parallel-task scheduling (<code>schedule-reorder.ts</code>), overnight day-cycle, and midnight splitting live in zero-dependency TypeScript modules verified in milliseconds by <code>bun test</code>.
          {:else}
            Ricorrenze, proiezioni calendario, reflow a cascata e task paralleli (<code>schedule-reorder.ts</code>), ciclo notturno e splitting a mezzanotte vivono in moduli TypeScript puri verificati in pochi millisecondi da <code>bun test</code>.
          {/if}
        </p>
      </div>
      <div>
        <h4 class="text-[1.05rem] font-bold dark:text-white uppercase tracking-widest mb-2.5 text-cyan-500">
          {locale === 'en' ? 'MCP Server & Documentation Portal' : 'Server MCP & Sito Documentazione'}
        </h4>
        <p class="text-[1.02rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          {#if locale === 'en'}
            Dual-transport (<code>stdio</code> &amp; Streamable HTTP) <strong>Model Context Protocol (MCP)</strong> server with scoped Personal Access Tokens for read, timer, and planning tools, paired with the MDsveX documentation portal at <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
          {:else}
            Server <strong>Model Context Protocol (MCP)</strong> dual-transport (<code>stdio</code> e Streamable HTTP) con Personal Access Token a scope granulari per lettura, timer e pianificazione, affiancato dal portale MDsveX su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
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
        <img src={lightbox.light} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto radius-card border border-white/15 shadow-2xl" />
      {:else if previewTheme === 'dark'}
        <img src={lightbox.dark} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto radius-card border border-white/15 shadow-2xl" />
      {:else}
        <img src={lightbox.light} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto radius-card border border-white/15 shadow-2xl block dark:hidden" />
        <img src={lightbox.dark} alt={lightbox.alt} class="max-w-full max-h-[85vh] w-auto h-auto radius-card border border-white/15 shadow-2xl hidden dark:block" />
      {/if}
    </div>
  </div>
{/if}
