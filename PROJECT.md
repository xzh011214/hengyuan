# 恒源建材 全栈项目文档

## 项目概览

| 项目 | 技术栈 | 端口 | 目录 |
|------|--------|------|------|
| 前端 | Vue 3 + Element Plus + Vite + Axios | 3000 | `test/` |
| 后端 | Spring Boot 3.2 + MyBatis-Plus 3.5 + JDK 17 | 8080 | `test-back/` |
| 数据库 | MySQL 8.0 | 3306 | 库名 `yong` |
| API 文档 | SpringDoc (Swagger) | 8080 | `/doc.html` |

---

## 一、前端 `test/`

### 1.1 技术栈

```
Vue 3 (Options API) + Vue Router 4 + Element Plus + Font Awesome 6 + Axios + Vite
```

### 1.2 目录结构

```
src/
├── main.js                          # 入口：注册插件/指令/路由 + 启动时加载 API 数据
├── App.vue                          # 根组件：页面过渡动画 + 回到顶部按钮
├── api/
│   ├── request.js                   # Axios 实例 (baseURL: localhost:8080/api, Bearer token)
│   └── index.js                     # 40+ 个 API 函数（前台公开 + 后台管理）
├── stores/
│   └── data.js                      # 全局 reactive store + loadFromApi()/loadAdminData() + mock 降级
├── router/
│   └── index.js                     # 路由配置：前台 5 条 + 后台 12 条（含嵌套路由）
├── styles/
│   ├── variables.css                # CSS 变量：品牌色 #2c7a4d, 卡片圆角 20px, Element Plus 主题覆写
│   └── global.css                   # 全局重置 + 工具类 + 滚动揭示动画 + 视差/波纹/数字跳动
├── directives/
│   └── scrollReveal.js              # v-reveal 自定义指令（Intersection Observer 滚动揭示）
├── views/
│   ├── front/
│   │   ├── HomePage.vue             # 首页：LoadingScreen + Hero 全屏轮播 + 8 区块
│   │   ├── ProductPage.vue          # 产品中心：左侧分类侧边栏 + 筛选 + 网格 + 详情抽屉
│   │   ├── AdvantagePage.vue        # 核心优势：6 卡片 + 对比表格 + 资质认证 + 数据背书
│   │   ├── AboutPage.vue            # 关于我们：企业简介 + 时间轴 + 团队 + 基地 + 文化
│   │   └── ContactPage.vue          # 联系我们：联系信息 + 表单(API) + 地图占位 + FAQ
│   └── admin/
│       ├── LoginPage.vue            # 登录页：API 验证 + 本地降级
│       └── DashboardPage.vue        # 后台容器：AdminLayout 包裹 + router-view + loadAdminData
├── components/
│   ├── front/
│   │   ├── Navbar.vue               # 导航栏：透明→毛玻璃 滚动切换 + router-link 高亮
│   │   ├── Footer.vue               # 页脚：三栏布局 + router-link
│   │   ├── HeroSection.vue          # [旧] Hero 区块（已被首页内联替代）
│   │   ├── ProductSection.vue       # [旧] 产品区块
│   │   ├── AdvantageSection.vue     # [旧] 优势区块
│   │   ├── AboutSection.vue         # [旧] 关于区块
│   │   ├── ContactSection.vue       # 联系表单区块（独立可用，API 提交）
│   │   ├── PageBanner.vue           # 页面横幅组件（可复用：title/subtitle/icon/渐变色）
│   │   ├── LoadingScreen.vue        # 品牌加载动画：彩弹爆炸满屏 + Logo 浮现（可从后台配置）
│   │   └── BackToTop.vue            # 回到顶部浮动按钮（滚动 500px 显示）
│   └── admin/
│       ├── AdminLayout.vue          # 后台布局：侧边栏菜单(10项) + 顶栏面包屑 + 内容区
│       ├── DashboardHome.vue        # 仪表盘：欢迎区 + 9 统计卡片 + 最近留言 + 快捷操作
│       ├── ProductManage.vue        # 产品 CRUD：表格 + 弹窗表单(分类选择+图片上传+图标选择)
│       ├── CategoryManage.vue       # 分类 CRUD：表格 + 弹窗 + 删除校验(有关联产品不可删)
│       ├── BannerManage.vue         # 轮播编辑：表格预览 + 弹窗(图片上传+图标选择+渐变色)
│       ├── NewsManage.vue           # 新闻 CRUD：表格 + 弹窗(富文本编辑器)
│       ├── MessageManage.vue        # 留言管理：表格 + 详情弹窗 + 标记已读 + 删除
│       ├── TeamManage.vue           # 团队 CRUD：表格 + 弹窗(图标选择)
│       ├── EnterpriseInfo.vue       # 企业信息编辑：文本+数据统计 + 保存/恢复
│       ├── SystemSettings.vue       # 系统设置：站点信息 + 加载页配置
│       ├── UploadImage.vue          # 图片上传组件（JPG/PNG → Base64, 拖拽, 5MB限制）
│       ├── RichTextEditor.vue       # 富文本编辑器（contenteditable, 工具栏, 链接/图片）
│       └── IconPicker.vue           # 图标选择器（150 个 Font Awesome 图标, 搜索, 8 列网格）
```

