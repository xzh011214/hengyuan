<!-- ========== 后台首页 · 仪表盘（增强版） ========== -->
<template>
  <div class="dashboard">
    <!-- 欢迎区域 -->
    <div class="welcome-card">
      <div class="welcome-text">
        <h2><i class="fa-solid fa-hand-sparkles"></i> 欢迎回来，管理员！</h2>
        <p>以下是恒源建材平台的最新数据概览</p>
      </div>
      <div class="welcome-actions">
        <el-button type="primary" @click="$router.push('/admin/products')">
          <el-icon><Goods /></el-icon> 产品管理
        </el-button>
        <el-button type="success" @click="$router.push('/admin/messages')">
          <el-icon><Message /></el-icon> 查看留言
        </el-button>
      </div>
    </div>

    <!-- 数据统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col v-for="stat in stats" :key="stat.label" :xs="24" :sm="12" :lg="8" :xl="4">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-card__inner">
            <div class="stat-card__icon" :style="{ background: stat.color }">
              <el-icon :size="24"><component :is="stat.icon" /></el-icon>
            </div>
            <div class="stat-card__info">
              <span class="stat-card__num">{{ stat.value }}</span>
              <span class="stat-card__label">{{ stat.label }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 下方两栏：最近留言 + 快捷操作 -->
    <el-row :gutter="20" class="bottom-row">
      <el-col :xs="24" :md="14">
        <el-card shadow="never" class="section-card">
          <template #header>
            <div class="section-card__header">
              <span><i class="fa-solid fa-message"></i> 最近留言</span>
              <el-button type="primary" text size="small" @click="$router.push('/admin/messages')">
                查看全部 <el-icon><ArrowRight /></el-icon>
              </el-button>
            </div>
          </template>
          <div v-if="recentMessages.length > 0">
            <div v-for="msg in recentMessages" :key="msg.id" class="msg-item">
              <div class="msg-item__header">
                <span class="msg-item__name">{{ msg.name }}</span>
                <el-tag :type="msg.read ? 'info' : 'warning'" size="small" effect="light">
                  {{ msg.read ? '已读' : '未读' }}
                </el-tag>
              </div>
              <p class="msg-item__text">{{ msg.message }}</p>
              <span class="msg-item__date">{{ msg.date }}</span>
            </div>
          </div>
          <div v-else class="empty-state">暂无留言数据</div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="10">
        <el-card shadow="never" class="section-card">
          <template #header>
            <span><i class="fa-solid fa-bolt"></i> 快捷操作</span>
          </template>
          <div class="quick-actions">
            <el-button v-for="action in quickActions" :key="action.label" @click="$router.push(action.path)">
              <el-icon><component :is="action.icon" /></el-icon> {{ action.label }}
            </el-button>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { store } from '@/stores/data.js'

export default {
  name: 'DashboardHome',
  data() {
    return {
      store,
      quickActions: [
        { label: '新增产品', path: '/admin/products', icon: 'Plus' },
        { label: '发布新闻', path: '/admin/news', icon: 'Notebook' },
        { label: '编辑企业信息', path: '/admin/enterprise', icon: 'OfficeBuilding' },
        { label: '系统设置', path: '/admin/settings', icon: 'Setting' }
      ]
    }
  },
  computed: {
    stats() {
      return [
        { label: '产品总数', value: store.products.length, icon: 'Goods', color: '#2c7a4d' },
        { label: '上架产品', value: store.products.filter(p => p.status).length, icon: 'Sell', color: '#67c23a' },
        { label: '累计留言', value: store.messages.length, icon: 'Message', color: '#409eff' },
        { label: '未读留言', value: store.messages.filter(m => !m.read).length, icon: 'ChatDotRound', color: '#e6a23c' },
        { label: '新闻动态', value: store.news.length, icon: 'Notebook', color: '#f56c6c' },
        { label: '团队成员', value: store.teamMembers.length, icon: 'Avatar', color: '#909399' },
        { label: '合作客户', value: store.enterpriseInfo.stats.clients.toLocaleString() + '+', icon: 'UserFilled', color: '#67c23a' },
        { label: '覆盖城市', value: store.enterpriseInfo.stats.coverageCities, icon: 'MapLocation', color: '#f56c6c' },
        { label: '技术专利', value: store.enterpriseInfo.stats.patents + ' 项', icon: 'TrophyBase', color: '#909399' }
      ]
    },
    recentMessages() {
      return [...store.messages].sort((a, b) => b.id - a.id).slice(0, 5)
    }
  }
}
</script>

<style scoped>
.welcome-card {
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  color: #fff; padding: 28px 32px; border-radius: var(--card-radius); margin-bottom: 24px;
}
.welcome-text h2 { font-size: 1.2rem; font-weight: 600; margin-bottom: 6px; }
.welcome-text h2 i { margin-right: 8px; }
.welcome-text p { font-size: .9rem; opacity: .85; }
.welcome-actions { display: flex; gap: 12px; }

.stats-row { display: flex; flex-wrap: wrap; }
.stat-card { border-radius: var(--card-radius); margin-bottom: 20px; }
.stat-card__inner { display: flex; align-items: center; gap: 16px; }
.stat-card__icon {
  width: 56px; height: 56px; border-radius: 14px; display: flex;
  align-items: center; justify-content: center; color: #fff; flex-shrink: 0;
}
.stat-card__info { display: flex; flex-direction: column; }
.stat-card__num { font-size: 1.5rem; font-weight: 700; color: var(--text-primary); }
.stat-card__label { font-size: .85rem; color: var(--text-muted); margin-top: 2px; }

.bottom-row { margin-top: 4px; }
.section-card { border-radius: var(--card-radius); }
.section-card :deep(.el-card__header) { padding: 16px 20px; }
.section-card :deep(.el-card__header) span { font-size: 1rem; font-weight: 600; }
.section-card :deep(.el-card__header) span i { color: var(--brand-primary); margin-right: 8px; }

.section-card__header { display: flex; justify-content: space-between; align-items: center; }

.msg-item { padding: 14px 0; border-bottom: 1px solid #f0f0f0; }
.msg-item:last-child { border-bottom: none; }
.msg-item__header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.msg-item__name { font-weight: 600; font-size: .9rem; color: var(--text-primary); }
.msg-item__text {
  font-size: .85rem; color: var(--text-secondary); line-height: 1.5;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-bottom: 4px;
}
.msg-item__date { font-size: .78rem; color: var(--text-muted); }

.empty-state { text-align: center; padding: 40px 0; color: var(--text-muted); font-size: .9rem; }

.quick-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.quick-actions .el-button { width: calc(50% - 6px); justify-content: center; }
</style>
