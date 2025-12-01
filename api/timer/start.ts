import type { VercelRequest, VercelResponse } from '@vercel/node';
import { TimerSession, ApiResponse, StartTimerRequest } from '../../src/types';
import { v4 as uuidv4 } from 'uuid';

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
    const { userId, type, duration, groupId }: StartTimerRequest = req.body;

    if (!userId || !type || !duration) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters'
      } as ApiResponse<never>);
    }

    // 创建新的计时器会话
    const session: TimerSession = {
      id: uuidv4(),
      userId,
      type,
      duration,
      startTime: new Date(),
      status: 'active'
    };

    // 这里应该将会话保存到数据库
    // 例如：await db.sessions.create(session)
    
    // 如果指定了groupId，更新小组状态
    if (groupId) {
      // 这里应该更新小组的活跃会话
      // 例如：await db.groups.updateActiveSession(groupId, session)
    }

    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 100));

    return res.status(200).json({
      success: true,
      data: session,
      message: 'Timer started successfully'
    } as ApiResponse<TimerSession>);

  } catch (error) {
    console.error('Error starting timer:', error);
    
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
}