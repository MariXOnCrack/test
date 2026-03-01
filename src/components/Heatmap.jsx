import React, { useMemo } from 'react';
import { getHeatmapDays, formatDate, getStatusForDate } from '../utils/dateUtils';
import { useLogs } from '../context/AppContext';

const Heatmap = ({ habitId, color, weeks = 52 }) => {
  const { logs, toggleLog } = useLogs();
  
  const days = useMemo(() => getHeatmapDays(weeks), [weeks]);

  // Group days by week (Sunday to Saturday)
  const weeksData = useMemo(() => {
    const data = [];
    let currentWeek = [];
    
    days.forEach((day) => {
      currentWeek.push(day);
      if (day.getDay() === 6) { // Saturday
        data.push(currentWeek);
        currentWeek = [];
      }
    });
    
    if (currentWeek.length > 0) {
      data.push(currentWeek);
    }
    
    return data;
  }, [days]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-[10px] font-dm-mono text-accent-4 uppercase tracking-widest px-1">
        <span>Mon</span>
        <span>Wed</span>
        <span>Fri</span>
      </div>
      <div className="flex gap-[3px] overflow-x-auto no-scrollbar pb-2 select-none touch-pan-x">
        {weeksData.map((week, weekIdx) => (
          <div key={weekIdx} className="flex flex-col gap-[3px] shrink-0">
            {week.map((day) => {
              const dateStr = formatDate(day);
              const isDone = getStatusForDate(logs, habitId, dateStr);
              const isFuture = day > new Date();
              
              return (
                <button
                  key={dateStr}
                  disabled={isFuture}
                  onClick={() => toggleLog(habitId, dateStr)}
                  className={`heatmap-cell transition-all duration-200 ${
                    isFuture ? 'opacity-10 cursor-not-allowed' : 'hover:scale-125 hover:z-10'
                  }`}
                  style={{ 
                    backgroundColor: isDone ? color : '#222',
                    opacity: isDone ? 1 : 1
                  }}
                  title={dateStr}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Heatmap;
