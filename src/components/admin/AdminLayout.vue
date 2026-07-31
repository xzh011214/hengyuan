<!-- ========== 后台主布局（侧边栏 + 顶栏 + 内容区） ========== -->
<template>
  <div class="admin-wrapper">
    <el-container style="height: 100vh">
      <!-- 侧边栏 -->
      <el-aside :width="isCollapse ? '64px' : '220px'" class="admin-aside">
        <div class="aside-logo" @click="$router.push('/admin/dashboard')">
          <i class="fa-solid fa-industry"></i>
          <span v-show="!isCollapse" class="aside-logo__text">恒源建材 · 后台</span>
        </div>

        <el-menu
          :default-active="activeMenu"
          :collapse="isCollapse"
          :collapse-transition="false"
          router
          background-color="#1a1a2e"
          text-color="#bfcbd9"
          active-text-color="#fff"
          class="aside-menu"
        >
          <el-menu-item index="/admin/dashboard">
            <el-icon><Odometer /></el-icon>
            <span>仪表盘</span>
          </el-menu-item>
          <el-menu-item index="/admin/visitor">
            <el-icon><Monitor /></el-icon>
            <span>访客统计</span>
          </el-menu-item>
          <el-menu-item index="/admin/products">
            <el-icon><Goods /></el-icon>
            <span>产品管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/categories">
            <el-icon><Collection /></el-icon>
            <span>分类管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/enterprise">
            <el-icon><OfficeBuilding /></el-icon>
            <span>企业信息</span>
          </el-menu-item>
          <el-menu-item index="/admin/messages">
            <el-icon><Message /></el-icon>
            <span>留言管理</span>
            <el-badge :value="unreadCount" :hidden="unreadCount === 0" class="aside-badge" />
          </el-menu-item>
          <el-menu-item index="/admin/settings">
            <el-icon><Setting /></el-icon>
            <span>系统设置</span>
          </el-menu-item>
          <el-menu-item index="/admin/banners">
            <el-icon><Picture /></el-icon>
            <span>轮播管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/news">
            <el-icon><Notebook /></el-icon>
            <span>新闻管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/team">
            <el-icon><Avatar /></el-icon>
            <span>团队管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/showcase">
            <el-icon><Picture /></el-icon>
            <span>展示项管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/advantage">
            <el-icon><Star /></el-icon>
            <span>核心优势管理</span>
          </el-menu-item>
          <el-menu-item index="/admin/files">
          <el-icon><Folder /></el-icon>
            <span>附件管理</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 右侧区域 -->
      <el-container>
        <!-- 顶部栏 -->
        <el-header class="admin-header">
          <div class="header-left">
            <el-button
              text
              @click="isCollapse = !isCollapse"
              class="collapse-btn"
            >
              <el-icon v-if="isCollapse"><Expand /></el-icon>
              <el-icon v-else><Fold /></el-icon>
            </el-button>
            <el-breadcrumb separator="/">
              <el-breadcrumb-item :to="{ path: '/admin/dashboard' }">管理后台</el-breadcrumb-item>
              <el-breadcrumb-item>{{ currentTitle }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>
          <div class="header-right">
            <el-tag type="success" effect="light" round>管理员</el-tag>
            <el-button type="danger" text @click="handleLogout">
              <el-icon><SwitchButton /></el-icon> 退出登录
            </el-button>
          </div>
        </el-header>

        <!-- 内容区 -->
        <el-main class="admin-main">
          <slot />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
import { store } from '@/stores/data.js'

export default {
  name: 'AdminLayout',
  data() {
    return {
      isCollapse: false
    }
  },
  computed: {
    activeMenu() {
      return this.$route.path
    },
    currentTitle() {
      const map = {
        '/admin/dashboard': '仪表盘',
        '/admin/products': '产品管理',
        '/admin/categories': '分类管理',
        '/admin/enterprise': '企业信息管理',
        '/admin/messages': '留言管理',
        '/admin/settings': '系统设置',
        '/admin/banners': '轮播管理',
        '/admin/news': '新闻管理',
        '/admin/team': '团队管理',
        '/admin/showcase': '展示项管理',
        '/admin/advantage': '核心优势管理'
      }
      return map[this.$route.path] || ''
    },
    unreadCount() {
      return store.messages.filter((m) => !m.read).length
    }
  },
  methods: {
    handleLogout() {
      this.$message({ type: 'success', message: '已退出登录' })
      sessionStorage.removeItem('adminLoggedIn')
      this.$router.push('/admin/login')
    }
  }
}
</script>

<style scoped>
.admin-wrapper {
  position: fixed;
  inset: 0;
}

/* 侧边栏 */
.admin-aside {
  background: var(--bg-dark);
  overflow-x: hidden;
  transition: width 0.3s ease;
}

.aside-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px 20px;
  color: #fff;
  cursor: pointer;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  white-space: nowrap;
  overflow: hidden;
}

.aside-logo i {
  font-size: 1.4rem;
  color: var(--brand-primary-light);
  flex-shrink: 0;
}

.aside-logo__text {
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 1px;
}

.aside-menu {
  border-right: none;
}

.aside-menu .el-menu-item {
  margin: 4px 8px;
  border-radius: 8px;
}

.aside-menu .el-menu-item.is-active {
  background: var(--brand-primary) !important;
}

.aside-menu .el-menu-item:hover {
  background: rgba(255, 255, 255, 0.08) !important;
}

.aside-menu .el-menu-item.is-active:hover {
  background: var(--brand-primary) !important;
}

.aside-badge {
  margin-left: auto;
}

/* 顶栏 */
.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  height: 60px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.collapse-btn {
  font-size: 1.2rem;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* 内容区 */
.admin-main {
  background: var(--bg-light);
  padding: 24px;
  overflow-y: auto;
}
</style>
