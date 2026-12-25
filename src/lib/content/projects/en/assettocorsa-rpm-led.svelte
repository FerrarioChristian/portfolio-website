<div class="flex flex-col gap-[6rem] pb-[4rem] mt-[2rem]">

  <!-- HERO -->
  <section class="text-center max-w-[54rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      Adrenaline Brought to Light.<br/>From Shared Memory to LEDs.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
      Originally built as a Python prototype on cloud Tuya APIs, <strong>AssettoCorsaRPM-LED</strong> has been rewritten from the ground up in <strong>Rust</strong> as a modular application (core library, headless CLI, and native desktop GUI in <strong>egui/eframe</strong>). It reads <strong>Assetto Corsa</strong> telemetry straight from Windows Shared Memory, auto-detects each car's rev limiter, and drives addressable <strong>ESP32 + WLED</strong> strips in real time over UDP.
    </p>
  </section>

  <!-- DEMO GIF -->
  <div class="px-[5%] lg:px-0">
    <img
      src="/assets/projects/assetto-corsa/led.gif"
      alt="LED strip reacting in real time to Assetto Corsa engine RPM"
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
          Extracts <code class="text-zinc-300">rpms</code>, <code class="text-zinc-300">gear</code>, <code class="text-zinc-300">speedKmh</code>, <code class="text-zinc-300">pitLimiterOn</code>, and <code class="text-zinc-300">currentMaxRpm</code>, safely detecting both <code class="text-zinc-300">f32</code> (AC1) and <code class="text-zinc-300">i32</code> (ACC) layouts.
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
          Decodes UTF-16 <code class="text-zinc-300">carModel</code> and <code class="text-zinc-300">track</code> fields plus the active car's <code class="text-zinc-300">maxRpm</code> redline, dynamically scaling percentage shift zones with zero manual tuning.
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
          Tracks session lifecycle (<code class="text-zinc-300">LIVE</code>, <code class="text-zinc-300">PAUSE</code>, <code class="text-zinc-300">REPLAY</code>, <code class="text-zinc-300">OFF</code>): start the app before the sim and let it seamlessly reconnect when switching cars in Content Manager.
        </p>
      </div>

      <div class="flex items-center justify-between bg-zinc-900/40 border border-zinc-800/60 rounded-xl px-3.5 py-2 text-xs text-zinc-400">
        <span>Anti-flicker rev-limiter protection:</span>
        <span class="font-mono text-emerald-400 font-semibold">1.5% configurable hysteresis</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Dynamic Telemetry<br/>&amp; Zero-Config Rev Limiter
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Assetto Corsa exposes real-time mechanical telemetry by writing directly to Windows Shared Memory pages. Instead of hardcoded RPM thresholds tied to a single car, the Rust reader attaches to all three memory blocks (<code class="text-zinc-700 dark:text-zinc-300">physics</code>, <code class="text-zinc-700 dark:text-zinc-300">static</code>, and <code class="text-zinc-700 dark:text-zinc-300">graphics</code>) via <code>windows-sys</code>.
      </p>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Every color zone is defined as a percentage of the active car's redline: switching from a 6,500 RPM road car to a GT3 or an 18,000 RPM Formula car recalibrates the shift points automatically.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Non-Blocking Auto-Connect:</strong> Launch the app before Assetto Corsa; it waits passively and automatically re-attaches whenever a new session starts.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Downward Hysteresis:</strong> Entering higher RPM zones is instantaneous, while stepping back down requires clearing a configurable margin (default <code>1.5%</code>), eliminating red/purple flicker when fuel-cut bounces on the rev limiter.
        </li>
      </ul>
    </div>
  </section>

  <!-- 2. FEATURE: WLED ESP32 & PROGRESSIVE SHIFT-LIGHT MODES -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <!-- Text Left -->
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        ESP32 WLED, UDP Realtime<br/>&amp; F1/GT3 Progressive Bars
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        The original Tuya cloud prototype crashed under rapid color updates. Replacing it with an <strong>ESP32</strong> running open-source <strong>WLED</strong> firmware lets the Rust client stream frames locally over <strong>UDP Realtime</strong> (<code>DRGB</code> on port <code>21324</code>, with automatic <code>DNRGB</code> chunking above 490 LEDs) or via the <strong>HTTP JSON API</strong> (<code>/json/state</code>).
      </p>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Per-pixel control unlocks three live-switchable strip layouts — solid fill, left-to-right progressive bar, and symmetric F1/GT3 edges-to-center bar — alongside optional smooth RGB interpolation and strip reversal.
      </p>
      <ul class="flex flex-col gap-[1.2rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">mDNS Auto-Discovery:</strong> Automatically scans for <code>_wled._tcp.local.</code> devices on the LAN so you can pick your ESP32 with one click in the GUI or via <code>--discover-wled</code>.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Deduplication &amp; Keepalive:</strong> Sends packets only when the rendered frame changes, while scheduling automatic UDP keepalives so WLED never times out during steady-RPM straights.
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
          <span class="font-semibold text-zinc-200">Solid Color</span>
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
          <span class="font-semibold text-zinc-200">Progressive Bar (Left &rarr; Right)</span>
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
          <span class="font-semibold text-zinc-200">Symmetric F1 / GT3 (Edges &rarr; Center)</span>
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
          <span class="font-semibold text-purple-200">Rev Limiter (&ge; 99%)</span>
          <span class="font-mono text-[0.65rem] text-purple-400">SHIFT NOW</span>
        </div>
        <div class="bg-zinc-950 border border-purple-900/60 rounded-lg px-3 py-2 flex items-center justify-between">
          {#each Array(12) as _}
            <span class="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.9)]"></span>
          {/each}
        </div>
      </div>

      <div class="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-3 flex justify-between items-center text-xs">
        <span class="text-zinc-400">Automatic LAN discovery:</span>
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
        <span class="text-zinc-400">Binaries: <code class="text-zinc-200">ac-rpm-led-gui</code> + <code class="text-zinc-200">ac-rpm-led</code></span>
        <span class="text-emerald-400 font-bold">config.toml</span>
      </div>
    </div>

    <!-- Text Right -->
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
        Native Desktop GUI<br/>&amp; Live Configuration
      </h3>
      <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[1.5rem]">
        Alongside the headless CLI binary, the project ships a native desktop GUI built with <strong>eframe / egui</strong>. Every customization — ESP32 IP, LED count, brightness, strip layout, colors, percentage thresholds, and hysteresis margin — hot-reloads live into the running engine.
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light">
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Virtual LED Strip Preview:</strong> The dashboard renders individual glowing LED beads in real time plus a 0%–100% zone spectrum bar with a live RPM needle.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Cross-Platform Simulation Mode:</strong> Test color profiles, progressive layouts, and real WLED hardware on macOS, Linux, or Windows without launching Assetto Corsa.
        </li>
        <li>
          <strong class="text-zinc-900 dark:text-white font-semibold">Slim TOML Config:</strong> <code>config.toml</code> stores only user preferences (LED setup, brightness, and zones), leaving car, track, and rev-limiter detection completely automatic.
        </li>
      </ul>
    </div>
  </section>

  <!-- 4. UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Under the Hood</h3>
    <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light max-w-[44rem] mx-auto leading-relaxed mb-[4rem]">
      Architected as a modular Rust crate (<code>ac_rpm_led</code>) for zero-stutter performance, memory safety, and effortless expansion to new LED controllers and racing sims.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Memory-Safe Binary Parsing</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Windows Shared Memory buffers are decoded via explicit little-endian byte offsets and verified in tests against a <code>#[repr(C)]</code> mirror using <code>offset_of!</code>, avoiding <code>unsafe</code> struct pointer casts and alignment UB.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Extensible Trait Architecture</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Telemetry and LED backends sit behind <strong class="font-medium text-zinc-700 dark:text-zinc-300">TelemetryProvider</strong> and <strong class="font-medium text-zinc-700 dark:text-zinc-300">LedProvider</strong> (<code>set_color</code>, <code>set_frame</code>, <code>keepalive_interval</code>), ready for OpenRGB, Philips Hue, USB serial, or additional sims.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Isolated Worker &amp; Hot-Reload</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          In the GUI, telemetry polling and UDP streaming run on a dedicated background worker controlled through <code>mpsc</code> channels, pushing live snapshots at 30 FPS without blocking rendering or stealing CPU cycles from Assetto Corsa.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold uppercase tracking-widest mb-[0.7rem] text-zinc-900 dark:text-white">Test Suite &amp; Tag Releases</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          26 automated tests (including real loopback UDP and HTTP socket tests for WLED) paired with a <strong class="font-medium text-zinc-700 dark:text-zinc-300">GitHub Actions</strong> release workflow on <code>v*</code> tags that runs <code>cargo test</code> + <code>clippy</code> and publishes Windows, macOS, and Linux archives.
        </p>
      </div>
    </div>
  </section>

</div>
