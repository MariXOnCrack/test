const STORAGE_KEY = 'streaks_data';

export const initialData = {
  habits: [],
  logs: [],
  goals: [],
  settings: {
    weekStart: 'Monday',
    dateFormat: 'DMY'
  }
};

export const loadData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : initialData;
  } catch (error) {
    console.error('Failed to load data from localStorage:', error);
    return initialData;
  }
};

export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
};

export const clearAllData = () => {
  localStorage.removeItem(STORAGE_KEY);
};
