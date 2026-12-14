<script lang="ts">
  import { onMount } from 'svelte';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Button from '$lib/components/Button.svelte';
  import { getLocale } from '$lib/i18n/locale.svelte';

  let locale = $derived(getLocale());

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  onMount(() => {
    const root = document.documentElement;
    const hadSnap = root.classList.contains('lg:snap-y');
    root.classList.remove('lg:snap-y', 'lg:snap-mandatory');
    return () => {
      if (hadSnap) {
        root.classList.add('lg:snap-y', 'lg:snap-mandatory');
      }
    };
  });

  const nvimStackGroups = $derived([
    {
      title: locale === 'it' ? 'Terminale & Multiplexing' : 'Terminal & Multiplexing',
      icon: 'terminal',
      items: ['Ghostty', 'tmux', 'Zsh', 'vim-tmux-navigator']
    },
    {
      title: locale === 'it' ? 'LSP, Debug & Formattazione' : 'LSP, Debug & Formatting',
      icon: 'build',
      items: ['nvim-lspconfig', 'rustaceanvim', 'nvim-cmp', 'conform.nvim', 'nvim-lint', 'nvim-dap']
    },
    {
      title: locale === 'it' ? 'Navigazione, Git & UI' : 'Navigation, Git & UI',
      icon: 'layers',
      items: ['telescope.nvim', 'nvim-treesitter', 'neo-tree', 'gitsigns', 'which-key', 'catppuccin']
    }
  ]);

  const homelabPillars = $derived([
    {
      title: 'Docker & Compose',
      icon: 'deployed_code',
      desc: locale === 'it'
        ? 'Ogni servizio e progetto gira isolato in container orchestrati con Docker Compose, con volumi persistenti e restart automatici.'
        : 'Every service and project runs isolated in Docker Compose containers with persistent volumes and automated restarts.'
    },
    {
      title: 'Nginx & SSL/TLS',
      icon: 'lock',
      desc: locale === 'it'
        ? 'Reverse proxy Nginx per instradare sottodomini e servizi interni verso l’esterno con certificati TLS automatici.'
        : 'Nginx reverse proxy routing subdomains and internal services cleanly with automated SSL/TLS certificates.'
    },
    {
      title: locale === 'it' ? 'Staging & Produzione' : 'Staging & Production',
      icon: 'rocket_launch',
      desc: locale === 'it'
        ? 'Ospita le demo live dei miei progetti (Omnideps, Timetrack, Snakey) prima e durante il rilascio.'
        : 'Hosts live deployments and staging previews for my projects (Omnideps, Timetrack, Snakey).'
    }
  ]);
</script>

<svelte:head>
  <title>{locale === 'it' ? 'About Me • Setup, Home Lab & Passioni' : 'About Me • Setup, Home Lab & Passions'} | Christian Ferrario</title>
</svelte:head>

<Header />

