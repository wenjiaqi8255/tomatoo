import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, AppSettings, DEFAULT_SETTINGS } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface UserContextType {
  currentUser: User | null;
  settings: AppSettings;
  isLoading: boolean;
  updateUser: (updates: Partial<User>) => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
  initializeUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [settings, setSettings] = useState<AppSettings>({
    ...DEFAULT_SETTINGS,
    userId: ''
  });
  const [isLoading, setIsLoading] = useState(true);

  // 初始化用户
  const initializeUser = useCallback(() => {
    setIsLoading(true);
    
    // 从localStorage获取用户数据
    const savedUser = localStorage.getItem('currentUser');
    const savedSettings = localStorage.getItem('userSettings');
    
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setCurrentUser(userData);
        
        if (savedSettings) {
          const settingsData = JSON.parse(savedSettings);
          setSettings({
            ...DEFAULT_SETTINGS,
            ...settingsData,
            userId: userData.id
          });
        }
      } catch (error) {
        console.error('Failed to load user data:', error);
        createNewUser();
      }
    } else {
      createNewUser();
    }
    
    setIsLoading(false);
  }, []);

  // 创建新用户
  const createNewUser = useCallback(() => {
    const userId = uuidv4();
    const newUser: User = {
      id: userId,
      name: '专注达人',
      avatar: '😊',
      currentStatus: 'offline',
      joinedAt: new Date(),
      lastSeenAt: new Date()
    };
    
    const newSettings: AppSettings = {
      ...DEFAULT_SETTINGS,
      userId
    };
    
    setCurrentUser(newUser);
    setSettings(newSettings);
    
    // 保存到localStorage
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    localStorage.setItem('userSettings', JSON.stringify(newSettings));
  }, []);

  // 更新用户信息
  const updateUser = useCallback((updates: Partial<User>) => {
    setCurrentUser(prevUser => {
      if (!prevUser) return null;
      
      const updatedUser = {
        ...prevUser,
        ...updates,
        lastSeenAt: new Date()
      };
      
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);

  // 更新设置
  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setSettings(prevSettings => {
      const updatedSettings = {
        ...prevSettings,
        ...updates
      };
      
      localStorage.setItem('userSettings', JSON.stringify(updatedSettings));
      return updatedSettings;
    });
  }, []);

  // 初始化用户
  useEffect(() => {
    initializeUser();
  }, [initializeUser]);

  // 定期更新用户最后活跃时间
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentUser) {
        updateUser({ lastSeenAt: new Date() });
      }
    }, 60000); // 每分钟更新一次

    return () => clearInterval(interval);
  }, [currentUser, updateUser]);

  const contextValue: UserContextType = {
    currentUser,
    settings,
    isLoading,
    updateUser,
    updateSettings,
    initializeUser
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUserContext must be used within a UserProvider');
  }
  return context;
};