<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import ProjectModal from '$lib/components/ProjectModal.svelte';
  import { projects } from '$lib/data/projects';
  import type { Project } from '$lib/data/projects';

  // 3-Tier project hierarchy:
  // Tier 1: Flagship featured projects (Full-Width Cinema)
  // Tier 2: Secondary visual case studies (2-Column Paired Grid)
  // Tier 3: Minor / CS Lab explorations without covers (Carousel)
  let featuredProjects = projects.filter(p => p.isFeatured && !p.isMinor);
  let secondaryProjects = projects.filter(p => !p.isFeatured && !p.isMinor);
  let minorProjects = projects.filter(p => p.isMinor);

  let selectedProject: Project | null = $state(null);
  let secondaryPairIds = $derived(
    Array.from({ length: Math.ceil(secondaryProjects.length / 2) }, (_, idx) =>
      idx === 0 ? 'selected-works' : `selected-works-${idx + 1}`
    )
  );

  import ProjectsHero from '$lib/components/sections/ProjectsHero.svelte';
  import MinorProjects from '$lib/components/sections/MinorProjects.svelte';
  import ScrollArrow from '$lib/components/ScrollArrow.svelte';
  import ProjectsLayoutCinema from '$lib/components/projects-page/ProjectsLayoutCinema.svelte';

  onMount(() => {
    const scrollToId = $page.url.searchParams.get('scrollTo');
    if (!scrollToId) return;

    let frame1 = 0;
    let frame2 = 0;
    frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        const el = document.getElementById(scrollToId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
    };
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
      class="relative lg:h-[87vh] flex flex-col justify-start items-center px-[5%] lg:px-20 text-center pt-2 sm:pt-4 lg:pt-5 pb-10 lg:pb-4"
    >
      <ProjectsHero />
    </section>
  </div>

  <div class="flex flex-col w-full">
    <ProjectsLayoutCinema
      {featuredProjects}
      {secondaryProjects}
      onSelectProject={(p) => selectedProject = p}
    />

    {#if minorProjects.length > 0}
      <!-- Tier 3: Minor Projects Section -->
      <section id="minor-projects" class="relative lg:snap-start w-full lg:h-screen lg:max-h-screen flex flex-col justify-between pt-12 lg:pt-8 pb-3 lg:pb-4 px-[5%] lg:px-20 box-border bg-white dark:bg-black lg:overflow-hidden">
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

<ScrollArrow
  targets={[
    'hero',
    ...featuredProjects.map((p) => p.slug),
    ...secondaryPairIds,
    ...(minorProjects.length > 0 ? ['minor-projects'] : [])
  ]}
/>

{#if selectedProject}
  <ProjectModal project={selectedProject} onClose={() => selectedProject = null} />
{/if}