<main class="w-full box-border pb-16">
  <div class="w-full pt-4 sm:pt-6 pb-8 px-[5%] lg:px-[8rem] box-border bg-white dark:bg-black">
    <div class="w-full max-w-[85rem] mx-auto flex flex-col">

      <!-- Top Navigation Row -->
      <div class="flex flex-wrap items-center justify-between gap-4 w-full mb-8 sm:mb-10">
        <a
          href="/"
          data-sveltekit-preload-data="hover"
          class="group interactable inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-black dark:text-white hover:text-gray-500 dark:hover:text-gray-300 transition-colors duration-200"
        >
          <span class="material-symbols-rounded text-base transition-transform duration-200 group-hover:-translate-x-1 pointer-events-none">arrow_back</span>
          <span class="group-hover:underline group-hover:decoration-gray-300 underline-offset-[0.35rem]">{locale === 'it' ? 'Torna alla Home' : 'Back to Home'}</span>
        </a>

        <nav class="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onclick={() => scrollToSection('workflow')}
            class="interactable px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-gray-200 dark:border-white/10 bg-white dark:bg-black text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-white/30 transition-all"
          >
            Neovim & Workflow
          </button>
          <button
            type="button"
            onclick={() => scrollToSection('homelab')}
            class="interactable px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-gray-200 dark:border-white/10 bg-white dark:bg-black text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-white/30 transition-all"
          >
            Home Lab
          </button>
          <button
            type="button"
            onclick={() => scrollToSection('gaming')}
            class="interactable px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-gray-200 dark:border-white/10 bg-white dark:bg-black text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-white/30 transition-all"
          >
            {locale === 'it' ? 'Gaming & Sim' : 'Gaming & Sim'}
          </button>
        </nav>
      </div>

      <!-- Hero Header -->
      <div class="text-left mb-12 sm:mb-16">
        <p class="font-semibold text-xs sm:text-sm font-mono tracking-wider text-gray-500 dark:text-zinc-400 uppercase mb-2">
          {locale === 'it' ? 'About Me • Oltre il Codice' : 'About Me • Beyond Code'}
        </p>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white tracking-tight leading-tight mb-4">
          {locale === 'it' ? 'Workflow, Home Lab & Passioni' : 'Workflow, Home Lab & Passions'}
        </h1>
        <p class="text-base sm:text-lg text-[var(--color-brand-gray)] dark:text-gray-300 font-light max-w-3xl leading-relaxed">
          {locale === 'it'
            ? 'Come lavoro ogni giorno tra terminale e Neovim, cosa gira sul mio server casalingo e cosa mi appassiona fuori dall’orario di sviluppo tra Counter-Strike competitivo e sim racing.'
            : 'How I work daily between Ghostty, tmux, and Neovim, what runs on my self-hosted home lab, and what I enjoy outside work across competitive Counter-Strike and sim racing.'}
        </p>
      </div>

      <!-- =============================================================== -->
      <!-- SECTION 01: NEOVIM, GHOSTTY & TERMINAL-FIRST WORKFLOW           -->
      <!-- =============================================================== -->
      <section id="workflow" class="mb-16 sm:mb-20">
        <div class="mb-6 sm:mb-8">
          <p class="font-semibold text-xs sm:text-sm font-mono tracking-wider text-gray-500 dark:text-zinc-400 uppercase mb-1.5">
            {locale === 'it' ? '01 • Ambiente di Sviluppo' : '01 • Developer Environment'}
          </p>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-black dark:text-white tracking-tight">
            {locale === 'it' ? 'Neovim, Ghostty & Workflow da Terminale' : 'Neovim, Ghostty & Terminal-First Workflow'}
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <!-- Left: Narrative & Philosophy (7 cols) -->
          <div class="lg:col-span-7 bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[calc(1.8rem*var(--brm))] corner-squircle p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-5">
                <div class="w-11 h-11 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0 shadow-sm">
                  <span class="material-symbols-rounded text-2xl">terminal</span>
                </div>
                <div>
                  <h3 class="text-xl sm:text-2xl font-bold text-black dark:text-white leading-tight">
                    Ghostty + tmux + Neovim
                  </h3>
                  <p class="text-xs sm:text-sm font-mono text-gray-500 dark:text-zinc-400">
                    {locale === 'it' ? 'Configurazione Lua modulare (lazy.nvim)' : 'Modular Lua configuration (lazy.nvim)'}
                  </p>
                </div>
              </div>

              <p class="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-light leading-relaxed mb-4">
                {locale === 'it'
                  ? 'Neovim enjoyer. Mi piace smanettare con i dotfiles e costruirmi un workflow su misura: passare del tempo a rifinire scorciatoie in Lua, sessioni tmux e configurazioni di Ghostty fa parte del divertimento quanto scrivere codice.'
                  : 'Neovim enjoyer. I love tinkering with dotfiles and tailoring my own workflow: spending time refining Lua keybindings, tmux layouts, and Ghostty tweaks is half the fun of writing code.'}
              </p>

              <p class="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-light leading-relaxed mb-6">
                {locale === 'it'
                  ? 'Preferisco un ambiente essenziale tutto da tastiera, in cui ogni strumento fa una cosa sola e risponde come voglio io, anche se questo significa aggiornare la config una volta a settimana.'
                  : 'I prefer a minimal, keyboard-driven setup where every tool does one thing well and behaves exactly the way I want, even if that means tweaking my config every other week.'}
              </p>
            </div>

            <!-- Compact Terminal Pipeline Bar -->
            <div class="p-4 rounded-[calc(1.2rem*var(--brm))] corner-squircle border border-gray-200 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] font-mono text-xs sm:text-sm text-gray-700 dark:text-gray-300 flex flex-wrap items-center gap-2">
              <span class="text-black dark:text-white font-semibold">ghostty</span>
              <span class="text-gray-400">→</span>
              <span class="text-black dark:text-white font-semibold">tmux</span>
              <span class="text-gray-400">→</span>
              <span class="text-black dark:text-white font-semibold">nvim</span>
              <span class="text-gray-400">+</span>
              <span>telescope / lsp / conform / gitsigns</span>
            </div>
          </div>

          <!-- Right: Plugin & Tooling Breakdown (5 cols) -->
          <div class="lg:col-span-5 bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[calc(1.8rem*var(--brm))] corner-squircle p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-5">
            {#each nvimStackGroups as group}
              <div>
                <div class="flex items-center gap-2 mb-2.5">
                  <span class="material-symbols-rounded text-lg text-black dark:text-white">{group.icon}</span>
                  <h4 class="text-sm sm:text-base font-bold text-black dark:text-white">
                    {group.title}
                  </h4>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  {#each group.items as item}
                    <span class="px-2.5 py-1 bg-white dark:bg-black text-xs font-mono font-medium rounded-full text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10">
                      {item}
                    </span>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        </div>
      </section>

      <!-- =============================================================== -->
      <!-- SECTION 02: HOME LAB & SELF-HOSTING                             -->
      <!-- =============================================================== -->
      <section id="homelab" class="mb-16 sm:mb-20">
        <div class="mb-6 sm:mb-8">
          <p class="font-semibold text-xs sm:text-sm font-mono tracking-wider text-gray-500 dark:text-zinc-400 uppercase mb-1.5">
            {locale === 'it' ? '02 • Infrastruttura & Self-Hosting' : '02 • Infrastructure & Self-Hosting'}
          </p>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-black dark:text-white tracking-tight">
            Home Lab & Self-Hosting
          </h2>
        </div>

        <div class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[calc(1.8rem*var(--brm))] corner-squircle p-6 sm:p-8 shadow-sm">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div class="max-w-3xl">
              <div class="flex items-center gap-3 mb-3">
                <div class="w-11 h-11 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0 shadow-sm">
                  <span class="material-symbols-rounded text-2xl">dns</span>
                </div>
                <div>
                  <h3 class="text-xl sm:text-2xl font-bold text-black dark:text-white leading-tight">
                    {locale === 'it' ? 'Server Linux Casalingo Sempre Attivo' : 'Always-On Linux Home Server'}
                  </h3>
                  <p class="text-xs sm:text-sm font-mono text-gray-500 dark:text-zinc-400">
                    Linux • Docker Compose • Nginx Reverse Proxy • SSL/TLS
                  </p>
                </div>
              </div>

              <p class="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-light leading-relaxed">
                {locale === 'it'
                  ? 'Mi diverte gestire le cose in casa invece di appoggiarmi sempre al cloud. Ho un server Linux sempre acceso su cui sperimento con reti locali, container Docker e reverse proxy, ma che uso anche nella pratica per mettere online i miei progetti e servizi personali sotto il mio dominio.'
                  : 'I enjoy running my own hardware at home instead of relying on third-party clouds for everything. I keep an always-on Linux server where I tinker with local networking, Docker containers, and reverse proxies, and where I actually host my own projects and personal services under my domain.'}
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {#each homelabPillars as pillar}
              <div class="p-5 rounded-[calc(1.3rem*var(--brm))] corner-squircle border border-gray-200 dark:border-white/10 bg-white dark:bg-black">
                <div class="flex items-center gap-2.5 mb-2.5">
                  <span class="material-symbols-rounded text-xl text-black dark:text-white">{pillar.icon}</span>
                  <h4 class="text-base font-bold text-black dark:text-white">{pillar.title}</h4>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            {/each}
          </div>
        </div>
      </section>

      <!-- =============================================================== -->
      <!-- SECTION 03: GAMING COMPETITIVO & SIM RACING DIY                 -->
      <!-- =============================================================== -->
      <section id="gaming" class="mb-14 sm:mb-16">
        <div class="mb-6 sm:mb-8">
          <p class="font-semibold text-xs sm:text-sm font-mono tracking-wider text-gray-500 dark:text-zinc-400 uppercase mb-1.5">
            {locale === 'it' ? '03 • Tempo Libero & Hardware' : '03 • Free Time & Hardware'}
          </p>
          <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-black dark:text-white tracking-tight">
            {locale === 'it' ? 'Counter-Strike & Sim Racing DIY' : 'Counter-Strike & DIY Sim Racing'}
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <!-- Counter-Strike & FACEIT Level 10 -->
          <div class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[calc(1.8rem*var(--brm))] corner-squircle p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0 shadow-sm">
                    <span class="material-symbols-rounded text-2xl">sports_esports</span>
                  </div>
                  <div>
                    <h3 class="text-xl sm:text-2xl font-bold text-black dark:text-white leading-tight">
                      Counter-Strike
                    </h3>
                    <p class="text-xs sm:text-sm font-mono text-gray-500 dark:text-zinc-400">
                      G3N3T1C
                    </p>
                  </div>
                </div>

                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950 dark:bg-zinc-900 border border-[#FF5500]/40 shadow-sm">
                  <span class="text-[0.7rem] font-mono font-bold tracking-wider text-zinc-300 uppercase">FACEIT</span>
                  <span class="relative inline-flex items-center justify-center w-6 h-6 rounded-full bg-black border-2 border-[#FF5500] text-[#FF5500] font-mono font-extrabold text-[0.7rem] leading-none">
                    10
                  </span>
                </div>
              </div>

              <p class="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-light leading-relaxed mb-4">
                {locale === 'it'
                  ? 'Una passione che coltivo da oltre 10 anni e che seguo anche nella scena esports internazionale. Competere nella fascia alta di FACEIT richiede molto più della precisione meccanica: è un esercizio continuo di lettura rapida dei pattern, gestione rigorosa delle risorse di squadra, comunicazione essenziale e lucidità decisionale in scenari ad alta pressione.'
                  : 'A passion I have cultivated for over 10 years, alongside following the international esports scene. Competing in the top FACEIT bracket goes well beyond mechanical precision: it is a constant exercise in rapid pattern recognition, disciplined team resource management, concise communication, and composed decision-making under high pressure.'}
              </p>

              <div class="flex flex-wrap gap-1.5 mb-6">
                {#each ['FACEIT Level 10', 'Tactical FPS', 'Team Coordination', 'Clutch Composure', 'Economy & Strats'] as pill}
                  <span class="px-2.5 py-1 bg-white dark:bg-black text-xs font-mono font-medium rounded-full text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10">
                    {pill}
                  </span>
                {/each}
              </div>
            </div>

            <div class="pt-2">
              <Button
                variant="filled"
                href="https://www.faceit.com/en/players/G3N3T1C_2006"
                target="_blank"
                data-type="external"
                padding="py-2.5 px-5"
                class="text-xs sm:text-sm font-semibold"
              >
                <span class="inline-flex items-center gap-2">
                  <span>{locale === 'it' ? 'Profilo FACEIT' : 'FACEIT Profile'}</span>
                  <span class="material-symbols-rounded text-base">north_east</span>
                </span>
              </Button>
            </div>
          </div>

          <!-- Sim Racing & Hardware DIY -->
          <div class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[calc(1.8rem*var(--brm))] corner-squircle p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shrink-0 shadow-sm">
                    <span class="material-symbols-rounded text-2xl">speed</span>
                  </div>
                  <div>
                    <h3 class="text-xl sm:text-2xl font-bold text-black dark:text-white leading-tight">
                      {locale === 'it' ? 'Sim Racing & Hardware DIY' : 'Sim Racing & DIY Hardware'}
                    </h3>
                    <p class="text-xs sm:text-sm font-mono text-gray-500 dark:text-zinc-400">
                      Assetto Corsa • ESP32 • Rust UDP
                    </p>
                  </div>
                </div>

                <span class="px-3 py-1 rounded-full text-xs font-mono font-medium bg-black/5 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10">
                  {locale === 'it' ? 'Maker & Telemetria' : 'Maker & Telemetry'}
                </span>
              </div>

              <p class="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-light leading-relaxed mb-4">
                {locale === 'it'
                  ? 'Unisco la passione per la simulazione di guida su Assetto Corsa alla costruzione di hardware fisico: ho progettato da zero un controller con microcontrollore ESP32 e striscia LED WS2812B collegato via Wi-Fi a un client in Rust che legge la telemetria del simulatore in tempo reale per replicare le luci di cambiata (RPM).'
                  : 'I combine Assetto Corsa sim racing with physical electronics: I engineered an ESP32 and WS2812B LED controller connected over Wi-Fi to a Rust telemetry client reading real-time simulator shared memory to drive live RPM shift-lights.'}
              </p>

              <div class="flex flex-wrap gap-1.5 mb-6">
                {#each ['Assetto Corsa', 'Rust Telemetry', 'ESP32 & WLED', 'WS2812B LEDs', 'UDP / Shared Memory'] as pill}
                  <span class="px-2.5 py-1 bg-white dark:bg-black text-xs font-mono font-medium rounded-full text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10">
                    {pill}
                  </span>
                {/each}
              </div>
            </div>

            <div class="pt-2">
              <Button
                variant="outline"
                href="/projects?scrollTo=assettocorsa-rpm-led"
                data-sveltekit-preload-data="hover"
                data-type="internal"
                padding="py-2.5 px-5"
                class="text-xs sm:text-sm font-semibold"
              >
                <span class="inline-flex items-center gap-2">
                  <span>{locale === 'it' ? 'Vedi il Progetto RPM LEDs' : 'View RPM LEDs Project'}</span>
                  <span class="material-symbols-rounded text-base">arrow_forward</span>
                </span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <!-- Bottom Call-to-Action Card -->
      <div class="p-6 sm:p-8 rounded-[calc(1.8rem*var(--brm))] corner-squircle bg-white dark:bg-black border border-gray-200 dark:border-white/10 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
        <div>
          <h4 class="text-lg sm:text-xl font-bold text-black dark:text-white leading-snug mb-1">
            {locale === 'it' ? 'Vuoi conoscere il mio percorso accademico e lavorativo?' : 'Want to see my academic and work background?'}
          </h4>
          <p class="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-light">
            {locale === 'it'
              ? 'Esplora la timeline completa tra università e aziende, oppure guarda i miei progetti.'
              : 'Explore the complete timeline across university and companies, or browse my projects.'}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <Button variant="filled" href="/experience" data-type="internal" padding="py-2 px-5" class="text-xs sm:text-sm font-semibold">
            {locale === 'it' ? 'Esperienze & Studi' : 'Experience & Education'}
          </Button>
          <Button variant="outline" href="/projects" data-type="internal" padding="py-2 px-5" class="text-xs sm:text-sm font-semibold">
            {locale === 'it' ? 'Progetti' : 'Projects'}
          </Button>
          <Button variant="outline" href="/#contact" data-type="internal" padding="py-2 px-5" class="text-xs sm:text-sm font-semibold">
            {locale === 'it' ? 'Contattami' : 'Get in Touch'}
          </Button>
        </div>
      </div>

      <Footer snap={false} />
    </div>
  </div>
</main>
