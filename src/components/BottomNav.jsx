import React from 'react';
import { Calendar, LayoutDashboard, Settings } from 'lucide-react';

const BottomNav = ({ currentTab, setCurrentTab }) => {
  const navItems = [
    { id: 'today', label: 'Today', icon: Calendar },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border px-6 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)] md:hidden">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setCurrentTab(id)}
            className={`flex flex-col items-center gap-1 transition-colors ${
              currentTab === id ? 'text-foreground' : 'text-accent-3'
            }`}
          >
            <Icon size={24} />
            <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
