<div class="flex flex-col gap-[6rem] pb-[4rem]">
  <section class="text-center max-w-[50rem] mx-auto px-[5%] lg:px-0">
    <h2 class="text-[2.5rem] lg:text-[4rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">
      The power of algorithms,<br/>rendered visible.
    </h2>
    <p class="text-[1.2rem] lg:text-[1.4rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
      An educational instrument for state-space search exploration. The minimalist user interface unveils the recursive logic underpinning Sudoku constraint satisfaction, transforming theoretical concepts into tangible, visual reality.
    </p>
  </section>

  <section class="grid grid-cols-1 md:grid-cols-2 gap-[4rem] items-center px-[5%] lg:px-0">
    <div>
      <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] leading-tight dark:text-white">The Backtracking<br/>Search Algorithm</h3>
      <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed mb-[2rem]">
        The solver engine runs a deterministic <strong>Depth-First Search (DFS) Backtracking</strong> algorithm over row, column, and 3×3 sub-grid constraints, capturing every trial so the user can inspect the full search trajectory.
      </p>
      <div class="flex flex-col gap-[1.5rem]">
        <div class="border-l-2 border-zinc-200 dark:border-zinc-800 pl-[1.5rem]">
          <h4 class="text-[1.1rem] font-bold dark:text-white mb-[0.2rem]">1. Cell Selection & Constraint Check (<code>isValid</code>)</h4>
          <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light">Finds the first empty cell <code>(r, c)</code> and tests candidate digits <code>1..9</code> against row, column, and 3×3 box uniqueness, with instant initial feasibility validation.</p>
        </div>
        <div class="border-l-2 border-zinc-200 dark:border-zinc-800 pl-[1.5rem]">
          <h4 class="text-[1.1rem] font-bold dark:text-white mb-[0.2rem]">2. History Snapshots & Timeline Scrubbing</h4>
          <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light">Every placement and dead-end backtrack is recorded in memory (<code>saveCurrentStep</code>), enabling automated playback as well as bidirectional <strong>Next / Previous</strong> stepping without recomputation.</p>
        </div>
        <div class="border-l-2 border-zinc-200 dark:border-zinc-800 pl-[1.5rem]">
          <h4 class="text-[1.1rem] font-bold dark:text-white mb-[0.2rem]">3. Custom 9×9 Grid Delegation</h4>
          <p class="text-[1.1rem] text-zinc-500 dark:text-zinc-400 font-light">A custom <code>QStyledItemDelegate</code> (<code>SudokuDelegate</code>) renders distinct 3×3 block borders, validates digit entry, and highlights active candidate cells.</p>
        </div>
      </div>
    </div>
    <img
      src="/assets/projects/sudoku-solver/backtracking-flowchart.png"
      alt="DFS Backtracking algorithm flowchart on 9x9 Sudoku grid"
      class="w-full h-auto object-cover rounded-[2rem]"
    />
  </section>

  <section class="bg-white dark:bg-black border border-zinc-200 dark:border-white/10 rounded-[2rem] p-[4rem] mt-[2rem]">
    <div class="max-w-[40rem] mx-auto text-center mb-[4rem]">
      <h3 class="text-[2.5rem] font-bold tracking-tight mb-[1.5rem] dark:text-white">Excellence in C++ & Qt</h3>
      <p class="text-[1.2rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
        Engineered in modern C++, demonstrating clean architectural separation between recursive solver routines and GUI rendering lifecycles.
      </p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-[4rem] gap-y-[3rem] text-left max-w-[55rem] mx-auto">
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-purple-500">Signal-and-Slot Architecture</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Leveraging Qt's asynchronous signal-slot mechanism, the solver dispatches board updates to the event loop without locking the main rendering thread. This maintains a fluid interface free of window hangs even under deep recursive branches.
        </p>
      </div>
      <div>
        <h4 class="text-[1.1rem] font-bold dark:text-white uppercase tracking-widest mb-[0.7rem] text-purple-500">Zero-Allocation Memory Profile</h4>
        <p class="text-[1.05rem] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
          Visualizing exhaustive search generates tens of thousands of state mutations. The grid is passed strictly by reference and pointer semantics, eliminating heap allocation churn and preventing memory leaks during rapid search execution.
        </p>
      </div>
    </div>
  </section>

</div>
