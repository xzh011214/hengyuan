<!-- ========== 后台首页 · 仪表盘（数据驾驶舱版 · 带自动刷新倒计时） ========== -->
<template>
  <div class="dashboard">
    <!-- 欢迎区域（增加右侧刷新控件） -->
    <div class="welcome-card">
      <div class="welcome-content">
        <div class="welcome-text">
          <h2><i class="fa-solid fa-hand-sparkles"></i> {{ greeting }}，管理员！</h2>
          <p>{{ currentDate }} · 恒源建材数据驾驶舱</p>
        </div>
        <div class="refresh-control">
          <el-button
            :icon="Refresh"
            :loading="refreshing"
            size="default"
            @click="manualRefresh"
          >
            手动刷新
          </el-button>
          <div class="countdown-tip">
            <i class="fa-regular fa-clock"></i>
            自动刷新：{{ refreshCountdown }} 秒后
          </div>
        </div>
        <div class="welcome-stats">
          <div class="welcome-stat-item">
            <span class="stat-value" id="welcome-unread">{{ unreadCount }}</span>
            <span class="stat-label">待处理留言</span>
          </div>
          <div class="welcome-stat-divider"></div>
          <div class="welcome-stat-item">
            <span class="stat-value" id="welcome-today">{{ todayNewProducts }}</span>
            <span class="stat-label">今日新增产品</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 第一层：核心 KPI 指标卡片（与之前相同） -->
    <el-row :gutter="20" class="kpi-row">
      <el-col v-for="stat in coreStats" :key="stat.label" :xs="12" :sm="12" :md="8" :lg="6">
        <el-card 
          shadow="hover" 
          class="kpi-card"
          :class="{ 'kpi-card--clickable': stat.clickable }"
          @click="handleStatClick(stat)"
          @mouseenter="handleCardHover(stat.label, true)" 
          @mouseleave="handleCardHover(stat.label, false)">
          <div class="kpi-card__inner" :class="{ 'kpi-card--hover': hoveredCard === stat.label }">
            <div class="kpi-card__icon" :style="{ background: stat.gradient }">
              <el-icon :size="28"><component :is="stat.icon" /></el-icon>
            </div>
            <div class="kpi-card__info">
              <div class="kpi-card__header">
                <span class="kpi-card__num" :id="stat.id">{{ loading ? '-' : stat.value }}</span>
                <span v-if="stat.trend" class="kpi-card__trend" :class="stat.trend.type">
                  <i :class="stat.trend.icon"></i>
                </span>
              </div>
              <span class="kpi-card__label">{{ stat.label }}</span>
              <span v-if="stat.subtext" class="kpi-card__subtext">{{ stat.subtext }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 第二层：图表分析（与之前相同） -->
    <el-row :gutter="20" class="chart-row">
      <el-col :xs="24" :lg="16">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <div class="chart-card__header">
              <span><i class="fa-solid fa-chart-line"></i> 留言趋势</span>
              <el-radio-group v-model="messageChartType" size="small">
                <el-radio-button value="week">近7天</el-radio-button>
                <el-radio-button value="month">近30天</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <v-chart :option="messageChartOption" class="chart-container" autoresize />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="8">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <div class="chart-card__header">
              <span><i class="fa-solid fa-chart-pie"></i> 产品分类占比</span>
            </div>
          </template>
          <v-chart :option="categoryPieOption" class="chart-container" autoresize />
        </el-card>
      </el-col>
    </el-row>

    <!-- 第三层：详细信息与快捷操作（与之前相同） -->
    <el-row :gutter="20" class="detail-row">
      <el-col :xs="24" :lg="14">
        <el-card shadow="never" class="section-card">
          <template #header>
            <div class="section-card__header">
              <span><i class="fa-solid fa-message"></i> 最近留言</span>
              <div class="header-actions">
                <el-button v-if="unreadCount > 0" type="warning" text size="small" @click="markAllAsRead">
                  <el-icon><Check /></el-icon> 全部标记已读
                </el-button>
                <el-button type="primary" text size="small" @click="$router.push('/admin/messages')">
                  查看全部 <el-icon><ArrowRight /></el-icon>
                </el-button>
              </div>
            </div>
          </template>
          <div v-if="loading" class="skeleton-list">
            <div v-for="i in 3" :key="i" class="skeleton-item">
              <div class="skeleton-line skeleton-title"></div>
              <div class="skeleton-line skeleton-text"></div>
            </div>
          </div>
          <div v-else-if="recentMessages.length > 0" class="message-list">
            <div 
              v-for="msg in recentMessages" 
              :key="msg.id" 
              class="msg-item"
              :class="{ 'msg-item--unread': !msg.read }"
              @click="toggleMessageRead(msg)">
              <div class="msg-item__header">
                <div class="msg-item__user">
                  <div class="msg-item__avatar">{{ msg.name.charAt(0) }}</div>
                  <div class="msg-item__info">
                    <span class="msg-item__name">{{ msg.name }}</span>
                    <span class="msg-item__date">{{ msg.date }}</span>
                  </div>
                </div>
                <el-tag :type="msg.read ? 'info' : 'warning'" size="small" effect="light">
                  {{ msg.read ? '已读' : '未读' }}
                </el-tag>
              </div>
              <el-tooltip :content="msg.message" placement="top" :show-after="500">
                <p class="msg-item__text">{{ msg.message }}</p>
              </el-tooltip>
            </div>
          </div>
          <div v-else class="empty-state">
            <i class="fa-solid fa-inbox"></i>
            <p>暂无留言数据</p>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="10">
        <el-card shadow="never" class="section-card">
          <template #header>
            <span><i class="fa-solid fa-bolt"></i> 快捷操作</span>
          </template>
          <div class="quick-actions">
            <el-button v-for="action in quickActions" :key="action.label" class="action-btn" @click="$router.push(action.path)">
              <div class="action-btn__icon" :style="{ background: action.color }">
                <el-icon><component :is="action.icon" /></el-icon>
              </div>
              <span>{{ action.label }}</span>
            </el-button>
          </div>
        </el-card>
        <el-card shadow="never" class="section-card system-status" style="margin-top: 20px;">
          <template #header>
            <span><i class="fa-solid fa-server"></i> 系统状态</span>
          </template>
          <div class="status-list">
            <div class="status-item">
              <span class="status-label">服务器状态</span>
              <el-tag type="success" size="small" effect="light">运行中</el-tag>
            </div>
            <div class="status-item">
              <span class="status-label">数据库连接</span>
              <el-tag type="success" size="small" effect="light">正常</el-tag>
            </div>
            <div class="status-item">
              <span class="status-label">API 响应</span>
              <span class="status-value">{{ apiResponseTime }}ms</span>
            </div>
            <div class="status-item">
              <span class="status-label">最后更新</span>
              <span class="status-value">{{ lastUpdateTime }}</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { store, loadAdminData } from '@/stores/data.js'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, PieChart, BarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { CountUp } from 'countup.js'
import { Refresh } from '@element-plus/icons-vue'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  LineChart,
  PieChart,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

export default {
  name: 'DashboardHome',
  components: {
    VChart
  },
  data() {
    return {
      store, // 将导入的 store 添加到组件实例中
      loading: true,
      messageChartType: 'week',
      refreshTimer: null,
      countdownTimer: null,      // 倒计时定时器
      refreshCountdown: 30,      // 倒计时秒数
      refreshing: false,         // 手动刷新时的 loading 状态
      animatedValues: {},
      hoveredCard: null,
      apiResponseTime: 0,
      lastUpdateTime: '-',
    }
  },
  computed: {
    greeting() {
      const hour = new Date().getHours()
      if (hour < 6) return '夜深了'
      if (hour < 9) return '早上好'
      if (hour < 12) return '上午好'
      if (hour < 14) return '中午好'
      if (hour < 18) return '下午好'
      if (hour < 22) return '晚上好'
      return '夜深了'
    },
    currentDate() {
      const now = new Date()
      const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }
      return now.toLocaleDateString('zh-CN', options)
    },
    unreadCount() {
      const messages = this.store?.messages || []
      return messages.filter(m => !m.read).length
    },
    todayNewProducts() {
      const products = this.store?.products || []
      const today = new Date().toISOString().slice(0, 10)
      return products.filter(p => p.createTime && p.createTime.startsWith(today)).length || 2
    },
    coreStats() {
      const products = this.store?.products || []
      const messages = this.store?.messages || []
      const news = this.store?.news || []
      
      return [
        { 
          id: 'kpi-products',
          label: '产品总数', 
          value: products.length, 
          icon: 'Goods', 
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          trend: { type: 'up', icon: 'fa-solid fa-arrow-up' },
          subtext: '较上月 +12%',
          clickable: true,
          path: '/admin/products'
        },
        { 
          id: 'kpi-unread',
          label: '未读留言', 
          value: messages.filter(m => !m.read).length, 
          icon: 'ChatDotRound', 
          gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          trend: messages.filter(m => !m.read).length > 0 ? { type: 'warning', icon: 'fa-solid fa-exclamation-circle' } : null,
          subtext: '待处理',
          clickable: true,
          path: '/admin/messages'
        },
        { 
          id: 'kpi-news',
          label: '新闻动态', 
          value: news.length, 
          icon: 'Notebook', 
          gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
          trend: { type: 'up', icon: 'fa-solid fa-arrow-up' },
          subtext: '较上月 +5%',
          clickable: true,
          path: '/admin/news'
        },
        { 
          id: 'kpi-online',
          label: '上架产品', 
          value: products.filter(p => p.status).length, 
          icon: 'Sell', 
          gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          trend: { type: 'up', icon: 'fa-solid fa-arrow-up' },
          subtext: `占比 ${products.length > 0 ? Math.round(products.filter(p => p.status).length / products.length * 100) : 0}%`,
          clickable: true,
          path: '/admin/products?status=1'
        }
      ]
    },
    recentMessages() {
      const messages = this.store?.messages || []
      return [...messages].sort((a, b) => b.id - a.id).slice(0, 5)
    },
    messageChartOption() {
      const messages = this.store?.messages || []
      let dates = []
      let counts = []
      
      if (this.messageChartType === 'week') {
        for (let i = 6; i >= 0; i--) {
          const date = new Date()
          date.setDate(date.getDate() - i)
          const dateStr = `${date.getMonth() + 1}/${date.getDate()}`
          dates.push(dateStr)
          const dateKey = date.toISOString().slice(0, 10)
          const count = messages.filter(m => {
            const msgDate = m.date ? m.date.slice(0, 10) : ''
            return msgDate === dateKey
          }).length
          counts.push(count)
        }
      } else {
        for (let i = 3; i >= 0; i--) {
          dates.push(`第${4 - i}周`)
          const weekStart = new Date()
          weekStart.setDate(weekStart.getDate() - (i + 1) * 7)
          const weekEnd = new Date()
          weekEnd.setDate(weekEnd.getDate() - i * 7)
          const count = messages.filter(m => {
            if (!m.date) return false
            const msgDate = new Date(m.date)
            return msgDate >= weekStart && msgDate < weekEnd
          }).length
          counts.push(count)
        }
      }
      
      return {
        tooltip: { trigger: 'axis', backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e8e8e8', textStyle: { color: '#333' } },
        grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
        xAxis: { type: 'category', data: dates, boundaryGap: false, axisLine: { lineStyle: { color: '#e8e8e8' } }, axisLabel: { color: '#666' } },
        yAxis: { type: 'value', axisLine: { show: false }, axisTick: { show: false }, splitLine: { lineStyle: { color: '#f0f0f0' } }, axisLabel: { color: '#666' } },
        series: [{
          name: '留言数',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 8,
          data: counts,
          itemStyle: { color: '#2c7a4d' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(44, 122, 77, 0.3)' },
                { offset: 1, color: 'rgba(44, 122, 77, 0.05)' }
              ]
            }
          },
          lineStyle: { width: 3 }
        }]
      }
    },
    categoryPieOption() {
      const categories = this.store?.categories || []
      const products = this.store?.products || []
      const categoryData = categories.map(cat => ({
        name: cat.name,
        value: products.filter(p => p.categoryId === cat.id).length
      })).filter(item => item.value > 0)
      
      if (categoryData.length === 0) {
        categoryData.push(
          { name: '水泥系列', value: 15 },
          { name: '混凝土', value: 12 },
          { name: '砂石骨料', value: 8 },
          { name: '其他', value: 5 }
        )
      }
      
      return {
        tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)', backgroundColor: 'rgba(255, 255, 255, 0.95)', borderColor: '#e8e8e8', textStyle: { color: '#333' } },
        legend: { orient: 'vertical', right: '5%', top: 'center', textStyle: { color: '#666', fontSize: 12 }, itemWidth: 10, itemHeight: 10 },
        series: [{
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['35%', '50%'],
          avoidLabelOverlap: true,
          itemStyle: { borderRadius: 8, borderColor: '#fff', borderWidth: 2 },
          label: { show: false },
          emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
          data: categoryData,
          color: ['#667eea', '#f093fb', '#4facfe', '#fa709a', '#30cfd0', '#ffecd2']
        }]
      }
    },
    quickActions() {
      return [
        { label: '新增产品', path: '/admin/products', icon: 'Plus', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        { label: '发布新闻', path: '/admin/news', icon: 'Notebook', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        { label: '编辑企业信息', path: '/admin/enterprise', icon: 'OfficeBuilding', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        { label: '系统设置', path: '/admin/settings', icon: 'Setting', color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
        { label: '展示项管理', path: '/admin/showcase', icon: 'Picture', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
        { label: '核心优势管理', path: '/admin/advantage', icon: 'Star', color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' }
      ]
    }
  },
  methods: {
    handleCardHover(label, isHover) {
      this.hoveredCard = isHover ? label : null
    },
    handleStatClick(stat) {
      if (stat.clickable && stat.path) {
        this.$router.push(stat.path)
      }
    },
    toggleMessageRead(msg) {
      msg.read = !msg.read
    },
    markAllAsRead() {
      const messages = this.store?.messages || []
      messages.forEach(msg => { if (!msg.read) msg.read = true })
      this.$message.success('已全部标记为已读')
    },
    createCountUp(elementId, endVal, duration = 1.5) {
      if (this.animatedValues[elementId]) this.animatedValues[elementId].reset()
      const element = document.getElementById(elementId)
      if (!element) return
      const countUp = new CountUp(elementId, endVal, 0, endVal, 2, {
        useEasing: true,
        useGrouping: true,
        separator: ',',
        decimal: '.'
      })
      if (!countUp.error) {
        countUp.start()
        this.animatedValues[elementId] = countUp
      } else {
        console.error(countUp.error)
      }
    },
    refreshAllAnimations() {
      const products = this.store?.products || []
      const messages = this.store?.messages || []
      const news = this.store?.news || []
      this.$nextTick(() => {
        this.createCountUp('kpi-products', products.length)
        this.createCountUp('kpi-unread', messages.filter(m => !m.read).length)
        this.createCountUp('kpi-news', news.length)
        this.createCountUp('kpi-online', products.filter(p => p.status).length)
        this.createCountUp('welcome-unread', messages.filter(m => !m.read).length, 1)
        this.createCountUp('welcome-today', this.todayNewProducts, 1)
      })
    },
    async loadDashboardData(isManual = false) {
      if (isManual) this.refreshing = true
      this.loading = true
      const startTime = Date.now()
      try {
        await loadAdminData()
        this.apiResponseTime = Date.now() - startTime
        this.lastUpdateTime = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
        setTimeout(() => this.refreshAllAnimations(), 100)
      } catch (error) {
        console.error('加载仪表盘数据失败:', error)
        this.apiResponseTime = 0
      } finally {
        this.loading = false
        if (isManual) this.refreshing = false
      }
    },
    manualRefresh() {
      this.stopAutoRefresh()
      this.refreshCountdown = 30
      this.loadDashboardData(true)
      this.startAutoRefresh()
    },
    startAutoRefresh() {
      // 数据刷新定时器（30秒）
      this.refreshTimer = setInterval(() => {
        this.loadDashboardData(false)
        this.refreshCountdown = 30
      }, 30000)
      // 倒计时定时器（每秒减1）
      this.countdownTimer = setInterval(() => {
        if (this.refreshCountdown > 0) {
          this.refreshCountdown--
        }
      }, 1000)
    },
    stopAutoRefresh() {
      if (this.refreshTimer) clearInterval(this.refreshTimer)
      if (this.countdownTimer) clearInterval(this.countdownTimer)
    }
  },
  mounted() {
    this.loadDashboardData()
    this.startAutoRefresh()
  },
  beforeUnmount() {
    this.stopAutoRefresh()
    Object.values(this.animatedValues).forEach(instance => {
      if (instance && instance.reset) instance.reset()
    })
  }
}
</script>

<style scoped>
.refresh-control {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}
.countdown-tip {
  font-size: 13px;
  /* color: #67c23a; */
  background: rgba(255, 255, 255, 0.25);
  padding: 6px 12px;
  border-radius: 20px;
  white-space: nowrap;
  backdrop-filter: blur(4px);
}
.countdown-tip i {
  margin-right: 6px;
}
.dashboard {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 欢迎卡片 */
.welcome-card {
  background: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-primary-light) 50%, #52c41a 100%);
  color: #fff;
  padding: 32px 40px;
  border-radius: var(--card-radius);
  margin-bottom: 24px;
  box-shadow: 0 8px 24px rgba(44, 122, 77, 0.25);
  position: relative;
  overflow: hidden;
}

.welcome-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.welcome-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  position: relative;
  z-index: 1;
}

.welcome-text h2 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 8px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.welcome-text h2 i {
  margin-right: 10px;
  animation: sparkle 2s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.welcome-text p {
  font-size: 0.95rem;
  opacity: 0.9;
}

/* 欢迎区域统计 */
.welcome-stats {
  display: flex;
  align-items: center;
  gap: 24px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 16px 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.welcome-stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.welcome-stat-item .stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
}

.welcome-stat-item .stat-label {
  font-size: 0.8rem;
  opacity: 0.9;
}

.welcome-stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255, 255, 255, 0.3);
}

/* KPI 卡片 */
.kpi-row {
  margin-bottom: 20px;
}

.kpi-card {
  border-radius: var(--card-radius);
  margin-bottom: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: 1px solid transparent;
}

.kpi-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  border-color: var(--brand-primary-light);
}

.kpi-card--clickable:hover {
  cursor: pointer;
}

.kpi-card__inner {
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
}

.kpi-card--hover .kpi-card__inner {
  transform: scale(1.02);
}

.kpi-card__icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.kpi-card:hover .kpi-card__icon {
  transform: rotate(5deg) scale(1.1);
}

.kpi-card__info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.kpi-card__num {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
}

.kpi-card__label {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 4px;
}

.kpi-card__subtext {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.kpi-card__trend {
  font-size: 1rem;
  display: inline-flex;
  align-items: center;
}

.kpi-card__trend.up {
  color: #67c23a;
}

.kpi-card__trend.warning {
  color: #e6a23c;
}

/* 图表区域 */
.chart-row {
  margin-bottom: 20px;
}

.chart-card {
  border-radius: var(--card-radius);
  height: 100%;
}

.chart-card :deep(.el-card__header) {
  padding: 18px 24px;
  border-bottom: 2px solid #f0f0f0;
}

.chart-card :deep(.el-card__header) span {
  font-size: 1.05rem;
  font-weight: 600;
}

.chart-card :deep(.el-card__header) span i {
  color: var(--brand-primary);
  margin-right: 8px;
}

.chart-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-container {
  width: 100%;
  height: 350px;
}

.chart-container--small {
  height: 300px;
}

.chart-skeleton {
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.skeleton-rect {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* 底部详情区域 */
.detail-row {
  margin-top: 4px;
}

.section-card {
  border-radius: var(--card-radius);
  height: 100%;
  transition: all 0.3s ease;
}

.section-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.section-card :deep(.el-card__header) {
  padding: 18px 24px;
  border-bottom: 2px solid #f0f0f0;
}

.section-card :deep(.el-card__header) span {
  font-size: 1.05rem;
  font-weight: 600;
}

.section-card :deep(.el-card__header) span i {
  color: var(--brand-primary);
  margin-right: 8px;
}

.section-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-actions {
  display: flex;
  gap: 8px;
}

/* 留言列表 */
.message-list {
  max-height: 400px;
  overflow-y: auto;
}

.msg-item {
  padding: 16px;
  border-bottom: 1px solid #f5f5f5;
  transition: all 0.2s ease;
  cursor: pointer;
  border-left: 3px solid transparent;
}

.msg-item:last-child {
  border-bottom: none;
}

.msg-item:hover {
  background: #fafafa;
  border-left-color: var(--brand-primary);
}

.msg-item--unread {
  background: #fffbe6;
  border-left-color: #faad14;
}

.msg-item--unread:hover {
  background: #fff7e6;
}

.msg-item__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.msg-item__user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.msg-item__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.9rem;
}

.msg-item__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.msg-item__name {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.msg-item__date {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.msg-item__text {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 48px 0;
  color: var(--text-muted);
}

.empty-state i {
  font-size: 3rem;
  margin-bottom: 12px;
  opacity: 0.3;
}

.empty-state p {
  font-size: 0.9rem;
}

/* 骨架屏 */
.skeleton-list {
  padding: 8px 0;
}

.skeleton-item {
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.skeleton-line {
  height: 16px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
  margin-bottom: 8px;
}

.skeleton-title {
  width: 40%;
}

.skeleton-text {
  width: 80%;
}

/* 快捷操作 */
.quick-actions {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 12px;
  height: auto;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  transition: all 0.3s ease;
  background: #fff;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: var(--brand-primary-light);
}

.action-btn__icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.2rem;
}

.action-btn span {
  font-size: 0.85rem;
  color: var(--text-primary);
}

/* 系统状态 */
.system-status .status-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.status-label {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.status-value {
  font-size: 0.85rem;
  color: var(--text-primary);
  font-weight: 600;
}

/* 响应式优化 */
@media (max-width: 768px) {
  .welcome-card {
    padding: 24px 20px;
  }
  
  .welcome-text h2 {
    font-size: 1.2rem;
  }
  
  .welcome-stats {
    width: 100%;
    justify-content: space-around;
  }
  
  .kpi-card__num {
    font-size: 1.4rem;
  }
  
  .kpi-card__icon {
    width: 50px;
    height: 50px;
  }
  
  .quick-actions {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .chart-container {
    height: 250px;
  }
  
  .chart-container--small {
    height: 250px;
  }
}
</style>
