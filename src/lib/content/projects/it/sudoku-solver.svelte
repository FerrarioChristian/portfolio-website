<div class="flex flex-col gap-[6rem] pb-[4rem]">
  <section class="text-center max-w-[50rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      Il potere degli algoritmi,<br/>reso visibile.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
      Uno strumento educativo per esplorare la ricerca nello spazio degli stati. L'interfaccia minimale svela il ragionamento ricorsivo dietro alla risoluzione di un Sudoku, rendendo l'astratto visibile e tangibile.
    </p>
  </section>

  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">L'Algoritmo di<br/>Backtracking</h3>
      <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[2rem]">
        Il motore di risoluzione applica una ricerca deterministica <strong>Depth-First Search (DFS) con Backtracking</strong> sui vincoli di riga, colonna e blocco 3×3, registrando ogni tentativo per renderlo ispezionabile dall'utente.
      </p>
      <div class="flex flex-col gap-[1.5rem]">
        <div class="border-l-2 border-zinc-200 dark:border-zinc-800 pl-[1.5rem]">
          <h4 class="text-[1.1rem] font-bold dark:text-white mb-[0.2rem]">1. Selezione & Verifica Vincoli (<code>isValid</code>)</h4>
          <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light">Individua la prima cella vuota <code>(r, c)</code> e testa i candidati <code>1..9</code> verificando l'unicità su riga, colonna e riquadro 3×3 (con controllo immediato di fattibilità iniziale).</p>
        </div>
        <div class="border-l-2 border-zinc-200 dark:border-zinc-800 pl-[1.5rem]">
          <h4 class="text-[1.1rem] font-bold dark:text-white mb-[0.2rem]">2. Snapshot & Navigazione Timeline</h4>
          <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light">Ogni assegnazione e successivo vicolo cieco (<code>backtrack</code>) viene salvato in memoria (<code>saveCurrentStep</code>), permettendo riproduzione automatica o stepping bidirezionale <strong>Next / Previous</strong> senza ricalcoli.</p>
        </div>
        <div class="border-l-2 border-zinc-200 dark:border-zinc-800 pl-[1.5rem]">
          <h4 class="text-[1.1rem] font-bold dark:text-white mb-[0.2rem]">3. Griglia 9×9 con Delegate Custom</h4>
          <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light">Un <code>QStyledItemDelegate</code> dedicato (<code>SudokuDelegate</code>) gestisce i bordi dei blocchi 3×3, l'input validato delle cifre e l'evidenziazione dinamica delle celle attive.</p>
        </div>
      </div>
    </div>
    <img
      src="/assets/projects/sudoku-solver/backtracking-flowchart.png"
      alt="Diagramma di flusso dell'algoritmo di Backtracking DFS su griglia 9x9"
      class="w-full h-auto object-cover rounded-[2rem]"
    />
  </section>

  <section class="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2rem] p-[4rem] mt-[2rem]">
    <div class="max-w-[40rem] mx-auto text-center mb-[4rem]">
      <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Eccellenza in C++ e Qt</h3>
      <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
        Sviluppato in C++ moderno, dimostra una profonda separazione delle responsabilità tra logica ricorsiva e aggiornamento della finestra grafica.
      </p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-purple-500">Paradigma Signal-Slot</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Sfruttando i segnali asincroni di Qt, l'algoritmo notifica i cambi di stato della griglia alla UI. Questo garantisce un rendering fluido senza mai causare "freeze", nemmeno sotto pesante carico ricorsivo.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-purple-500">Ottimizzazione RAM</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Animare la forza bruta genera un carico immenso. La griglia è passata esclusivamente tramite reference e puntatori raw, annullando l'overhead di copia e supportando migliaia di eventi al secondo senza memory leak.
        </p>
      </div>
    </div>
  </section>

</div>
