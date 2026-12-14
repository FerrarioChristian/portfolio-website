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

  function preloadCaseStudy(slug: string) {
    import(`../../content/projects/${getLocale()}/${slug}.svelte`).catch(() => {});
  }
</script>

<div class="flex flex-col w-full">
  {#each projects as project, i}
    <section
      id={project.slug}
      class="relative lg:snap-start w-full min-h-screen lg:min-h-[100vh] flex items-center justify-center py-12 lg:py-16 px-[5%] lg:px-12"
    >
      <div class="w-full max-w-[82rem] mx-auto flex flex-col gap-6 lg:gap-7">
        <!-- Top Eyebrow Row -->
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <span class="font-mono text-xs tracking-widest uppercase text-gray-400 dark:text-zinc-500">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span class="w-6 h-px bg-gray-300 dark:bg-zinc-700"></span>
            <span class="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-zinc-400">
              {project.category || 'Featured'}
            </span>
          </div>
          {#if project.highlight}
            <span class="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border border-gray-200 dark:border-white/10">
              {t(project.highlight)}
            </span>
          {/if}
        </div>

        <!-- Huge Full-Width 16:9 Visual Stage -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <div
          class="interactable group cursor-pointer relative w-full aspect-[16/9] max-h-[62vh] overflow-hidden rounded-[calc(1.6rem*var(--brm))] corner-squircle border border-gray-200 dark:border-white/10 shadow-2xl bg-gray-50 dark:bg-zinc-950"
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
            class="w-full h-full object-cover object-top block dark:hidden pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
          <img
            src={project.imageDark}
            alt={project.title}
            class="w-full h-full object-cover object-top hidden dark:block pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        </div>

        <!-- Editorial Metadata Footer (2-Column) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start pt-1">
          <!-- Left: Title + Tech Stack -->
          <div class="lg:col-span-5 flex flex-col gap-3">
            <h2 class="text-[2rem] sm:text-[2.6rem] lg:text-[3rem] font-bold text-black dark:text-white leading-none tracking-tight">
              {project.title}
            </h2>
            <div class="flex flex-wrap gap-1.5">
              {#each project.technologies as tech}
                <span class="px-3 py-0.5 bg-white dark:bg-black text-[0.72rem] tracking-wider uppercase rounded-full text-gray-600 dark:text-gray-300 font-medium border border-gray-200 dark:border-white/10">
                  {tech}
                </span>
              {/each}
            </div>
          </div>

          <!-- Right: Description + Actions -->
          <div class="lg:col-span-7 flex flex-col gap-5">
            <p class="text-[1.05rem] sm:text-[1.15rem] text-[var(--color-brand-gray)] dark:text-gray-400 leading-relaxed font-light">
              {t(project.description)}
            </p>
            <div class="flex gap-7 flex-wrap text-[1.05rem] items-center">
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
        </div>
      </div>
    </section>
  {/each}
</div>
