// ========== 恒源建材 路由配置 ==========

import { createRouter, createWebHistory } from 'vue-router'
import { recordVisit } from '@/api/index.js'   // 引入访客记录函数

const routes = [
  // ===== 前台 5 个独立页面 =====
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/front/HomePage.vue'),
    meta: { title: '恒源建材 | 绿色建材·品质筑家' }
  },
  {
    path: '/products',
    name: 'Products',
    component: () => import('@/views/front/ProductPage.vue'),
    meta: { title: '产品中心 | 恒源建材' }
  },
  {
    path: '/advantages',
    name: 'Advantages',
    component: () => import('@/views/front/AdvantagePage.vue'),
    meta: { title: '核心优势 | 恒源建材' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/front/AboutPage.vue'),
    meta: { title: '关于我们 | 恒源建材' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/front/ContactPage.vue'),
    meta: { title: '联系我们 | 恒源建材' }
  },
  {
    path: '/news',
    name: 'News',
    component: () => import('@/views/front/NewsPage.vue'),
    meta: { title: '新闻动态 | 恒源建材' }
  },
  {
    path: '/news/:id',
    name: 'NewsDetail',
    component: () => import('@/views/front/NewsDetail.vue'),
    meta: { title: '新闻详情 | 恒源建材' }
  },

  // 后台登录
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/admin/LoginPage.vue'),
    meta: { title: '恒源建材 - 管理后台登录' }
  },

  // 后台主布局 (嵌套路由)
  {
    path: '/admin',
    component: () => import('@/views/admin/DashboardPage.vue'),
    meta: { requiresAuth: true },
    redirect: '/admin/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('@/components/admin/DashboardHome.vue'),
        meta: { title: '仪表盘 - 管理后台' }
      },
      {
        path: 'visitor',
        name: 'AdminVisitor',
        component: () => import('@/components/admin/VisitorStats.vue'),
        meta: { title: '访客统计 - 管理后台' }
      },
      {
        path: 'products',
        name: 'AdminProducts',
        component: () => import('@/components/admin/ProductManage.vue'),
        meta: { title: '产品管理 - 管理后台' }
      },
      {
        path: 'enterprise',
        name: 'AdminEnterprise',
        component: () => import('@/components/admin/EnterpriseInfo.vue'),
        meta: { title: '企业信息管理 - 管理后台' }
      },
      {
        path: 'messages',
        name: 'AdminMessages',
        component: () => import('@/components/admin/MessageManage.vue'),
        meta: { title: '留言管理 - 管理后台' }
      },
      {
        path: 'settings',
        name: 'AdminSettings',
        component: () => import('@/components/admin/SystemSettings.vue'),
        meta: { title: '系统设置 - 管理后台' }
      },
      {
        path: 'banners',
        name: 'AdminBanners',
        component: () => import('@/components/admin/BannerManage.vue'),
        meta: { title: '轮播管理 - 管理后台' }
      },
      {
        path: 'news',
        name: 'AdminNews',
        component: () => import('@/components/admin/NewsManage.vue'),
        meta: { title: '新闻管理 - 管理后台' }
      },
      {
        path: 'team',
        name: 'AdminTeam',
        component: () => import('@/components/admin/TeamManage.vue'),
        meta: { title: '团队管理 - 管理后台' }
      },
      {
        path: 'categories',
        name: 'AdminCategories',
        component: () => import('@/components/admin/CategoryManage.vue'),
        meta: { title: '分类管理 - 管理后台' }
      },
      {
        path: 'showcase',
        name: 'AdminShowcase',
        component: () => import('@/components/admin/ShowcaseManage.vue'),
        meta: { title: '展示项管理 - 管理后台' }
      },
      {
        path: 'advantage',
        name: 'AdminAdvantage',
        component: () => import('@/components/admin/AdvantageManage.vue'),
        meta: { title: '核心优势管理 - 管理后台' }
      },
      {
        path: 'files',
        name: 'AdminFiles',
        component: () => import('@/components/admin/FileManage.vue'),
        meta: { title: '附件管理 - 管理后台' }
      }
    ]
  },

  // 404 兜底
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

// 导航守卫：后台路由认证检查
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true'
    if (!isLoggedIn) {
      next({ name: 'AdminLogin' })
    } else {
      next()
    }
  } else if (to.name === 'AdminLogin') {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true'
    if (isLoggedIn) {
      next({ name: 'AdminDashboard' })
    } else {
      next()
    }
  } else {
    next()
  }
})

// 设置页面标题 + 记录前台访问
router.afterEach((to, from) => {
  // 1. 设置页面标题
  document.title = to.meta.title || '恒源建材'

  // 2. 访客统计：只记录前台页面（路径不以 /admin 开头）
  const path = to.path
  if (path && !path.startsWith('/admin')) {
    // 调用记录函数，后端已做去重和过滤，这里简单调用即可
    recordVisit(path).catch(err => console.error('[访客统计] 记录失败:', err))
  }
})

export default router