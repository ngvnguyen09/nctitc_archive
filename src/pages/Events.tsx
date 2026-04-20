

export function Events() {
  return (
    <main className="flex-grow pt-12 pb-24 px-6 md:px-12 lg:px-24 max-w-[1600px] mx-auto w-full">
      {/* Page Header */}
      <header className="mb-16 md:w-2/3">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-on-surface tracking-tight mb-4">
          The Kinetic Archive: <span className="text-tertiary">Live</span>
        </h1>
        <p className="font-body text-on-surface-variant text-lg md:text-xl leading-relaxed max-w-2xl">
          Upcoming workshops, hackathons, and guest speaker sessions. Immerse yourself in the flow of innovation.
        </p>
      </header>

      {/* Up Next Hero Card */}
      <section className="mb-20">
        <h2 className="font-headline text-2xl font-semibold text-on-surface mb-6 flex items-center gap-2">
          <span className="material-symbols-outlined text-tertiary text-[24px]">bolt</span>
          Upcoming Next
        </h2>
        <div className="relative bg-surface-container-high rounded-xl overflow-hidden group hover:bg-surface-bright transition-all ease-out duration-300 transform hover:translate-x-1 border border-outline-variant/20 flex flex-col md:flex-row shadow-sm">
          {/* Visual Element */}
          <div className="md:w-5/12 h-64 md:h-auto relative bg-surface-container-lowest overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-tertiary/20 mix-blend-overlay z-10"></div>
            <img
              alt="Upcoming Event Visual"
              className="object-cover w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVf4-rQ7qqK0oFNovvEijur9OgKOdA2ilq7pQRMhk_D5synlrDUwYV7TE5oaB95gIvZIyduthhlS91MHr9MIYhuiMGglU05PjdiJTHJBpNM5DbGYTLnPclWKZ7EmamZfAq6eGi0gMOKCLZ0PooXv0DAT13GiqmmEUWV8Yf_rsXKq50hwM2FkVwKjGKyUC_QXZNioC0r8S3gQuZJzQhGRty-c7VyY6KnJTek11JI444EAWuTZo9kW1rACNqnjmC4vyMzC-ZWQNtBeA"
            />
          </div>
          {/* Content Element */}
          <div className="md:w-7/12 p-8 md:p-12 flex flex-col justify-center relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-tertiary/5 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <span className="bg-surface-container-lowest text-tertiary px-3 py-1 rounded-sm text-sm font-label uppercase tracking-widest border border-outline-variant/20">Hackathon</span>
              <span className="text-on-surface-variant text-sm font-label flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span> Oct 24-26
              </span>
            </div>
            <h3 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4 leading-tight relative z-10">
              NeuralNet 48hr Challenge
            </h3>
            <p className="font-body text-on-surface-variant mb-8 line-clamp-3 relative z-10">
              Join us for an intensive 48-hour hackathon focused on building edge-AI solutions. Teams of up to 4 will compete for the top prize, with mentorship from industry leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 sm:items-center mt-auto relative z-10">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]">schedule</span> 18:00 Kickoff
                </div>
                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px]">location_on</span> Main Campus Lab 4
                </div>
              </div>
              <div className="sm:ml-auto">
                <button className="bg-gradient-to-r from-primary to-tertiary text-on-primary rounded-md px-8 py-3 font-medium hover:opacity-90 transition-opacity ease-out duration-200 flex items-center gap-2 shadow-md">
                  Register
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Listing & Calendar Filter Layout */}
      <div className="flex flex-col lg:flex-row gap-12">
        <aside className="lg:w-1/4">
          <div className="bg-surface-container-low rounded-lg p-6 sticky top-32 border border-outline-variant/10 shadow-sm">
            <h3 className="font-headline text-xl font-semibold text-on-surface mb-6">Filter Archive</h3>
            <div className="space-y-6">
              {/* Category Filter */}
              <div>
                <label className="font-label text-sm text-on-surface-variant uppercase tracking-wider mb-3 block">Category</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="rounded-sm bg-surface-container-highest border-outline-variant text-tertiary focus:ring-tertiary/50" />
                    <span className="text-on-surface group-hover:text-primary transition-colors">All Events</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="rounded-sm bg-surface-container-highest border-outline-variant text-tertiary focus:ring-tertiary/50" />
                    <span className="text-on-surface-variant group-hover:text-primary transition-colors">Workshops</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="rounded-sm bg-surface-container-highest border-outline-variant text-tertiary focus:ring-tertiary/50" />
                    <span className="text-on-surface-variant group-hover:text-primary transition-colors">Hackathons</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Events List */}
        <div className="lg:w-3/4 flex flex-col gap-8">
          <article className="bg-surface-container-high rounded-lg p-6 group hover:bg-surface-bright transition-all ease-out duration-300 transform hover:translate-x-1 border border-transparent hover:border-outline-variant/20 flex flex-col sm:flex-row gap-6 relative overflow-hidden shadow-sm">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="sm:w-32 shrink-0 flex flex-col items-start sm:items-center justify-center bg-surface-container-lowest rounded-md p-4 border border-outline-variant/10">
              <span className="text-tertiary font-headline text-3xl font-bold">02</span>
              <span className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Nov</span>
            </div>
            <div className="flex-grow flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-label text-primary-fixed-dim bg-primary/10 px-2 py-0.5 rounded-sm">Workshop</span>
              </div>
              <h4 className="font-headline text-2xl font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors duration-200">
                Introduction to WebGL &amp; Shaders
              </h4>
              <div className="flex flex-wrap gap-4 text-sm text-on-surface-variant mb-4">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">schedule</span> 14:00 - 16:30</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">videocam</span> Online (Discord Stage)</span>
              </div>
            </div>
            <div className="sm:w-32 shrink-0 flex items-center justify-end">
              <button className="w-full sm:w-auto bg-surface-container-highest border border-outline-variant/30 text-on-surface hover:text-tertiary hover:border-tertiary/50 rounded-md px-4 py-2 text-sm font-medium transition-all ease-out duration-200">
                Register
              </button>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
