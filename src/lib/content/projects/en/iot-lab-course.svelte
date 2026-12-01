<div class="flex flex-col gap-[6rem] pb-[4rem] mt-[2rem]">
  
  <!-- HERO -->
  <section class="text-center max-w-[50rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      Protecting the past.<br/>With the technology of the future.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
      Smart Museum Case is a decentralized IoT system engineered for environmental monitoring and physical security of cultural artifacts. It merges a distributed Web of Things architecture with low-level embedded C++ firmware on ESP8266 nodes.
    </p>
  </section>

  <!-- 1. IMAGE LEFT -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/smart-museum-case/hardware-ecosystem.png"
      alt="Fritzing breadboard schematics of the heterogeneous ESP8266 ecosystem: TecaNode, CentralAlarm, and FireNode"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem]"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">System Architecture<br/>& Sensor Array</h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        How can cultural treasures be protected without compromising exhibition aesthetics? Display cases are transformed into a heterogeneous ecosystem of ESP8266 nodes communicating over MQTT:
      </p>
      <ul class="flex flex-col gap-[1rem] text-[1.05rem] text-gray-500 dark:text-gray-400 font-light">
        <li><strong class="text-gray-900 dark:text-white font-semibold">TecaNode:</strong> tracks proximity (HC-SR04), temperature/humidity (DHT11), ambient lux, and anti-tamper shock/tilt events.</li>
        <li><strong class="text-gray-900 dark:text-white font-semibold">FireNode:</strong> dedicated optical IR flame detection node operating on timed Deep-Sleep cycles.</li>
        <li><strong class="text-gray-900 dark:text-white font-semibold">CentralAlarm (Master):</strong> gallery control unit featuring an I2C LCD screen, rotary encoder, and piezo alarm for local staff control.</li>
      </ul>
    </div>
  </section>

  <!-- 2. IMAGE RIGHT -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">Decentralized<br/>Architecture</h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        The system rejects brittle client-server bottlenecks in favor of the <strong>Web of Things (WoT)</strong> paradigm mediated by an MQTT broker, guaranteeing fault tolerance without requiring expensive on-premises servers.
      </p>
      <ul class="flex flex-col gap-[1.5rem] text-[1.1rem] text-gray-500 dark:text-gray-400 font-light mt-[2rem]">
        <li><strong class="text-gray-900 dark:text-white font-semibold">Dynamic Discovery:</strong> Upon boot, the Master Node broadcasts an audit query. Sensor nodes respond with structured JSON "Thing Descriptions", allowing the master to configure capabilities dynamically in true plug-and-play fashion.</li>
        <li><strong class="text-gray-900 dark:text-white font-semibold">Last Will and Testament:</strong> Using MQTT QoS 1, if a node is physically compromised or loses battery, the broker immediately executes its registered Last Will and Testament (LWT) message, pinpointing the fault and preventing stale alert states.</li>
      </ul>
    </div>
    <img
      src="/assets/projects/smart-museum-case/wot-mqtt-architecture.png"
      alt="Decentralized Web of Things and MQTT architecture diagram with Dynamic Discovery and LWT"
      class="w-full h-auto object-cover rounded-[2rem]"
    />
  </section>

  <!-- 3. IMAGE LEFT -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <img
      src="/assets/projects/smart-museum-case/captive-portal.jpg"
      alt="WiFiManager Captive Portal interface for hardcode-free node provisioning"
      class="order-2 md:order-1 w-full h-auto object-cover rounded-[2rem]"
    />
    <div class="order-1 md:order-2">
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">Remote Telemetry<br/>& API Ecosystem</h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Human-machine interaction is not confined to the physical LCD mounted on the master node, extending actively into modern web and messaging channels.
      </p>
      <ul class="flex flex-col gap-[1.5rem] text-[1.1rem] text-gray-500 dark:text-gray-400 font-light mt-[2rem]">
        <li><strong class="text-gray-900 dark:text-white font-semibold">Bidirectional Telegram Bot:</strong> In addition to instant push alerts, security personnel can communicate with the museum network to disarm individual cases or silence sirens remotely.</li>
        <li><strong class="text-gray-900 dark:text-white font-semibold">Weather API Integration:</strong> Firmware correlates indoor light readings with asynchronous external weather APIs (evaluating outdoor UV indices) to alert staff when natural illumination threatens artwork integrity.</li>
        <li><strong class="text-gray-900 dark:text-white font-semibold">Captive Portal & EEPROM:</strong> Zero-hardcoding credentials. On initial startup, nodes spawn a Wi-Fi Access Point allowing smartphone configuration, storing SSIDs and keys permanently in non-volatile EEPROM.</li>
      </ul>
    </div>
  </section>

  <!-- 4. IMAGE RIGHT -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">Energy<br/>Optimization</h3>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-[1.5rem]">
        Installed directly on ancient pedestals, power cables are structurally unacceptable. The entire sensor fleet is engineered to maximize operational longevity on small lithium battery cells.
      </p>
      <p class="text-[1.1rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
        The firmware executes aggressive <strong>Auto Light-Sleep</strong> routines that disable the Wi-Fi radio between telemetry beacons (cutting power draw by over 75%). Static nodes drop into deep sleep (1.5mA), reawakening exclusively through hardware pin interrupts upon vibration or flame detection.
      </p>
    </div>
    <img
      src="/assets/projects/smart-museum-case/power-profile.png"
      alt="ESP8266 power consumption comparison across Active Wi-Fi, Auto Light-Sleep, and Deep-Sleep"
      class="w-full h-auto object-cover rounded-[2rem]"
    />
  </section>

  <!-- BOX FINALE: UNDER THE HOOD -->
  <section class="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-[2rem] p-[4rem] text-center mt-[2rem]">
    <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Hardware Challenges</h3>
    <p class="text-[1.2rem] text-gray-500 dark:text-gray-400 font-light max-w-[40rem] mx-auto leading-relaxed mb-[4rem]">
      Writing embedded C++ directly for microcontrollers requires mastering hardware concurrency to guarantee safety-critical responsiveness.
    </p>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-teal-500">Hardware Interrupts (ISR)</h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          Polling in a standard super-loop risks missing millisecond shock transients or fast encoder detents. Critical sensor events bind <strong>Interrupt Service Routines (ISRs)</strong> directly to physical hardware pins, guaranteeing preemptive, deterministic event handling.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-teal-500">Non-Blocking Ticker Routines</h4>
        <p class="text-[1.05rem] text-gray-500 dark:text-gray-400 font-light leading-relaxed">
          TLS handshakes to Telegram servers consume hundreds of milliseconds, which would freeze a single-core processor. I decoupled piezo alarm sound generators and state checks using hardware timer <strong>Ticker interrupts</strong>, keeping life-safety routines independent of blocking network I/O.
        </p>
      </div>
    </div>
  </section>

</div>
