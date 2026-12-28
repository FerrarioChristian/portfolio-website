<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import AcademicDetailModal from '$lib/components/AcademicDetailModal.svelte';
  import { academicDegrees } from '$lib/data/academic';
  import { educationMilestones } from '$lib/data/about';
  import { getLocale, t } from '$lib/i18n/locale.svelte';

  let locale = $derived(getLocale());

  const milestones = $derived(
    educationMilestones.map((m) => ({
      id: m.id,
      period: typeof m.period === 'string' ? m.period : t(m.period),
      title: t(m.title),
      subtitle: t(m.institution),
      tag: typeof m.tag === 'string' ? m.tag : t(m.tag),
      tagColor: m.tagColor,
      icon: m.icon,
      hasDetails: m.hasDetails
    }))
  );

  let activeDegreeId = $state<'magistrale' | 'triennale' | null>(null);

  function openDegreeModal(id: 'magistrale' | 'triennale') {
    activeDegreeId = id;
  }

  function closeDegreeModal() {
    activeDegreeId = null;
  }
</script>

<section
  id="about"
  class="lg:snap-start relative py-6 lg:py-8 min-h-[85vh] lg:min-h-[92vh] lg:mx-20 mx-[5%] box-border flex flex-col justify-center"
>
  <div class="w-full max-w-[92rem] mx-auto flex flex-col justify-between">
    <!-- Header aligned with site typography style -->
    <div class="text-center mb-4 lg:mb-5">
      <p class="font-semibold text-sm sm:text-base text-zinc-600 dark:text-zinc-300 text-center mb-1">
        {locale === 'it' ? 'Percorso & Formazione' : 'Background & Journey'}
      </p>
      <h2 class="heading-section text-center text-black dark:text-white">
        {locale === 'it' ? 'Chi Sono' : 'About Me'}
      </h2>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      <!-- Left: Profile Summary Card (5 cols) -->
      <div class="lg:col-span-5 radius-card p-5 sm:p-6 flex flex-col justify-between text-left">
        <div>
          <div class="flex items-center gap-3.5 mb-3.5">
            <div class="w-12 h-12 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold text-lg shadow-sm shrink-0">
              CF
            </div>
            <div>
              <h3 class="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight leading-tight whitespace-nowrap">
                Christian Ferrario
              </h3>
              <p class="text-xs sm:text-sm uppercase font-mono tracking-wider text-zinc-500 dark:text-zinc-400">
                Software Engineer • M.Sc.
              </p>
            </div>
          </div>

          <p class="text-sm sm:text-[0.95rem] text-zinc-700 dark:text-zinc-300 font-light leading-relaxed mb-4">
            {locale === 'it'
              ? 'Focalizzato sullo sviluppo di sistemi ad alte prestazioni, architetture backend scalabili e interfacce web reattive. Mi appassiona trasformare sfide algoritmiche complesse in codice efficiente, verificabile e manutenibile.'
              : 'Focused on high-performance systems engineering, scalable backend architectures, and refined web interfaces. Passionate about translating complex algorithmic challenges into clean, maintainable software.'}
          </p>

          <div class="py-3 sm:py-3.5 radius-inner bg-white dark:bg-black space-y-2 text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 mb-5">
            <div class="flex justify-between items-center">
              <span>{locale === 'it' ? 'Ateneo:' : 'University:'}</span>
              <span class="text-black dark:text-white font-medium">Milano-Bicocca</span>
            </div>
            <div class="flex justify-between items-center">
              <span>{locale === 'it' ? 'Focus:' : 'Focus:'}</span>
              <span class="text-black dark:text-white font-medium">Systems, Full-Stack, IoT</span>
            </div>
            <div class="flex justify-between items-center">
              <span>{locale === 'it' ? 'Località:' : 'Location:'}</span>
              <span class="text-black dark:text-white font-medium">{locale === 'it' ? 'Milano / Lecco' : 'Milan / Lecco'}</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-2.5">
          <Button
            variant="filled"
            size="md"
            href="/experience"
            data-sveltekit-preload-data="hover"
            data-type="internal"
            class="w-full !flex items-center justify-between text-sm sm:text-base"
          >
            <span class="flex items-center gap-2.5">
              <span class="material-symbols-rounded text-xl">work</span>
              <span>{locale === 'it' ? 'Esperienze & Studi' : 'Experience & Education'}</span>
            </span>
            <span class="material-symbols-rounded text-xl">arrow_forward</span>
          </Button>

          <Button
            variant="outline"
            size="md"
            href="/about"
            data-sveltekit-preload-data="hover"
            data-type="internal"
            class="w-full !flex items-center justify-between text-sm sm:text-base"
          >
            <span class="flex items-center gap-2.5">
              <span class="material-symbols-rounded text-xl">terminal</span>
              <span>{locale === 'it' ? 'Conoscimi Meglio' : 'Get to Know Me'}</span>
            </span>
            <span class="material-symbols-rounded text-xl">arrow_forward</span>
          </Button>

          <div class="flex gap-2.5 pt-1">
            <Button
              variant="outline"
              size="sm"
              href="/assets/CV Christian Ferrario.pdf"
              target="_blank"
              class="flex-1"
            >
              {locale === 'it' ? 'Scarica CV' : 'Download CV'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              href="#contact"
              class="flex-1"
            >
              {locale === 'it' ? 'Contattami' : 'Get in Touch'}
            </Button>
          </div>
        </div>
      </div>

      <!-- Right: Geometric Vertical Timeline (7 cols) -->
      <div class="lg:col-span-7 min-w-0 flex flex-col justify-between">
        <div class="relative">
          <!-- Continuous Spine Line (Mathematically Centered at x=20px mobile, x=22px desktop) -->
          <div class="absolute left-[19px] sm:left-[21px] top-3.5 bottom-3.5 w-[2px] bg-zinc-200 dark:bg-white/10"></div>

          <!-- Timeline Items -->
          <div class="space-y-2.5 sm:space-y-3">
          {#each milestones as m}
            <div class="flex items-start gap-3 sm:gap-4 group">
              <!-- Geometric Node Column (No circle, larger icon with spine mask) -->
              <div class="relative z-10 w-10 sm:w-11 flex justify-center shrink-0 pt-2 sm:pt-2.5">
                <span class="material-symbols-rounded text-2xl sm:text-3xl text-black dark:text-white bg-white dark:bg-black py-1 leading-none">
                  {m.icon}
                </span>
              </div>

              <!-- Content Card (Interactive inspect modal on click for university degrees) -->
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <div
                class="flex-1 min-w-0 bg-white dark:bg-black border border-zinc-200 dark:border-white/10 radius-inner p-3 sm:p-3.5 shadow-sm transition-all duration-200
                  {m.hasDetails || m.id === 'projects'
                    ? 'interactable cursor-pointer hover:border-zinc-400 dark:hover:border-white/30 hover:shadow-md'
                    : '' }"
                data-type={m.hasDetails ? 'inspect' : m.id === 'projects' ? 'internal' : undefined}
                role={m.hasDetails || m.id === 'projects' ? 'button' : undefined}
                tabindex={m.hasDetails || m.id === 'projects' ? 0 : undefined}
                onclick={() => {
                  if (m.hasDetails) openDegreeModal(m.id as 'magistrale' | 'triennale');
                  else if (m.id === 'projects') document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onkeydown={(e) => {
                  if ((m.hasDetails || m.id === 'projects') && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    if (m.hasDetails) openDegreeModal(m.id as 'magistrale' | 'triennale');
                    else if (m.id === 'projects') document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                <div class="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                  <span class="font-mono text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 tracking-wider">
                    {m.period}
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border {m.tagColor}">
                    {m.tag}
                  </span>
                </div>

                <h4 class="text-base sm:text-lg font-bold text-black dark:text-white leading-snug">
                  {m.title}
                </h4>

                <div class="flex items-center justify-between gap-2">
                  <p class="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium truncate">
                    {m.subtitle}
                  </p>
                  {#if m.hasDetails}
                    <span class="inline-flex items-center gap-1 text-[0.72rem] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors shrink-0">
                      <span class="hidden sm:inline">{locale === 'it' ? 'Esami & tesi' : 'Grades & thesis'}</span>
                      <span class="material-symbols-rounded text-sm">arrow_forward</span>
                    </span>
                  {:else if m.id === 'projects'}
                    <span class="inline-flex items-center gap-1 text-[0.72rem] sm:text-xs font-medium text-zinc-500 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors shrink-0">
                      <span class="hidden sm:inline">{locale === 'it' ? 'Vai ai progetti' : 'View projects'}</span>
                      <span class="material-symbols-rounded text-sm">arrow_forward</span>
                    </span>
                  {/if}
                </div>
              </div>
            </div>
          {/each}
          </div>
        </div>

        <!-- Prominent Experience Referral Callout Card -->
        <div class="mt-4 sm:mt-5 ml-0 sm:ml-12 p-3.5 sm:p-4 radius-inner bg-white dark:bg-black flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0 w-full sm:w-auto">
            <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center shrink-0">
              <span class="material-symbols-rounded text-xl text-black dark:text-white">work_history</span>
            </div>
            <div class="min-w-0 flex-1">
              <h4 class="text-xs sm:text-sm font-bold text-black dark:text-white leading-tight">
                {locale === 'it' ? 'Esperienze in Azienda & Progetti Personali' : 'Industry Experience & Personal Setups'}
              </h4>
              <p class="text-xs text-zinc-500 dark:text-zinc-400 font-light leading-snug mt-0.5">
                {locale === 'it' ? 'Efebia, Elemaster, ASST Lecco, Home Lab' : 'Efebia, Elemaster, ASST Lecco, Home Lab'}
              </p>
            </div>
          </div>
          <Button
            variant="filled"
            size="sm"
            href="/experience"
            data-type="internal"
            data-sveltekit-preload-data="hover"
            class="!inline-flex items-center gap-2 shrink-0"
          >
            <span>{locale === 'it' ? 'Esperienze' : 'Experience'}</span>
            <span class="material-symbols-rounded text-base">arrow_forward</span>
          </Button>
        </div>
      </div>
    </div>
  </div>

  <!-- Academic Career Detail Modal (Inspect & Transcript) -->
  <AcademicDetailModal
    degree={activeDegreeId ? academicDegrees[activeDegreeId] : null}
    onclose={closeDegreeModal}
  />
</section>
