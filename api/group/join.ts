import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ApiResponse, Group, User } from '../../src/types';

interface JoinGroupRequest {
  userId: string;
  groupId: string;
  inviteCode?: string;
}

// 模拟小组数据
const MOCK_GROUPS: Record<string, Group> = {
  'group-123': {
    id: 'group-123',
    name: '专注学习小组',
    description: '一起专注学习，提高效率',
    members: [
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
      }
    ],
    activeSessions: [],
    createdAt: new Date(),
    createdBy: 'admin',
    isPublic: true,
    maxMembers: 10
  },
  'group-456': {
    id: 'group-456',
    name: '工作专注群',
    description: '远程工作伙伴',
    members: [
      {
        id: 'user-3',
        name: '小李',
        avatar: '🤓',
        currentStatus: 'focusing',
        joinedAt: new Date(),
        lastSeenAt: new Date()
      }
    ],
    activeSessions: [],
    createdAt: new Date(),
    createdBy: 'user-3',
    isPublic: false,
    maxMembers: 5
  }
};

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed'
    } as ApiResponse<never>);
  }

  try {
    const { userId, groupId, inviteCode }: JoinGroupRequest = req.body;

    if (!userId || !groupId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters'
      } as ApiResponse<never>);
    }

    // 这里应该从数据库查找小组
    // 例如：const group = await db.groups.findById(groupId)
    
    const group = MOCK_GROUPS[groupId];
    
    if (!group) {
      return res.status(404).json({
        success: false,
        error: 'Group not found'
      } as ApiResponse<never>);
    }

    // 检查是否是私密小组且需要邀请码
    if (!group.isPublic && inviteCode !== groupId) {
      return res.status(403).json({
        success: false,
        error: 'Invalid invite code'
      } as ApiResponse<never>);
    }

    // 检查小组是否已满
    if (group.members.length >= group.maxMembers) {
      return res.status(400).json({
        success: false,
        error: 'Group is full'
      } as ApiResponse<never>);
    }

    // 检查用户是否已经在小组中
    const isAlreadyMember = group.members.some(member => member.id === userId);
    if (isAlreadyMember) {
      return res.status(400).json({
        success: false,
        error: 'Already a member of this group'
      } as ApiResponse<never>);
    }

    // 创建新成员
    const newMember: User = {
      id: userId,
      name: '新成员', // 这里应该从用户资料获取
      avatar: '👤',
      currentStatus: 'offline',
      joinedAt: new Date(),
      lastSeenAt: new Date()
    };

    // 更新小组成员
    const updatedGroup = {
      ...group,
      members: [...group.members, newMember]
    };

    // 这里应该保存到数据库
    // 例如：await db.groups.update(groupId, updatedGroup)

    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 500));

    return res.status(200).json({
      success: true,
      data: updatedGroup,
      message: 'Successfully joined group'
    } as ApiResponse<Group>);

  } catch (error) {
    console.error('Error joining group:', error);
    
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
}