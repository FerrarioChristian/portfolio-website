<script lang="ts">
  import { onMount } from 'svelte';

  let { targets }: { targets: string[] } = $props();

  let isLastSection = $state(false);

  function updateVisibility() {
    if (targets.length === 0) return;
    const lastId = targets[targets.length - 1];
    const lastEl = document.getElementById(lastId);
    if (!lastEl) {
      isLastSection = false;
      return;
    }
    const rect = lastEl.getBoundingClientRect();
    // Hide when the last section occupies most of the viewport
    isLastSection = rect.top <= window.innerHeight * 0.45;
  }

  function scrollToNext() {
    for (const id of targets) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      // First target whose top is noticeably below the top of the viewport
      if (rect.top > 120) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
  }

  onMount(() => {
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  });
</script>

<button
  type="button"
  onclick={scrollToNext}
  aria-label="Scroll to next section"
  data-type="internal"
  class="interactable fixed right-8 bottom-8 z-30 hidden lg:flex items-center justify-center p-2 cursor-pointer focus:outline-none transition-all duration-300
    {isLastSection ? 'opacity-0 pointer-events-none translate-y-2' : 'opacity-65 hover:opacity-100 hover:scale-110'}"
>
  <img
    src="/assets/arrow.png"
    alt=""
    class="h-[2rem] scale-110 dark:invert pointer-events-none scroll-nudge"
  />
</button>

<style>
  @keyframes scroll-nudge {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(5px);
    }
  }

  .scroll-nudge {
    animation: scroll-nudge 2.2s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .scroll-nudge {
      animation: none;
    }
  }
</style>
