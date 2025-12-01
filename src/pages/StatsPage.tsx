import React, { useState, useEffect } from 'react';
import { UserStats } from '../types';
import './StatsPage.css';

const StatsPage: React.FC = () => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟加载统计数据
    setTimeout(() => {
      const mockStats: UserStats = {
        userId: 'current-user',
        totalSessions: 156,
        totalFocusTime: 2340, // 39小时
        todaySessions: 6,
        todayFocusTime: 150, // 2.5小时
        streakDays: 12,
        longestStreak: 18,
        weeklyData: [3, 5, 2, 7, 4, 6, 8],
        hourlyData: [
          0, 0, 0, 0, 0, 1, 2, 3, 5, 7, 8, 6,
          4, 5, 7, 6, 8, 5, 3, 2, 1, 0, 0, 0
        ],
        achievements: [
          {
            id: 'first_pomodoro',
            name: '初次专注',
            description: '完成第一个番茄钟',
            icon: '🎯',
            category: 'milestone',
            unlockedAt: new Date('2024-01-01')
          },
          {
            id: 'daily_5',
            name: '今日达人',
            description: '一天完成5个番茄钟',
            icon: '🏆',
            category: 'milestone',
            unlockedAt: new Date('2024-01-15')
          }
        ],
        lastUpdated: new Date()
      };
      
      setStats(mockStats);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="spinner"></div>
          <p className="mt-4 text-gray-600">加载统计数据...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-600">暂无统计数据</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">专注统计</h1>
          <p className="text-gray-600">查看你的专注数据和成长轨迹</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="stats-card text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {stats.totalSessions}
            </div>
            <div className="text-sm text-gray-600">总番茄钟数</div>
          </div>
          <div className="stats-card text-center">
            <div className="text-3xl mb-2">⏰</div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {Math.floor(stats.totalFocusTime / 60)}
            </div>
            <div className="text-sm text-gray-600">专注小时数</div>
          </div>
          <div className="stats-card text-center">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {stats.streakDays}
            </div>
            <div className="text-sm text-gray-600">连续天数</div>
          </div>
          <div className="stats-card text-center">
            <div className="text-3xl mb-2">📈</div>
            <div className="text-2xl font-bold text-gray-800 mb-1">
              {Math.floor(stats.totalSessions / 30)}
            </div>
            <div className="text-sm text-gray-600">日均番茄钟</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="stats-card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">本周专注趋势</h3>
            <div className="chart-container">
              <div className="chart-placeholder">
                <div className="chart-bars">
                  {stats.weeklyData.map((value, index) => (
                    <div 
                      key={index} 
                      className="chart-bar"
                      style={{ height: `${(value / 10) * 100}%` }}
                    >
                      <span className="chart-bar-value">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="chart-labels">
                  {['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map((label, index) => (
                    <span key={index} className="chart-label">{label}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="stats-card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">专注时段分布</h3>
            <div className="chart-container">
              <div className="chart-placeholder">
                <div className="chart-bars-horizontal">
                  {stats.hourlyData.slice(6, 22).map((value, index) => (
                    <div 
                      key={index + 6} 
                      className="chart-bar-horizontal"
                      style={{ width: `${(value / 10) * 100}%` }}
                    >
                      <span className="chart-bar-value">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="chart-labels-vertical">
                  {Array.from({length: 16}, (_, i) => i + 6).map(hour => (
                    <span key={hour} className="chart-label">{hour}:00</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="stats-card mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">成就徽章</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {stats.achievements.map((achievement) => (
              <div key={achievement.id} className="text-center">
                <div className="achievement-badge">
                  <span className="achievement-emoji">{achievement.icon}</span>
                </div>
                <div className="font-medium text-gray-800 text-sm mb-1">
                  {achievement.name}
                </div>
                <div className="text-xs text-gray-600">
                  {achievement.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="stats-card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">本月统计</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">完成番茄钟</span>
                <span className="font-semibold">
                  {Math.floor(stats.totalSessions / 12)} 个
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">专注时长</span>
                <span className="font-semibold">
                  {Math.floor(stats.totalFocusTime / 60 / 12)} 小时
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">完成率</span>
                <span className="font-semibold">85%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">平均专注时长</span>
                <span className="font-semibold">25 分钟</span>
              </div>
            </div>
          </div>

          <div className="stats-card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">小组协作</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">协作次数</span>
                <span className="font-semibold">42 次</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">团队排名</span>
                <span className="font-semibold">第 3 名</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">激励他人</span>
                <span className="font-semibold">18 次</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">团队贡献</span>
                <span className="font-semibold">15%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;