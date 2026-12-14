<script lang="ts">
  import { projects } from '$lib/data/projects';
  import Button from '$lib/components/Button.svelte';
  import { getLocale, t } from '$lib/i18n/locale.svelte';

  let locale = $derived(getLocale());

  // Selected proudest projects (6 Flagships across Systems, Web, Mobile, Embedded & Scientific Computing)
  const spotlightSlugs = [
    'omnideps',
    'diem',
    'jpeg-converter',
    'sportrack',
    'assettocorsa-rpm-led',
    'iterative-linear-solver',
    'iot-lab-course'
  ];
  const spotlightProjects = spotlightSlugs
    .map(slug => projects.find(p => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  let activeIndex = $state(0);
  let activeProject = $derived(spotlightProjects[activeIndex] || spotlightProjects[0]);
</script>

<div class="w-full min-w-0 max-w-[92rem] mx-auto flex flex-col justify-between">
  <!-- Header (Aligned with Site Typography: About & Profile) -->
  <div class="text-center mb-4 sm:mb-5 lg:mb-6">
    <p class="font-semibold text-sm sm:text-base text-[var(--color-brand-gray)] dark:text-gray-300 text-center mb-1">
      {locale === 'it' ? 'I Miei Progetti' : 'Browse My Recent'}
    </p>
    <h2 class="text-[2rem] sm:text-[2.4rem] lg:text-[2.85rem] font-bold text-center text-black dark:text-white tracking-tight">
      {locale === 'it' ? 'Progetti in Evidenza' : 'Featured Projects'}
    </h2>
  </div>

  <!-- Unified Horizontal Selector Bar (Above the Spotlight Card for maximum presentation width) -->
  <div class="relative w-full mb-4 sm:mb-5">
    <div class="w-full max-w-full flex items-center lg:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 pr-8 lg:pr-0">
      {#each spotlightProjects as project, idx}
        <button
          type="button"
          class="interactable shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 whitespace-nowrap cursor-pointer
            {activeIndex === idx
              ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white shadow-sm'
              : 'bg-white dark:bg-black text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-gray-400 dark:hover:border-white/30'}"
          data-type="action"
          onclick={() => activeIndex = idx}
          onmouseenter={() => activeIndex = idx}
        >
          {project.title}
        </button>
      {/each}
    </div>
    <!-- Subtle right-edge fade on mobile/tablet to hint horizontal scrollability -->
    <div class="pointer-events-none absolute right-0 top-0 bottom-2 w-10 bg-gradient-to-l from-white dark:from-black to-transparent lg:hidden"></div>
  </div>

  <!-- Full-Width Spotlight Preview Card (16:9 Media + Details Side-by-Side on Desktop) -->
  <div class="w-full bg-white dark:bg-black  rounded-[calc(1.8rem*var(--brm))] corner-squircle p-5 sm:p-6 lg:p-8 shadow-sm text-left flex flex-col lg:grid lg:grid-cols-12 gap-5 lg:gap-8 items-center">
      <!-- Visual Cover (True 16:9 aspect-video, never stretched/cropped into a thin ribbon) -->
      <div class="relative w-full lg:col-span-7 aspect-video overflow-hidden rounded-[calc(1.3rem*var(--brm))] corner-squircle bg-gray-200 dark:bg-black border border-transparent dark:border-white/10 shrink-0">
        <img
          src={activeProject.imageLight}
          alt={activeProject.title}
          class="w-full h-full object-cover block dark:hidden"
        />
        <img
          src={activeProject.imageDark}
          alt={activeProject.title}
          class="w-full h-full object-cover hidden dark:block"
        />

        <!-- Subtle gradient overlay for pill legibility -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 pointer-events-none"></div>

        <!-- Highlight Pill on image -->
        {#if activeProject.highlight}
          <div class="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full border border-white/20">
            {t(activeProject.highlight)}
          </div>
        {/if}
      </div>

      <!-- Project Meta, Description & Actions (5 cols on Desktop, below image on Mobile) -->
      <div class="w-full lg:col-span-5 flex flex-col justify-between self-stretch min-w-0">
        <div>
          <span class="block text-xs text-gray-500 dark:text-zinc-400 font-mono uppercase tracking-wider mb-1">
            {activeProject.category || 'Featured'}
          </span>

          <h3 class="text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight leading-snug mb-3">
            {activeProject.title}
          </h3>

          <p class="text-sm sm:text-[0.95rem] text-gray-600 dark:text-gray-300 leading-relaxed font-light mb-4">
            {t(activeProject.description)}
          </p>

          <!-- Tech Pills -->
          <div class="flex flex-wrap items-center gap-1.5 mb-5">
            {#each activeProject.technologies.slice(0, 5) as tech}
              <span class="px-2.5 py-1 text-xs font-mono rounded-full bg-white dark:bg-black border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 whitespace-nowrap">
                {tech}
              </span>
            {/each}
            {#if activeProject.technologies.length > 5}
              <span
                class="px-2 py-1 text-xs font-mono rounded-full bg-white dark:bg-black border border-gray-200 dark:border-white/10 text-gray-500 dark:text-zinc-400 whitespace-nowrap"
                title={activeProject.technologies.slice(5).join(', ')}
              >
                +{activeProject.technologies.length - 5}
              </span>
            {/if}
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-wrap items-center gap-2.5 pt-2">
          <Button
            variant="filled"
            padding="py-2 px-4"
            href={`/projects?scrollTo=${activeProject.slug}`}
            data-sveltekit-preload-data="hover"
            class="text-xs sm:text-sm font-medium"
          >
            {locale === 'it' ? 'Case Study' : 'Case Study'}
          </Button>

          <Button
            variant="outline"
            padding="py-2 px-4"
            href={activeProject.github}
            target="_blank"
            class="text-xs sm:text-sm font-medium"
          >
            GitHub
          </Button>

          {#if activeProject.docs}
            <Button
              variant="outline"
              padding="py-2 px-3.5"
              href={activeProject.docs}
              target="_blank"
              class="text-xs sm:text-sm font-medium"
            >
              {locale === 'it' ? 'Documentazione' : 'Docs'}
            </Button>
          {/if}

          {#if activeProject.report}
            <Button
              variant="outline"
              padding="py-2 px-3.5"
              href={activeProject.report}
              target="_blank"
              class="text-xs sm:text-sm font-medium"
            >
              Report PDF
            </Button>
          {/if}
        </div>
      </div>
    </div>

  <!-- Bottom Archive Teaser (No separating line, emphasized CTA button) -->
  <div class="mx-16 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
    <div class="flex items-center gap-2.5">
      <div class="flex -space-x-1">
        <span class="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
        <span class="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
      </div>
      <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
        <strong class="text-black dark:text-white font-medium">{locale === 'it' ? `${projects.length} Progetti in totale` : `${projects.length} Total Projects`}</strong> — {locale === 'it' ? 'Sistemi Low-level, Mobile, Web e Calcolo Scientifico.' : 'Low-level systems, Mobile, Web, and Scientific Computing.'}
      </p>
    </div>

    <Button
      variant="filled"
      padding="py-2.5 px-5 sm:px-6"
      href="/projects"
      data-sveltekit-preload-data="hover"
      class="text-xs sm:text-sm font-semibold shadow-md shrink-0"
    >
      <span class="flex items-center gap-2">
        <span>{locale === 'it' ? 'Tutti i Progetti' : 'View All Projects'}</span>
        <span class="material-symbols-rounded text-base">arrow_forward</span>
      </span>
    </Button>
  </div>
</div>

<style>
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
</style>