### 1.3 路由表

#### 前台（5 条）

| 路径 | 组件 | 说明 |
|------|------|------|
| `/` | HomePage.vue | 首页门户 |
| `/products` | ProductPage.vue | 产品中心，支持 `?categoryId=` |
| `/advantages` | AdvantagePage.vue | 核心优势 |
| `/about` | AboutPage.vue | 关于我们 |
| `/contact` | ContactPage.vue | 联系我们 |

#### 后台（需登录，9 个功能模块）

| 路径 | 组件 | 说明 |
|------|------|------|
| `/admin/login` | LoginPage.vue | 登录 (admin/123456) |
| `/admin/dashboard` | DashboardHome.vue | 仪表盘 |
| `/admin/products` | ProductManage.vue | 产品管理 |
| `/admin/categories` | CategoryManage.vue | 分类管理 |
| `/admin/enterprise` | EnterpriseInfo.vue | 企业信息 |
| `/admin/messages` | MessageManage.vue | 留言管理 |
| `/admin/banners` | BannerManage.vue | 轮播管理 |
| `/admin/news` | NewsManage.vue | 新闻管理 |
| `/admin/team` | TeamManage.vue | 团队管理 |
| `/admin/settings` | SystemSettings.vue | 系统设置 |

### 1.4 数据流架构

```
浏览器 → Vue 组件 → api/index.js (Axios) → http://localhost:8080/api/* → Spring Boot → MySQL
                                                    ↓ 失败
                                              store (reactive mock 数据降级)
```

- **前台页面**：`main.js` 启动时调用 `loadFromApi()` 拉取全部前台公开数据
- **后台页面**：`DashboardPage.vue` mount 时调用 `loadAdminData()` 拉取全部管理数据
- **增删改操作**：组件内直接调 `api.xxx()` → 成功写库+同步 store → 失败降级 store
- **LoadingScreen**：文字/图标/配色可从后台"系统设置→加载页配置"修改

### 1.5 关键设计

| 特性 | 实现方式 |
|------|----------|
| 品牌色 | CSS 变量 `--brand-primary: #2c7a4d` + Element Plus 主题覆写 |
| 卡片 | `border-radius: 20px`, `box-shadow`, `transition 0.3s`, hover 上移 4px |
| 响应式 | ≤768px 移动 / 769-1024px 平板 / ≥1025px 桌面 |
| 滚动动画 | `v-reveal` 指令（Intersection Observer, threshold 0.12） |
| 页面过渡 | App.vue `<transition name="page">` 交叉淡入淡出 |
| 导航栏 | top 透明白字 → 滚动后毛玻璃绿字 |
| Hero 轮播 | `el-carousel` 全屏 100vh, 6s 自动切换, 图片+渐变叠加 |
| 加载动画 | 彩弹爆炸+颜料滴落+背景着色+Logo浮现，每次进首页必播 |
| 图标选择 | IconPicker 弹窗 150 个 FA 图标网格+搜索 |
| 图片上传 | UploadImage 组件：拖拽/点击 → base64 → 5MB/JPG+PNG |
| 富文本 | RichTextEditor：contenteditable + execCommand 工具栏 |

---

## 二、后端 `test-back/`

### 2.1 技术栈

```
Spring Boot 3.2.0 + MyBatis-Plus 3.5.5 + MySQL 8.0 + JDK 17 + Maven + SpringDoc 2.3
```

### 2.2 目录结构

```
src/main/java/com/hengyuan/
├── HengYuanApplication.java        # Spring Boot 启动类 + @MapperScan
├── config/
│   ├── CorsConfig.java             # 全局跨域配置（允许所有来源）
│   └── MyMetaObjectHandler.java    # MyBatis-Plus 自动填充 createTime/updateTime
├── common/
│   └── Result.java                 # 统一响应体 {code, message, data}
├── entity/
│   ├── Category.java               # 产品分类：id, name, icon, sort
│   ├── Product.java                # 产品：categoryId, name, icon, image, description, specs, features, status
│   ├── Banner.java                 # 轮播图：title, subtitle, image, gradientFrom/To, icon, status
│   ├── News.java                   # 新闻：title, summary, content, date, status
│   ├── Message.java                # 留言：name, email, phone, message, date, readed
│   ├── TeamMember.java             # 团队成员：name, title, description, icon, status
│   ├── EnterpriseInfo.java         # 企业信息：intro, mission, projects, patents, factories, clients...
│   └── SystemSettings.java         # 系统设置：siteTitle, slogan, contact*, loading*
├── mapper/                         # 8 个 MyBatis-Plus BaseMapper 接口
├── service/
│   ├── *.java                      # 8 个 IService 接口
│   └── impl/*.java                 # 8 个 ServiceImpl 实现
└── controller/
    ├── admin/                      # 9 个后台管理 Controller
    └── front/                      # 8 个前台公开 Controller
```

