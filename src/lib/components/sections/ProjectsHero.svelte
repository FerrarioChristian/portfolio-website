<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import { projects } from '$lib/data/projects';
  import { getLocale } from '$lib/i18n/locale.svelte';

  let locale = $derived(getLocale());
  let indexAtBottom = $state(false);

  function handleIndexScroll(e: Event) {
    const el = e.currentTarget as HTMLElement;
    indexAtBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
  }

  function jumpTo(slug: string) {
    const el = document.getElementById(slug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const mainProjects = projects.filter((p) => !p.isMinor);
  const minorProjects = projects.filter((p) => p.isMinor);

  const projectsIndex = [
    ...mainProjects.map((p) => ({
      name: p.title,
      tech: p.technologies.slice(0, 3).join(', '),
      slug: p.slug,
      icon: p.icon ?? 'code'
    })),
    ...(minorProjects.length > 0
      ? [
          {
            name: 'Other Explorations & CS Lab',
            tech: 'Prolog, Lisp, BST, Java Snake',
            slug: 'minor-projects',
            icon: 'folder_open'
          }
        ]
      : [])
  ];
</script>

<div class="w-full max-w-368 m-auto flex flex-col justify-between pt-1 pb-4">
  <div class="flex items-center justify-between w-full mb-3 sm:mb-4">
    <a
      href="/"
      data-sveltekit-preload-data="hover"
      class="group interactable inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-black dark:text-white hover:text-zinc-500 dark:hover:text-zinc-300 transition-colors duration-200"
    >
      <span class="material-symbols-rounded text-base transition-transform duration-200 group-hover:-translate-x-1 pointer-events-none">arrow_back</span>
      <span class="group-hover:underline group-hover:decoration-zinc-300 underline-offset-[0.35rem]">{locale === 'it' ? 'Torna alla Home' : 'Back to Home'}</span>
    </a>
  </div>
  <!-- Top navigation line -->


  <!-- Editorial Split with Quick Index on the Right -->
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-6">
    <!-- Left: Editorial Statement & Actions (7 cols - Exact Editorial Proportions) -->
    <div class="lg:col-span-7 flex flex-col justify-center text-left">
      <div>
        <h1 class="heading-display text-black dark:text-white mb-5">
          {locale === 'it' ? 'Dalla telemetria a basso livello alle moderne piattaforme.' : 'From low-level telemetry to modern platforms.'}
        </h1>

        <p class="text-[1.05rem] lg:text-[1.15rem] text-zinc-600 dark:text-zinc-300 font-light leading-relaxed mb-6 max-w-2xl">
          {locale === 'it'
            ? 'Una raccolta curata di architetture e sistemi software: telemetria real-time in Rust per simulatori, elaborazione scientifica in Python, backend scalabili in Spring Boot 3 e interfacce reattive in SvelteKit.'
            : 'A curated collection of software architectures and systems: real-time telemetry in Rust, scientific processing in Python, scalable Spring Boot 3 backends, and fine-tuned SvelteKit interfaces.'}
        </p>

        <div class="flex flex-wrap items-center gap-4 mb-6">
          <Button
            variant="filled"
            size="md"
            onclick={() => jumpTo(mainProjects[0]?.slug || 'omnideps')}
          >
            {locale === 'it' ? "Inizia l'Esplorazione ↓" : 'Start Exploring ↓'}
          </Button>

          <Button
            variant="outline"
            size="md"
            href="https://github.com/FerrarioChristian"
            target="_blank"
          >
            GitHub Profile
          </Button>
        </div>
      </div>

      <!-- Bottom Tech Summary -->
      <div class="mt-4 pt-1 text-xs font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
        <span>Rust &bull; C++ &bull; Java 23 &bull; Python &bull; Go &bull; TypeScript</span>
      </div>
    </div>

    <!-- Right: Quick Project Index (5 cols - Compact & Clean) -->
    <div class="lg:col-span-5 bg-white dark:bg-black dark:border-white/10 rounded-[calc(2rem*var(--brm))] corner-squircle p-4 sm:p-5 shadow-sm flex flex-col justify-between text-left">
      <div>
        <div class="flex items-center justify-between mb-3.5">
          <div class="flex items-center gap-2 uppercase tracking-wider">
            <span class="material-symbols-rounded">list_alt</span>
            <span>{locale === 'it' ? 'Indice Rapido Progetti' : 'Quick Project Index'}</span>
          </div>
          <span class="text-sm text-zinc-400 dark:text-zinc-500 font-medium">
            {mainProjects.length} {locale === 'it' ? 'Progetti' : 'Projects'}{minorProjects.length > 0 ? ' + Lab' : ''}
          </span>
        </div>

        <!-- Project Items List -->
        <div class="relative">
          <div
            onscroll={handleIndexScroll}
            class="space-y-1 sm:space-y-1.5 max-h-[340px] sm:max-h-[370px] overflow-y-auto pr-1.5 pb-6 custom-scrollbar"
          >
            {#each projectsIndex as project}
              <a
                href={`#${project.slug}`}
                class="interactable group py-1.5 sm:py-2 px-3 rounded-[calc(1rem*var(--brm))] corner-squircle bg-white dark:bg-black transition-colors duration-200 hover:bg-black dark:hover:bg-white flex items-center justify-between cursor-pointer"
                data-type="internal"
                onclick={(e) => { e.preventDefault(); jumpTo(project.slug); }}
              >
                <div class="flex items-center gap-2.5 min-w-0">
                  {#if project.slug === 'omnideps'}
                    <svg class="w-[18px] h-[18px] text-zinc-400 dark:text-zinc-500 group-hover:text-white dark:group-hover:text-black transition-colors shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                  {:else}
                    <span class="material-symbols-rounded text-lg text-zinc-400 dark:text-zinc-500 group-hover:text-white dark:group-hover:text-black transition-colors shrink-0">
                      {project.icon}
                    </span>
                  {/if}
                  <div class="min-w-0">
                    <p class="text-xs sm:text-sm font-semibold text-black dark:text-white group-hover:text-white dark:group-hover:text-black truncate">
                      {project.name}
                    </p>
                    <p class="text-xs text-zinc-500 dark:text-zinc-400 dark:group-hover:text-black/80 group-hover:text-white/80 truncate">
                      {project.tech}
                    </p>
                  </div>
                </div>
                <span class="material-symbols-rounded text-sm text-zinc-400 group-hover:text-white dark:group-hover:text-black transition-colors shrink-0 ml-2">
                  arrow_forward
                </span>
              </a>
            {/each}
          </div>
          <!-- Bottom fade affordance hinting additional scrollable items -->
          <div
            class="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white dark:from-black via-white/80 dark:via-black/80 to-transparent transition-opacity duration-200 {indexAtBottom ? 'opacity-0' : 'opacity-100'}"
          ></div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .custom-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: rgba(150, 150, 150, 0.3) transparent;
  }
  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(150, 150, 150, 0.25);
    border-radius: 9999px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(150, 150, 150, 0.45);
  }
</style>
