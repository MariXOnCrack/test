import { format, subDays, eachDayOfInterval, startOfWeek, endOfWeek, isToday, isSameDay, parseISO } from 'date-fns';

export const formatDate = (date) => format(date, 'yyyy-MM-dd');

export const getTodayStr = () => formatDate(new Date());

export const getHeatmapDays = (weeks = 52) => {
  const end = new Date();
  const start = subDays(end, weeks * 7 - 1);
  return eachDayOfInterval({ start, end });
};

export const getStatusForDate = (logs, habitId, date) => {
  const dateStr = typeof date === 'string' ? date : formatDate(date);
  return logs.some(l => l.habitId === habitId && l.date === dateStr);
};

export const getStreak = (logs, habitId) => {
  const habitLogs = logs
    .filter(l => l.habitId === habitId)
    .map(l => l.date)
    .sort()
    .reverse();

  if (habitLogs.length === 0) return 0;

  let streak = 0;
  let currentDate = new Date();
  
  // If not done today, check if done yesterday to continue streak
  if (!habitLogs.includes(getTodayStr())) {
    currentDate = subDays(currentDate, 1);
  }

  while (habitLogs.includes(formatDate(currentDate))) {
    streak++;
    currentDate = subDays(currentDate, 1);
  }

  return streak;
};
