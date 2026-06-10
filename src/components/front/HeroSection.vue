<!-- ========== Hero 首屏区域 ========== -->
<template>
  <section id="hero" class="hero">
    <div class="hero__overlay"></div>
    <div class="hero__content container">
      <div class="hero__badge">
        <i class="fa-solid fa-leaf"></i> 绿色环保建材高新技术企业
      </div>
      <h1 class="hero__title">
        {{ settings.slogan }}
      </h1>
      <p class="hero__subtitle">
        集研发、生产、销售于一体的综合性建材企业，产品覆盖水泥、钢材、管材、保温材料、砖瓦、涂料等多个品类
      </p>

      <!-- 核心数据 -->
      <div class="hero__stats">
        <div class="hero__stat">
          <span class="hero__stat-num">{{ enterpriseInfo.stats.projects }}+</span>
          <span class="hero__stat-label">合作项目</span>
        </div>
        <div class="hero__stat">
          <span class="hero__stat-num">{{ enterpriseInfo.stats.patents }}+</span>
          <span class="hero__stat-label">技术专利</span>
        </div>
        <div class="hero__stat">
          <span class="hero__stat-num">{{ enterpriseInfo.stats.clients }}+</span>
          <span class="hero__stat-label">服务客户</span>
        </div>
        <div class="hero__stat">
          <span class="hero__stat-num">
            <i class="fa-solid fa-certificate"></i>
            <i class="fa-solid fa-award"></i>
            <i class="fa-solid fa-shield-halved"></i>
          </span>
          <span class="hero__stat-label">行业认证</span>
        </div>
      </div>

      <!-- CTA 按钮 -->
      <button class="hero__cta" @click="scrollToSection('products')">
        探索产品 <i class="fa-solid fa-arrow-down"></i>
      </button>
    </div>

    <!-- 装饰图标 -->
    <div class="hero__decor">
      <i class="fa-solid fa-cubes hero__decor-icon hero__decor-icon--1"></i>
      <i class="fa-solid fa-hard-hat hero__decor-icon hero__decor-icon--2"></i>
      <i class="fa-solid fa-ruler-combined hero__decor-icon hero__decor-icon--3"></i>
    </div>
  </section>
</template>

<script>
import { store } from '@/stores/data.js'

export default {
  name: 'HeroSection',
  computed: {
    settings() {
      return store.settings
    },
    enterpriseInfo() {
      return store.enterpriseInfo
    }
  },
  methods: {
    scrollToSection(sectionId) {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 100px 24px 80px;
  overflow: hidden;
  background: linear-gradient(160deg, #e8f5e9 0%, #c8e6c9 25%, #e8f5e9 50%, #f1f8e9 75%, #e8f5e9 100%);
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 50%, rgba(44, 122, 77, 0.06) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(44, 122, 77, 0.04) 0%, transparent 50%),
    radial-gradient(circle at 60% 80%, rgba(44, 122, 77, 0.05) 0%, transparent 50%);
}

.hero__content {
  position: relative;
  z-index: 1;
  max-width: 800px;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(44, 122, 77, 0.1);
  color: var(--brand-primary);
  padding: 8px 20px;
  border-radius: 50px;
  font-size: 0.88rem;
  font-weight: 500;
  margin-bottom: 28px;
}

.hero__title {
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  color: var(--brand-primary-dark);
  letter-spacing: 2px;
  margin-bottom: 16px;
  line-height: 1.2;
}

.hero__subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
  max-width: 650px;
  margin: 0 auto 40px;
  line-height: 1.8;
}

/* 数据统计 */
.hero__stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-bottom: 44px;
  flex-wrap: wrap;
}

.hero__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.hero__stat-num {
  font-size: 2rem;
  font-weight: 800;
  color: var(--brand-primary);
}

.hero__stat-num i {
  font-size: 1.2rem;
  margin: 0 2px;
  color: var(--brand-primary-light);
}

.hero__stat-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
}

/* CTA 按钮 */
.hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 40px;
  font-size: 1.05rem;
  font-weight: 600;
  color: #fff;
  background: var(--brand-primary);
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 24px rgba(44, 122, 77, 0.3);
}

.hero__cta:hover {
  background: var(--brand-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(44, 122, 77, 0.4);
}

/* 装饰图标 */
.hero__decor-icon {
  position: absolute;
  color: rgba(44, 122, 77, 0.06);
  pointer-events: none;
}

.hero__decor-icon--1 {
  top: 12%;
  left: 8%;
  font-size: 6rem;
}

.hero__decor-icon--2 {
  top: 20%;
  right: 6%;
  font-size: 4.5rem;
}

.hero__decor-icon--3 {
  bottom: 15%;
  left: 12%;
  font-size: 5rem;
}

@media (max-width: 768px) {
  .hero__stats {
    gap: 20px;
  }

  .hero__stat-num {
    font-size: 1.5rem;
  }

  .hero__decor-icon {
    display: none;
  }
}
</style>
