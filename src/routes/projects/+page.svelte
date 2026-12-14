<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Button from '$lib/components/Button.svelte';
  import ProjectModal from '$lib/components/ProjectModal.svelte';
  import { projects } from '$lib/data/projects';
  import type { Project } from '$lib/data/projects';
  import { getLocale, t } from '$lib/i18n/locale.svelte';

  let mainProjects = projects.filter(p => !p.isMinor);
  let minorProjects = projects.filter(p => p.isMinor);

  let selectedProject: Project | null = $state(null);

  import ProjectsHero from '$lib/components/sections/ProjectsHero.svelte';
  import MinorProjects from '$lib/components/sections/MinorProjects.svelte';
  import ScrollArrow from '$lib/components/ScrollArrow.svelte';
  import ProjectsLayoutCinema from '$lib/components/projects-page/ProjectsLayoutCinema.svelte';
  import ProjectsLayoutBento from '$lib/components/projects-page/ProjectsLayoutBento.svelte';

  let locale = $derived(getLocale());
  let pageLayout = $state<'cinema' | 'bento' | 'classic'>('cinema');

  onMount(() => {
    const scrollToId = $page.url.searchParams.get('scrollTo');
    if (scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 1500); // 600ms delay to let the user see the title screen
    }
  });
</script>

<svelte:head>
  <title>All Projects | Christian Ferrario</title>
</svelte:head>

<Header />

<main class="w-full box-border mb-[4rem] lg:mb-0">
  <div id="title-section" class="relative w-full">
    <!-- Projects Hero Section -->
    <section
      id="hero"
      class="relative min-h-[85vh] lg:h-[87vh] flex flex-col justify-start items-center px-[5%] text-center pt-2 sm:pt-4 lg:pt-5 pb-4"
    >
      <ProjectsHero />
    </section>
  </div>
  
  <div class="flex flex-col w-full">
    {#if pageLayout === 'cinema'}
      <ProjectsLayoutCinema projects={mainProjects} onSelectProject={(p) => selectedProject = p} />
    {:else if pageLayout === 'bento'}
      <ProjectsLayoutBento projects={mainProjects} onSelectProject={(p) => selectedProject = p} />
    {:else}
    {#each mainProjects as project, i}
      <section id={project.slug} class="relative lg:snap-start w-full lg:h-[100vh] min-h-screen flex items-center justify-center py-[4rem] lg:py-0 px-[5%] lg:px-[5rem]">
        <div class="w-full max-w-220 min-[1240px]:max-w-360 mx-auto flex flex-col {i % 2 !== 0 ? 'min-[1240px]:flex-row-reverse text-left min-[1240px]:text-right' : 'min-[1240px]:flex-row text-left'} items-center gap-[2rem] lg:gap-[3.5rem]">
          
          <!-- Image -->
          <div class="max-[1240px]:max-w-160 w-full min-[1240px]:w-[57%] shrink-0 flex justify-center relative">
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div
              class="interactable cursor-pointer relative w-full aspect-[16/9] overflow-hidden rounded-[calc(1.4rem*var(--brm))] corner-squircle shadow-2xl"
              data-type="inspect"
              role="button"
              tabindex="0"
              onclick={() => selectedProject = project}
              onkeydown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectedProject = project;
                }
              }}
              onmouseenter={() => import(`../../lib/content/projects/${getLocale()}/${project.slug}.svelte`).catch(() => {})}
            >
              <img src={project.imageLight} alt={project.title} class="w-full h-full object-cover block dark:hidden pointer-events-none" />
              <img src={project.imageDark} alt={project.title} class="w-full h-full object-cover hidden dark:block pointer-events-none" />
            </div>
          </div>
          
          <!-- Content -->
          <div class="w-full min-[1240px]:flex-1 min-w-0 flex flex-col justify-center">
            <h2 class="text-[2rem] sm:text-[3rem] font-bold text-black dark:text-white mb-[1.25rem] leading-tight tracking-tight">{project.title}</h2>
            
            <div class="flex flex-wrap gap-2 mb-5 sm:mb-6">
              {#each project.technologies as tech}
                <span class="px-3.5 py-1 bg-white dark:bg-black text-[0.75rem] tracking-wider uppercase rounded-full text-gray-700 dark:text-gray-300 font-medium border border-gray-200 dark:border-white/10">{tech}</span>
              {/each}
            </div>

            <p class="text-[var(--color-brand-gray)] dark:text-gray-400 mb-[3rem] text-[1.2rem] leading-relaxed font-light">{t(project.description)}</p>
            
            <div class="flex gap-8 flex-wrap text-[1.1rem] {i % 2 !== 0 ? 'min-[1240px]:justify-end' : 'min-[1240px]:justify-start'}">
              <Button 
                variant="text" 
                data-type="internal"
                onclick={() => selectedProject = project}
                onmouseenter={() => import(`../../lib/content/projects/${getLocale()}/${project.slug}.svelte`).catch(() => {})}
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
      </section>
    {/each}
    {/if}

    {#if minorProjects.length > 0}
      <!-- Minor Projects Section -->
      <section id="minor-projects" class="relative lg:snap-start w-full min-h-screen lg:h-screen lg:max-h-screen lg:min-h-0 flex flex-col justify-between pt-6 lg:pt-8 pb-3 lg:pb-4 px-[5%] lg:px-[5rem] box-border bg-white dark:bg-black lg:overflow-hidden">
        <div class="w-full my-auto">
          <MinorProjects onSelectProject={(p) => selectedProject = p} />
        </div>
        <div class="mt-auto w-full shrink-0">
          <Footer snap={false} compact={true} />
        </div>
      </section>
    {:else}
      <Footer />
    {/if}
  </div>
</main>

<ScrollArrow targets={['hero', ...mainProjects.map((p) => p.slug), ...(minorProjects.length > 0 ? ['minor-projects'] : [])]} />

{#if selectedProject}
  <ProjectModal project={selectedProject} onClose={() => selectedProject = null} />
{/if}

<!-- Floating /projects Layout Experiment Switcher -->
{#if !selectedProject}
  <div class="fixed bottom-5 left-1/2 -translate-x-1/2 z-30">
    <div class="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-gray-200 dark:border-white/15 shadow-lg text-xs">
      <span class="hidden sm:inline px-2.5 text-gray-400 dark:text-zinc-500 font-mono uppercase tracking-wider">
        /projects
      </span>
      <button
        type="button"
        class="interactable px-3 py-1 rounded-full font-medium transition-colors cursor-pointer {pageLayout === 'cinema' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
        data-type="action"
        onclick={() => pageLayout = 'cinema'}
      >
        V1 · Cinema
      </button>
      <button
        type="button"
        class="interactable px-3 py-1 rounded-full font-medium transition-colors cursor-pointer {pageLayout === 'bento' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
        data-type="action"
        onclick={() => pageLayout = 'bento'}
      >
        V2 · Bento
      </button>
      <button
        type="button"
        class="interactable px-3 py-1 rounded-full font-medium transition-colors cursor-pointer {pageLayout === 'classic' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'}"
        data-type="action"
        onclick={() => pageLayout = 'classic'}
      >
        Classic
      </button>
    </div>
  </div>
{/if}


