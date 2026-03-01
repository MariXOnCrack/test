import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loadData, saveData, initialData } from '../utils/storage';
import { generateUUID } from '../utils/uuid';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(() => loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const updateSettings = useCallback((newSettings) => {
    setData(prev => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings }
    }));
  }, []);

  // Habits
  const addHabit = useCallback((habit) => {
    const newHabit = {
      id: generateUUID(),
      createdAt: new Date().toISOString(),
      ...habit
    };
    setData(prev => ({
      ...prev,
      habits: [...prev.habits, newHabit]
    }));
    return newHabit;
  }, []);

  const updateHabit = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      habits: prev.habits.map(h => h.id === id ? { ...h, ...updates } : h)
    }));
  }, []);

  const deleteHabit = useCallback((id) => {
    setData(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== id),
      logs: prev.logs.filter(l => l.habitId !== id),
      goals: prev.goals.filter(g => g.habitId !== id)
    }));
  }, []);

  const archiveHabit = useCallback((id) => {
    updateHabit(id, { archivedAt: new Date().toISOString() });
  }, [updateHabit]);

  // Logs
  const toggleLog = useCallback((habitId, date) => {
    setData(prev => {
      const exists = prev.logs.some(l => l.habitId === habitId && l.date === date);
      if (exists) {
        return {
          ...prev,
          logs: prev.logs.filter(l => !(l.habitId === habitId && l.date === date))
        };
      } else {
        return {
          ...prev,
          logs: [...prev.logs, { habitId, date }]
        };
      }
    });
  }, []);

  // Goals
  const addGoal = useCallback((goal) => {
    const newGoal = {
      id: generateUUID(),
      createdAt: new Date().toISOString(),
      ...goal
    };
    setData(prev => ({
      ...prev,
      goals: [...prev.goals, newGoal]
    }));
    return newGoal;
  }, []);

  const updateGoal = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === id ? { ...g, ...updates } : g)
    }));
  }, []);

  const value = {
    habits: data.habits,
    logs: data.logs,
    goals: data.goals,
    settings: data.settings,
    addHabit,
    updateHabit,
    deleteHabit,
    archiveHabit,
    toggleLog,
    addGoal,
    updateGoal,
    updateSettings,
    setData
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useHabits = () => {
  const { habits, addHabit, updateHabit, deleteHabit, archiveHabit } = useContext(AppContext);
  return { habits, addHabit, updateHabit, deleteHabit, archiveHabit };
};

export const useLogs = () => {
  const { logs, toggleLog } = useContext(AppContext);
  return { logs, toggleLog };
};

export const useGoals = () => {
  const { goals, addGoal, updateGoal } = useContext(AppContext);
  return { goals, addGoal, updateGoal };
};

export const useSettings = () => {
  const { settings, updateSettings, setData } = useContext(AppContext);
  return { settings, updateSettings, setData };
};
