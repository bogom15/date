import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'dateAdventure';

interface DateProgress {
  progressStep: number;
  unlocked: boolean;
  startedAt: string | null;
  completedAt: string | null;
}

const defaultProgress: DateProgress = {
  progressStep: 0,
  unlocked: false,
  startedAt: null,
  completedAt: null,
};

export function useDateProgress() {
  const [progress, setProgress] = useState<DateProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever progress changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (error) {
        console.error('Failed to save progress:', error);
      }
    }
  }, [progress, isLoaded]);

  const startExperience = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      progressStep: 1,
      startedAt: prev.startedAt || new Date().toISOString(),
    }));
  }, []);

  const goToStep = useCallback((step: number) => {
    setProgress((prev) => ({
      ...prev,
      progressStep: step,
    }));
  }, []);

  const nextStep = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      progressStep: prev.progressStep + 1,
    }));
  }, []);

  const prevStep = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      progressStep: Math.max(1, prev.progressStep - 1),
    }));
  }, []);

  const unlock = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      unlocked: true,
      completedAt: new Date().toISOString(),
    }));
  }, []);

  const reset = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    isLoaded,
    startExperience,
    goToStep,
    nextStep,
    prevStep,
    unlock,
    reset,
  };
}
