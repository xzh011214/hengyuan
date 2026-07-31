# 访客统计模块 - 前端对接说明

## 📋 概述

前端已完成访客统计模块的对接，采用**极简调用方式**，后端自动获取所有必要信息（IP、User-Agent、页面路径等）。

---

## ✅ 已完成的修改

### 1. API 接口定义 (`src/api/index.js`)

```javascript
// 记录前端访问（后端自动获取 IP、User-Agent、页面路径等信息）
export const recordVisit = () => request.post('/admin/visitor/record')
```

**特点**：
- ✅ 无需传递任何参数
- ✅ 后端自动从 HTTP 请求中获取客户端信息
- ✅ 支持代理、负载均衡等复杂场景

### 2. 全局访问记录 (`src/App.vue`)

在 App.vue 中添加了全局访问记录功能：

```javascript
watch: {
  // 监听路由变化，每次页面切换时记录访问
  '$route'(to, from) {
    // 只记录前台页面的访问
    if (to.path.startsWith('/admin')) return
    
    // 延迟执行，确保页面已加载
    setTimeout(() => {
      recordVisit().catch(err => {
        console.log('记录访问失败:', err)
      })
    }, 500)
  }
},
mounted() {
  // 首次加载时也记录访问
  if (!this.$route.path.startsWith('/admin')) {
    recordVisit().catch(err => {
      console.log('记录访问失败:', err)
    })
  }
}
```

**功能**：
- ✅ 自动记录所有前台页面的访问
- ✅ 排除后台管理页面（`/admin/*`）
- ✅ 首次加载和路由切换都会记录
- ✅ 延迟 500ms 执行，确保页面已加载

### 3. 访客统计页面 (`src/components/admin/VisitorStats.vue`)

已完成真实 API 对接：

#### 导入 API
```javascript
import { 
  getRegionDistribution, 
  getTrafficTrend, 
  getTodayStats, 
  getIPList 
} from '@/api/index.js'
```

#### 数据加载
```javascript
async loadVisitorData() {
  this.loading = true
  
  try {
    // 1. 获取今日统计
    const todayStats = await getTodayStats()
    if (todayStats) {
      this.todayVisits = todayStats.todayVisits || 0
      this.uniqueIps = todayStats.uniqueIps || 0
      this.avgDuration = todayStats.avgDuration || '0m'
    }
    
    // 2. 获取地域分布
    const regionData = await getRegionDistribution(10)
    if (regionData && Array.isArray(regionData)) {
      this.regionData = regionData
    }
    
    // 3. 获取流量趋势
    const trafficData = await getTrafficTrend()
    if (trafficData && Array.isArray(trafficData)) {
      this.trafficData = trafficData
    }
    
    // 4. 获取 IP 列表
    await this.loadIPList()
    
    console.log('访客数据加载成功')
  } catch (error) {
    console.error('加载访客数据失败:', error)
    ElMessage.error('加载访客数据失败')
  } finally {
    this.loading = false
  }
}
```

#### 分页功能
```javascript
async loadIPList() {
  try {
    const result = await getIPList(this.currentPage, this.pageSize)
    if (result) {
      this.ipList = result.records || []
      this.totalIPs = result.total || 0
    }
  } catch (error) {
    console.error('加载 IP 列表失败:', error)
  }
}
```

---

## 🎯 工作流程

```
用户访问前台任意页面
    ↓
App.vue 自动触发 recordVisit()
    ↓
后端 VisitorController.recordVisit(request)
    ├─ 自动获取 IP: getClientIp(request)
    ├─ 自动获取 User-Agent: request.getHeader("User-Agent")
    ├─ 自动获取页面路径: request.getRequestURI()
    └─ 自动生成 Session ID: generateSessionId(ip, userAgent)
    ↓
VisitorService.recordVisit(...)
    ├─ 解析 IP 地域: IpUtil.getRegion(ip)
    └─ 保存到数据库: visitor_log 表
    ↓
管理员访问 /admin/visitor 查看统计数据
```

