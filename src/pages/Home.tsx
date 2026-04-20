
import { NavLink } from 'react-router-dom';

export function Home() {
  return (
    <main className="relative z-10 flex flex-col gap-32">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-tertiary/5 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none z-0"></div>

      {/* Hero Section */}
      <section className="flex flex-col lg:flex-row items-center justify-between gap-16 min-h-[calc(100vh-72px)] px-6 md:px-12 lg:px-24 max-w-7xl mx-auto py-12 relative z-10">
        <div className="flex-1 flex flex-col items-start gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-outline-variant/20 bg-surface-container-low text-xs font-label text-tertiary uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            The Kinetic Archive
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-primary to-tertiary">
            Architects of<br />Tomorrow's Logic.
          </h1>
          <p className="text-lg text-on-surface-variant max-w-xl font-body leading-relaxed">
            We are the Nguyen Cong Tru Information Technology Club. A high-end digital laboratory where raw curiosity transforms into deployed innovation. Explore our code, build the future.
          </p>
          <div className="flex gap-4 pt-4">
            <button className="bg-gradient-to-br from-primary to-tertiary text-on-primary font-headline font-semibold px-8 py-3 rounded-md transition-all ease-out duration-200 hover:shadow-[0_0_20px_rgba(0,218,243,0.3)] hover:-translate-y-0.5">
              Initialize Journey
            </button>
            <button className="bg-surface-container-highest border border-outline-variant/20 text-on-surface font-headline font-medium px-8 py-3 rounded-md transition-all ease-out duration-200 hover:bg-surface-bright">
              View Matrix
            </button>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
          {/* Abstract Glassmorphism Container for Hero Image */}
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-xl overflow-hidden shadow-[0_40px_60px_-15px_rgba(0,218,243,0.1)] group">
            <div className="absolute inset-0 bg-surface-variant/40 backdrop-blur-[10px] z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-500"></div>
            <img
              alt="Vibrant Tech Concept"
              className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-80 scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADra8aMXBoDVoxgKBRpSyic5CW4GebENvjtB2kPhW_LuDJKBowCMZH2TsYIAQSGbmmRZYSERFcjsb42ANz34ImBVPmGy635YG4F_HPDXonj2H5QTMsTalGw3WYK5VU-Mcf5x4JbW8sSGplMyVyEuK2M56ZXK-y8QyQPwRAsQtxtOOOdHsgld7L_1MzLnLcBQ3YeP_HpAtg2qt7CQ_ELSZ2nPxiIiNVq7FL1OISwL1qzRI9aV3C89GG7oNXrMSjev4r98LEJxQjddw"
            />
            {/* Floating Data Node */}
            <div className="absolute bottom-6 right-6 bg-surface-container-lowest/80 backdrop-blur-md p-4 rounded-lg border border-tertiary/10 flex items-center gap-3 z-20 shadow-[0_10px_30px_rgba(0,218,243,0.1)]">
              <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 0" }}>data_object</span>
              <div>
                <p className="text-xs font-label text-on-surface-variant uppercase tracking-wide">System Status</p>
                <p className="font-headline text-primary font-bold">Online &amp; Rendering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us (Mission) */}
      <section className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
        <div className="bg-surface-container-low rounded-xl p-8 md:p-16 relative overflow-hidden shadow-sm">
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-tertiary/10 to-transparent rounded-bl-full pointer-events-none"></div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
            <div className="md:col-span-5">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4 tracking-tight">Decentralized Learning.<br/><span className="text-secondary">Centralized Impact.</span></h2>
              <p className="text-on-surface-variant font-body mb-6">
                NCTITC isn't just a club; it's a conduit for technological evolution. We provide the architecture, the resources, and the collaborative environment needed to push boundaries.
              </p>
            </div>
            {/* Code Fragment Style */}
            <div className="md:col-span-7 bg-surface-container-lowest rounded-lg p-6 border border-outline-variant/10 shadow-[0_20px_40px_-10px_rgba(0,218,243,0.02)] overflow-x-auto">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-error/50"></div>
                <div className="w-3 h-3 rounded-full bg-tertiary/50"></div>
                <div className="w-3 h-3 rounded-full bg-primary/50"></div>
              </div>
              <pre className="font-label text-sm text-secondary-fixed-dim whitespace-pre-wrap">
<code><span className="text-tertiary">const</span> mission <span className="text-primary">=</span> {'{'}
  <span className="text-on-surface">core_objective</span>: <span className="text-primary-fixed">"Democratize technological access"</span>,
  <span className="text-on-surface">pillars</span>: [<span className="text-primary-fixed">"Innovation"</span>, <span className="text-primary-fixed">"Collaboration"</span>, <span className="text-primary-fixed">"Excellence"</span>],
  <span className="text-on-surface">execute</span>: <span className="text-tertiary">() =&gt;</span> {'{'}
    <span className="text-secondary">return</span> <span className="text-primary-fixed">"Transforming students into creators."</span>;
  {'}'}
{'}'};</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Key Pillars */}
      <section className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full flex flex-col gap-12 pb-24">
        <div>
          <h2 className="font-headline text-4xl font-bold text-on-surface tracking-tight mb-2">Architectural Pillars</h2>
          <p className="text-on-surface-variant font-body">The core domains we engineer.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-high rounded-lg p-6 group transition-all duration-200 ease-out hover:-translate-y-1 hover:translate-x-[2px] hover:bg-surface-bright flex flex-col gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-md bg-surface-container-lowest flex items-center justify-center border border-outline-variant/10 group-hover:border-tertiary/30 transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-tertiary transition-colors">psychiatry</span>
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-on-surface mb-2">Artificial Intelligence</h3>
              <p className="text-sm text-on-surface-variant font-body">Neural networks, machine learning models, and cognitive computing research.</p>
            </div>
          </div>

          <div className="bg-surface-container-high rounded-lg p-6 group transition-all duration-200 ease-out hover:-translate-y-1 hover:translate-x-[2px] hover:bg-surface-bright flex flex-col gap-4 mt-0 lg:mt-8 shadow-sm">
            <div className="w-12 h-12 rounded-md bg-surface-container-lowest flex items-center justify-center border border-outline-variant/10 group-hover:border-tertiary/30 transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-tertiary transition-colors">public</span>
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-on-surface mb-2">Web Technologies</h3>
              <p className="text-sm text-on-surface-variant font-body">Modern front-end frameworks, robust back-end architectures, and scalable APIs.</p>
            </div>
          </div>

          <div className="bg-surface-container-high rounded-lg p-6 group transition-all duration-200 ease-out hover:-translate-y-1 hover:translate-x-[2px] hover:bg-surface-bright flex flex-col gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-md bg-surface-container-lowest flex items-center justify-center border border-outline-variant/10 group-hover:border-tertiary/30 transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-tertiary transition-colors">shield_lock</span>
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-on-surface mb-2">Cybersecurity</h3>
              <p className="text-sm text-on-surface-variant font-body">Cryptography, network defense, penetration testing, and secure system design.</p>
            </div>
          </div>

          <div className="bg-surface-container-high rounded-lg p-6 group transition-all duration-200 ease-out hover:-translate-y-1 hover:translate-x-[2px] hover:bg-surface-bright flex flex-col gap-4 mt-0 lg:mt-8 shadow-sm">
            <div className="w-12 h-12 rounded-md bg-surface-container-lowest flex items-center justify-center border border-outline-variant/10 group-hover:border-tertiary/30 transition-colors">
              <span className="material-symbols-outlined text-primary group-hover:text-tertiary transition-colors">router</span>
            </div>
            <div>
              <h3 className="font-headline text-xl font-semibold text-on-surface mb-2">Internet of Things</h3>
              <p className="text-sm text-on-surface-variant font-body">Embedded systems, hardware interfaces, and sensor network integrations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-12 py-16 flex flex-col md:flex-row justify-between items-start gap-8 bg-surface-container-low rounded-t-[3rem] mt-auto">
        <div className="flex flex-col gap-4">
          <div className="font-headline font-bold text-lg text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>fluid</span>
            NCTITC
          </div>
          <p className="font-headline text-sm text-on-surface-variant max-w-xs">
            © 2024 NCTITC. Engineering the future through Luminous Fluidity.
          </p>
        </div>
        <div className="flex flex-col gap-3 font-headline text-sm">
          <NavLink to="#" className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 hover:translate-x-1">Innovation Lab</NavLink>
          <NavLink to="#" className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 hover:translate-x-1">Code of Conduct</NavLink>
          <NavLink to="#" className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 hover:translate-x-1">Mentorship</NavLink>
          <NavLink to="#" className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 hover:translate-x-1">Privacy Policy</NavLink>
        </div>
      </footer>
    </main>
  );
}
