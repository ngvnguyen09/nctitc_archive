
import { Outlet } from 'react-router-dom';
import { TopNavBar } from './TopNavBar';

export function Layout({ hideTopNav = false }: { hideTopNav?: boolean }) {
  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-body selection:bg-primary/30 selection:text-primary relative overflow-x-hidden">
      {!hideTopNav && <TopNavBar />}
      {/* Outlet renders the matched child route */}
      <div className="flex-1 flex flex-col pt-[72px]">
        <Outlet />
      </div>
    </div>
  );
}
