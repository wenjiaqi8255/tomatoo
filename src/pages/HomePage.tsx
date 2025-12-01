import React, { useState, useEffect } from 'react';
import { useUserContext } from '../contexts/UserContext';
import { useTimerContext } from '../contexts/TimerContext';
import { useGroupContext } from '../contexts/GroupContext';
import Timer from '../components/Timer';
import GroupPanel from '../components/GroupPanel';
import StatsCard from '../components/StatsCard';
import AchievementModal from '../components/AchievementModal';
import { TimerSession, User, Achievement } from '../types';

const HomePage: React.FC = () => {
  const { currentUser, settings } = useUserContext();
  const { currentSession, isRunning } = useTimerContext();
  const { currentGroup, groupMembers } = useGroupContext();
  
  const [showAchievement, setShowAchievement] = useState(false);
  const [achievementData, setAchievementData] = useState<Achievement | null>(null);
  const [todayCompleted, setTodayCompleted] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [streakDays, setStreakDays] = useState(0);

  // 从localStorage加载统计数据
  useEffect(() => {
    const savedStats = localStorage.getItem('pomodoroStats');
    if (savedStats) {
      try {
        const stats = JSON.parse(savedStats);
        setTodayCompleted(stats.todayCompleted || 0);
        setTotalTime(Math.floor((stats.totalTime || 0) / 60));
        setStreakDays(stats.streak || 0);
      } catch (error) {
        console.error('Failed to load stats:', error);
      }
    }
  }, []);

  const handleSessionComplete = (session: TimerSession) => {
    // 更新统计数据
    setTodayCompleted(prev => prev + 1);
    setTotalTime(prev => prev + Math.floor(session.duration / 60));
    
    // 检查成就
    checkAchievements();
    
    // 保存到localStorage
    const stats = {
      todayCompleted: todayCompleted + 1,
      totalTime: (totalTime + Math.floor(session.duration / 60)) * 60,
      streak: streakDays
    };
    localStorage.setItem('pomodoroStats', JSON.stringify(stats));
  };

  const checkAchievements = () => {
    const newTotal = todayCompleted + 1;
    
    // 检查各种成就
    if (newTotal === 1) {
      unlockAchievement({
        id: 'first_pomodoro',
        name: '初次专注',
        description: '完成第一个番茄钟',
        icon: '🎯',
        category: 'milestone',
        unlockedAt: new Date()
      });
    }
    
    if (newTotal === 5) {
      unlockAchievement({
        id: 'daily_5',
        name: '今日达人',
        description: '一天完成5个番茄钟',
        icon: '🏆',
        category: 'milestone',
        unlockedAt: new Date()
      });
    }
    
    if (newTotal === 100) {
      unlockAchievement({
        id: 'total_100',
        name: '百折不挠',
        description: '累计完成100个番茄钟',
        icon: '💯',
        category: 'milestone',
        unlockedAt: new Date()
      });
    }
  };

  const unlockAchievement = (achievement: Achievement) => {
    setAchievementData(achievement);
    setShowAchievement(true);
    
    // 保存成就到localStorage
    const savedAchievements = localStorage.getItem('unlockedAchievements');
    let achievements: Achievement[] = [];
    
    if (savedAchievements) {
      try {
        achievements = JSON.parse(savedAchievements);
      } catch (error) {
        console.error('Failed to load achievements:', error);
      }
    }
    
    achievements.push(achievement);
    localStorage.setItem('unlockedAchievements', JSON.stringify(achievements));
  };

  const closeAchievementModal = () => {
    setShowAchievement(false);
    setAchievementData(null);
  };

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 pt-8">
          <div className="floating-animation inline-block text-6xl mb-4">🍅</div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            专注时光，<span className="text-red-500">一起成长</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            与志同道合的伙伴一起使用番茄工作法，提升专注力，实现目标。
            实时协作，互相激励，让每一次专注都更有价值。
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Timer Section */}
          <div className="lg:col-span-2">
            <Timer 
              onSessionComplete={handleSessionComplete}
              onSessionStart={(session) => {
                console.log('Session started:', session);
              }}
              onSessionPause={(session) => {
                console.log('Session paused:', session);
              }}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Group Panel */}
            <GroupPanel 
              currentUser={currentUser}
              onJoinGroup={(groupId) => {
                console.log('Joined group:', groupId);
              }}
              onLeaveGroup={(groupId) => {
                console.log('Left group:', groupId);
              }}
            />

            {/* Personal Stats */}
            <StatsCard
              title="我的统计"
              stats={[
                { label: '今日完成', value: `${todayCompleted} 个` },
                { label: '连续专注', value: `${streakDays} 天` },
                { label: '总时长', value: `${totalTime} 小时` }
              ]}
            />

            {/* Latest Achievement */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">最新成就</h3>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-xl">
                  🏆
                </div>
                <div>
                  <div className="font-medium text-gray-800">初次专注</div>
                  <div className="text-sm text-gray-600">完成第一个番茄钟</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">
            为什么选择番茄钟协作？
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">科学计时</h3>
              <p className="text-gray-600 text-sm">
                基于番茄工作法，25分钟专注+5分钟休息，最大化工作效率
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">团队协作</h3>
              <p className="text-gray-600 text-sm">
                实时查看团队成员状态，互相激励，共同进步
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">数据分析</h3>
              <p className="text-gray-600 text-sm">
                详细的专注统计，帮助你了解自己的工作效率模式
              </p>
            </div>
          </div>
        </div>

        {/* Achievement Modal */}
        {showAchievement && achievementData && (
          <AchievementModal
            achievement={achievementData}
            onClose={closeAchievementModal}
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;