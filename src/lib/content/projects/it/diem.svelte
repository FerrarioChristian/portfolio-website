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
      Classico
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
      Un Daily OS per il Tempo,<br/>la Concentrazione e le Abitudini.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
      Evoluzione e rebrand completo della precedente versione legacy <em>TimeTrack v0</em> in Java/Spring Boot, <strong>Diem</strong> è un workspace personale multi-utente self-hosted costruito con <strong>TypeScript</strong>, <strong>SvelteKit 5 (Runes)</strong>, <strong>Bun</strong> e <strong>PostgreSQL 17</strong>. Unifica esecuzione in tempo reale, pianificazione con reflow automatico e task paralleli, routine cicliche, localizzazione in 5 lingue, server MCP per agenti AI e un sito di presentazione e documentazione dedicato su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
    </p>
  </section>

  <!-- 1. IMAGE LEFT: TODAY COMMAND CENTER -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/diem/cover-light.jpg"
      alt="Vista Today di Diem in tema chiaro con shell inset, budget giornaliero, sessione attiva e agenda"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/cover-dark.jpg"
      alt="Vista Today di Diem in tema scuro con shell inset, budget giornaliero, sessione attiva e agenda"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Today Command Center &amp;<br/>Tracking Concorrente
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Ospitata nella nuova <strong>shadcn inset shell</strong>, la vista <strong>Today</strong> è pensata per eseguire senza attriti. In cima, <code>DailyBudgetCard</code> calcola in tempo reale le ore di veglia residue, il carico pianificato rimanente e il margine libero fino all'orario di sonno.
      </p>
      <ul class="flex flex-col gap-[1.25rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Timer Persistente &amp; Pomodoro:</strong>
          Un indicatore globale sempre visibile nell'header monitora la sessione attiva (con blocco Pomodoro opzionale), permettendo il tracciamento parallelo di più attività distinte con protezione da duplicati via indice SQL parziale.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Ergonomia Keyboard-First:</strong>
          Navigazione in stile Vim (<code>j</code>/<code>k</code>, <code>g g</code>) e scorciatoie dirette ispirate a Linear (<code>S</code> per avviare/fermare, <code>C</code> per Pomodoro, <code>X</code> per completare, <code>Mod+K</code> per la Command Palette).
        </li>
      </ul>
    </div>
  </section>

  <!-- 2. IMAGE RIGHT: TOMORROW PLANNER, REFLOW & PARALLEL TASKS -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Pianificazione Serale,<br/>Day Reflow &amp; Task Paralleli
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        La vista <strong>Tomorrow</strong> separa nettamente l'esecuzione dalla pianificazione, aiutando a costruire una giornata sostenibile bilanciando progetti, routine cicliche ed eventi esterni.
      </p>
      <ul class="flex flex-col gap-[1.25rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Cascade Reschedule, Reflow &amp; Parallel Tasks:</strong>
          Il motore di riordino supporta ricalcolo a cascata, <strong>Day Reflow</strong> in 1 click, scambio inline tra blocchi adiacenti e gestione esplicita dei <em>task intenzionalmente paralleli</em> (es. ascoltare un podcast durante attività a basso carico cognitivo) senza falsi avvisi di conflitto.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Triage Serale &amp; Ciclo Notturno:</strong>
          La coda <em>Unfinished Today</em> impedisce ai task incompiuti di inquinare silenziosamente il giorno seguente, mentre il motore <code>day-cycle</code> mantiene attiva la giornata corrente fino a due ore oltre l'orario di sonno per chi lavora dopo la mezzanotte.
        </li>
      </ul>
    </div>
    <img
      src="/assets/projects/diem/tomorrow-light.jpg"
      alt="Pianificatore Tomorrow di Diem in tema chiaro con barra di capacità, Reflow e rilevamento sovrapposizioni"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/tomorrow-dark.jpg"
      alt="Pianificatore Tomorrow di Diem in tema scuro con barra di capacità, Reflow e rilevamento sovrapposizioni"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
  </section>

  <!-- 3. IMAGE LEFT: UNIFIED CALENDAR & WEEK TIME-GRID -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/diem/calendar-light.jpg"
      alt="Calendario settimanale Diem in tema chiaro con blocchi orari, routine ed eventi"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/calendar-dark.jpg"
      alt="Calendario settimanale Diem in tema scuro con blocchi orari, routine ed eventi"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Calendario Unificato &amp;<br/>Time-Grid Settimanale
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        La griglia settimanale (<code>wakeTime</code> &ndash; <code>bedTime</code>) e la vista mensile fondono in un unico modello mentale quattro entità distinte: <strong>Activity Block</strong>, <strong>Activity Todo</strong>, <strong>Routine proiettate</strong> ed <strong>Eventi</strong>.
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        Gli slot liberi emergono immediatamente a colpo d'occhio, mentre i menu contestuali su celle, intestazioni e blocchi consentono di creare, posticipare o riprogrammare qualsiasi impegno tramite scorciatoie o pannello laterale <code>DayAgendaSheet</code>.
      </p>
    </div>
  </section>

  <!-- 4. IMAGE RIGHT: CYCLIC ROUTINES & CONSISTENCY HEATMAP -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Routine Cicliche &amp;<br/>Heatmap di Costanza
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Le abitudini supportano sia intervalli mobili (<em>ogni N giorni dal completamento</em>) sia cadenze ancorate ai giorni ISO della settimana, organizzabili in <strong>Routine Groups</strong> con checklist multi-step e pagine di dettaglio riprogettate.
      </p>
      <ul class="flex flex-col gap-[1.25rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Session Runner a Doppia Modalità:</strong>
          <em>Calibration Mode</em> cronometra gli step mostrando lo scarto reale rispetto alla stima (con calibrazione in 1 click), mentre <em>Flow Mode</em> fa avanzare automaticamente il countdown.
        </li>
        <li>
          <strong class="text-gray-900 dark:text-white font-semibold">Heatmap a 26 Settimane &amp; Undo Atomico:</strong>
          Ogni completamento salva la data locale reale (<code>YYYY-MM-DD</code>) evitando derive da fuso orario, genera una heatmap in stile GitHub filtrabile per routine e crea una sessione di tracking collegata annullabile atomicamente.
        </li>
      </ul>
    </div>
    <img
      src="/assets/projects/diem/routines-light.jpg"
      alt="Heatmap di costanza delle routine di Diem su 26 settimane in tema chiaro"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/routines-dark.jpg"
      alt="Heatmap di costanza delle routine di Diem su 26 settimane in tema scuro"
      class="w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
  </section>

  <!-- 5. IMAGE LEFT: RETROSPECTIVE ANALYTICS -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/diem/stats-light.jpg"
      alt="Statistiche retrospettive di Diem in tema chiaro con grafici LayerChart e distribuzione focus"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 block dark:hidden"
    />
    <img
      src="/assets/projects/diem/stats-dark.jpg"
      alt="Statistiche retrospettive di Diem in tema scuro con grafici LayerChart e distribuzione focus"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem] border border-gray-200 dark:border-white/10 hidden dark:block"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Analitiche Retrospettive &amp;<br/>Taglio a Mezzanotte
      </h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Le statistiche su <strong>Today</strong>, <strong>This Week</strong>, <strong>Last 30 Days</strong> e intervalli personalizzati distinguono con precisione matematica il tempo reale trascorso (<em>Wall-Clock Tracked</em> tramite merge di intervalli sovrapposti) dal tempo attribuito alle singole attività (<em>Attributed Activity Time</em>).
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        Le sessioni che attraversano la mezzanotte vengono suddivise esattamente allo scoccare delle <code>00:00</code> locali (<code>splitSessionByDay</code>), alimentando i grafici interattivi <strong>LayerChart</strong> per categoria, la ripartizione cognitiva e il trend del sonno.
      </p>
    </div>
  </section>

  <!-- BOX FINALE: SOTTO IL COFANO -->
  <section class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Sotto il Cofano</h3>
    <p class="text-[1.2rem] text-gray-500 dark:text-gray-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-[4rem]">
      Dalla riscrittura da Java/Spring Boot alle scelte ingegneristiche su SvelteKit 5, i18n multilingua, dominio puro, MCP e documentazione.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-blue-500">
          SvelteKit 5 Runes, Inset Shell &amp; 5 Lingue
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Riscrittura completa su runtime <strong>Bun</strong> e <strong>Svelte 5</strong> (modalità Runes rigorosa con <code>$state</code>, <code>$derived</code> ed <code>$effect</code>), <strong>Tailwind CSS v4</strong> e <code>shadcn-svelte</code> (shell inset). Localizzazione compile-time type-safe in <strong>5 lingue</strong> (EN, IT, FR, DE, ES) tramite <strong>Paraglide JS</strong> con cambio lingua live in Settings.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-emerald-500">
          PostgreSQL 17, Drizzle ORM &amp; Sicurezza
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Sessioni stateful su PostgreSQL (cookie <code>HttpOnly</code> con hash SHA-256) e password cifrate con <code>scrypt</code> + <code>timingSafeEqual</code>. Ogni service impone l'isolamento multi-tenant tramite <code>userId</code> verificando la proprietà di ogni foreign key, con indici parziali unici per i timer concorrenti e migrazioni automatiche all'avvio Docker.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-violet-500">
          Motore di Dominio Puro &amp; Schedule Reflow
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Tutta la logica critica &mdash; ricorrenze, proiezioni su calendario, reflow a cascata e gestione dei task paralleli (<code>schedule-reorder.ts</code>), ciclo notturno e splitting a mezzanotte su date <code>YYYY-MM-DD</code> &mdash; risiede in moduli TypeScript puri verificati in pochi millisecondi da <code>bun test</code>.
        </p>
      </div>

      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-cyan-500">
          Server MCP &amp; Sito Documentazione
        </h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Diem integra un server <strong>Model Context Protocol (MCP)</strong> dual-transport (<code>stdio</code> e Streamable HTTP) protetto da Personal Access Token con scope granulari per lettura, timer e pianificazione, accompagnato dal portale di presentazione e documentazione MDsveX su <a href="https://docs.diem.ferraa.it" target="_blank" rel="noopener noreferrer" class="underline font-medium text-black dark:text-white hover:opacity-80">docs.diem.ferraa.it</a>.
        </p>
      </div>
    </div>
  </section>

</div>
{/if}
