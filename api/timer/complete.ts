import type { VercelRequest, VercelResponse } from '@vercel/node';
import { ApiResponse, TimerSession } from '../../src/types';

interface CompleteTimerRequest {
  sessionId: string;
  userId: string;
  groupId?: string;
}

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
    const { sessionId, userId, groupId }: CompleteTimerRequest = req.body;

    if (!sessionId || !userId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters'
      } as ApiResponse<never>);
    }

    // 这里应该从数据库获取会话
    // 例如：const session = await db.sessions.findById(sessionId)
    
    // 模拟会话完成
    const completedSession: TimerSession = {
      id: sessionId,
      userId,
      type: 'work', // 这应该来自数据库
      duration: 25 * 60, // 这应该来自数据库
      startTime: new Date(Date.now() - 25 * 60 * 1000), // 25分钟前
      endTime: new Date(),
      status: 'completed',
      completedAt: new Date()
    };

    // 更新用户统计
    // 例如：await db.stats.updateUserStats(userId, completedSession)

    // 如果指定了groupId，更新小组统计
    if (groupId) {
      // 例如：await db.groups.updateGroupStats(groupId, completedSession)
    }

    // 检查并解锁成就
    // 例如：await checkAndUnlockAchievements(userId, completedSession)

    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 100));

    return res.status(200).json({
      success: true,
      data: completedSession,
      message: 'Timer completed successfully'
    } as ApiResponse<TimerSession>);

  } catch (error) {
    console.error('Error completing timer:', error);
    
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
}