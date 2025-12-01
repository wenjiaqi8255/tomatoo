import { useState, useEffect, useRef, useCallback } from 'react';
import { TimerSession, StartTimerRequest } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface UseTimerReturn {
  timeRemaining: number;
  isRunning: boolean;
  currentSession: TimerSession | null;
  sessionType: 'work' | 'break' | 'longbreak';
  startTimer: (type: 'work' | 'break' | 'longbreak') => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  toggleTimer: () => void;
}

export const useTimer = (): UseTimerReturn => {
  const [timeRemaining, setTimeRemaining] = useState(25 * 60); // 25分钟
  const [isRunning, setIsRunning] = useState(false);
  const [currentSession, setCurrentSession] = useState<TimerSession | null>(null);
  const [sessionType, setSessionType] = useState<'work' | 'break' | 'longbreak'>('work');
  const [completedSessions, setCompletedSessions] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  const getDuration = useCallback((type: 'work' | 'break' | 'longbreak') => {
    switch (type) {
      case 'work': return 25 * 60;
      case 'break': return 5 * 60;
      case 'longbreak': return 15 * 60;
      default: return 25 * 60;
    }
  }, []);

  const createSession = useCallback((type: 'work' | 'break' | 'longbreak'): TimerSession => {
    const duration = getDuration(type);
    return {
      id: uuidv4(),
      userId: 'current-user', // 这应该从用户上下文中获取
      type,
      duration,
      startTime: new Date(),
      status: 'active'
    };
  }, [getDuration]);

  const startTimer = useCallback((type: 'work' | 'break' | 'longbreak') => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    setSessionType(type);
    const duration = getDuration(type);
    setTimeRemaining(duration);
    
    const newSession = createSession(type);
    setCurrentSession(newSession);
    setIsRunning(true);
    
    startTimeRef.current = Date.now();
    pausedTimeRef.current = 0;

    intervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // 会话完成
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          
          setCurrentSession(prevSession => {
            if (prevSession) {
              return {
                ...prevSession,
                status: 'completed' as const,
                endTime: new Date()
              };
            }
            return prevSession;
          });

          // 自动切换到下一个会话类型
          if (type === 'work') {
            setCompletedSessions(prev => {
              const newCount = prev + 1;
              if (newCount % 4 === 0) {
                setTimeout(() => startTimer('longbreak'), 1000);
              } else {
                setTimeout(() => startTimer('break'), 1000);
              }
              return newCount;
            });
          } else {
            setTimeout(() => startTimer('work'), 1000);
          }
          
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [createSession, getDuration]);

  const pauseTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
    
    setCurrentSession(prevSession => {
      if (prevSession) {
        return {
          ...prevSession,
          status: 'paused' as const,
          interruptedAt: new Date()
        };
      }
      return prevSession;
    });
  }, []);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    setIsRunning(false);
    const duration = getDuration(sessionType);
    setTimeRemaining(duration);
    setCurrentSession(null);
    startTimeRef.current = 0;
    pausedTimeRef.current = 0;
  }, [sessionType, getDuration]);

  const toggleTimer = useCallback(() => {
    if (isRunning) {
      pauseTimer();
    } else {
      if (currentSession && currentSession.status === 'paused') {
        // 恢复暂停的会话
        setIsRunning(true);
        setCurrentSession(prevSession => {
          if (prevSession) {
            return {
              ...prevSession,
              status: 'active' as const
            };
          }
          return prevSession;
        });

        intervalRef.current = setInterval(() => {
          setTimeRemaining((prev) => {
            if (prev <= 1) {
              clearInterval(intervalRef.current!);
              setIsRunning(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        // 开始新的会话
        startTimer(sessionType);
      }
    }
  }, [isRunning, pauseTimer, startTimer, currentSession, sessionType]);

  // 清理计时器
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // 键盘快捷键
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        toggleTimer();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [toggleTimer]);

  // 页面可见性变化处理
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isRunning) {
        pauseTimer();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isRunning, pauseTimer]);

  return {
    timeRemaining,
    isRunning,
    currentSession,
    sessionType,
    startTimer,
    pauseTimer,
    resetTimer,
    toggleTimer
  };
};