import React, { useState } from 'react';
import { useGoals } from '../context/AppContext';

const GoalForm = ({ habitId, onSuccess }) => {
  const { addGoal } = useGoals();
  const [formData, setFormData] = useState({
    type: 'streak',
    target: 7,
    weeklyWeeks: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addGoal({
      habitId,
      ...formData,
      createdAt: new Date().toISOString()
    });
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Type */}
      <div className="flex flex-col gap-3">
        <label className="text-[10px] font-dm-mono text-accent-4 uppercase tracking-widest">Goal Type</label>
        <div className="grid grid-cols-3 gap-2">
          {['streak', 'total', 'weekly'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFormData({ ...formData, type })}
              className={`py-3 rounded-xl border-2 text-[10px] font-bold uppercase tracking-widest transition-all ${
                formData.type === type 
                ? 'bg-foreground text-background border-foreground' 
                : 'bg-transparent border-border text-accent-3'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Target */}
      <div className="flex flex-col gap-3">
        <label className="text-[10px] font-dm-mono text-accent-4 uppercase tracking-widest">
          {formData.type === 'streak' && `Target Streak (${formData.target} days)`}
          {formData.type === 'total' && `Total Completions (${formData.target})`}
          {formData.type === 'weekly' && `Weeks to Maintain (${formData.weeklyWeeks})`}
        </label>
        <input
          type="range"
          min="1"
          max={formData.type === 'total' ? 100 : 30}
          value={formData.type === 'weekly' ? formData.weeklyWeeks : formData.target}
          onChange={(e) => {
            const val = parseInt(e.target.value);
            if (formData.type === 'weekly') {
              setFormData({ ...formData, weeklyWeeks: val });
            } else {
              setFormData({ ...formData, target: val });
            }
          }}
          className="w-full h-2 bg-accent-5 rounded-lg appearance-none cursor-pointer accent-foreground"
        />
        <div className="flex justify-between text-[10px] text-accent-4 font-mono">
          <span>1</span>
          <span>{formData.type === 'total' ? 100 : 30}</span>
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full bg-foreground text-background py-5 rounded-2xl font-syne font-bold uppercase tracking-widest hover:opacity-90 transition-opacity active:scale-[0.98]"
      >
        Set Goal
      </button>
    </form>
  );
};

export default GoalForm;
