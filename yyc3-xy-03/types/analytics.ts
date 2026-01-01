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
  EOF

  log_success "types/analytics.ts 创建完成"

  # ═══════════════════════════════════════════════════════════════
  # 修复 2: 修复 ParentUserManual.tsx 的导入
  # ═══════════════════════════════════════════════════════════════
  log_info "正在修复 components/user-experience/ParentUserManual.tsx..."

  # 使用 Perl 替换（比 sed 更可靠）
  if [[ "$OSTYPE" == "darwin"* ]]; then
      # macOS
      perl -i -pe 's/PartyPopper,$/PartyPopper,\n  X/' components/user-experience/ParentUserManual.tsx
  else
      # Linux
      perl -i -pe 's/PartyPopper,$/PartyPopper,\n  X/' components/user-experience/ParentUserManual.tsx
  fi

  log_success "ParentUserManual.tsx 导入修复完成"

  # ═══════════════════════════════════════════════════════════════
  # 修复 3: 创建语音识别的全局类型声明
  # ═══════════════════════════════════════════════════════════════
  log_info "正在创建 types/speech-recognition.d.ts..."

  cat > types/speech-recognition.d.ts << 'EOF'
  declare global {
    interface Window {
      SpeechRecognition: any
      webkitSpeechRecognition: any
    }

    interface SpeechRecognitionEvent extends Event {
      readonly resultIndex: number
      readonly results: SpeechRecognitionResultList
    }

    interface SpeechRecognitionErrorEvent extends Event {
      readonly error: string
      readonly message: string
    }
  }

  export {}
  EOF

  log_success "types/speech-recognition.d.ts 创建完成"

  # ═══════════════════════════════════════════════════════════════
  # 验证步骤
  # ═══════════════════════════════════════════════════════════════
  log_info "正在运行类型检查..."

  if command -v tsc &> /dev/null; then
      npx tsc --noEmit || log_warn "存在一些类型错误，请手动检查"
      log_success "类型检查完成"
  else
      log_warn "未找到 tsc 命令，跳过类型检查"
  fi

  # ═══════════════════════════════════════════════════════════════
  # 完成
  # ═══════════════════════════════════════════════════════════════
  echo ""
  echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
  echo -e "${GREEN}✅ 所有修复完成！${NC}"
  echo -e "${GREEN}═══════════════════════════════════════════════════${NC}"
  echo ""
  log_info "修复摘要："
  echo "  • 创建: types/analytics.ts"
  echo "  • 修改: components/user-experience/ParentUserManual.tsx (添加 X 导入)"
  echo "  • 创建: types/speech-recognition.d.ts"
  echo ""
  log_info "下一步：运行 'npm run dev' 或 'npm run build' 验证应用"
