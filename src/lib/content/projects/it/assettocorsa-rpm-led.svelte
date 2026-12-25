<div class="flex flex-col gap-[6rem] pb-[4rem] mt-[2rem]">

  <!-- HERO -->
  <section class="text-center max-w-[54rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      L'Adrenalina Prende Colore.<br/>Dalla Shared Memory alla Luce.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
      Nato come prototipo Python su API cloud Tuya, <strong>AssettoCorsaRPM-LED</strong> è stato riscritto da zero in <strong>Rust</strong> come applicazione modulare (libreria core, CLI headless e GUI desktop nativa in <strong>egui/eframe</strong>). Legge la telemetria di <strong>Assetto Corsa</strong> direttamente dalla Shared Memory di Windows, rileva automaticamente il limitatore di ogni auto e pilota strisce LED indirizzabili su <strong>ESP32 + WLED</strong> in tempo reale via UDP.
    </p>
  </section>

  <!-- DEMO GIF -->
  <div class="px-[5%] lg:px-0">
    <img
      src="/assets/projects/assetto-corsa/led.gif"
      alt="Striscia LED che reagisce ai giri del motore di Assetto Corsa"
      class="w-full h-auto object-cover rounded-[2rem] border border-zinc-200 dark:border-white/10 shadow-2xl"
    />
  </div>

  <!-- 1. FEATURE: SHARED MEMORY PIPELINE & DYNAMIC REV LIMITER -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Pipeline Visual Card -->
    <div class="order-2 md:order-1 bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono">AC Shared Memory Pipeline</span>
        </div>
        <span class="text-[0.7rem] uppercase tracking-wider text-orange-400 bg-orange-950/60 border border-orange-800/60 px-2 py-0.5 rounded font-mono font-semibold">
          50 Hz • Zero-Config
        </span>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded">01</span>
            <span class="text-xs font-semibold text-zinc-200">Local\acpmf_physics</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">772 B • 4-byte aligned</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Estrae <code class="text-zinc-300">rpms</code>, <code class="text-zinc-300">gear</code>, <code class="text-zinc-300">speedKmh</code>, <code class="text-zinc-300">pitLimiterOn</code> e <code class="text-zinc-300">currentMaxRpm</code> gestendo in sicurezza sia il formato <code class="text-zinc-300">f32</code> (AC1) sia <code class="text-zinc-300">i32</code> (ACC).
        </p>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded">02</span>
            <span class="text-xs font-semibold text-zinc-200">Local\acpmf_static</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">#pragma pack(4)</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Decodifica UTF-16 di <code class="text-zinc-300">carModel</code> e <code class="text-zinc-300">track</code> e lettura automatica del limitatore <code class="text-zinc-300">maxRpm</code> dell'auto attiva, scalando le soglie percentuali senza configurazioni manuali.
        </p>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold bg-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded">03</span>
            <span class="text-xs font-semibold text-zinc-200">Local\acpmf_graphics</span>
          </div>
          <span class="text-[0.65rem] text-zinc-400 font-mono">Auto-Reconnect</span>
        </div>
        <p class="text-[0.75rem] text-zinc-400 font-light leading-snug">
          Rileva lo stato di sessione (<code class="text-zinc-300">LIVE</code>, <code class="text-zinc-300">PAUSE</code>, <code class="text-zinc-300">REPLAY</code>, <code class="text-zinc-300">OFF</code>): il client può essere avviato prima del gioco e si riconnette da solo al cambio auto in Content Manager.
        </p>
      </div>

      <div class="flex items-center justify-between bg-zinc-900/40 border border-zinc-800/60 rounded-xl px-3.5 py-2 text-xs text-zinc-400">
        <span>Protezione anti-sfarfallio al limitatore:</span>
        <span class="font-mono text-emerald-400 font-semibold">Isteresi 1.5% configurabile</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Telemetria Dinamica<br/>&amp; Limitatore Zero-Config
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Assetto Corsa espone i dati meccanici in tempo reale mappandoli direttamente nella memoria condivisa di Windows. Invece di soglie RPM fisse e hardcodate per una sola vettura, il reader Rust aggancia tutti e tre i blocchi (<code class="text-zinc-700 dark:text-zinc-300">physics</code>, <code class="text-zinc-700 dark:text-zinc-300">static</code> e <code class="text-zinc-700 dark:text-zinc-300">graphics</code>) tramite <code>windows-sys</code>.
      </p>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Ogni fascia di colore è espressa come percentuale del limitatore dell'auto caricata in pista: passando da una stradale da 6.500 RPM a una GT3 o una Formula da 18.000 RPM, i punti di cambiata si ricalibrano all'istante.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Avvio Non Bloccante &amp; Riconnessione:</strong> Puoi aprire l'app prima di Assetto Corsa; resta in attesa passiva e si riaggancia automaticamente quando chiudi e riapri una sessione.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Isteresi Verso il Basso:</strong> Salire di fascia è istantaneo, ma scendere richiede di superare un margine configurabile (default <code>1.5%</code>), eliminando lo sfarfallio tra rosso e viola quando il taglio carburante fa rimbalzare i giri sul limitatore.
        </li>
      </ul>
    </div>
  </section>

  <!-- 2. FEATURE: WLED ESP32 & PROGRESSIVE SHIFT-LIGHT MODES -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Text Left -->
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        ESP32 WLED, UDP Realtime<br/>&amp; Barre Progressive F1/GT3
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Il prototipo originale con lampadine Tuya collassava sotto pochi aggiornamenti al secondo. Sostituendolo con un microcontrollore <strong>ESP32</strong> con firmware open-source <strong>WLED</strong>, la striscia viene pilotata in rete locale via <strong>UDP Realtime</strong> (<code>DRGB</code> sulla porta <code>21324</code>, con chunking automatico <code>DNRGB</code> oltre 490 LED) oppure tramite <strong>HTTP JSON API</strong> (<code>/json/state</code>).
      </p>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Il controllo pixel-per-pixel ha reso possibili tre layout selezionabili al volo — colore unico, barra progressiva da sinistra a destra e barra simmetrica stile volante F1/GT3 — oltre a un gradiente RGB fluido opzionale e all'inversione di direzione.
      </p>
      <ul class="flex flex-col gap-[1.2rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Auto-Discovery mDNS:</strong> Scansione automatica del servizio <code>_wled._tcp.local.</code> in rete locale per trovare l'IP dell'ESP32 con un clic dalla GUI o via <code>--discover-wled</code>.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Deduplicazione &amp; Keepalive:</strong> Invia pacchetti solo quando il frame cambia realmente, ma gestisce il keepalive automatico del flusso UDP così WLED non va mai in timeout sui rettilinei a giri costanti.
        </li>
      </ul>
    </div>

    <!-- Visual LED Strip Modes Card -->
    <div class="bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <span class="text-xs uppercase tracking-widest text-zinc-400 font-semibold font-mono">Addressable Strip Modes</span>
        <span class="text-[0.65rem] font-mono px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">
          DRGB / DNRGB
        </span>
      </div>

      <!-- Mode 1: Solid -->
      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-2">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-zinc-200">Colore Unico</span>
          <span class="font-mono text-[0.65rem] text-amber-400">92% • late-shift</span>
        </div>
        <div class="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 flex items-center justify-between">
          {#each Array(12) as _}
            <span class="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.8)]"></span>
          {/each}
        </div>
      </div>

      <!-- Mode 2: Left to Right -->
      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-2">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-zinc-200">Barra Progressiva (Sinistra &rarr; Destra)</span>
          <span class="font-mono text-[0.65rem] text-orange-400">88% RPM</span>
        </div>
        <div class="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 flex items-center justify-between">
          <span class="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-zinc-800"></span>
          <span class="w-3 h-3 rounded-full bg-zinc-800"></span>
          <span class="w-3 h-3 rounded-full bg-zinc-800"></span>
        </div>
      </div>

      <!-- Mode 3: Edges to Center -->
      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3.5 flex flex-col gap-2">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-zinc-200">Simmetrica F1 / GT3 (Lati &rarr; Centro)</span>
          <span class="font-mono text-[0.65rem] text-red-400">94% • redline</span>
        </div>
        <div class="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 flex items-center justify-between">
          <span class="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-zinc-800"></span>
          <span class="w-3 h-3 rounded-full bg-zinc-800"></span>
          <span class="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></span>
          <span class="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
        </div>
      </div>

      <!-- Limiter -->
      <div class="bg-zinc-900/60 border border-purple-500/40 rounded-xl p-3.5 flex flex-col gap-2">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold text-purple-200">Soglia Limitatore (&ge; 99%)</span>
          <span class="font-mono text-[0.65rem] text-purple-400">SHIFT NOW</span>
        </div>
        <div class="bg-zinc-950 border border-purple-900/60 rounded-lg px-3 py-2 flex items-center justify-between">
          {#each Array(12) as _}
            <span class="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.9)]"></span>
          {/each}
        </div>
      </div>

      <div class="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-3 flex justify-between items-center text-xs">
        <span class="text-zinc-400">Discovery LAN automatica:</span>
        <span class="text-cyan-400 font-mono font-medium">_wled._tcp.local.</span>
      </div>
    </div>
  </section>

  <!-- 3. FEATURE: NATIVE DESKTOP GUI & HEADLESS CLI -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Terminal / Tooling Preview Card -->
    <div class="order-2 md:order-1 bg-zinc-950 border border-zinc-800 rounded-[2rem] p-[2rem] shadow-2xl flex flex-col gap-4 text-white font-mono">
      <div class="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-500/80"></span>
          <span class="w-3 h-3 rounded-full bg-green-500/80"></span>
        </div>
        <span class="text-xs text-zinc-400">ac-rpm-led — CLI &amp; GUI</span>
      </div>

      <div class="space-y-2 text-xs leading-relaxed">
        <p class="text-zinc-400">
          <span class="text-emerald-400">&dollar;</span> ac-rpm-led --discover-wled
        </p>
        <p class="text-cyan-400">
          &nbsp; - wled-simrig &rarr; 192.168.1.50 (wled-simrig.local:80)
        </p>

        <p class="text-zinc-400 pt-2">
          <span class="text-emerald-400">&dollar;</span> ac-rpm-led --simulate --wled-host 192.168.1.50 --wled-leds 60
        </p>
        <div class="mt-2 pt-2 border-t border-zinc-800 space-y-1 text-[0.72rem]">
          <p class="text-zinc-300">Car active: <span class="text-white font-semibold">ks_ferrari_488_gt3</span> (rev limiter: 8200 RPM)</p>
          <p class="text-emerald-400">RPM:  6980/8200 ( 85.1%, early-shift) &rarr; #8CFF00</p>
          <p class="text-yellow-400">RPM:  7620/8200 ( 92.9%, late-shift ) &rarr; #FFFF00</p>
          <p class="text-red-400">RPM:  7860/8200 ( 95.9%, redline    ) &rarr; #FF0000</p>
          <p class="text-purple-400">RPM:  8180/8200 ( 99.8%, limiter    ) &rarr; #800080</p>
        </div>
      </div>

      <div class="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-3 flex items-center justify-between text-xs">
        <span class="text-zinc-400">Binari: <code class="text-zinc-200">ac-rpm-led-gui</code> + <code class="text-zinc-200">ac-rpm-led</code></span>
        <span class="text-emerald-400 font-bold">config.toml</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        GUI Desktop Nativa<br/>&amp; Configurazione Live
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Accanto al binario CLI per uso headless, il progetto include una GUI desktop nativa costruita in <strong>eframe / egui</strong>. Tutti i parametri modificati — IP dell'ESP32, numero di LED, luminosità, layout della barra, colori, soglie percentuali e margine di isteresi — vengono applicati in tempo reale con hot-reload immediato.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Anteprima Virtuale della Striscia:</strong> La dashboard mostra i singoli LED accesi in tempo reale e uno spettro visivo delle fasce (0%–100%) con indicatore RPM live.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Modalità Simulazione Cross-Platform:</strong> Permette di testare colori, animazioni e strisce WLED reali su macOS, Linux o Windows anche senza aprire Assetto Corsa.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Config TOML Pulita:</strong> Il file <code>config.toml</code> espone solo le preferenze utente (LED, luminosità e fasce), lasciando al gioco il rilevamento di auto, pista e limitatore.
        </li>
      </ul>
    </div>
  </section>

  <!-- 4. UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Sotto il Cofano</h3>
    <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-[4rem]">
      Progettato come crate Rust modulare (<code>ac_rpm_led</code>) per garantire zero stuttering, memoria sicura ed estensibilità verso nuovi controller LED e simulatori.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Memory-Safe Binary Parsing</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          I buffer letti dalla Shared Memory Windows sono parsati tramite offset espliciti little-endian e verificati a test contro un mirror <code>#[repr(C)]</code> tramite <code>offset_of!</code>, evitando cast di puntatori <code>unsafe</code> e problemi di allineamento.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Trait Estensibili</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Telemetria e output LED sono disaccoppiati tramite i trait <strong class="font-medium text-zinc-700 dark:text-zinc-300">TelemetryProvider</strong> e <strong class="font-medium text-zinc-700 dark:text-zinc-300">LedProvider</strong> (<code>set_color</code>, <code>set_frame</code>, <code>keepalive_interval</code>), pronti per aggiungere OpenRGB, Philips Hue, seriale USB o nuovi simulatori.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Worker Isolato &amp; Hot-Reload</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Nella GUI il loop di telemetria e invio UDP gira su un thread worker dedicato controllato via canali <code>mpsc</code>, aggiornando lo snapshot UI a 30 FPS senza mai bloccare il rendering né rubare CPU ad Assetto Corsa.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Test Suite &amp; Release Automatiche</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          26 test automatici (inclusi test di rete loopback su socket UDP e HTTP reali per WLED) e workflow <strong class="font-medium text-zinc-700 dark:text-zinc-300">GitHub Actions</strong> su tag <code>v*</code> che verifica <code>cargo test</code> + <code>clippy</code> e pubblica gli eseguibili per Windows, macOS e Linux.
        </p>
      </div>
    </div>
  </section>

</div>
