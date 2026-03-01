import React, { useState, useMemo, useEffect } from 'react';
import Heatmap from './Heatmap';
import GoalForm from './GoalForm';
import BottomSheet from './ui/BottomSheet';
import { getStreak } from '../utils/dateUtils';
import { useLogs, useHabits, useGoals } from '../context/AppContext';
import { fireConfetti } from '../utils/confetti';
import { ChevronDown, ChevronUp, Edit2, Archive, Trash2, Target, Plus } from 'lucide-react';

const DashboardHabit = ({ habit }) => {
  const { deleteHabit, archiveHabit } = useHabits();
  const { logs: allLogs } = useLogs();
  const { goals, updateGoal } = useGoals();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  
  const habitLogs = useMemo(() => allLogs.filter(l => l.habitId === habit.id), [allLogs, habit.id]);
  const streak = getStreak(allLogs, habit.id);
  
  const activeGoal = useMemo(() => 
    goals.find(g => g.habitId === habit.id && !g.achievedAt),
  [goals, habit.id]);

  const progress = useMemo(() => {
    if (!activeGoal) return 0;
    if (activeGoal.type === 'streak') return Math.min(100, (streak / activeGoal.target) * 100);
    if (activeGoal.type === 'total') return Math.min(100, (habitLogs.length / activeGoal.target) * 100);
    // Weekly logic would be more complex, let's simplify for v1
    return 0;
  }, [activeGoal, streak, habitLogs.length]);

  useEffect(() => {
    if (activeGoal && progress >= 100 && !activeGoal.achievedAt) {
      updateGoal(activeGoal.id, { achievedAt: new Date().toISOString() });
      fireConfetti();
    }
  }, [progress, activeGoal, updateGoal]);

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this habit and all its logs? This cannot be undone.')) {
      deleteHabit(habit.id);
    }
  };

  const handleArchive = () => {
    if (confirm('Archive this habit? It will no longer show on your daily list but data will be kept.')) {
      archiveHabit(habit.id);
    }
  };

  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden mb-4">
      {/* Header Info */}
      <div 
        className="p-5 flex items-center justify-between cursor-pointer active:bg-accent-5 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex flex-col flex-1">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-1.5 h-8 rounded-full" style={{ backgroundColor: habit.color }} />
            <div>
              <h3 className="font-syne font-bold uppercase tracking-tight text-lg">{habit.name}</h3>
              <span className="text-[10px] font-dm-mono text-accent-3 uppercase tracking-widest">
                Streak: <span className="text-foreground">{streak} DAYS</span>
              </span>
            </div>
          </div>
          
          {/* Progress Bar (mini) */}
          {activeGoal && (
            <div className="w-full h-1 bg-accent-5 rounded-full overflow-hidden">
              <div 
                className="h-full transition-all duration-500" 
                style={{ width: `${progress}%`, backgroundColor: habit.color }} 
              />
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3 ml-4">
          <div className="hidden xs:block w-16 h-8 opacity-50 overflow-hidden pointer-events-none">
            <Heatmap habitId={habit.id} color={habit.color} weeks={8} />
          </div>
          {isExpanded ? <ChevronUp size={20} className="text-accent-3" /> : <ChevronDown size={20} className="text-accent-3" />}
        </div>
      </div>

      {/* Expanded View */}
      {isExpanded && (
        <div className="px-5 pb-6 pt-2 border-t border-border/50">
          <div className="mb-8">
            <div className="flex justify-between items-end mb-4">
              <h4 className="text-[10px] font-dm-mono text-accent-4 uppercase tracking-widest">Activity (Last Year)</h4>
              {activeGoal ? (
                <div className="text-[10px] font-dm-mono text-accent-3 uppercase tracking-widest">
                  Goal: {activeGoal.type} {activeGoal.target} ({Math.round(progress)}%)
                </div>
              ) : (
                <button 
                  onClick={() => setIsGoalModalOpen(true)}
                  className="text-[10px] font-bold uppercase tracking-widest text-accent-1 flex items-center gap-1 hover:underline"
                >
                  <Plus size={10} /> Set Goal
                </button>
              )}
            </div>
            <Heatmap habitId={habit.id} color={habit.color} weeks={52} />
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <div className="bg-accent-5/30 p-4 rounded-2xl border border-border/50">
              <span className="text-[9px] font-dm-mono text-accent-4 uppercase tracking-widest block mb-1">Total</span>
              <span className="text-xl font-syne font-bold">{habitLogs.length}</span>
            </div>
            <div className="bg-accent-5/30 p-4 rounded-2xl border border-border/50">
              <span className="text-[9px] font-dm-mono text-accent-4 uppercase tracking-widest block mb-1">Streak</span>
              <span className="text-xl font-syne font-bold">{streak}</span>
            </div>
            <div className="bg-accent-5/30 p-4 rounded-2xl border border-border/50">
              <span className="text-[9px] font-dm-mono text-accent-4 uppercase tracking-widest block mb-1">30D Rate</span>
              <span className="text-xl font-syne font-bold">
                {Math.round((habitLogs.filter(l => new Date(l.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length / 30) * 100)}%
              </span>
            </div>
            <div className="bg-accent-5/30 p-4 rounded-2xl border border-border/50">
              <span className="text-[9px] font-dm-mono text-accent-4 uppercase tracking-widest block mb-1">Frequency</span>
              <span className="text-sm font-syne font-bold uppercase truncate">{habit.frequency === 'daily' ? 'Daily' : `${habit.weeklyTarget}x`}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex-1 bg-accent-5/50 hover:bg-accent-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors">
              <Edit2 size={14} /> Edit
            </button>
            <button 
              onClick={handleArchive}
              className="flex-1 bg-accent-5/50 hover:bg-accent-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
            >
              <Archive size={14} /> Archive
            </button>
            <button 
              onClick={handleDelete}
              className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>
      )}

      <BottomSheet 
        isOpen={isGoalModalOpen} 
        onClose={() => setIsGoalModalOpen(false)}
        title="Set Habit Goal"
      >
        <GoalForm habitId={habit.id} onSuccess={() => setIsGoalModalOpen(false)} />
      </BottomSheet>
    </div>
  );
};

export default DashboardHabit;

