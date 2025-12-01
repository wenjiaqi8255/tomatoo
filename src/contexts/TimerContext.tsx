import React, { createContext, useContext, ReactNode } from 'react';
import { useTimer } from '../hooks/useTimer';
import { TimerSession } from '../types';

interface TimerContextType {
  timeRemaining: number;
  isRunning: boolean;
  currentSession: TimerSession | null;
  sessionType: 'work' | 'break' | 'longbreak';
  startTimer: (type: 'work' | 'break' | 'longbreak') => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  toggleTimer: () => void;
}

const TimerContext = createContext<TimerContextType | undefined>(undefined);

interface TimerProviderProps {
  children: ReactNode;
}

export const TimerProvider: React.FC<TimerProviderProps> = ({ children }) => {
  const timer = useTimer();

  return (
    <TimerContext.Provider value={timer}>
      {children}
    </TimerContext.Provider>
  );
};

export const useTimerContext = () => {
  const context = useContext(TimerContext);
  if (context === undefined) {
    throw new Error('useTimerContext must be used within a TimerProvider');
  }
  return context;
};