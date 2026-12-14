<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import type { Project } from '$lib/data/projects';
  import { getLocale, t } from '$lib/i18n/locale.svelte';

  let {
    projects,
    onSelectProject
  }: {
    projects: Project[];
    onSelectProject: (project: Project) => void;
  } = $props();

  let locale = $derived(getLocale());

  // First 2 projects (Omnideps & Diem) get full-width Flagship cards; the rest form a 2-col editorial magazine grid
  let flagships = $derived(projects.slice(0, 2));
  let gridProjects = $derived(projects.slice(2));

  function preloadCaseStudy(slug: string) {
    import(`../../content/projects/${getLocale()}/${slug}.svelte`).catch(() => {});
  }
</script>

<div class="w-full max-w-[92rem] mx-auto px-[5%] lg:px-12 py-12 lg:py-20 flex flex-col gap-12 lg:gap-16">
  <!-- Flagship 12-Col Feature Cards (01 & 02) -->
  <div class="flex flex-col gap-12 lg:gap-16">
    {#each flagships as project, i}
      <article
        id={project.slug}
        class="group relative rounded-[calc(1.8rem*var(--brm))] corner-squircle border border-gray-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden transition-colors duration-300 hover:border-gray-300 dark:hover:border-white/20"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <!-- Large 7-col Visual -->
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <div
            class="interactable cursor-pointer lg:col-span-8 relative aspect-[16/9] overflow-hidden bg-gray-50 dark:bg-zinc-950 {i % 2 !== 0 ? 'lg:order-2' : ''}"
            data-type="inspect"
            role="button"
            tabindex="0"
            onclick={() => onSelectProject(project)}
            onkeydown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            onmouseenter={() => preloadCaseStudy(project.slug)}
          >
            <img
              src={project.imageLight}
              alt={project.title}
              class="w-full h-full object-cover object-top block dark:hidden pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <img
              src={project.imageDark}
              alt={project.title}
              class="w-full h-full object-cover object-top hidden dark:block pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>

          <!-- Compact 4-col Editorial Sidebar -->
          <div class="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between gap-6 {i % 2 !== 0 ? 'lg:order-1 lg:border-r' : 'lg:border-l'} border-t lg:border-t-0 border-gray-200 dark:border-white/10">
            <div class="flex flex-col gap-4">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500">
                  {String(i + 1).padStart(2, '0')} / Flagship
                </span>
                <span class="font-mono text-[0.7rem] uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                  {project.category || 'Featured'}
                </span>
              </div>

              <h2 class="text-[2rem] sm:text-[2.4rem] font-bold text-black dark:text-white tracking-tight leading-tight">
                {project.title}
              </h2>

              <p class="text-[0.98rem] text-[var(--color-brand-gray)] dark:text-gray-400 leading-relaxed font-light">
                {t(project.description)}
              </p>

              <div class="flex flex-wrap gap-1.5 pt-1">
                {#each project.technologies.slice(0, 6) as tech}
                  <span class="px-2.5 py-0.5 bg-gray-50 dark:bg-zinc-950 text-[0.7rem] tracking-wider uppercase rounded-full text-gray-600 dark:text-gray-300 font-medium border border-gray-200 dark:border-white/10">
                    {tech}
                  </span>
                {/each}
                {#if project.technologies.length > 6}
                  <span class="px-2.5 py-0.5 text-[0.7rem] font-mono rounded-full text-gray-500 dark:text-zinc-400 border border-gray-200 dark:border-white/10">
                    +{project.technologies.length - 6}
                  </span>
                {/if}
              </div>
            </div>

            <div class="flex flex-wrap gap-x-5 gap-y-2.5 pt-4 border-t border-gray-100 dark:border-white/10 text-[0.95rem]">
              <Button
                variant="text"
                data-type="internal"
                onclick={() => onSelectProject(project)}
                onmouseenter={() => preloadCaseStudy(project.slug)}
              >
                Case Study
              </Button>
              <Button variant="text" href={project.github} target="_blank" data-type="external">
                GitHub
              </Button>
              {#if project.demo}
                <Button variant="text" href={project.demo} target="_blank" data-type="external">
                  Live Demo
                </Button>
              {/if}
              {#if project.docs}
                <Button variant="text" href={project.docs} target="_blank" data-type="external">
                  {locale === 'it' ? 'Documentazione' : 'Docs'}
                </Button>
              {/if}
              {#if project.report}
                <Button variant="text" href={project.report} target="_blank" data-type="external">
                  Report
                </Button>
              {/if}
            </div>
          </div>
        </div>
      </article>
    {/each}
  </div>

  <!-- 2-Column Editorial Magazine Grid for Remaining Main Projects -->
  {#if gridProjects.length > 0}
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
      {#each gridProjects as project, idx}
        <article
          id={project.slug}
          class="group flex flex-col rounded-[calc(1.6rem*var(--brm))] corner-squircle border border-gray-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden transition-colors duration-300 hover:border-gray-300 dark:hover:border-white/20"
        >
          <!-- 16:9 Card Cover -->
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <div
            class="interactable cursor-pointer relative w-full aspect-[16/9] overflow-hidden bg-gray-50 dark:bg-zinc-950 border-b border-gray-200 dark:border-white/10"
            data-type="inspect"
            role="button"
            tabindex="0"
            onclick={() => onSelectProject(project)}
            onkeydown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            onmouseenter={() => preloadCaseStudy(project.slug)}
          >
            <img
              src={project.imageLight}
              alt={project.title}
              class="w-full h-full object-cover object-top block dark:hidden pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <img
              src={project.imageDark}
              alt={project.title}
              class="w-full h-full object-cover object-top hidden dark:block pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>

          <!-- Card Body -->
          <div class="p-6 sm:p-8 flex flex-col justify-between flex-1 gap-5">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500">
                  {String(idx + 3).padStart(2, '0')} · {project.category || 'Project'}
                </span>
              </div>

              <h3 class="text-[1.6rem] sm:text-[1.85rem] font-bold text-black dark:text-white tracking-tight leading-snug">
                {project.title}
              </h3>

              <p class="text-[0.95rem] text-[var(--color-brand-gray)] dark:text-gray-400 leading-relaxed font-light">
                {t(project.description)}
              </p>

              <div class="flex flex-wrap gap-1.5 pt-1">
                {#each project.technologies.slice(0, 5) as tech}
                  <span class="px-2.5 py-0.5 bg-gray-50 dark:bg-zinc-950 text-[0.7rem] tracking-wider uppercase rounded-full text-gray-600 dark:text-gray-300 font-medium border border-gray-200 dark:border-white/10">
                    {tech}
                  </span>
                {/each}
                {#if project.technologies.length > 5}
                  <span class="px-2 py-0.5 text-[0.7rem] font-mono rounded-full text-gray-500 dark:text-zinc-400 border border-gray-200 dark:border-white/10">
                    +{project.technologies.length - 5}
                  </span>
                {/if}
              </div>
            </div>

            <div class="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-gray-100 dark:border-white/10 text-[0.95rem]">
              <Button
                variant="text"
                data-type="internal"
                onclick={() => onSelectProject(project)}
                onmouseenter={() => preloadCaseStudy(project.slug)}
              >
                Case Study
              </Button>
              <Button variant="text" href={project.github} target="_blank" data-type="external">
                GitHub
              </Button>
              {#if project.demo}
                <Button variant="text" href={project.demo} target="_blank" data-type="external">
                  Live Demo
                </Button>
              {/if}
              {#if project.docs}
                <Button variant="text" href={project.docs} target="_blank" data-type="external">
                  {locale === 'it' ? 'Documentazione' : 'Docs'}
                </Button>
              {/if}
              {#if project.report}
                <Button variant="text" href={project.report} target="_blank" data-type="external">
                  Read Report
                </Button>
              {/if}
            </div>
          </div>
        </article>
      {/each}
    </div>
  {/if}
</div>