### 2.3 API 接口

#### 后台管理 `/api/admin/*`

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/admin/login` | 登录 `{username, password}` → `{token}` |
| GET | `/admin/check` | 验证登录 |
| GET/POST/PUT/DELETE | `/admin/categories` | 分类 CRUD |
| GET/POST/PUT/DELETE | `/admin/products` | 产品 CRUD（GET 支持 `?categoryId=`） |
| GET/PUT | `/admin/banners` | 轮播查询+更新 |
| GET/POST/PUT/DELETE | `/admin/news` | 新闻 CRUD |
| GET/PUT/DELETE | `/admin/messages` | 留言管理（查看/标记已读/删除） |
| GET/POST/PUT/DELETE | `/admin/team-members` | 团队 CRUD |
| GET/PUT | `/admin/enterprise-info` | 企业信息（单条记录 id=1） |
| GET/PUT | `/admin/settings` | 系统设置（单条记录 id=1） |

#### 前台公开 `/api/front/*`

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/front/products` | 上架产品列表（`?categoryId=` 可选） |
| GET | `/front/categories` | 全部分类 |
| GET | `/front/banners` | 已启用轮播 |
| GET | `/front/news` | 已发布新闻 |
| GET | `/front/enterprise-info` | 企业信息 |
| GET | `/front/settings` | 网站配置 |
| GET | `/front/team-members` | 展示中成员 |
| POST | `/front/messages` | 提交留言 |

### 2.4 数据库

| 库名 | 字符集 | 账号 | 密码 |
|------|--------|------|------|
| `yong` | utf8mb4 | root | 123456 |

#### 表结构（8 张）

| 表名 | 说明 | 关键字段 |
|------|------|----------|
| `categories` | 产品分类 | name, icon, sort |
| `products` | 产品 | category_id, name, icon, image, description, specs, features, status |
| `banners` | 轮播图 | title, subtitle, image, gradient_from/to, icon, status |
| `news` | 新闻 | title, summary, content(TEXT), date, status |
| `messages` | 留言 | name, email, phone, message(TEXT), date, readed |
| `team_members` | 团队 | name, title, description, icon, status |
| `enterprise_info` | 企业信息 | intro(TEXT), mission, projects, patents, factories, clients |
| `system_settings` | 系统设置 | site_title, slogan, contact_*, loading_* |

- 所有表含 `create_time` / `update_time`（MyMetaObjectHandler 自动填充）
- `status` 字段：1=启用/上架/展示, 0=停用/下架/隐藏
- `messages.readed`：1=已读, 0=未读

---

## 三、启动方式

### 3.1 环境要求

| 软件 | 版本 |
|------|------|
| JDK | 17+ |
| Maven | 3.8+ |
| MySQL | 8.0+ |
| Node.js | 18+ |

### 3.2 初始化数据库

```bash
mysql -u root -p123456 < test-back/sql/init.sql
```

### 3.3 启动后端

```bash
cd test-back
mvn spring-boot:run
# 启动后访问 http://localhost:8080/doc.html 查看 Swagger 接口文档
```

### 3.4 启动前端

```bash
cd test
npm install
npm run dev
# 启动后访问 http://localhost:3000
```

### 3.5 登录后台

```
http://localhost:3000/admin/login
账号: admin / 密码: 123456
```

---

## 四、前后端数据映射注意

| 前端字段 | 后端字段 | 转换 |
|----------|----------|------|
| `status: true/false` | `status: 1/0` | API 层转换 `status === 1` |
| `read: true/false` | `readed: 1/0` | API 层转换 `readed === 1` |
| `desc` | `description` | TeamMember 字段名不同 |
| `enterpriseInfo.stats.xxx` | `enterprise_info.xxx` | stats 在后端是扁平字段 |
| 本地 `Date.now()` ID | 数据库自增 ID | 新增后后端返回真实 ID |

## 五、离线降级策略

后端未启动时，前端自动降级使用本地 mock 数据：

- **查询**：`loadFromApi()` catch 后保留 `store` 中的 mock 初始数据
- **增删改**：每个 `api.xxx()` 调用的 `.catch()` 中直接操作 `store`，提示 "(离线模式)"
- **登录**：API 失败后降级本地验证 `admin/123456`
- **留言**：API 失败后走 `store.messages.push()`
