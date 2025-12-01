import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ApiResponse, Group, User } from '../../src/types';

interface GetGroupStatusRequest {
  groupId: string;
  userId: string;
}

// 模拟实时数据
const generateMockGroupData = (groupId: string): Group => {
  const statuses: User['currentStatus'][] = ['focusing', 'resting', 'offline'];
  
  return {
    id: groupId,
    name: `小组 ${groupId}`,
    members: [
      {
        id: 'user-1',
        name: '小明',
        avatar: '😊',
        currentStatus: statuses[Math.floor(Math.random() * statuses.length)],
        joinedAt: new Date(),
        lastSeenAt: new Date()
      },
      {
        id: 'user-2',
        name: '小红',
        avatar: '😎',
        currentStatus: statuses[Math.floor(Math.random() * statuses.length)],
        joinedAt: new Date(),
        lastSeenAt: new Date()
      },
      {
        id: 'user-3',
        name: '小李',
        avatar: '🤓',
        currentStatus: statuses[Math.floor(Math.random() * statuses.length)],
        joinedAt: new Date(),
        lastSeenAt: new Date()
      },
      {
        id: 'user-4',
        name: '小王',
        avatar: '😄',
        currentStatus: statuses[Math.floor(Math.random() * statuses.length)],
        joinedAt: new Date(),
        lastSeenAt: new Date()
      },
      {
        id: 'user-5',
        name: '小张',
        avatar: '🥳',
        currentStatus: statuses[Math.floor(Math.random() * statuses.length)],
        joinedAt: new Date(),
        lastSeenAt: new Date()
      }
    ],
    activeSessions: [],
    createdAt: new Date(),
    createdBy: 'admin',
    isPublic: true,
    maxMembers: 10
  };
};

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    } as ApiResponse<never>);
  }

  try {
    const { groupId, userId } = req.query as GetGroupStatusRequest;

    if (!groupId || !userId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters'
      } as ApiResponse<never>);
    }

    // 这里应该从数据库获取小组状态
    // 例如：const group = await db.groups.findByIdWithMembers(groupId)
    
    // 模拟实时状态更新
    const group = generateMockGroupData(groupId);

    // 检查用户是否有权限访问这个小组
    const isMember = group.members.some(member => member.id === userId);
    if (!isMember && !group.isPublic) {
      return res.status(403).json({
        success: false,
        error: 'Access denied'
      } as ApiResponse<never>);
    }

    // 获取活跃会话
    // 例如：const activeSessions = await db.sessions.findActiveByGroup(groupId)
    
    // 模拟活跃会话
    group.activeSessions = [];

    // 获取小组统计
    // 例如：const stats = await db.groups.getStats(groupId)
    
    // 模拟统计
    const mockStats = {
      todayCompleted: Math.floor(Math.random() * 50) + 20,
      totalMembers: group.members.length,
      activeMembers: group.members.filter(m => m.currentStatus === 'focusing').length
    };

    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 100));

    return res.status(200).json({
      success: true,
      data: {
        ...group,
        stats: mockStats
      },
      message: 'Group status retrieved successfully'
    } as ApiResponse<any>);

  } catch (error) {
    console.error('Error getting group status:', error);
    
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
}