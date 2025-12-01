import React, { useState } from 'react';
import { useUserContext } from '../contexts/UserContext';
import './SettingsPage.css';

const SettingsPage: React.FC = () => {
  const { currentUser, settings, updateUser, updateSettings } = useUserContext();
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const avatars = ['😊', '😎', '🤓', '😄', '🥳', '😍', '🤔', '😴', '😇', '🤗', '😋', '😛', '😜', '🤪', '😝', '🤑'];

  const handleSaveSettings = () => {
    // 这里可以添加保存逻辑
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleExportData = () => {
    const data = {
      user: currentUser,
      settings,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pomodoro-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleClearData = () => {
    if (window.confirm('确定要清除所有数据吗？此操作不可恢复。')) {
      localStorage.clear();
      setShowNotification(true);
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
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
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">设置</h1>
          <p className="text-gray-600">个性化你的番茄钟体验</p>
        </div>

        {/* Profile Settings */}
        <div className="settings-card mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">个人资料</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                昵称
              </label>
              <input
                type="text"
                value={currentUser.name}
                onChange={(e) => updateUser({ name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                头像
              </label>
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{currentUser.avatar}</div>
                <button
                  onClick={() => setShowAvatarModal(true)}
                  className="btn-secondary"
                >
                  更换头像
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Timer Settings */}
        <div className="settings-card mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">时间设置</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">
                  工作时间
                </label>
                <span className="text-sm text-gray-600">
                  {settings.workDuration} 分钟
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={settings.workDuration}
                onChange={(e) => updateSettings({ workDuration: parseInt(e.target.value) })}
                className="slider"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">
                  休息时间
                </label>
                <span className="text-sm text-gray-600">
                  {settings.breakDuration} 分钟
                </span>
              </div>
              <input
                type="range"
                min="3"
                max="15"
                step="1"
                value={settings.breakDuration}
                onChange={(e) => updateSettings({ breakDuration: parseInt(e.target.value) })}
                className="slider"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-gray-700">
                  长休息时间
                </label>
                <span className="text-sm text-gray-600">
                  {settings.longBreakDuration} 分钟
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="30"
                step="5"
                value={settings.longBreakDuration}
                onChange={(e) => updateSettings({ longBreakDuration: parseInt(e.target.value) })}
                className="slider"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-card mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">通知设置</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-gray-800">桌面通知</div>
                <div className="text-sm text-gray-600">番茄钟结束时显示桌面通知</div>
              </div>
              <button
                onClick={() => updateSettings({ 
                  notifications: { 
                    ...settings.notifications, 
                    desktopNotifications: !settings.notifications.desktopNotifications 
                  } 
                })}
                className={`toggle-switch ${settings.notifications.desktopNotifications ? 'active' : ''}`}
              />
            </div>

            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-gray-800">声音提醒</div>
                <div className="text-sm text-gray-600">播放提示音提醒</div>
              </div>
              <button
                onClick={() => updateSettings({ 
                  notifications: { 
                    ...settings.notifications, 
                    soundNotifications: !settings.notifications.soundNotifications 
                  } 
                })}
                className={`toggle-switch ${settings.notifications.soundNotifications ? 'active' : ''}`}
              />
            </div>

            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-gray-800">小组通知</div>
                <div className="text-sm text-gray-600">成员加入或完成时通知</div>
              </div>
              <button
                onClick={() => updateSettings({ 
                  notifications: { 
                    ...settings.notifications, 
                    groupNotifications: !settings.notifications.groupNotifications 
                  } 
                })}
                className={`toggle-switch ${settings.notifications.groupNotifications ? 'active' : ''}`}
              />
            </div>
          </div>
        </div>

        {/* Theme Settings */}
        <div className="settings-card mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">主题设置</h2>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {[
              { theme: 'tomato', name: '番茄红', gradient: 'linear-gradient(135deg, #E74C3C, #C0392B)' },
              { theme: 'mint', name: '薄荷绿', gradient: 'linear-gradient(135deg, #2ECC71, #27AE60)' },
              { theme: 'ocean', name: '海洋蓝', gradient: 'linear-gradient(135deg, #3498DB, #2980B9)' },
              { theme: 'sunset', name: '日落橙', gradient: 'linear-gradient(135deg, #F39C12, #E67E22)' },
              { theme: 'purple', name: '优雅紫', gradient: 'linear-gradient(135deg, #9B59B6, #8E44AD)' },
              { theme: 'dark', name: '深空灰', gradient: 'linear-gradient(135deg, #34495E, #2C3E50)' }
            ].map(({ theme, name, gradient }) => (
              <div key={theme} className="text-center">
                <button
                  onClick={() => updateSettings({ theme: theme as any })}
                  className={`theme-option ${settings.theme === theme ? 'active' : ''}`}
                  style={{ background: gradient }}
                />
                <div className="text-sm text-gray-600 mt-2">{name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-card mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">数据管理</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-gray-800">导出数据</div>
                <div className="text-sm text-gray-600">下载你的专注数据</div>
              </div>
              <button onClick={handleExportData} className="btn-secondary">
                导出
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <div className="font-medium text-gray-800">清除数据</div>
                <div className="text-sm text-gray-600">删除所有本地数据</div>
              </div>
              <button 
                onClick={handleClearData}
                className="btn-secondary text-red-500 border-red-200 hover:border-red-500"
              >
                清除
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="text-center">
          <button onClick={handleSaveSettings} className="btn-primary">
            保存设置
          </button>
        </div>

        {/* Avatar Selection Modal */}
        {showAvatarModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3 className="modal-title">选择头像</h3>
              <div className="avatar-grid">
                {avatars.map((avatar) => (
                  <button
                    key={avatar}
                    onClick={() => {
                      updateUser({ avatar });
                      setShowAvatarModal(false);
                    }}
                    className="avatar-option"
                  >
                    {avatar}
                  </button>
                ))}
              </div>
              <div className="modal-actions">
                <button
                  onClick={() => setShowAvatarModal(false)}
                  className="btn-secondary"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notification Toast */}
        {showNotification && (
          <div className="notification-toast show">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">✅</div>
              <div>
                <div className="font-medium text-gray-800">设置已保存</div>
                <div className="text-sm text-gray-600">你的设置已成功保存</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;