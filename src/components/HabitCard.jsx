import React from 'react';
import { Check } from 'lucide-react';
import { useLogs } from '../context/AppContext';
import { getTodayStr } from '../utils/dateUtils';

const HabitCard = ({ habit }) => {
  const { logs, toggleLog } = useLogs();
  const today = getTodayStr();
  const isDoneToday = logs.some(l => l.habitId === habit.id && l.date === today);

  return (
    <div 
      className="p-5 bg-card border border-border rounded-3xl flex items-center justify-between transition-all active:scale-[0.98]"
      onClick={() => toggleLog(habit.id, today)}
    >
      <div className="flex items-center gap-5">
        <div 
          className="w-1.5 h-10 rounded-full" 
          style={{ backgroundColor: isDoneToday ? habit.color : '#333' }} 
        />
        <div className="flex flex-col">
          <span className={`font-syne font-bold uppercase tracking-tight text-lg transition-colors ${isDoneToday ? 'text-foreground' : 'text-accent-3'}`}>
            {habit.name}
          </span>
          <span className="text-[10px] font-dm-mono text-accent-4 uppercase tracking-widest">
            {habit.frequency === 'daily' ? 'Daily' : `${habit.weeklyTarget}x / Week`}
          </span>
        </div>
      </div>
      
      <button 
        className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 ${
          isDoneToday 
          ? 'bg-foreground border-foreground text-background scale-105' 
          : 'bg-transparent border-border text-transparent'
        }`}
      >
        <Check size={28} strokeWidth={3} />
      </button>
    </div>
  );
};

export default HabitCard;
