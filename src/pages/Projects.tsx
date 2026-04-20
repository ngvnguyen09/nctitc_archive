

export function Projects() {
  return (
    <main className="flex-grow container mx-auto px-6 py-12 flex flex-col gap-16 max-w-7xl">
      {/* Hero Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 relative z-10">
        <div className="max-w-2xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-on-surface to-on-surface-variant mb-6">
            Kinetic Archive
          </h1>
          <p className="font-body text-xl text-on-surface-variant leading-relaxed">
            Explore the digital laboratory. A curated collection of innovative systems, experimental architecture, and completed technological pursuits by NCTITC members.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="bg-surface-container-highest border border-outline-variant/20 text-on-surface hover:bg-surface-bright transition-colors ease-out duration-200 py-2 px-4 rounded-md font-label text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-tertiary text-[20px]">filter_list</span>
            Filter
          </button>
          <div className="bg-surface-container-highest rounded-sm flex items-center px-4 py-2 border-b-2 border-transparent focus-within:border-tertiary transition-colors">
            <span className="material-symbols-outlined text-outline mr-2 text-[20px]">search</span>
            <input className="bg-transparent border-none text-on-surface font-label text-sm focus:outline-none focus:ring-0 placeholder-outline w-48" placeholder="Search archive..." type="text"/>
          </div>
        </div>
      </header>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(300px,auto)]">
        {/* Featured Project */}
        <article className="md:col-span-8 bg-surface-container-low rounded-lg overflow-hidden group hover:bg-surface-bright transition-all ease-out duration-300 transform hover:translate-x-[2px] flex flex-col md:flex-row relative shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
          <div className="w-full md:w-1/2 h-64 md:h-auto relative">
            <img
              alt="Cybersecurity dashboard interface"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 mix-blend-luminosity group-hover:mix-blend-normal"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMcfAIMrli7_lC2oIXMKYcNDg6viTC_-9_cEanKsR50ii1If8IhKfnQ-HNQNVfy4d6e7u4HiSYmMUCqc2YUP3bS8vzLIcd2g_GBM-nr27tzS6gaijyPcf6N974QzzrT572eBjRTSebuO6pNwruzar-BLcsQAeVydXWtW1C3bz6RZ7vpM_SUVLo0oyJonDcAF-NKHCWBei2xLEuU7jZuPBo6vaoCIwSqmW9HvPWbD1IBPxrqO3R2uqoA4zjpweHnklDJlLnMzDfKk0"
            />
            <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-sm border border-outline-variant/20 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_8px_rgba(0,218,243,0.8)]"></span>
              <span className="font-label text-xs font-semibold tracking-wider text-tertiary uppercase">In Progress</span>
            </div>
          </div>
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-between z-10 relative">
            <div>
              <h2 className="font-headline text-3xl font-bold mb-3 text-on-surface">Project Sentinel</h2>
              <p className="font-body text-on-surface-variant mb-6 text-sm leading-relaxed">
                An autonomous network threat detection system utilizing machine learning to analyze traffic patterns and isolate anomalies in real-time. Designed as a lightweight agent for distributed student nodes.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-surface-container-lowest p-3 rounded-sm border-l-2 border-primary/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5"></div>
                <code className="font-label text-xs text-primary-fixed-dim relative z-10 block">
                  &gt; initializing core analysis module...<br/>
                  &gt; stack: Python, TensorFlow, eBPF
                </code>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]" title="Python">terminal</span>
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]" title="Database">database</span>
                </div>
                <button className="text-tertiary font-label text-sm font-semibold hover:underline decoration-tertiary-container underline-offset-4 transition-all">View Details →</button>
              </div>
            </div>
          </div>
        </article>

        {/* Standard Project */}
        <article className="md:col-span-4 bg-surface-container-low rounded-lg overflow-hidden group hover:bg-surface-bright transition-all ease-out duration-300 transform hover:translate-x-[2px] flex flex-col relative shadow-sm">
          <div className="h-48 relative overflow-hidden">
            <img
              alt="Close up of illuminated circuit board macro photography"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 mix-blend-luminosity group-hover:mix-blend-normal"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCpOJM3HPW7kC68TmfXAHD9kIHgyuIQfp0zmxTAJGJ_4UsRiqcb1qhkFVtoYVJ56teJtxSPcBqZfWHATfuRYo1Hi3dohzAjr8Frb-8t3FbrgrNmTOi1yf8AZ3nuvYdT66bwA1yGsGU8jeJ_DV_d65b-CR2g2rvMyG7g0gQI92s87GFJ8x_SwLFzI2hKD3B6a5F0AdqlvmRauiEO172e4V0-5WcdDYEBTQ2-4WaoLW1IByfEHahseyov6JUUmM75oOXkLjfMS9c6uE"
            />
            <div className="absolute top-4 left-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-sm border border-outline-variant/20 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-surface-variant"></span>
              <span className="font-label text-xs font-semibold tracking-wider text-on-surface-variant uppercase">Completed</span>
            </div>
          </div>
          <div className="p-6 flex flex-col flex-grow justify-between relative z-10">
            <div>
              <h3 className="font-headline text-xl font-bold mb-2 text-on-surface">Quantum Node</h3>
              <p className="font-body text-on-surface-variant text-sm mb-4">
                A prototype mesh networking device built on custom PCB architecture, designed for off-grid resilient communication during campus events.
              </p>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <div className="flex gap-2">
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">memory</span>
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">wifi_tethering</span>
              </div>
              <button className="text-tertiary font-label text-sm font-semibold hover:underline decoration-tertiary-container underline-offset-4 transition-all">View →</button>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
