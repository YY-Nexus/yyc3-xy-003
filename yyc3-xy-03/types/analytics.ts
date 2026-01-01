/**
 * @fileoverview 分析模块类型定义
 * @description 用于实时活动流和核心指标概览
 * @author YYC³
 * @version 1.0.0
 */

export interface RealtimeActivity {
  id: string
  type: 'user_action' | 'system_event' | 'ai_interaction' | 'business_event'
  timestamp: string
  description: string
  details: {
    duration: number
    success: boolean
    userId?: string
    sessionId: string
  }
  impact: 'low' | 'medium' | 'high'
  metadata: {
    ip: string
    userAgent: string
    location: string
    device: string
  }
}

export interface RealtimeMetrics {
  activeUsers: number
  newUsers: number
  aiConversations: number
  averageSatisfaction: number
  systemHealth: number
  responseTime: number
  errorRate: number
  lastUpdated: string
  totalUsers: number
}
