import { useState, useEffect, useCallback } from 'react';
import { Group, User, TimerSession, WebSocketMessage } from '../types';

interface UseGroupReturn {
  currentGroup: Group | null;
  groupMembers: User[];
  isLoading: boolean;
  error: string | null;
  joinGroup: (inviteCode: string) => Promise<void>;
  leaveGroup: (groupId: string) => Promise<void>;
  createGroup: (name: string, isPublic: boolean) => Promise<void>;
  refreshGroupStatus: () => Promise<void>;
  updateUserStatus: (status: User['currentStatus']) => void;
}

// 模拟用户数据
const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    name: '小明',
    avatar: '😊',
    currentStatus: 'focusing',
    joinedAt: new Date(),
    lastSeenAt: new Date()
  },
  {
    id: 'user-2',
    name: '小红',
    avatar: '😎',
    currentStatus: 'resting',
    joinedAt: new Date(),
    lastSeenAt: new Date()
  },
  {
    id: 'user-3',
    name: '小李',
    avatar: '🤓',
    currentStatus: 'focusing',
    joinedAt: new Date(),
    lastSeenAt: new Date()
  },
  {
    id: 'user-4',
    name: '小王',
    avatar: '😄',
    currentStatus: 'offline',
    joinedAt: new Date(),
    lastSeenAt: new Date()
  },
  {
    id: 'user-5',
    name: '小张',
    avatar: '🥳',
    currentStatus: 'focusing',
    joinedAt: new Date(),
    lastSeenAt: new Date()
  }
];

export const useGroup = (): UseGroupReturn => {
  const [currentGroup, setCurrentGroup] = useState<Group | null>(null);
  const [groupMembers, setGroupMembers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 模拟WebSocket连接
  const [wsConnection, setWsConnection] = useState<WebSocket | null>(null);

  useEffect(() => {
    // 初始化WebSocket连接（模拟）
    initializeWebSocket();
    
    // 尝试从localStorage恢复小组状态
    const savedGroup = localStorage.getItem('currentGroup');
    if (savedGroup) {
      try {
        const group = JSON.parse(savedGroup);
        setCurrentGroup(group);
        setGroupMembers(group.members || []);
      } catch (error) {
        console.error('Failed to restore group from localStorage:', error);
      }
    }

    return () => {
      if (wsConnection) {
        wsConnection.close();
      }
    };
  }, []);

  const initializeWebSocket = () => {
    // 模拟WebSocket连接
    console.log('Initializing WebSocket connection...');
    
    // 定期更新小组成员状态（模拟实时更新）
    const updateInterval = setInterval(() => {
      updateMemberStatuses();
    }, 5000);

    return () => clearInterval(updateInterval);
  };

  const updateMemberStatuses = () => {
    setGroupMembers(prevMembers => {
      return prevMembers.map(member => {
        if (Math.random() > 0.8) { // 20%概率状态变化
          const statuses: User['currentStatus'][] = ['focusing', 'resting', 'offline'];
          const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
          return {
            ...member,
            currentStatus: newStatus,
            lastSeenAt: new Date()
          };
        }
        return member;
      });
    });
  };

  const joinGroup = async (inviteCode: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 创建模拟小组
      const group: Group = {
        id: inviteCode,
        name: `小组 ${inviteCode}`,
        members: MOCK_USERS,
        activeSessions: [],
        createdAt: new Date(),
        createdBy: 'admin',
        isPublic: true,
        maxMembers: 10
      };

      setCurrentGroup(group);
      setGroupMembers(group.members);
      
      // 保存到localStorage
      localStorage.setItem('currentGroup', JSON.stringify(group));
      
      setIsLoading(false);
    } catch (error) {
      setError('加入小组失败');
      setIsLoading(false);
      throw error;
    }
  };

  const leaveGroup = async (groupId: string): Promise<void> => {
    setIsLoading(true);
    
    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 500));

      setCurrentGroup(null);
      setGroupMembers([]);
      
      // 从localStorage移除
      localStorage.removeItem('currentGroup');
      
      setIsLoading(false);
    } catch (error) {
      setError('离开小组失败');
      setIsLoading(false);
      throw error;
    }
  };

  const createGroup = async (name: string, isPublic: boolean): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      // 模拟API调用
      await new Promise(resolve => setTimeout(resolve, 1000));

      const groupId = `group-${Date.now()}`;
      const group: Group = {
        id: groupId,
        name,
        members: [], // 创建者会自动加入
        activeSessions: [],
        createdAt: new Date(),
        createdBy: 'current-user',
        isPublic,
        maxMembers: 10
      };

      setCurrentGroup(group);
      setGroupMembers(group.members);
      
      localStorage.setItem('currentGroup', JSON.stringify(group));
      
      setIsLoading(false);
    } catch (error) {
      setError('创建小组失败');
      setIsLoading(false);
      throw error;
    }
  };

  const refreshGroupStatus = async (): Promise<void> => {
    if (!currentGroup) return;

    try {
      // 模拟API调用获取最新状态
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // 更新成员状态
      updateMemberStatuses();
    } catch (error) {
      console.error('Failed to refresh group status:', error);
    }
  };

  const updateUserStatus = (status: User['currentStatus']): void => {
    // 这里应该通过WebSocket发送状态更新
    console.log('Updating user status to:', status);
  };

  return {
    currentGroup,
    groupMembers,
    isLoading,
    error,
    joinGroup,
    leaveGroup,
    createGroup,
    refreshGroupStatus,
    updateUserStatus
  };
};