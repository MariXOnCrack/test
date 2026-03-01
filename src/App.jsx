import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import BottomSheet from './components/ui/BottomSheet';
import HabitForm from './components/HabitForm';
import HabitCard from './components/HabitCard';
import DashboardHabit from './components/DashboardHabit';
import { Calendar, LayoutDashboard, Settings as SettingsIcon, Plus, Archive } from 'lucide-react';
import { useHabits, useLogs, useSettings } from './context/AppContext';

function App() {
  const [currentTab, setCurrentTab] = useState('today');
  const [isAddHabitOpen, setIsAddHabitOpen] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const { habits } = useHabits();
  const { logs } = useLogs();
  const { settings, updateSettings, setData } = useSettings();

  const activeHabits = habits.filter(h => !h.archivedAt);
  const archivedHabits = habits.filter(h => !!h.archivedAt);

  const renderTab = () => {
    switch (currentTab) {
      case 'today':
        return <div className="p-4 pt-8">
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-4xl font-syne tracking-tight">STREAKS</h1>
              <p className="text-accent-3 font-mono text-[10px] uppercase tracking-widest mt-1">Today's Goals</p>
            </div>
            <button 
              onClick={() => setIsAddHabitOpen(true)}
              className="p-3 bg-foreground text-background rounded-2xl hover:opacity-80 transition-opacity active:scale-95"
            >
              <Plus size={28} />
            </button>
          </header>
          {/* Habits list for today */}
          <div className="flex flex-col gap-4">
            {activeHabits.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-accent-3 text-sm italic mb-4">No habits yet.</p>
                <button 
                  onClick={() => setIsAddHabitOpen(true)}
                  className="text-xs font-bold uppercase tracking-widest border border-border px-6 py-3 rounded-full hover:bg-card transition-colors"
                >
                  Create your first streak
                </button>
              </div>
            ) : (
              activeHabits.map(habit => (
                <HabitCard key={habit.id} habit={habit} />
              ))
            )}
          </div>
        </div>;
      case 'dashboard':
        return <div className="p-4 pt-8">
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-4xl font-syne tracking-tight">DASHBOARD</h1>
              <p className="text-accent-3 font-mono text-[10px] uppercase tracking-widest mt-1">All Time Stats</p>
            </div>
            {archivedHabits.length > 0 && (
              <button 
                onClick={() => setShowArchived(!showArchived)}
                className={`p-3 rounded-2xl border transition-colors ${showArchived ? 'bg-foreground border-foreground text-background' : 'bg-transparent border-border text-accent-3 hover:text-foreground'}`}
              >
                <Archive size={20} />
              </button>
            )}
          </header>

          <div className="flex flex-col gap-2">
            {(showArchived ? habits : activeHabits).map(habit => (
              <DashboardHabit key={habit.id} habit={habit} />
            ))}
            
            {activeHabits.length === 0 && !showArchived && (
              <p className="text-accent-3 text-sm italic text-center py-20">Your habit stats and history will appear here.</p>
            )}
          </div>
        </div>;
      case 'settings':
        return <div className="p-4 pt-8">
          <header className="mb-10">
            <h1 className="text-4xl font-syne tracking-tight">SETTINGS</h1>
            <p className="text-accent-3 font-mono text-[10px] uppercase tracking-widest mt-1">App Configuration</p>
          </header>

          <div className="flex flex-col gap-10">
            {/* Preferences */}
            <section>
              <h2 className="text-[10px] font-dm-mono text-accent-4 uppercase tracking-[0.2em] mb-4">Preferences</h2>
              <div className="bg-card border border-border rounded-3xl overflow-hidden">
                <div className="p-5 flex items-center justify-between border-b border-border/50">
                  <span className="font-syne font-bold uppercase text-sm">Week Starts On</span>
                  <select 
                    value={settings.weekStart}
                    onChange={(e) => updateSettings({ weekStart: e.target.value })}
                    className="bg-accent-5 text-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest outline-none"
                  >
                    <option value="Monday">Monday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <span className="font-syne font-bold uppercase text-sm">Date Format</span>
                  <select 
                    value={settings.dateFormat}
                    onChange={(e) => updateSettings({ dateFormat: e.target.value })}
                    className="bg-accent-5 text-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest outline-none"
                  >
                    <option value="DMY">DD/MM/YYYY</option>
                    <option value="MDY">MM/DD/YYYY</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Data Management */}
            <section>
              <h2 className="text-[10px] font-dm-mono text-accent-4 uppercase tracking-[0.2em] mb-4">Data Management</h2>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    const data = { habits, logs, goals: [], settings }; // Simple export
                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `streaks_backup_${new Date().toISOString().split('T')[0]}.json`;
                    a.click();
                  }}
                  className="bg-accent-5/30 hover:bg-accent-5 py-4 rounded-2xl font-syne font-bold uppercase text-[10px] tracking-widest border border-border transition-colors"
                >
                  Export JSON
                </button>
                <label className="bg-accent-5/30 hover:bg-accent-5 py-4 rounded-2xl font-syne font-bold uppercase text-[10px] tracking-widest border border-border transition-colors flex items-center justify-center cursor-pointer">
                  Import JSON
                  <input 
                    type="file" 
                    accept=".json" 
                    className="hidden" 
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        try {
                          const data = JSON.parse(event.target.result);
                          if (confirm('Import data? This will overwrite your current habits and logs.')) {
                            setData(data);
                            alert('Data imported successfully.');
                          }
                        } catch (err) {
                          alert('Invalid JSON file.');
                        }
                      };
                      reader.readAsText(file);
                    }}
                  />
                </label>
              </div>
            </section>

            {/* Danger Zone */}
            <section>
              <h2 className="text-[10px] font-dm-mono text-red-500 uppercase tracking-[0.2em] mb-4">Danger Zone</h2>
              <button 
                onClick={() => {
                  const confirmDelete = prompt('Type "DELETE" to clear all data and reset the app.');
                  if (confirmDelete === 'DELETE') {
                    localStorage.clear();
                    window.location.reload();
                  }
                }}
                className="w-full bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white py-4 rounded-2xl font-syne font-bold uppercase text-[10px] tracking-widest border border-red-500/20 transition-all"
              >
                Clear All Data
              </button>
            </section>
          </div>
        </div>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-64">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border flex-col p-6">
        <h1 className="text-2xl mb-12 tracking-widest">STREAKS</h1>
        <nav className="flex flex-col gap-6">
          <button 
            onClick={() => setCurrentTab('today')}
            className={`flex items-center gap-4 text-sm font-medium transition-colors ${currentTab === 'today' ? 'text-foreground' : 'text-accent-3 hover:text-foreground'}`}
          >
            <Calendar size={20} /> TODAY
          </button>
          <button 
            onClick={() => setCurrentTab('dashboard')}
            className={`flex items-center gap-4 text-sm font-medium transition-colors ${currentTab === 'dashboard' ? 'text-foreground' : 'text-accent-3 hover:text-foreground'}`}
          >
            <LayoutDashboard size={20} /> DASHBOARD
          </button>
          <button 
            onClick={() => setCurrentTab('settings')}
            className={`flex items-center gap-4 text-sm font-medium transition-colors ${currentTab === 'settings' ? 'text-foreground' : 'text-accent-3 hover:text-foreground'}`}
          >
            <SettingsIcon size={20} /> SETTINGS
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto">
        {renderTab()}
      </main>

      {/* Mobile Bottom Nav */}
      <BottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Add Habit Bottom Sheet */}
      <BottomSheet 
        isOpen={isAddHabitOpen} 
        onClose={() => setIsAddHabitOpen(false)}
        title="New Habit"
      >
        <HabitForm onSuccess={() => setIsAddHabitOpen(false)} />
      </BottomSheet>
    </div>
  );
}

export default App;
