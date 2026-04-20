
import { NavLink } from 'react-router-dom';
import { cn } from '../utils/cn';

interface SideNavBarProps {
  title?: string;
  subtitle?: string;
  links: {
    label: string;
    icon: string;
    to: string;
    isActive?: boolean;
  }[];
  bottomLinks?: {
    label: string;
    icon: string;
    to: string;
  }[];
}

export function SideNavBar({ title = "Project Alpha", subtitle = "Tech Lab v2.0", links, bottomLinks }: SideNavBarProps) {
  return (
    <aside className="hidden lg:flex flex-col h-full py-8 w-64 fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant/10 z-40 pt-24 overflow-y-auto">
      {/* Header */}
      <div className="mb-10 px-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-tertiary p-0.5">
          <div className="w-full h-full bg-surface-container-lowest rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-tertiary text-2xl">hexagon</span>
          </div>
        </div>
        <div>
          <h1 className="font-headline font-bold text-primary text-xl tracking-tight">{title}</h1>
          <p className="text-xs text-on-surface-variant">{subtitle}</p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 mb-8">
        <button className="w-full bg-gradient-to-r from-primary to-tertiary text-on-primary font-headline font-bold py-2.5 px-4 rounded-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm">
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Action
        </button>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex-1 space-y-2 flex flex-col font-body font-medium">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.to}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-6 py-3 transition-all duration-200 ease-out",
              isActive || link.isActive
                ? "text-tertiary bg-surface-container-high border-r-4 border-tertiary translate-x-1"
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface hover:translate-x-1"
            )}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: (link.isActive || window.location.pathname === link.to) ? "'FILL' 1" : "'FILL' 0" }}>
              {link.icon}
            </span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer Tabs */}
      {bottomLinks && bottomLinks.length > 0 && (
        <div className="mt-auto space-y-2 font-body font-medium">
          {bottomLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-6 py-3 transition-all duration-200 ease-out",
                isActive
                  ? "text-tertiary bg-surface-container-high border-r-4 border-tertiary translate-x-1"
                  : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface hover:translate-x-1"
              )}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </aside>
  );
}