---

## 📊 可用的 API 接口

| 接口 | 方法 | 说明 | 参数 |
|------|------|------|------|
| `/api/admin/visitor/record` | POST | 记录访问 | 无（后端自动获取） |
| `/api/admin/visitor/today-stats` | GET | 今日统计 | 无 |
| `/api/admin/visitor/region-distribution` | GET | 地域分布 | `limit` (默认 10) |
| `/api/admin/visitor/trend` | GET | 流量趋势 | 无 |
| `/api/admin/visitor/ip-list` | GET | IP 列表 | `pageNum`, `pageSize` |

---

## 🔍 测试步骤

### 1. 确保后端服务运行
```bash
# 后端应该在 http://localhost:8080 运行
```

### 2. 启动前端开发服务器
```bash
npm run dev
```

### 3. 访问前台页面
打开浏览器访问：`http://localhost:3000/`

### 4. 检查控制台日志
应该能看到访问记录的请求（可能显示为成功或失败，取决于后端是否运行）

### 5. 访问后台统计页面
1. 登录后台：`http://localhost:3000/admin/login`
2. 点击左侧菜单"访客统计"
3. 查看统计数据是否正常显示

---

## ⚠️ 注意事项

### 1. 本地开发环境
在本地开发时（`http://localhost:3000`），记录的 IP 会是 `127.0.0.1` 或 `::1`，这是正常的。生产环境中会记录真实的客户端 IP。

### 2. 跨域问题
如果前端和后端不在同一域名下，需要配置 CORS。项目已包含 `CorsConfig.java`，默认允许所有来源访问。

### 3. 性能考虑
- 访问记录使用异步调用，不会阻塞页面加载
- 路由切换时延迟 500ms 执行，避免频繁请求
- 建议定期清理历史日志数据（保留最近 6 个月）

### 4. 隐私保护
根据 GDPR 等隐私法规，建议在网站隐私政策中说明收集用户 IP 用于统计分析。

---

## 🎨 前端文件清单

```
src/
├── api/
│   └── index.js                          # ✅ 添加 recordVisit 等 API
├── App.vue                               # ✅ 添加全局访问记录
├── components/admin/
│   └── VisitorStats.vue                  # ✅ 完成真实 API 对接
└── views/front/
    ├── HomePage.vue                      # （无需修改，由 App.vue 统一处理）
    ├── AboutPage.vue                     # （无需修改）
    ├── ProductPage.vue                   # （无需修改）
    └── ...                               # （所有前台页面自动记录）
```

---

## 🚀 优势对比

| 特性 | 之前 | 现在 |
|------|------|------|
| 前端传参 | 需要传递 IP、page、sessionId | **无需任何参数** |
| IP 获取 | 依赖前端传递 | **后端自动获取** |
| Session ID | 前端生成并管理 | **后端自动生成** |
| 集成难度 | 需要在每个页面添加代码 | **全局自动记录** |
| 可靠性 | 可能被伪造 | **更可靠** |
| 维护成本 | 高（每个页面都要改） | **低（只需修改 App.vue）** |

---

## 💡 常见问题

### Q1: 为什么访问记录有时会失败？
**A**: 如果后端服务未启动或网络不通，访问记录会失败。但这不会影响页面正常显示，因为使用了 `.catch()` 捕获错误。

### Q2: 如何禁用访问记录？
**A**: 在 `App.vue` 中注释掉 `recordVisit()` 调用即可。

### Q3: 后台管理页面会被记录吗？
**A**: 不会。代码中已排除 `/admin/*` 路径。

### Q4: 如何查看实时访问数据？
**A**: 登录后台，访问 `/admin/visitor` 页面，数据会自动刷新（每 60 秒）。

---

## 📞 技术支持

如有问题，请检查：
1. 后端服务是否正常运行
2. 浏览器控制台是否有错误信息
3. 网络请求是否成功（F12 → Network 标签）
4. 数据库表是否正确创建

---

**最后更新**：2026-06-11  
**版本**：v1.0.0
