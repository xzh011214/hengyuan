<!-- ========== 访客统计分析页面（重构版：完美对齐 + 美观） ========== -->
<template>
  <div class="visitor-stats-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-left">
        <h2><i class="fa-solid fa-chart-line"></i> 访客统计分析</h2>
        <p>实时监控网站访问数据，了解用户行为与地域分布</p>
      </div>
      <div class="header-right">
        <el-button
          :icon="Refresh"
          :loading="refreshing"
          type="primary"
          plain
          @click="manualRefresh"
        >
          手动刷新
        </el-button>
        <div class="countdown-badge">
          <i class="fa-regular fa-clock"></i>
          自动刷新：{{ refreshCountdown }}s
        </div>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-cards">
      <el-col :xs="24" :sm="8">
        <div class="stat-card stat-card--today">
          <div class="stat-card__icon"><i class="fa-solid fa-calendar-day"></i></div>
          <div class="stat-card__content">
            <span class="stat-card__label">今日访问</span>
            <span class="stat-card__value">{{ todayVisits }}</span>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="8">
        <div class="stat-card stat-card--ip">
          <div class="stat-card__icon"><i class="fa-solid fa-user-group"></i></div>
          <div class="stat-card__content">
            <span class="stat-card__label">独立 IP</span>
            <span class="stat-card__value">{{ uniqueIps }}</span>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="8">
        <div class="stat-card stat-card--time">
          <div class="stat-card__icon"><i class="fa-solid fa-clock"></i></div>
          <div class="stat-card__content">
            <span class="stat-card__label">平均停留</span>
            <span class="stat-card__value">{{ avgDuration }}</span>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表区域：左右等高对齐 -->
    <el-row :gutter="20" class="chart-section" align="stretch">
      <!-- 左侧：地域分布 -->
      <el-col :xs="24" :lg="16" class="chart-col">
        <el-card
          shadow="hover"
          class="chart-card glass-card"
          :class="{ 'refresh-pulse': isRefreshingCharts }"
        >
          <template #header>
            <div class="chart-header">
              <span><i class="fa-solid fa-map-location-dot"></i> 客户地域分布</span>
              <el-tag size="small" type="info" effect="plain">基于 IP 地址</el-tag>
            </div>
          </template>
          <div class="chart-body">
            <v-chart
              :key="'region-' + refreshKey"
              :option="regionChartOption"
              class="chart-container"
              autoresize
            />
          </div>
        </el-card>
      </el-col>

      <!-- 右侧：实时监控 + 统计数据 -->
      <el-col :xs="24" :lg="8" class="chart-col">
        <el-card
          shadow="hover"
          class="chart-card glass-card"
          :class="{ 'refresh-pulse': isRefreshingCharts }"
        >
          <template #header>
            <div class="chart-header">
              <span><i class="fa-solid fa-eye"></i> 访问量实时监控</span>
              <el-tag size="small" type="success" effect="dark">实时</el-tag>
            </div>
          </template>
          <div class="chart-body">
            <v-chart
              :key="'traffic-' + refreshKey"
              :option="trafficChartOption"
              class="chart-container chart-container--small"
              autoresize
            />
            <div class="realtime-stats">
              <div class="stat-item">
                <span class="stat-label">今日访问</span>
                <span class="stat-value highlight">{{ todayVisits }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">独立 IP</span>
                <span class="stat-value">{{ uniqueIps }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">平均停留</span>
                <span class="stat-value">{{ avgDuration }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- IP 访问明细 -->
    <el-card shadow="hover" class="ip-list-card glass-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-network-wired"></i> IP 访问明细</span>
          <div class="header-actions">
            <el-button-group>
              <el-button
                :type="filterType === 'all' ? 'primary' : ''"
                size="small"
                @click="handleFilterChange('all')"
              >全部</el-button>
              <el-button
                :type="filterType === 'today' ? 'primary' : ''"
                size="small"
                @click="handleFilterChange('today')"
              >今日</el-button>
              <el-button
                :type="filterType === 'week' ? 'primary' : ''"
                size="small"
                @click="handleFilterChange('week')"
              >近7天</el-button>
            </el-button-group>
          </div>
        </div>
      </template>

      <el-table
        v-loading="loading"
        :data="filteredIPList"
        stripe
        style="width: 100%"
        :default-sort="{ prop: 'visitCount', order: 'descending' }"
        element-loading-text="数据加载中..."
        element-loading-background="rgba(255,255,255,0.7)"
      >
        <el-table-column prop="ip" label="IP 地址" width="150" fixed>
          <template #default="{ row }">
            <el-tag type="info" effect="plain">{{ row.ip }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="page" label="访问路径" min-width="150" show-overflow-tooltip>
          <template #default="{ row }">
            <el-tag size="small" type="info" effect="plain">{{ row.page || '/' }}</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="region" label="地域" min-width="180">
          <template #default="{ row }">
            <span v-if="row.region && row.region !== 'Reserved0'">
              <i class="fa-solid fa-location-dot" style="color: #409eff; margin-right: 5px;"></i>
              {{ row.region }}
            </span>
            <span v-else style="color: #c0c4cc;">未知</span>
          </template>
        </el-table-column>

        <el-table-column prop="visitCount" label="访问次数" width="120" sortable>
          <template #default="{ row }">
            <el-tag
              :type="row.visitCount > 10 ? 'danger' : row.visitCount > 5 ? 'warning' : 'success'"
              effect="light"
              size="small"
            >{{ row.visitCount }} 次</el-tag>
          </template>
        </el-table-column>

        <el-table-column prop="lastVisit" label="最后访问时间" width="180" sortable>
          <template #default="{ row }">
            <i class="fa-regular fa-clock" style="margin-right: 5px; color: #909399;"></i>
            {{ formatDateTime(row.lastVisit) }}
          </template>
        </el-table-column>

        <el-table-column prop="firstVisit" label="首次访问" width="180" sortable>
          <template #default="{ row }">
            {{ formatDateTime(row.firstVisit) }}
          </template>
        </el-table-column>

        <el-table-column prop="userAgent" label="设备信息" min-width="180" show-overflow-tooltip>
          <template #default="{ row }">
            <el-tag size="small" effect="plain">
              <i class="fa-solid" :class="getDeviceIcon(row.userAgent)"></i>
              {{ getDeviceType(row.userAgent) }}
            </el-tag>
          </template>
        </el-table-column>

        <!-- 操作列 -->
        <el-table-column label="操作" width="100" align="center" fixed="right">
          <template #default="{ row }">
            <el-button
              type="danger"
              size="small"
              text
              @click="handleDeleteIP(row.ip)"
            >
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 空状态 -->
      <div v-if="filteredIPList.length === 0 && !loading" class="empty-state">
        <i class="fa-regular fa-face-smile"></i>
        <p>暂无访问记录</p>
      </div>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :total="totalIPs"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          background
          @current-change="handlePageChange"
          @size-change="handleSizeChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script>
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { Refresh, Delete } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  getRegionDistribution,
  getTrafficTrend,
  getTodayStats,
  getIPList,
  deleteIP
} from '@/api/index.js'

echarts.use([CanvasRenderer, LineChart, BarChart, GridComponent, TooltipComponent])

export default {
  name: 'VisitorStats',
  components: { VChart },
  data() {
    return {
      // 刷新
      refreshTimer: null,
      countdownTimer: null,
      refreshCountdown: 30,
      refreshing: false,
      isRefreshingCharts: false,
      refreshKey: Date.now(),

      // 表格
      loading: false,
      currentPage: 1,
      pageSize: 20,
      totalIPs: 0,
      filterType: 'all',

      // 统计数据
      todayVisits: 0,
      uniqueIps: 0,
      avgDuration: '0m',

      // 图表数据
      regionData: [],
      trafficData: [],
      ipList: [],
    }
  },
  computed: {
    filteredIPList() {
      const now = new Date()
      const today = now.toISOString().slice(0, 10)
      let filtered = this.ipList
      if (this.filterType === 'today') {
        filtered = this.ipList.filter(item => {
          const date = item.lastVisitRaw?.slice(0, 10) || item.lastVisit?.slice(0, 10)
          return date === today
        })
      } else if (this.filterType === 'week') {
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        filtered = this.ipList.filter(item => {
          const d = new Date(item.lastVisitRaw || item.lastVisit)
          return d >= weekAgo
        })
      }
      return filtered.sort((a, b) => b.visitCount - a.visitCount)
    },

    regionChartOption() {
      return {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'value', boundaryGap: [0, 0.01] },
        yAxis: {
          type: 'category',
          data: this.regionData.map(item => item.name).reverse(),
          axisLabel: { fontSize: 12 }
        },
        series: [{
          name: '访问量',
          type: 'bar',
          data: this.regionData.map(item => item.value).reverse(),
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#667eea' },
              { offset: 1, color: '#764ba2' }
            ])
          },
          barWidth: '40%'
        }]
      }
    },

    trafficChartOption() {
      return {
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: this.trafficData.map(item => item.hour),
          axisLabel: { fontSize: 10 }
        },
        yAxis: { type: 'value', splitLine: { lineStyle: { color: '#eee' } } },
        series: [{
          name: '访问量',
          type: 'line',
          smooth: true,
          lineStyle: { width: 3, color: '#43b581' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(67, 181, 129, 0.3)' },
              { offset: 1, color: 'rgba(67, 181, 129, 0.02)' }
            ])
          },
          data: this.trafficData.map(item => item.visitCount)
        }]
      }
    }
  },

  methods: {
    formatDateTime(dateTime) {
      if (!dateTime) return ''
      let d = dateTime
      if (typeof d === 'string') {
        if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(d)) return d
        d = new Date(d)
      }
      if (!(d instanceof Date) || isNaN(d.getTime())) return ''
      const pad = (n) => String(n).padStart(2, '0')
      return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
    },

    playRefreshAnimation() {
      this.isRefreshingCharts = true
      setTimeout(() => { this.isRefreshingCharts = false }, 500)
    },

    async loadVisitorData(isManual = false) {
      if (isManual) this.refreshing = true
      this.playRefreshAnimation()
      this.refreshKey = Date.now()
      this.loading = true
      try {
        const stats = await getTodayStats()
        if (stats) {
          this.todayVisits = stats.todayVisits || 0
          this.uniqueIps = stats.uniqueIps || 0
          this.avgDuration = stats.avgDuration || '0m'
        }
        const region = await getRegionDistribution(10)
        if (region && Array.isArray(region)) this.regionData = region
        const traffic = await getTrafficTrend()
        if (traffic && Array.isArray(traffic)) this.trafficData = traffic
        await this.loadIPList()
      } catch (error) {
        console.error('加载数据失败:', error)
        ElMessage.error('加载数据失败')
      } finally {
        this.loading = false
        if (isManual) this.refreshing = false
      }
    },

    async loadIPList() {
      try {
        const res = await getIPList(this.currentPage, this.pageSize)
        if (res) {
          this.ipList = (res.records || []).map(item => ({
            ...item,
            lastVisitRaw: item.lastVisit,
            firstVisitRaw: item.firstVisit
          }))
          this.totalIPs = res.total || 0
        }
      } catch (error) {
        console.error('加载IP列表失败:', error)
      }
    },

    // 删除 IP
    async handleDeleteIP(ip) {
      try {
        await ElMessageBox.confirm(
          `确定删除 IP 地址为 "${ip}" 的所有访问记录吗？此操作不可恢复！`,
          '删除确认',
          { type: 'warning', confirmButtonText: '确认删除' }
        )
        await deleteIP(ip)
        ElMessage.success(`已删除 IP ${ip} 的记录`)
        await this.loadIPList()
        await this.loadVisitorData(false)
      } catch (error) {
        if (error !== 'cancel') {
          ElMessage.error('删除失败')
          console.error(error)
        }
      }
    },

    manualRefresh() {
      this.stopAutoRefresh()
      this.refreshCountdown = 30
      this.loadVisitorData(true)
      this.startAutoRefresh()
    },

    startAutoRefresh() {
      this.refreshTimer = setInterval(() => {
        this.loadVisitorData(false)
        this.refreshCountdown = 30
      }, 30000)
      this.countdownTimer = setInterval(() => {
        if (this.refreshCountdown > 0) this.refreshCountdown--
      }, 1000)
    },

    stopAutoRefresh() {
      if (this.refreshTimer) clearInterval(this.refreshTimer)
      if (this.countdownTimer) clearInterval(this.countdownTimer)
    },

    handlePageChange() { this.loadIPList() },
    handleSizeChange() { this.currentPage = 1; this.loadIPList() },
    handleFilterChange(type) { this.filterType = type; this.currentPage = 1 },

    getDeviceIcon(userAgent) {
      if (!userAgent) return 'fa-desktop'
      if (/iPhone|Android/i.test(userAgent)) return 'fa-mobile-screen'
      return 'fa-desktop'
    },
    getDeviceType(userAgent) {
      if (!userAgent) return '其他'
      if (userAgent.includes('iPhone')) return 'iPhone'
      if (userAgent.includes('Android')) return 'Android'
      if (userAgent.includes('Macintosh')) return 'Mac'
      if (userAgent.includes('Windows')) return 'Windows'
      return '其他'
    }
  },

  mounted() {
    this.loadVisitorData()
    this.startAutoRefresh()
  },

  beforeUnmount() {
    this.stopAutoRefresh()
  }
}
</script>

