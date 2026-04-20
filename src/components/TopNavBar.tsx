
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Search, Menu } from 'lucide-react';
import { cn } from '../utils/cn';

export function TopNavBar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,218,243,0.05)] font-headline tracking-tight border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-8 py-4 max-w-full">
        {/* Brand */}
        <NavLink to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            fluid
          </span>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">
            NCTITC
          </span>
        </NavLink>

        {/* Links */}
        <div className="hidden md:flex gap-8 items-center">
          <NavLink
            to="/"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Home
          </NavLink>
          <NavLink
            to="/tutorials"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Tutorials
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Projects
          </NavLink>
          <NavLink
            to="/events"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Events
          </NavLink>
          <NavLink
            to="/blog"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Blog
          </NavLink>
          <NavLink
            to="/hub"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Hub
          </NavLink>
          <NavLink
            to="/archive"
            className={({ isActive }) => cn(
              "transition-colors ease-out duration-200 hover:scale-105 rounded-md px-3 py-2",
              isActive ? "text-tertiary border-b-2 border-tertiary pb-1" : "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright/50"
            )}
          >
            Archive
          </NavLink>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-2 rounded-md hover:bg-surface-bright/50"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="hidden sm:block text-on-surface-variant hover:text-on-surface transition-colors p-2 rounded-md hover:bg-surface-bright/50">
            <Search size={20} />
          </button>
          <button className="bg-gradient-to-r from-primary to-tertiary text-on-primary font-bold px-5 py-2 rounded-md ease-out duration-200 hover:scale-105 shadow-sm">
            Join Club
          </button>
          <button className="md:hidden text-on-surface-variant hover:text-on-surface">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
