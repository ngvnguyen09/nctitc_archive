
import { SideNavBar } from '../components/SideNavBar';

export function ProjectHub() {
  const links = [
    { label: 'Dashboard', icon: 'grid_view', to: '/hub', isActive: true },
    { label: 'Active Projects', icon: 'rocket_launch', to: '/hub/projects' },
    { label: 'Timeline', icon: 'account_tree', to: '/hub/timeline' },
    { label: 'Team Hub', icon: 'groups', to: '/hub/team' },
    { label: 'Archive', icon: 'inventory_2', to: '/hub/archive' }
  ];

  return (
    <div className="flex bg-background min-h-screen">
      <SideNavBar title="Project Alpha" subtitle="Tech Lab v2.0" links={links} />

      <main className="flex-1 lg:ml-64 p-6 md:p-10 lg:p-12 overflow-y-auto">
        {/* Header Section */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-headline text-4xl text-primary tracking-tight mb-2">Dashboard</h2>
            <p className="text-on-surface-variant font-body">Overview of active directives and telemetry.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-surface-container-highest border border-outline-variant/20 rounded-md text-on-surface font-medium hover:bg-surface-bright transition-colors duration-200 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">filter_list</span>
              Filter
            </button>
          </div>
        </header>

        {/* Bento Grid Overview */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Active Projects Stat */}
          <div className="bg-surface-container-low rounded-lg p-6 group hover:bg-surface-bright transition-all duration-200 hover:translate-x-1 border border-transparent hover:border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-container-highest rounded-lg text-tertiary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
              </div>
              <span className="text-tertiary text-sm font-medium bg-tertiary/10 px-2 py-1 rounded">Active</span>
            </div>
            <h3 className="font-headline text-3xl font-bold text-on-surface mb-1">12</h3>
            <p className="text-on-surface-variant text-sm">Active Projects</p>
          </div>

          {/* Global Completion Stat */}
          <div className="bg-surface-container-low rounded-lg p-6 group hover:bg-surface-bright transition-all duration-200 hover:translate-x-1 border border-transparent hover:border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-container-highest rounded-lg text-primary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>data_usage</span>
              </div>
              <span className="text-primary text-sm font-medium bg-primary/10 px-2 py-1 rounded">+5% this week</span>
            </div>
            <div className="flex items-end gap-2 mb-1">
              <h3 className="font-headline text-3xl font-bold text-on-surface">68</h3>
              <span className="text-xl text-on-surface-variant font-bold mb-1">%</span>
            </div>
            <p className="text-on-surface-variant text-sm">Global Completion</p>
            <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-tertiary h-full rounded-full" style={{ width: '68%' }}></div>
            </div>
          </div>

          {/* Deadlines Stat */}
          <div className="bg-surface-container-low rounded-lg p-6 group hover:bg-surface-bright transition-all duration-200 hover:translate-x-1 border border-transparent hover:border-outline-variant/10 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-container-highest rounded-lg text-error">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
              </div>
              <span className="text-error text-sm font-medium bg-error/10 px-2 py-1 rounded">Urgent</span>
            </div>
            <h3 className="font-headline text-3xl font-bold text-on-surface mb-1">3</h3>
            <p className="text-on-surface-variant text-sm">Approaching Deadlines (7d)</p>
          </div>
        </section>

        {/* Main Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Project Board */}
            <section className="bg-surface-container-low rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-headline text-xl font-bold text-primary mb-1">Kinetic Archive v2.0</h3>
                  <p className="text-on-surface-variant text-sm">Sprint 4 Focus Board</p>
                </div>
                <button className="text-tertiary text-sm font-medium border-b border-transparent hover:border-tertiary/50 transition-colors pb-0.5">
                  View Full Board
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* To Do */}
                <div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/10">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-headline text-sm font-bold text-on-surface">TO DO</h4>
                    <span className="bg-surface-container-high text-on-surface-variant text-xs px-2 py-1 rounded">2</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="bg-surface-container-high rounded-md p-4 border border-outline-variant/10 hover:border-outline-variant/30 transition-colors cursor-pointer group">
                      <div className="flex gap-2 mb-2">
                        <span className="text-[10px] font-bold text-tertiary uppercase tracking-wider bg-tertiary/10 px-1.5 py-0.5 rounded-sm">Design</span>
                      </div>
                      <p className="text-on-surface text-sm font-medium mb-3 group-hover:text-tertiary transition-colors">Finalize Data Visualization Components</p>
                    </div>
                  </div>
                </div>
                {/* In Progress */}
                <div className="bg-surface-container-lowest rounded-lg p-4 border-t-2 border-tertiary/30 border-x border-b border-outline-variant/10">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-headline text-sm font-bold text-tertiary">IN PROGRESS</h4>
                    <span className="bg-tertiary/10 text-tertiary text-xs px-2 py-1 rounded">1</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="bg-surface-container-high rounded-md p-4 border border-tertiary/20 cursor-pointer group relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary"></div>
                      <div className="flex gap-2 mb-2 pl-2">
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-1.5 py-0.5 rounded-sm">Frontend</span>
                      </div>
                      <p className="text-on-surface text-sm font-medium mb-3 pl-2 group-hover:text-tertiary transition-colors">Implement Fluid Layout Grid system</p>
                    </div>
                  </div>
                </div>
                {/* Completed */}
                <div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/10">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-headline text-sm font-bold text-on-surface-variant">COMPLETED</h4>
                    <span className="bg-surface-container-high text-on-surface-variant text-xs px-2 py-1 rounded">1</span>
                  </div>
                  <div className="flex flex-col gap-3 opacity-60">
                    <div className="bg-surface-container-high rounded-md p-4 border border-outline-variant/10">
                      <div className="flex gap-2 mb-2">
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider bg-surface-variant px-1.5 py-0.5 rounded-sm">Infra</span>
                      </div>
                      <p className="text-on-surface-variant line-through text-sm font-medium mb-3">Provision Staging Environment</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-8">
            {/* Team Activity */}
            <section className="bg-surface-container-low rounded-xl p-6 relative overflow-hidden shadow-sm">
              <h3 className="font-headline text-lg font-bold text-on-surface mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">history</span>
                Telemetry Log
              </h3>
              <div className="space-y-5">
                <div className="flex gap-3 items-start group">
                  <div className="w-8 h-8 rounded mt-1 bg-surface-container-highest flex items-center justify-center text-primary font-bold">MT</div>
                  <div>
                    <p className="text-sm text-on-surface"><span className="font-bold text-primary">Minh Tri</span> pushed a commit</p>
                    <p className="text-xs text-on-surface-variant mt-1 italic">"Update fluid typography scales"</p>
                    <span className="text-[10px] text-outline-variant mt-1 block">2 hours ago</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
