
import { SideNavBar } from '../components/SideNavBar';

export function Archive() {
  const links = [
    { label: 'Programming', icon: 'code', to: '/archive/programming', isActive: true },
    { label: 'AI & ML', icon: 'psychology', to: '/archive/ai' },
    { label: 'Hardware', icon: 'memory', to: '/archive/hardware' },
    { label: 'General', icon: 'forum', to: '/archive/general' }
  ];

  const bottomLinks = [
    { label: 'Settings', icon: 'settings', to: '/archive/settings' },
    { label: 'Support', icon: 'help', to: '/archive/support' }
  ];

  return (
    <div className="flex bg-background min-h-screen">
      <SideNavBar title="The Archive" subtitle="KNOWLEDGE NODES" links={links} bottomLinks={bottomLinks} />

      <main className="flex-1 lg:ml-64 p-4 md:p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 pt-24">
        {/* Center Content Area */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-end justify-between mb-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface tracking-tight">Active Nodes</h2>
              <p className="text-on-surface-variant text-sm mt-1">Real-time data streams and technical discourse.</p>
            </div>
            <div className="hidden sm:flex items-center bg-surface-container-highest rounded-sm px-3 py-1.5 focus-within:border-b-2 focus-within:border-tertiary border-b-2 border-transparent transition-all">
              <span className="material-symbols-outlined text-outline-variant text-sm mr-2">search</span>
              <input
                className="bg-transparent border-none outline-none text-sm text-on-surface placeholder-outline-variant w-40 focus:ring-0"
                placeholder="Query threads..."
                type="text"
              />
            </div>
          </div>

          {/* Thread Item */}
          <article className="bg-surface-container-high rounded-lg p-5 flex flex-col sm:flex-row gap-4 hover:bg-surface-bright transition-all duration-200 hover:translate-x-[2px] cursor-pointer group shadow-sm">
            <div className="hidden sm:flex flex-col items-center justify-center min-w-[60px] border-r border-outline-variant/10 pr-4">
              <span className="material-symbols-outlined text-tertiary text-3xl">terminal</span>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-surface-container-lowest text-tertiary text-[10px] font-bold uppercase tracking-wider rounded-sm border border-outline-variant/20">Programming</span>
                <span className="text-xs text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span> 10 mins ago
                </span>
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors leading-tight mb-2">
                Optimizing React Rendering with WebAssembly Modules
              </h3>
              <p className="text-sm text-on-surface-variant line-clamp-2 mb-4">
                Been experimenting with offloading heavy computational tasks to Rust-compiled WASM modules within a React context. Has anyone established a solid pattern for state synchronization?
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-tertiary">
                    SJ
                  </div>
                  <span className="text-xs font-medium text-on-surface">@sys_admin_josh</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">forum</span> 42 Replies</span>
                  <span className="flex items-center gap-1 text-error"><span className="material-symbols-outlined text-[16px]">local_fire_department</span> Hot</span>
                </div>
              </div>
            </div>
          </article>

          <article className="bg-surface-container-high rounded-lg p-5 flex flex-col sm:flex-row gap-4 hover:bg-surface-bright transition-all duration-200 hover:translate-x-[2px] cursor-pointer group shadow-sm">
            <div className="hidden sm:flex flex-col items-center justify-center min-w-[60px] border-r border-outline-variant/10 pr-4">
              <span className="material-symbols-outlined text-primary text-3xl">neurology</span>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-surface-container-lowest text-primary text-[10px] font-bold uppercase tracking-wider rounded-sm border border-outline-variant/20">AI &amp; ML</span>
                <span className="text-xs text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">schedule</span> 1 hr ago
                </span>
              </div>
              <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors leading-tight mb-2">
                Thoughts on the new Local LLM quantization techniques?
              </h3>
              <p className="text-sm text-on-surface-variant line-clamp-2 mb-4">
                Running 70B models on consumer hardware is getting surprisingly viable. What quantization methods (GGUF, AWQ, EXL2) is everyone favoring for their local dev environments?
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden bg-surface-container-highest flex items-center justify-center text-[10px] font-bold text-primary">
                    NN
                  </div>
                  <span className="text-xs font-medium text-on-surface">@neural_net_nina</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">forum</span> 128 Replies</span>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-4 flex justify-center">
            <button className="text-tertiary font-medium text-sm px-6 py-2 border border-outline-variant/20 rounded-md hover:bg-surface-container-high transition-colors flex items-center gap-2">
              Load Historical Data <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </button>
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-low rounded-lg p-6 relative overflow-hidden shadow-sm">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-surface-container-highest border border-outline-variant/20 overflow-hidden flex items-center justify-center text-primary font-bold text-xl">
                  O1
                </div>
                <div>
                  <h4 className="font-headline font-bold text-on-surface">Operator_01</h4>
                  <p className="text-xs text-tertiary">Access Level: Member</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm border-t border-outline-variant/20 pt-4 mb-4">
                <span className="text-on-surface-variant">Data Points</span>
                <span className="font-mono font-bold text-primary">1,024</span>
              </div>
              <div className="flex justify-between items-center text-sm mb-6">
                <span className="text-on-surface-variant">Network Sync</span>
                <span className="font-mono font-bold text-tertiary flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span> Optimal
                </span>
              </div>
              <button className="w-full bg-surface-container-highest border border-tertiary/30 text-tertiary font-headline font-bold py-3 rounded-md hover:bg-surface-bright transition-colors flex justify-center items-center gap-2">
                <span className="material-symbols-outlined">add_box</span>
                Initialize Topic
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
