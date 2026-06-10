<!-- ========== 顶部导航栏（固定置顶，响应式） ========== -->
<template>
  <nav class="navbar" :class="{ 'navbar--scrolled': isScrolled, 'navbar--top': isTop }">
    <div class="navbar__inner container">
      <!-- Logo -->
      <router-link class="navbar__logo" to="/">
        <i class="fa-solid fa-industry navbar__logo-icon"></i>
        <div class="navbar__logo-text">
          <span class="navbar__brand">恒源建材</span>
          <span class="navbar__subtitle">HENGYUAN BUILDING MATERIALS</span>
        </div>
      </router-link>

      <!-- 桌面导航 -->
      <ul class="navbar__links">
        <li v-for="item in navItems" :key="item.path">
          <router-link
            :to="item.path"
            class="navbar__link"
            :class="{ 'navbar__link--active': isActive(item.path) }"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>

      <!-- 移动端汉堡按钮 -->
      <button class="navbar__hamburger" @click="toggleMenu" :aria-label="isMenuOpen ? '关闭菜单' : '打开菜单'">
        <i :class="isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
      </button>
    </div>

    <!-- 移动端菜单 -->
    <transition name="slide">
      <ul v-if="isMenuOpen" class="navbar__mobile-menu">
        <li v-for="item in navItems" :key="item.path">
          <router-link
            :to="item.path"
            class="navbar__mobile-link"
            :class="{ 'navbar__mobile-link--active': isActive(item.path) }"
            @click="isMenuOpen = false"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>
    </transition>
  </nav>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    const isHome = this.$route.path === '/'
    const isAtTop = typeof window !== 'undefined' ? window.scrollY < 10 : true

    return {
      isMenuOpen: false,
      isTop: isHome && isAtTop,
      isScrolled: isHome ? !isAtTop && typeof window !== 'undefined' && window.scrollY > 50 : true,
      navItems: [
        { path: '/', label: '首页' },
        { path: '/products', label: '产品中心' },
        { path: '/advantages', label: '核心优势' },
        { path: '/about', label: '关于我们' },
        { path: '/news', label: '新闻动态' },
        { path: '/contact', label: '联系我们' }
      ]
    }
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    isActive(path) {
      if (path === '/') {
        return this.$route.path === '/'
      }
      return this.$route.path.startsWith(path)
    },
    updateNavbarState() {
      const isHome = this.$route.path === '/'
      const isAtTop = window.scrollY < 10

      // 首页顶部保持透明，其它页面和首页滚动后都固定为白底阴影态
      this.isTop = isHome && isAtTop
      this.isScrolled = !this.isTop && (isHome ? window.scrollY > 50 : true)
    },
    handleScroll() {
      this.updateNavbarState()
    }
  },
  mounted() {
    this.updateNavbarState()
    window.addEventListener('scroll', this.handleScroll)
  },
  watch: {
    '$route.path'() {
      this.updateNavbarState()
    }
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--navbar-height);
  display: flex;
  align-items: center;
  transition: all 0.4s cubic-bezier(0.22, 0.61, 0.36, 1);
  border-bottom: 1px solid transparent;
}

/* 顶部透明态 */
.navbar--top {
  background: transparent;
  backdrop-filter: none;
}
.navbar--top .navbar__brand { color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,.2); }
.navbar--top .navbar__subtitle { color: rgba(255,255,255,.7); }
.navbar--top .navbar__logo-icon { color: #fff; }
.navbar--top .navbar__link { color: rgba(255,255,255,.85); }
.navbar--top .navbar__link::after { background: #fff; }
.navbar--top .navbar__link:hover,
.navbar--top .navbar__link--active { color: #fff; }
.navbar--top .navbar__hamburger { color: #fff; }

/* 滚动后的固态 */
.navbar--scrolled {
  background: #fff;
  backdrop-filter: none;
  box-shadow: 0 2px 24px rgba(0, 0, 0, 0.08);
  border-bottom-color: rgba(0,0,0,.05);
}
.navbar--scrolled .navbar__brand { color: var(--brand-primary); text-shadow: none; }
.navbar--scrolled .navbar__subtitle { color: var(--text-muted); }
.navbar--scrolled .navbar__logo-icon { color: var(--brand-primary); }
.navbar--scrolled .navbar__link { color: var(--text-primary); }
.navbar--scrolled .navbar__link::after { background: var(--brand-primary); }
.navbar--scrolled .navbar__hamburger { color: var(--text-primary); }

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* 与 AboutPage 保持一致的宽度与内边距，减少两侧留白 */
  width: min(90%, 1640px);
  max-width: 1640px;
  margin: 0 auto;
  padding-left: 16px;
  padding-right: 16px;
}

/* Logo */
.navbar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.navbar__logo-icon {
  font-size: 1.8rem;
  color: var(--brand-primary);
}

.navbar__logo-text {
  display: flex;
  flex-direction: column;
}

.navbar__brand {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--brand-primary);
  letter-spacing: 1px;
}

.navbar__subtitle {
  font-size: 0.6rem;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 2px;
}

/* 桌面导航链接 */
.navbar__links {
  display: flex;
  align-items: center;
  gap: 36px;
}

.navbar__link {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
  transition: color 0.3s ease;
  position: relative;
}

.navbar__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--brand-primary);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.navbar__link:hover,
.navbar__link--active {
  color: var(--brand-primary);
}

.navbar__link:hover::after,
.navbar__link--active::after {
  transform: scaleX(1);
}

/* 汉堡按钮 */
.navbar__hamburger {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-primary);
  cursor: pointer;
  padding: 8px;
}

/* 移动端菜单 */
.navbar__mobile-menu {
  position: absolute;
  top: var(--navbar-height);
  left: 0;
  right: 0;
  background: #fff;
  padding: 16px 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.navbar__mobile-link {
  display: block;
  padding: 14px 0;
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--text-primary);
  border-bottom: 1px solid #f0f0f0;
  transition: color 0.3s ease;
}

.navbar__mobile-link:hover,
.navbar__mobile-link--active {
  color: var(--brand-primary);
}

/* 动画 */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* ========== 响应式 ========== */
@media (max-width: 768px) {
  .navbar__links {
    display: none;
  }

  .navbar__hamburger {
    display: block;
  }
}
</style>
