import React, { useState, useEffect } from 'react';
import { useGroup } from '../hooks/useGroup';
import { User, TimerSession } from '../types';
import './GroupPanel.css';

interface GroupPanelProps {
  currentUser: User;
  onJoinGroup?: (groupId: string) => void;
  onLeaveGroup?: (groupId: string) => void;
}

const GroupPanel: React.FC<GroupPanelProps> = ({ 
  currentUser, 
  onJoinGroup, 
  onLeaveGroup 
}) => {
  const {
    currentGroup,
    groupMembers,
    isLoading,
    joinGroup,
    leaveGroup,
    refreshGroupStatus
  } = useGroup();

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [inviteCode, setInviteCode] = useState('');

  useEffect(() => {
    // 定期刷新小组状态
    const interval = setInterval(() => {
      refreshGroupStatus();
    }, 5000);

    return () => clearInterval(interval);
  }, [refreshGroupStatus]);

  const handleJoinGroup = async () => {
    if (inviteCode.trim()) {
      try {
        await joinGroup(inviteCode);
        onJoinGroup?.(inviteCode);
        setShowJoinModal(false);
        setInviteCode('');
      } catch (error) {
        console.error('Failed to join group:', error);
      }
    }
  };

  const handleLeaveGroup = async () => {
    if (currentGroup) {
      try {
        await leaveGroup(currentGroup.id);
        onLeaveGroup?.(currentGroup.id);
      } catch (error) {
        console.error('Failed to leave group:', error);
      }
    }
  };

  const getStatusColor = (status: User['currentStatus']) => {
    switch (status) {
      case 'focusing': return 'var(--tomato-red)';
      case 'resting': return 'var(--mint-green)';
      default: return '#BDC3C7';
    }
  };

  const getStatusText = (status: User['currentStatus']) => {
    switch (status) {
      case 'focusing': return '专注中';
      case 'resting': return '休息中';
      default: return '离线';
    }
  };

  const getSessionProgress = (member: User) => {
    // 模拟进度计算
    return Math.random();
  };

  if (isLoading) {
    return (
      <div className="group-panel">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="group-panel">
      <div className="panel-header">
        <h3 className="panel-title">专注小组</h3>
        {currentGroup ? (
          <button 
            className="btn-text text-red-500"
            onClick={handleLeaveGroup}
          >
            离开
          </button>
        ) : (
          <button 
            className="btn-text text-blue-500"
            onClick={() => setShowJoinModal(true)}
          >
            加入
          </button>
        )}
      </div>

      {currentGroup ? (
        <div className="group-content">
          <div className="group-info">
            <h4 className="group-name">{currentGroup.name}</h4>
            <p className="group-stats">
              {groupMembers.length} 人在线 · 今日完成 {Math.floor(Math.random() * 50) + 20} 个
            </p>
          </div>

          <div className="members-list">
            {[currentUser, ...groupMembers].map((member) => (
              <div key={member.id} className="member-card">
                <div className="member-avatar">
                  <span className="avatar-emoji">{member.avatar}</span>
                  <span 
                    className="status-dot"
                    style={{ backgroundColor: getStatusColor(member.currentStatus) }}
                  ></span>
                </div>
                <div className="member-info">
                  <div className="member-name">{member.name}</div>
                  <div className="member-status">
                    <span 
                      className="status-indicator"
                      style={{ backgroundColor: getStatusColor(member.currentStatus) }}
                    ></span>
                    {getStatusText(member.currentStatus)}
                  </div>
                </div>
                <div className="member-progress">
                  {member.currentStatus === 'focusing' && (
                    <>
                      <div className="progress-text">
                        {Math.floor(Math.random() * 25) + 1}分钟
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill"
                          style={{ 
                            width: `${getSessionProgress(member) * 100}%`,
                            backgroundColor: getStatusColor(member.currentStatus)
                          }}
                        ></div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h4 className="empty-title">还没有加入小组</h4>
          <p className="empty-description">
            加入小组与他人一起专注，互相激励
          </p>
          <button 
            className="btn-primary"
            onClick={() => setShowJoinModal(true)}
          >
            加入小组
          </button>
        </div>
      )}

      {/* 加入小组模态框 */}
      {showJoinModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">加入小组</h3>
            <p className="modal-description">
              输入邀请码加入现有小组，或创建新的小组
            </p>
            <input
              type="text"
              className="modal-input"
              placeholder="输入邀请码"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
            />
            <div className="modal-actions">
              <button 
                className="btn-secondary"
                onClick={() => setShowJoinModal(false)}
              >
                取消
              </button>
              <button 
                className="btn-primary"
                onClick={handleJoinGroup}
                disabled={!inviteCode.trim()}
              >
                加入
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupPanel;