import React, { useState, useEffect, useRef } from 'react';
import { useTimer } from '../hooks/useTimer';
import { TimerComponentProps } from '../types';
import './Timer.css';

const Timer: React.FC<TimerComponentProps> = ({ 
  onSessionComplete, 
  onSessionStart, 
  onSessionPause 
}) => {
  const {
    timeRemaining,
    isRunning,
    currentSession,
    sessionType,
    startTimer,
    pauseTimer,
    resetTimer,
    toggleTimer
  } = useTimer();

  const [displayTime, setDisplayTime] = useState('25:00');
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    setDisplayTime(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    
    const totalTime = sessionType === 'work' ? 25 * 60 : 
                     sessionType === 'break' ? 5 * 60 : 15 * 60;
    setProgress(((totalTime - timeRemaining) / totalTime) * 360);
  }, [timeRemaining, sessionType]);

  useEffect(() => {
    if (currentSession && isRunning) {
      onSessionStart?.(currentSession);
    } else if (currentSession && !isRunning) {
      onSessionPause?.(currentSession);
    }
  }, [currentSession, isRunning, onSessionStart, onSessionPause]);

  const handleComplete = () => {
    if (currentSession) {
      onSessionComplete?.(currentSession);
      playNotificationSound();
    }
  };

  const playNotificationSound = () => {
    // 创建简单的提示音
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const getStatusColor = () => {
    switch (sessionType) {
      case 'work': return 'var(--tomato-red)';
      case 'break': return 'var(--mint-green)';
      case 'longbreak': return '#3498DB';
      default: return 'var(--tomato-red)';
    }
  };

  const getStatusText = () => {
    switch (sessionType) {
      case 'work': return '工作时间 - 保持专注';
      case 'break': return '休息时间 - 放松一下';
      case 'longbreak': return '长休息 - 充分休息';
      default: return '准备开始';
    }
  };

  return (
    <div className="timer-container">
      <div className="timer-header">
        <h2 className="timer-title">专注计时器</h2>
        <div className="timer-status">
          <span 
            className="status-indicator" 
            style={{ backgroundColor: getStatusColor() }}
          ></span>
          {getStatusText()}
        </div>
      </div>

      <div className="timer-display">
        <div 
          className={`timer-circle ${isRunning ? 'pulse' : ''}`}
          style={{ 
            background: `conic-gradient(${getStatusColor()} ${progress}deg, #f0f0f0 ${progress}deg)`
          }}
        >
          <div className="timer-inner">
            <div className="timer-time">{displayTime}</div>
            <div className="timer-session">
              第 {currentSession?.id || 1} 个番茄钟
            </div>
          </div>
        </div>
      </div>

      <div className="timer-controls">
        <button 
          className="btn-primary" 
          onClick={toggleTimer}
        >
          {isRunning ? '暂停' : '开始专注'}
        </button>
        <button 
          className="btn-secondary" 
          onClick={resetTimer}
        >
          重置
        </button>
      </div>

      <div className="timer-actions">
        <button className="text-sm text-gray-600 hover:text-red-500 transition-colors">
          加入他人
        </button>
        <button className="text-sm text-gray-600 hover:text-red-500 transition-colors">
          邀请朋友
        </button>
      </div>
    </div>
  );
};

export default Timer;