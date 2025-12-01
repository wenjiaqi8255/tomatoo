// 核心数据类型定义

export interface User {
  id: string;
  name: string;
  avatar: string;
  email?: string;
  currentStatus: 'focusing' | 'resting' | 'offline';
  currentSessionId?: string;
  joinedAt: Date;
  lastSeenAt: Date;
}

export interface TimerSession {
  id: string;
  userId: string;
  type: 'work' | 'break' | 'longbreak';
  duration: number; // 秒
  startTime: Date;
  endTime?: Date;
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  completedAt?: Date;
  interruptedAt?: Date;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  members: User[];
  activeSessions: TimerSession[];
  createdAt: Date;
  createdBy: string;
  isPublic: boolean;
  maxMembers: number;
}

export interface UserStats {
  userId: string;
  totalSessions: number;
  totalFocusTime: number; // 分钟
  todaySessions: number;
  todayFocusTime: number; // 分钟
  streakDays: number;
  longestStreak: number;
  weeklyData: number[]; // 7天数据
  hourlyData: number[]; // 24小时数据
  achievements: Achievement[];
  lastUpdated: Date;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'milestone' | 'streak' | 'time' | 'social';
  unlockedAt?: Date;
  progress?: number;
  maxProgress?: number;
}

export interface NotificationSettings {
  desktopNotifications: boolean;
  soundNotifications: boolean;
  groupNotifications: boolean;
  breakReminders: boolean;
  volume: number;
}

export interface AppSettings {
  userId: string;
  workDuration: number; // 分钟
  breakDuration: number; // 分钟
  longBreakDuration: number; // 分钟
  sessionsUntilLongBreak: number;
  autoStartBreak: boolean;
  autoStartWork: boolean;
  theme: 'tomato' | 'mint' | 'ocean' | 'sunset' | 'purple' | 'dark';
  notifications: NotificationSettings;
  showInTitle: boolean;
  reduceAnimations: boolean;
}

// API 请求/响应类型
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface StartTimerRequest {
  userId: string;
  type: 'work' | 'break' | 'longbreak';
  duration: number;
  groupId?: string;
}

export interface JoinGroupRequest {
  userId: string;
  groupId: string;
  inviteCode?: string;
}

export interface CreateGroupRequest {
  name: string;
  description?: string;
  createdBy: string;
  isPublic: boolean;
  maxMembers: number;
}

export interface GroupSyncPayload {
  groupId: string;
  userId: string;
  session?: TimerSession;
  status: 'joined' | 'left' | 'session_started' | 'session_completed' | 'session_paused';
  timestamp: Date;
}

// WebSocket 消息类型
export interface WebSocketMessage {
  type: 'group_sync' | 'user_status_change' | 'session_update' | 'achievement_unlocked';
  payload: any;
  timestamp: Date;
  from: string;
}

// 本地存储数据类型
export interface LocalStorageData {
  user?: User;
  settings?: AppSettings;
  stats?: UserStats;
  currentSession?: TimerSession;
  groupId?: string;
}

// 组件props类型
export interface TimerComponentProps {
  onSessionComplete?: (session: TimerSession) => void;
  onSessionStart?: (session: TimerSession) => void;
  onSessionPause?: (session: TimerSession) => void;
}

export interface GroupComponentProps {
  groupId: string;
  currentUser: User;
  onJoinGroup?: (groupId: string) => void;
  onLeaveGroup?: (groupId: string) => void;
}

export interface StatsComponentProps {
  userId: string;
  timeRange?: 'day' | 'week' | 'month' | 'year';
}

// 时间工具类型
export interface TimeRemaining {
  total: number;
  minutes: number;
  seconds: number;
  percentage: number;
}

// 错误类型
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
}

// 常量定义
export const DEFAULT_SETTINGS: Omit<AppSettings, 'userId'> = {
  workDuration: 25,
  breakDuration: 5,
  longBreakDuration: 15,
  sessionsUntilLongBreak: 4,
  autoStartBreak: false,
  autoStartWork: false,
  theme: 'tomato',
  showInTitle: true,
  reduceAnimations: false,
  notifications: {
    desktopNotifications: true,
    soundNotifications: true,
    groupNotifications: true,
    breakReminders: true,
    volume: 0.7
  }
};

export const ACHIEVEMENTS_LIST: Omit<Achievement, 'unlockedAt' | 'progress'>[] = [
  {
    id: 'first_pomodoro',
    name: '初次专注',
    description: '完成第一个番茄钟',
    icon: '🎯',
    category: 'milestone'
  },
  {
    id: 'daily_5',
    name: '今日达人',
    description: '一天完成5个番茄钟',
    icon: '🏆',
    category: 'milestone'
  },
  {
    id: 'streak_7',
    name: '专注一周',
    description: '连续7天使用番茄钟',
    icon: '🔥',
    category: 'streak'
  },
  {
    id: 'total_100',
    name: '百折不挠',
    description: '累计完成100个番茄钟',
    icon: '💯',
    category: 'milestone'
  },
  {
    id: 'early_bird',
    name: '早起鸟儿',
    description: '早上6点前开始专注',
    icon: '🌅',
    category: 'time'
  },
  {
    id: 'night_owl',
    name: '夜猫子',
    description: '晚上11点后还在专注',
    icon: '🦉',
    category: 'time'
  },
  {
    id: 'team_player',
    name: '团队合作',
    description: '与他人协作10次',
    icon: '👥',
    category: 'social'
  },
  {
    id: 'motivator',
    name: '激励大师',
    description: '激励他人20次',
    icon: '💪',
    category: 'social'
  }
];