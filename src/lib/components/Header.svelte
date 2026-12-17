<script lang="ts">
  import { page } from '$app/stores';
  import LanguageToggle from '$lib/components/LanguageToggle.svelte';

  let isMenuOpen = $state(false);

  function toggleMenu() {
    isMenuOpen = !isMenuOpen;
  }

  let isProjectsPage = $derived($page.url.pathname.startsWith('/projects'));
  let isExperiencePage = $derived($page.url.pathname.startsWith('/experience'));
  let isAboutPage = $derived($page.url.pathname.startsWith('/about'));
</script>

<!-- DESKTOP NAV -->
<nav id="desktop-nav" class="lg:snap-start hidden lg:flex items-center h-[13vh] px-[5%] lg:px-20">
  <div class="w-full max-w-[92rem] mx-auto flex justify-between items-center">
  <div class="flex items-center gap-2">
    <a data-sveltekit-preload-data="hover" class="text-[2rem] interactable hover:scale-none text-black dark:text-white no-underline hover:text-gray-500 dark:hover:text-gray-300 hover:underline hover:decoration-gray-300 underline-offset-[1rem] transition-all duration-300" href="/">Christian Ferrario</a>
    <div class="flex mt-2 gap-1">
      {#if isProjectsPage}
        <span class="text-gray-400 dark:text-zinc-600 font-light text-xl select-none ">/</span>
        <span class="text-xl text-gray-500 dark:text-gray-400">projects</span>
      {:else if isExperiencePage}
        <span class="text-gray-400 dark:text-zinc-600 font-light text-xl select-none">/</span>
        <span class="text-xl text-gray-500 dark:text-gray-400">experience</span>
      {:else if isAboutPage}
        <span class="text-gray-400 dark:text-zinc-600 font-light text-xl select-none">/</span>
        <span class="text-xl text-gray-500 dark:text-gray-400">about</span>
      {/if}
    </div>
  </div>
  <div class="flex items-center gap-6 lg:gap-8">
    <ul class="flex gap-8 list-none text-[1.5rem]">
      <li>
        <a
          data-sveltekit-preload-data="hover"
          href="/experience"
          class="interactable text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-300 underline-offset-[1rem] transition-all duration-300 {isExperiencePage ? 'underline decoration-black dark:decoration-white hover:decoration-gray-300' : 'no-underline hover:underline hover:decoration-gray-300'}"
        >
          Experience
        </a>
      </li>
      <li>
        <a
          data-sveltekit-preload-data="hover"
          href="/projects"
          class="interactable text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-300 underline-offset-[1rem] transition-all duration-300 {isProjectsPage ? 'underline decoration-black dark:decoration-white hover:decoration-gray-300' : 'no-underline hover:underline hover:decoration-gray-300'}"
        >
          Projects
        </a>
      </li>
      <li>
        <a
          data-sveltekit-preload-data="hover"
          href="/about"
          class="interactable text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-300 underline-offset-[1rem] transition-all duration-300 {isAboutPage ? 'underline decoration-black dark:decoration-white hover:decoration-gray-300' : 'no-underline hover:underline hover:decoration-gray-300'}"
        >
          About
        </a>
      </li>
      <li><a data-sveltekit-preload-data="hover" href="/#contact" class="interactable text-black dark:text-white no-underline hover:text-gray-500 dark:hover:text-gray-300 hover:underline hover:decoration-gray-300 underline-offset-[1rem] transition-all duration-300">Contact</a></li>
    </ul>
    <LanguageToggle />
  </div>
  </div>
</nav>

<!-- HAMBURGER NAV -->
<nav id="hamburger-nav" class="flex lg:hidden items-center h-[10vh] px-[5%]">
  <div class="w-full flex justify-between items-center">
  <div class="flex gap-0.5 items-center sm:gap-2 sm:text-[2rem]">
    <div>Christian Ferrario</div>
    {#if isProjectsPage}
      <span class="text-gray-400 dark:text-zinc-600 font-light sm:text-[1.3rem] select-none">/</span>
      <span class="sm:text-[1.2rem] text-gray-500 dark:text-gray-400">projects</span>
    {:else if isExperiencePage}
      <span class="text-gray-400 dark:text-zinc-600 font-light sm:text-[1.3rem] select-none">/</span>
      <span class="sm:text-[1.2rem] text-gray-500 dark:text-gray-400">experience</span>
    {:else if isAboutPage}
      <span class="text-gray-400 dark:text-zinc-600 font-light sm:text-[1.3rem] select-none">/</span>
      <span class="sm:text-[1.2rem] text-gray-500 dark:text-gray-400">about</span>
    {/if}
  </div>
  <div class="relative inline-block z-40">
    <button 
      class="flex flex-col justify-between h-[18px] w-[20px] bg-transparent border-none interactable" 
      onclick={toggleMenu}
      aria-label="Toggle menu"
    >
      <span class="w-full h-0.5 bg-black dark:bg-white transition-all duration-300 ease-in-out {isMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}"></span>
      <span class="w-full h-0.5 bg-black dark:bg-white transition-all duration-300 ease-in-out {isMenuOpen ? 'opacity-0' : 'opacity-100'}"></span>
      <span class="w-full h-0.5 bg-black dark:bg-white transition-all duration-300 ease-in-out {isMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}"></span>
    </button>
    <div class="absolute top-full right-0 mt-2 bg-white dark:bg-black rounded-2xl w-max overflow-hidden transition-all duration-300 ease-in-out {isMenuOpen ? 'max-h-[380px] border border-gray-200 dark:border-white/10 shadow-xl opacity-100 pointer-events-auto px-4' : 'max-h-0 border-0 shadow-none opacity-0 pointer-events-none'}">
      <ul class="list-none p-0 m-0">
        <li>
          <a
            data-sveltekit-preload-data="hover"
            href="/experience"
            onclick={toggleMenu}
            class="block p-[10px] text-center text-black dark:text-white transition-all duration-300 hover:text-gray-500 dark:hover:text-gray-300 {isExperiencePage ? 'underline underline-offset-[0.5rem]' : 'no-underline'}"
          >
            Experience
          </a>
        </li>
        <li>
          <a
            data-sveltekit-preload-data="hover"
            href={isProjectsPage ? "/projects" : "/#projects"}
            onclick={toggleMenu}
            class="block p-[10px] text-center text-black dark:text-white transition-all duration-300 hover:text-gray-500 dark:hover:text-gray-300 {isProjectsPage ? 'underline underline-offset-[0.5rem]' : 'no-underline'}"
          >
            Projects
          </a>
        </li>
        <li>
          <a
            data-sveltekit-preload-data="hover"
            href="/about"
            onclick={toggleMenu}
            class="block p-[10px] text-center text-black dark:text-white transition-all duration-300 hover:text-gray-500 dark:hover:text-gray-300 {isAboutPage ? 'underline underline-offset-[0.5rem]' : 'no-underline'}"
          >
            About
          </a>
        </li>
        <li><a data-sveltekit-preload-data="hover" href="/#contact" onclick={toggleMenu} class="block p-[10px] text-center text-black dark:text-white no-underline transition-all duration-300 hover:text-gray-500 dark:hover:text-gray-300">Contact</a></li>
        <li class="py-3 flex justify-center border-t border-gray-100 dark:border-zinc-800 mt-2">
          <LanguageToggle />
        </li>
      </ul>
    </div>
  </div>
  </div>
</nav>

<style>
  /* Base transitions are handled by tailwind classes */
  /* Replicate custom interactable hover behavior */
  :global(a.interactable:hover img) {
    transform: scale(1.25);
    transition: transform 0.3s ease-in-out;
  }
</style>
