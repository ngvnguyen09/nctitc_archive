

export function Tutorials() {
  return (
    <main className="flex-grow flex flex-col md:flex-row max-w-[1600px] w-full mx-auto p-4 md:p-8 gap-8">
      {/* Sidebar Filter */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="bg-surface-container-low rounded-lg p-6 sticky top-24 shadow-sm border border-outline-variant/10">
          <h2 className="font-headline text-xl text-primary-fixed-dim mb-6 tracking-tight">Categories</h2>
          <ul className="space-y-2">
            <li>
              <button className="w-full text-left px-4 py-3 rounded-sm bg-surface-bright text-tertiary border-l-2 border-tertiary font-medium transition-colors ease-out duration-200 flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">code</span>
                All Categories
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-3 rounded-sm text-on-surface-variant hover:bg-surface-container-high transition-colors ease-out duration-200 flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">language</span>
                Web Development
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-3 rounded-sm text-on-surface-variant hover:bg-surface-container-high transition-colors ease-out duration-200 flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">psychology</span>
                Machine Learning
              </button>
            </li>
            <li>
              <button className="w-full text-left px-4 py-3 rounded-sm text-on-surface-variant hover:bg-surface-container-high transition-colors ease-out duration-200 flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px]">security</span>
                Cybersecurity
              </button>
            </li>
          </ul>

          <h3 className="font-headline text-sm text-on-surface-variant mt-8 mb-4 uppercase tracking-wider">Difficulty</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="form-checkbox bg-surface-container-highest border-outline-variant rounded-sm text-tertiary focus:ring-tertiary focus:ring-offset-surface" />
              <span className="text-on-surface group-hover:text-primary-fixed-dim transition-colors text-sm">Beginner</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="form-checkbox bg-surface-container-highest border-outline-variant rounded-sm text-tertiary focus:ring-tertiary focus:ring-offset-surface" />
              <span className="text-on-surface group-hover:text-primary-fixed-dim transition-colors text-sm">Intermediate</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="form-checkbox bg-surface-container-highest border-outline-variant rounded-sm text-tertiary focus:ring-tertiary focus:ring-offset-surface" />
              <span className="text-on-surface group-hover:text-primary-fixed-dim transition-colors text-sm">Advanced</span>
            </label>
          </div>
        </div>
      </aside>

      {/* Tutorials Grid */}
      <section className="flex-grow">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-4xl text-on-surface mb-2 tracking-tight">Knowledge Base</h1>
            <p className="text-on-surface-variant font-body">Master new skills with our curated technical tutorials.</p>
          </div>
          <div className="relative w-full sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
            <input
              type="text"
              className="w-full bg-surface-container-highest border-b-2 border-transparent focus:border-tertiary focus:outline-none focus:ring-0 rounded-sm py-2 pl-10 pr-4 text-on-surface placeholder-on-surface-variant transition-colors ease-out duration-200"
              placeholder="Search tutorials..."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article className="bg-surface-container-high rounded-lg overflow-hidden group hover:bg-surface-bright transition-all ease-out duration-200 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,218,243,0.05)] flex flex-col shadow-sm border border-transparent hover:border-outline-variant/20">
            <div className="relative h-48 w-full overflow-hidden bg-surface-container-lowest">
              <img
                alt="Code editor"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1WiDuW9jrBJX32ysQhS4fLTRIzyFjIqXLRb5_IjNZnUlHDQyZ29wOJYfETmdtlO_dxO9U2tSIY0regtfl1Xc9mt6Cr108bfSor7BMMlN3SzqDBSOoOhvzYmRI-b749TvddxqlAuZ7QFsj9drepe3DGyzRMIetiHnJ1Q80_o3uxeVz5JJiuHmAEENKp4GE5ANBGtEN696x59-0Z-GoWzvhLvlcBU99wLHspOgizBxWRyP6GoXPpFhnA470OB4KRQnITtW3CJHzOYM"
              />
              <div className="absolute top-3 left-3 bg-surface/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-label text-secondary-fixed-dim border border-outline-variant/30 uppercase tracking-wide">
                Web Development
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="font-headline text-xl text-on-surface mb-2 group-hover:text-primary transition-colors line-clamp-2">
                Building a React Dashboard from Scratch
              </h3>
              <p className="text-on-surface-variant text-sm mb-4 line-clamp-2 font-body">
                Learn how to structure a modern dashboard using React, Tailwind CSS, and Recharts.
              </p>
              <div className="mt-auto flex items-center justify-between text-xs text-on-surface-variant font-label border-t border-surface-container-lowest pt-4">
                <div className="flex items-center gap-1.5 text-tertiary">
                  <span className="material-symbols-outlined text-[16px]">signal_cellular_alt</span>
                  <span>Intermediate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">schedule</span>
                  <span>45 min</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
