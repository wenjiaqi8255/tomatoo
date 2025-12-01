import React from 'react';
import { Achievement } from '../types';
import './AchievementModal.css';

interface AchievementModalProps {
  achievement: Achievement;
  onClose: () => void;
}

const AchievementModal: React.FC<AchievementModalProps> = ({ achievement, onClose }) => {
  return (
    <div className="achievement-modal-overlay">
      <div className="achievement-modal-content">
        <div className="achievement-icon">
          <span className="achievement-emoji">{achievement.icon}</span>
        </div>
        <h3 className="achievement-title">恭喜解锁成就！</h3>
        <div className="achievement-name">{achievement.name}</div>
        <p className="achievement-description">{achievement.description}</p>
        <button 
          className="btn-primary achievement-close-btn"
          onClick={onClose}
        >
          继续加油
        </button>
      </div>
    </div>
  );
};

export default AchievementModal;