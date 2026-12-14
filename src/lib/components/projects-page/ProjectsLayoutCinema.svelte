<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import type { Project } from '$lib/data/projects';
  import { getLocale, t } from '$lib/i18n/locale.svelte';

  let {
    featuredProjects,
    secondaryProjects,
    onSelectProject
  }: {
    featuredProjects: Project[];
    secondaryProjects: Project[];
    onSelectProject: (project: Project) => void;
  } = $props();

  let locale = $derived(getLocale());

  let secondaryPairs = $derived.by(() => {
    const pairs: Project[][] = [];
    for (let i = 0; i < secondaryProjects.length; i += 2) {
      pairs.push(secondaryProjects.slice(i, i + 2));
    }
    return pairs;
  });

  function preloadCaseStudy(slug: string) {
    import(`../../content/projects/${getLocale()}/${slug}.svelte`).catch(() => {});
  }
</script>

<div class="flex flex-col w-full">
  <!-- TIER 1: FEATURED PROJECTS (Full-Width Cinema Showcase, strictly 100vh & exact 16:9) -->
  {#each featuredProjects as project, i}
    <section
      id={project.slug}
      class="relative lg:snap-start w-full min-h-screen lg:h-screen lg:max-h-screen lg:min-h-0 flex items-center justify-center pt-6 pb-20 lg:pt-6 lg:pb-16 px-[5%] lg:px-20 lg:overflow-hidden"
    >
      <div class="w-full max-w-[92rem] mx-auto flex flex-col gap-3.5 lg:gap-4">
        <!-- Clean Minimal Eyebrow (No top-right highlight chip) -->
        <div class="flex items-center justify-center gap-3">
          <span class="font-mono text-xs tracking-widest uppercase text-gray-400 dark:text-zinc-500">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span class="w-6 h-px bg-gray-300 dark:bg-zinc-700"></span>
          <span class="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-zinc-400">
            {project.category || 'Featured'}
          </span>
        </div>

        <!-- Exact 16:9 Visual Stage (width constrained by 62vh so 16:9 is NEVER cropped) -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <div
          class="interactable group cursor-pointer relative w-full lg:max-w-[min(100%,calc(62vh*16/9))] mx-auto aspect-[16/9] overflow-hidden rounded-[calc(1.5rem*var(--brm))] corner-squircle border border-zinc-400 dark:border-white/10 bg-gray-50 dark:bg-zinc-950"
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
            class="w-full h-full object-cover object-center block dark:hidden pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
          <img
            src={project.imageDark}
            alt={project.title}
            class="w-full h-full object-cover object-center hidden dark:block pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          />
        </div>

        <!-- Editorial Metadata Footer: Compact Left (4 cols) / Generous Text & Full-Width Buttons Right (8 cols) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start pt-1">
          <!-- Left: Compact Title + Tech Chips -->
          <div class="lg:col-span-4 flex flex-col gap-2.5">
            <h2 class="text-[1.7rem] sm:text-[2rem] lg:text-[2.2rem] font-bold text-black dark:text-white leading-tight tracking-tight">
              {project.title}
            </h2>
            <div class="flex flex-wrap gap-1.5">
              {#each project.technologies as tech}
                <span class="px-2.5 py-0.5 bg-white dark:bg-black text-[0.65rem] tracking-wider uppercase rounded-full text-gray-600 dark:text-gray-300 font-medium border border-gray-200 dark:border-white/10">
                  {tech}
                </span>
              {/each}
            </div>
          </div>

          <!-- Right: Spacious Description + Full-Width Space-Between Icon Actions -->
          <div class="lg:col-span-8 flex flex-col gap-3.5">
            <p class="text-[1rem] sm:text-[1.08rem] text-[var(--color-brand-gray)] dark:text-gray-400 leading-relaxed font-light">
              {t(project.description)}
            </p>
            <div class="flex items-center justify-between flex-wrap gap-4 w-full pt-2 dark:border-white/10 text-[0.95rem]">
              <Button
                variant="text"
                data-type="internal"
                class="inline-flex items-center gap-2"
                onclick={() => onSelectProject(project)}
                onmouseenter={() => preloadCaseStudy(project.slug)}
              >
                <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <span>Case Study</span>
              </Button>

              <Button
                variant="text"
                href={project.github}
                target="_blank"
                data-type="external"
                class="inline-flex items-center gap-2"
              >
                <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>GitHub</span>
              </Button>

              {#if project.demo}
                <Button
                  variant="text"
                  href={project.demo}
                  target="_blank"
                  data-type="external"
                  class="inline-flex items-center gap-2"
                >
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M15 3h6v6" />
                    <path d="M10 14 21 3" />
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  </svg>
                  <span>Live Demo</span>
                </Button>
              {/if}

              {#if project.docs}
                <Button
                  variant="text"
                  href={project.docs}
                  target="_blank"
                  data-type="external"
                  class="inline-flex items-center gap-2"
                >
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M10 9H8" />
                    <path d="M16 13H8" />
                    <path d="M16 17H8" />
                  </svg>
                  <span>{locale === 'it' ? 'Documentazione' : 'Docs'}</span>
                </Button>
              {/if}

              {#if project.report}
                <Button
                  variant="text"
                  href={project.report}
                  target="_blank"
                  data-type="external"
                  class="inline-flex items-center gap-2"
                >
                  <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M12 18v-6" />
                    <path d="m9 15 3 3 3-3" />
                  </svg>
                  <span>Read Report</span>
                </Button>
              {/if}
            </div>
          </div>
        </div>
      </div>
    </section>
  {/each}

  <!-- TIER 2: SECONDARY PROJECTS (Chunked in 2-Card Pairs, each fitting 100vh with snap) -->
  {#each secondaryPairs as pair, pairIdx}
    <section
      id={pairIdx === 0 ? 'selected-works' : `selected-works-${pairIdx + 1}`}
      class="relative lg:snap-start w-full min-h-screen lg:h-screen lg:max-h-screen lg:min-h-0 flex items-center justify-center pt-6 pb-20 lg:pt-6 lg:pb-16 px-[5%] lg:px-20 lg:overflow-hidden"
    >
      <div class="w-full max-w-[92rem] mx-auto flex flex-col gap-5 lg:gap-6">
        <div class="flex items-baseline justify-between gap-4">
          <div class="flex flex-col gap-1">
            <span class="font-mono text-xs uppercase tracking-widest text-gray-400 dark:text-zinc-500">
              {locale === 'it' ? 'Approfondimenti & Case Study' : 'Selected Case Studies'}
            </span>
            <h2 class="text-[1.6rem] sm:text-[2rem] font-bold text-black dark:text-white tracking-tight">
              {locale === 'it' ? 'Altri Progetti Rilevanti' : 'More Featured Works'}
            </h2>
          </div>
          <span class="font-mono text-xs text-gray-400 dark:text-zinc-500">
            {String(pairIdx + 1).padStart(2, '0')} / {String(secondaryPairs.length).padStart(2, '0')}
          </span>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {#each pair as project, cardIdx}
            {@const globalIdx = featuredProjects.length + pairIdx * 2 + cardIdx}
            <article
              id={project.slug}
              class="group flex flex-col rounded-[calc(1.5rem*var(--brm))] corner-squircle border border-gray-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden transition-colors duration-300 hover:border-gray-300 dark:hover:border-white/20"
            >
              <!-- Exact 16:9 Card Cover -->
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

              <!-- Compact Card Body -->
              <div class="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-3.5">
                <div class="flex flex-col gap-2">
                  <span class="font-mono text-[0.7rem] uppercase tracking-widest text-gray-400 dark:text-zinc-500">
                    {String(globalIdx + 1).padStart(2, '0')} · {project.category || 'Project'}
                  </span>

                  <h3 class="text-[1.35rem] sm:text-[1.5rem] font-bold text-black dark:text-white tracking-tight leading-snug">
                    {project.title}
                  </h3>

                  <p class="text-[0.9rem] text-[var(--color-brand-gray)] dark:text-gray-400 leading-relaxed font-light line-clamp-3">
                    {t(project.description)}
                  </p>

                  <div class="flex flex-wrap gap-1.5 pt-0.5">
                    {#each project.technologies.slice(0, 4) as tech}
                      <span class="px-2 py-0.5 bg-gray-50 dark:bg-zinc-950 text-[0.65rem] tracking-wider uppercase rounded-full text-gray-600 dark:text-gray-300 font-medium border border-gray-200 dark:border-white/10">
                        {tech}
                      </span>
                    {/each}
                    {#if project.technologies.length > 4}
                      <span class="px-2 py-0.5 text-[0.65rem] font-mono rounded-full text-gray-500 dark:text-zinc-400 border border-gray-200 dark:border-white/10">
                        +{project.technologies.length - 4}
                      </span>
                    {/if}
                  </div>
                </div>

                <!-- Full-Width Space-Between Icon Actions -->
                <div class="flex items-center justify-between flex-wrap gap-3 pt-3 border-t border-gray-100 dark:border-white/10 text-[0.88rem]">
                  <Button
                    variant="text"
                    data-type="internal"
                    class="inline-flex items-center gap-1.5"
                    onclick={() => onSelectProject(project)}
                    onmouseenter={() => preloadCaseStudy(project.slug)}
                  >
                    <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                    <span>Case Study</span>
                  </Button>

                  <Button
                    variant="text"
                    href={project.github}
                    target="_blank"
                    data-type="external"
                    class="inline-flex items-center gap-1.5"
                  >
                    <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    <span>GitHub</span>
                  </Button>

                  {#if project.demo}
                    <Button
                      variant="text"
                      href={project.demo}
                      target="_blank"
                      data-type="external"
                      class="inline-flex items-center gap-1.5"
                    >
                      <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M15 3h6v6" />
                        <path d="M10 14 21 3" />
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                      <span>Live Demo</span>
                    </Button>
                  {/if}

                  {#if project.docs}
                    <Button
                      variant="text"
                      href={project.docs}
                      target="_blank"
                      data-type="external"
                      class="inline-flex items-center gap-1.5"
                    >
                      <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                        <path d="M10 9H8" />
                        <path d="M16 13H8" />
                        <path d="M16 17H8" />
                      </svg>
                      <span>Docs</span>
                    </Button>
                  {/if}

                  {#if project.report}
                    <Button
                      variant="text"
                      href={project.report}
                      target="_blank"
                      data-type="external"
                      class="inline-flex items-center gap-1.5"
                    >
                      <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                        <path d="M12 18v-6" />
                        <path d="m9 15 3 3 3-3" />
                      </svg>
                      <span>Report</span>
                    </Button>
                  {/if}
                </div>
              </div>
            </article>
          {/each}
        </div>
      </div>
    </section>
  {/each}
</div>
