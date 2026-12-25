<script lang="ts">
  let {
    href = undefined,
    variant = 'outline',
    size = 'md',
    shape = 'squircle',
    target = undefined,
    icon = undefined,
    class: className = '',
    padding = undefined,
    onclick = undefined,
    children,
    ...rest
  }: {
    href?: string;
    variant?: 'outline' | 'filled' | 'text' | 'text-icon';
    size?: 'sm' | 'md' | 'lg';
    shape?: 'squircle' | 'pill';
    target?: string;
    icon?: string;
    class?: string;
    padding?: string;
    onclick?: (e: MouseEvent) => void;
    children: import('svelte').Snippet;
    [key: string]: any;
  } = $props();

  const baseClasses = "interactable font-semibold transition-all duration-200";

  const sizeMap = {
    sm: 'px-4 py-2 text-xs sm:text-sm',
    md: 'px-5 py-2.5 text-xs sm:text-sm',
    lg: 'px-6 py-3.5 text-sm sm:text-base'
  } as const;

  const shapeMap = {
    squircle: 'rounded-[calc(2rem*var(--brm))] corner-squircle',
    pill: 'rounded-full'
  } as const;

  let sizeClasses = $derived(padding ?? sizeMap[size]);
  let shapeClasses = $derived(shapeMap[shape]);

  let variantClasses = $derived(() => {
    switch (variant) {
      case 'outline':
        return `btn-surface ${sizeClasses} ${shapeClasses} inline-block text-center border border-zinc-300 dark:border-white/25 bg-transparent text-black dark:text-white hover:underline hover:underline-offset-[0.2rem] hover:bg-zinc-100 dark:hover:bg-white/10 hover:border-zinc-400 dark:hover:border-white/40`;
      case 'filled':
        return `btn-surface ${sizeClasses} ${shapeClasses} inline-block text-center border border-black dark:border-white bg-black dark:bg-white text-white dark:text-black hover:underline hover:underline-offset-[0.2rem] hover:bg-zinc-800 dark:hover:bg-zinc-200`;
      case 'text':
        return "btn-text text-black dark:text-white hover:text-zinc-500 dark:hover:text-zinc-300 hover:underline hover:decoration-zinc-300 underline-offset-[0.5rem] inline-block";
      case 'text-icon':
        return "group flex items-center gap-2 text-black dark:text-white hover:text-zinc-500 dark:hover:text-zinc-300 w-fit";
      default:
        return "";
    }
  });

  let iconAnimation = $derived(icon === 'north_east' ? 'group-hover:-translate-y-1 group-hover:translate-x-1' : 'group-hover:translate-x-2');
</script>

{#if href}
  <a {href} {target} rel={target === '_blank' ? 'noopener noreferrer' : undefined} class="{baseClasses} {variantClasses()} {className}" {onclick} {...rest}>
    {#if variant === 'text-icon'}
      <span>{@render children()}</span>
      {#if icon}
        <span class="material-symbols-rounded text-[1.2rem] transition-transform duration-300 {iconAnimation}">{icon}</span>
      {/if}
    {:else}
      {@render children()}
    {/if}
  </a>
{:else}
  <button type="button" class="{baseClasses} {variantClasses()} {className}" {onclick} {...rest}>
    {#if variant === 'text-icon'}
      <span>{@render children()}</span>
      {#if icon}
        <span class="material-symbols-rounded text-[1.2rem] transition-transform duration-300 {iconAnimation}">{icon}</span>
      {/if}
    {:else}
      {@render children()}
    {/if}
  </button>
{/if}

<style>
  /* Ensure underline still applies to text labels inside inline-flex icon buttons without underlining icons/SVGs */
  .btn-surface:hover :global(span:not(.material-symbols-rounded):not(:has(*))) {
    text-decoration: underline;
    text-underline-offset: 0.2rem;
  }

  .btn-text:hover :global(span:not(.material-symbols-rounded):not(:has(*))) {
    text-decoration: underline;
    text-decoration-color: var(--color-zinc-300);
    text-underline-offset: 0.5rem;
  }
</style>
