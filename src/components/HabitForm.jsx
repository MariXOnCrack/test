import React, { useState } from 'react';
import { useHabits } from '../context/AppContext';

const PRESET_COLORS = [
  '#ffffff', // White
  '#ef4444', // Red
  '#22c55e', // Green
  '#3b82f6', // Blue
  '#eab308', // Yellow
];

const HabitForm = ({ initialHabit, onSuccess }) => {
  const { addHabit, updateHabit } = useHabits();
  
  const [formData, setFormData] = useState(initialHabit || {
    name: '',
    color: PRESET_COLORS[0],
    frequency: 'daily',
    weeklyTarget: 7
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (initialHabit) {
      updateHabit(initialHabit.id, formData);
    } else {
      addHabit(formData);
    }
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Name */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-medium text-accent-3 uppercase tracking-wider">Habit Name</label>
        <input
          autoFocus
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g. Morning Run"
          className="w-full bg-input border-b-2 border-border focus:border-foreground outline-none py-4 text-2xl font-syne transition-colors placeholder:text-accent-4"
        />
      </div>

      {/* Color */}
      <div className="flex flex-col gap-4">
        <label className="text-xs font-medium text-accent-3 uppercase tracking-wider">Accent Color</label>
        <div className="flex gap-4">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setFormData({ ...formData, color })}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                formData.color === color ? 'border-foreground scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Frequency */}
      <div className="flex flex-col gap-4">
        <label className="text-xs font-medium text-accent-3 uppercase tracking-wider">Frequency</label>
        <div className="flex gap-2">
          {['daily', 'weekly'].map((freq) => (
            <button
              key={freq}
              type="button"
              onClick={() => setFormData({ ...formData, frequency: freq })}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                formData.frequency === freq 
                ? 'bg-foreground text-background border-foreground' 
                : 'bg-transparent border-border text-accent-3'
              }`}
            >
              {freq.charAt(0).toUpperCase() + freq.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Target */}
      {formData.frequency === 'weekly' && (
        <div className="flex flex-col gap-4">
          <label className="text-xs font-medium text-accent-3 uppercase tracking-wider">Weekly Target ({formData.weeklyTarget} days)</label>
          <input
            type="range"
            min="1"
            max="7"
            step="1"
            value={formData.weeklyTarget}
            onChange={(e) => setFormData({ ...formData, weeklyTarget: parseInt(e.target.value) })}
            className="w-full h-2 bg-accent-5 rounded-lg appearance-none cursor-pointer accent-foreground"
          />
          <div className="flex justify-between text-[10px] text-accent-4 font-mono">
            <span>1 DAY</span>
            <span>7 DAYS</span>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="mt-4 w-full bg-foreground text-background py-5 rounded-2xl font-syne font-bold uppercase tracking-widest hover:opacity-90 transition-opacity active:scale-[0.98]"
      >
        {initialHabit ? 'Update Habit' : 'Create Habit'}
      </button>
    </form>
  );
};

export default HabitForm;
