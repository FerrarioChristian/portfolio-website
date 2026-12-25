<script lang="ts">
  import Button from '$lib/components/Button.svelte';
  import type { Project } from '$lib/data/projects';
  import { getLocale, t } from '$lib/i18n/locale.svelte';
  import { onMount } from 'svelte';

  let { project, onClose }: { project: Project; onClose: () => void } = $props();

  const projectModules = import.meta.glob('../content/projects/**/*.svelte');

  let CustomContent: any = $state(null);
  let contentError = $state(false);
  let isClosing = $state(false);
  let dialogEl = $state<HTMLElement | null>(null);
  let scrollContainerEl = $state<HTMLElement | null>(null);

  const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  onMount(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (scrollContainerEl) {
      scrollContainerEl.scrollTop = 0;
    }
    const frameId = requestAnimationFrame(() => {
      if (scrollContainerEl) {
        scrollContainerEl.scrollTop = 0;
      }
      dialogEl?.focus({ preventScroll: true });
    });
    return () => {
      cancelAnimationFrame(frameId);
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  });

  $effect(() => {
    const locale = getLocale();
    if (project) {
      document.body.style.overflow = 'hidden';
      CustomContent = null;
      contentError = false;
      isClosing = false;
      
      const keyLocale = `../content/projects/${locale}/${project.slug}.svelte`;
      const keyIt = `../content/projects/it/${project.slug}.svelte`;
      const keyRoot = `../content/projects/${project.slug}.svelte`;

      const loader = projectModules[keyLocale] || projectModules[keyIt] || projectModules[keyRoot];
      if (loader) {
        loader()
          .then((module: any) => {
            CustomContent = module.default;
          })
          .catch(() => {
            contentError = true;
          });
      } else {
        contentError = true;
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  });

  function handleClose() {
    isClosing = true;
    setTimeout(() => {
      onClose();
    }, 800);
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && !isClosing) {
      handleClose();
      return;
    }

    if (e.key === 'Tab' && dialogEl) {
      const focusables = Array.from(dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (el) => el.offsetParent !== null
      );
      if (focusables.length === 0) {
        e.preventDefault();
        dialogEl.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || active === dialogEl || !dialogEl.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialogEl.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if project}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <!-- Backdrop (z-40, sits behind the scrolling container) -->
  <div 
    class="fixed inset-0 bg-white/40 dark:bg-zinc-500/20 backdrop-blur-[20px] z-40 {isClosing ? 'animate-fade-out' : 'animate-fade-in'}"
  ></div>

  <!-- Scrollable container (z-50) -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <div 
    bind:this={scrollContainerEl}
    class="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden"
    onclick={handleClose}
  >
    <div class="relative min-h-screen flex justify-center px-[1%] py-[5vh]">
      <!-- Modal Content -->
      <div
        bind:this={dialogEl}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        tabindex="-1"
        class="relative w-full max-w-[100rem] min-h-[90vh] h-fit bg-white dark:bg-black rounded-3xl shadow-[0_-20px_60px_rgba(0,0,0,0.15)] dark:shadow-none outline-none {isClosing ? 'animate-slide-down' : 'animate-slide-up'}"
        onclick={(e) => e.stopPropagation()}
      >
        <!-- Sticky container for the close button -->
        <div class="sticky top-0 z-50 w-full flex justify-end pr-6 pt-6 -mb-16 pointer-events-none">
          <button 
            onclick={handleClose}
            data-type="action"
            class="group pointer-events-auto interactable w-10 h-10 rounded-full corner-squircle flex items-center justify-center bg-white/90 dark:bg-black/90 hover:bg-white dark:hover:bg-white/10 backdrop-blur-md border border-zinc-200 dark:border-white/10 shadow-lg text-black dark:text-white transition-all duration-300 hover:scale-110 active:scale-95"
            aria-label="Close"
          >
            <span class="material-symbols-rounded block pointer-events-none text-[1.4rem] transition-transform duration-300 ease-in-out group-hover:rotate-90">close</span>
          </button>
        </div>

        <!-- Modal Body -->
        <main class="w-full box-border pb-[4rem]">
        
        <!-- Apple-style Hero Image (Top) -->
        <section class="w-full h-[50vh] sm:h-[65vh] relative mb-12 lg:mb-16 rounded-t-3xl overflow-hidden bg-zinc-100 dark:bg-black">
          <img src={project.imageLight} alt={project.title} class="w-full h-full object-cover object-top block dark:hidden" />
          <img src={project.imageDark} alt={project.title} class="w-full h-full object-cover object-top hidden dark:block" />
          <!-- Subtle gradient overlay at the bottom to blend with the white/black background -->
          <div class="absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-white dark:from-black to-transparent pointer-events-none"></div>
        </section>

        <!-- Project Title & Info -->
        <section class="w-full max-w-[80rem] mx-auto px-[5%] lg:px-[10rem] pb-[4rem]">
          <div class="flex flex-col gap-[2rem] md:gap-[3rem]">
            <div>
              <p class="font-semibold text-zinc-600 dark:text-zinc-400 mb-[0.5rem] tracking-wider uppercase text-sm">Case Study</p>
              <h1 class="heading-display text-black dark:text-white pr-[4rem]">
                {project.title}
              </h1>
            </div>

            <div class="flex flex-wrap gap-[0.75rem]">
              {#each project.technologies as tech}
                <span class="px-[1.2rem] py-[0.4rem] bg-white dark:bg-black text-[0.8rem] tracking-widest uppercase rounded-full text-zinc-700 dark:text-zinc-300 font-semibold border border-zinc-200 dark:border-white/10">{tech}</span>
              {/each}
            </div>
            
            <p class="text-[1.2rem] lg:text-[1.5rem] text-zinc-600 dark:text-zinc-300 leading-relaxed font-light max-w-[50rem]">
              {t(project.description)}
            </p>
            
            <div class="flex gap-4 flex-wrap mt-[1rem] items-center">
              <Button variant="outline" size="lg" href={project.github} target="_blank">
                View Source (GitHub)
              </Button>
              {#if project.demo}
                <Button variant="outline" size="lg" href={project.demo} target="_blank">
                  Live Demo
                </Button>
              {/if}
              {#if project.docs}
                <Button variant="outline" size="lg" href={project.docs} target="_blank">
                  {getLocale() === 'it' ? 'Documentazione' : 'Documentation'}
                </Button>
              {/if}
              {#if project.report}
                <Button variant="outline" size="lg" href={project.report} target="_blank">
                  Read Report
                </Button>
              {/if}
            </div>
          </div>
        </section>

        <!-- Custom Content Area -->
        <section class="w-full max-w-[92rem] mx-auto px-[4%] lg:px-10 mb-[6rem]">
          {#if CustomContent}
            <CustomContent />
          {:else if contentError}
            <div class="p-[3rem] bg-white dark:bg-black rounded-[2rem] border border-zinc-200 dark:border-white/10 text-center">
              <h3 class="text-[2rem] font-bold text-black dark:text-white mb-[1rem]">Work in Progress</h3>
              <p class="text-[1.1rem] text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                {getLocale() === 'it'
                  ? 'Nessun contenuto personalizzato trovato per questo progetto.'
                  : 'No custom case study found for this project yet.'}
              </p>
            </div>
          {:else}
            <div class="flex justify-center p-[3rem]">
              <div class="animate-spin rounded-full h-[2rem] w-[2rem] border-b-2 border-black dark:border-white"></div>
            </div>
          {/if}
        </section>

        <!-- Dynamic Tech Stack (Global for all projects) -->
        {#if project.technologies && project.technologies.length > 0}
        <section class="pt-[3.5rem] pb-[1rem] px-[5%] lg:px-0 max-w-[50rem] mx-auto text-center">
          <h3 class="text-[1rem] font-bold mb-[2rem] dark:text-white uppercase tracking-[0.3em] text-zinc-400">Tech Stack</h3>
          <div class="flex flex-wrap justify-center gap-[1rem]">
            {#each project.technologies as tech}
              <span class="px-[1.5rem] py-[0.8rem] bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-full text-[1rem] text-zinc-700 dark:text-zinc-300 font-medium">{tech}</span>
            {/each}
          </div>
        </section>
        {/if}

      </main>
    </div>
  </div>
</div>
{/if}

<style>
  @keyframes slideUpFade {
    0% { transform: translateY(100vh); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: translateY(0); opacity: 1; }
  }
  @keyframes slideDownFade {
    0% { transform: translateY(0); opacity: 1; }
    50% { opacity: 0; }
    100% { transform: translateY(100vh); opacity: 0; }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }
  .animate-slide-up {
    animation: slideUpFade 0.8s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }
  .animate-slide-down {
    animation: slideDownFade 0.8s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }
  .animate-fade-in {
    animation: fadeIn 0.4s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }
  .animate-fade-out {
    animation: fadeOut 0.4s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }
</style>