<style scoped>
/* ----- 全局样式 ----- */
.visitor-stats-page {
  padding: 20px;
  background: #f5f7fb;
  min-height: 100vh;
}

/* ----- 头部 ----- */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}
.header-left h2 {
  font-size: 26px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 4px;
}
.header-left h2 i {
  color: #667eea;
  margin-right: 10px;
}
.header-left p {
  font-size: 14px;
  color: #7f8c8d;
  margin: 0;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.countdown-badge {
  font-size: 13px;
  color: #43b581;
  background: #e8f5e9;
  padding: 6px 14px;
  border-radius: 30px;
  white-space: nowrap;
}
.countdown-badge i {
  margin-right: 6px;
}

/* ----- 统计卡片 ----- */
.stats-cards {
  margin-bottom: 24px;
}
.stat-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px 24px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-bottom: 16px;
}
.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}
.stat-card__icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: #fff;
  flex-shrink: 0;
}
.stat-card--today .stat-card__icon { background: linear-gradient(135deg, #667eea, #764ba2); }
.stat-card--ip .stat-card__icon { background: linear-gradient(135deg, #f093fb, #f5576c); }
.stat-card--time .stat-card__icon { background: linear-gradient(135deg, #4facfe, #00f2fe); }

.stat-card__content {
  flex: 1;
}
.stat-card__label {
  display: block;
  font-size: 13px;
  color: #95a5a6;
  margin-bottom: 4px;
}
.stat-card__value {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
}

/* ========================================
   图表区域：左右等高对齐（核心修复）
   ======================================== */
.chart-section {
  margin-bottom: 24px;
}

/* 让列成为 flex 容器，卡片撑满 */
.chart-col {
  display: flex;
}

.chart-col .el-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
}

/* 卡片 body 也变成 flex 列，撑满剩余空间 */
.chart-col .el-card :deep(.el-card__body) {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 0 !important;
  min-height: 0;
}

/* 图表容器：flex 列布局 */
.chart-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 16px 20px 20px 20px;
  min-height: 0;
}

/* 图表本身：flex:1 自动撑满剩余高度 */
.chart-container {
  flex: 1;
  width: 100%;
  min-height: 0;
}

/* 右侧小图表：flex-shrink:0 保持固定高度，但 flex:1 让它自适应 */
.chart-container--small {
  flex: 1;
  min-height: 140px;
  max-height: 220px;
}

/* ----- 实时统计（右侧底部） ----- */
.realtime-stats {
  display: flex;
  justify-content: space-around;
  padding: 14px 0 4px 0;
  border-top: 1px solid rgba(235, 238, 245, 0.6);
  margin-top: 12px;
  flex-shrink: 0;
}
.stat-item {
  text-align: center;
}
.stat-label {
  display: block;
  font-size: 12px;
  color: #909399;
  margin-bottom: 4px;
}
.stat-value {
  display: block;
  font-size: 20px;
  font-weight: 600;
  color: #303133;
}
.stat-value.highlight {
  color: #43b581;
}

/* ----- 毛玻璃卡片 ----- */
.glass-card {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(8px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  overflow: hidden;
}
.glass-card:hover {
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.10);
}
.glass-card :deep(.el-card__header) {
  border-bottom: 1px solid rgba(235, 238, 245, 0.4);
  padding: 14px 20px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #2c3e50;
}
.chart-header i {
  color: #667eea;
  margin-right: 8px;
}

/* 脉冲动画（刷新反馈） */
.refresh-pulse {
  animation: pulse-glow 0.6s ease;
}
@keyframes pulse-glow {
  0% { box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.25); transform: scale(1); }
  50% { box-shadow: 0 0 0 12px rgba(102, 126, 234, 0.06); transform: scale(1.005); }
  100% { box-shadow: 0 0 0 0 rgba(102, 126, 234, 0); transform: scale(1); }
}

/* ----- IP 明细卡片 ----- */
.ip-list-card {
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.card-header > span {
  font-weight: 600;
  color: #2c3e50;
}
.card-header > span i {
  color: #667eea;
  margin-right: 8px;
}

.empty-state {
  text-align: center;
  padding: 40px 0;
  color: #b0b0b0;
}
.empty-state i {
  font-size: 48px;
  margin-bottom: 12px;
}
.empty-state p {
  font-size: 16px;
  margin: 0;
}

.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

/* ----- 表格微调 ----- */
.el-table :deep(.cell) {
  padding: 6px 0;
}
.el-table :deep(.el-tag) {
  border-radius: 30px;
}

/* ----- 响应式 ----- */
@media (max-width: 992px) {
  .chart-container--small {
    max-height: 180px;
    min-height: 120px;
  }
}

@media (max-width: 768px) {
  .visitor-stats-page { padding: 12px; }
  .page-header { flex-direction: column; align-items: stretch; }
  .header-right { justify-content: flex-start; flex-wrap: wrap; }
  .stat-card { padding: 16px; }
  .stat-card__value { font-size: 22px; }
  .chart-container { min-height: 200px; }
  .chart-container--small { min-height: 140px; max-height: 160px; }
  .ip-list-card .el-table { font-size: 12px; }
  .chart-col .el-card :deep(.el-card__body) { padding: 0 !important; }
  .chart-body { padding: 12px 16px 16px 16px; }
}
</style>