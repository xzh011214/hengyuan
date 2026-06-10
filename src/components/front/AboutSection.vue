<!-- ========== 关于我们区域 ========== -->
<template>
  <section id="about" class="about section-padding">
    <div class="container">
      <div class="about__wrapper">
        <!-- 左侧：企业介绍 -->
        <div class="about__left">
          <h2 class="about__title">关于我们</h2>
          <p class="about__text">{{ enterpriseInfo.intro }}</p>

          <div class="about__mission">
            <i class="fa-solid fa-quote-left"></i>
            <span>{{ enterpriseInfo.mission }}</span>
          </div>

          <button class="about__btn" @click="handleDownload">
            <i class="fa-solid fa-file-pdf"></i> 获取产品手册
          </button>
        </div>

        <!-- 右侧：数据卡片 -->
        <div class="about__right">
          <div class="about__stats-grid">
            <div class="about-stat" v-for="stat in statsCards" :key="stat.label">
              <i :class="stat.icon" class="about-stat__icon"></i>
              <span class="about-stat__num">{{ stat.value }}</span>
              <span class="about-stat__label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { store } from '@/stores/data.js'

export default {
  name: 'AboutSection',
  computed: {
    enterpriseInfo() {
      return store.enterpriseInfo
    },
    statsCards() {
      const s = store.enterpriseInfo.stats
      return [
        { icon: 'fa-solid fa-leaf', value: s.carbonReduction.toLocaleString() + ' 吨', label: '年减排量' },
        { icon: 'fa-solid fa-industry', value: s.factories + ' 个', label: '生产基地' },
        { icon: 'fa-solid fa-handshake', value: s.clients.toLocaleString() + '+', label: '合作客户' },
        { icon: 'fa-solid fa-map-location-dot', value: s.coverageCities + ' 个', label: '覆盖城市' }
      ]
    }
  },
  methods: {
    handleDownload() {
      // 占位链接，提示用户
      this.$message && this.$message({ type: 'info', message: '产品手册正在准备中，敬请期待！' })
    }
  }
}
</script>

<style scoped>
.about {
  background: var(--bg-white);
}

.about__wrapper {
  display: flex;
  gap: 60px;
  align-items: flex-start;
}

.about__left {
  flex: 1;
}

.about__title {
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.about__text {
  font-size: 0.98rem;
  color: var(--text-secondary);
  line-height: 1.9;
  margin-bottom: 24px;
}

.about__mission {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 20px;
  background: var(--accent-light-green);
  border-left: 4px solid var(--brand-primary);
  border-radius: 0 12px 12px 0;
  margin-bottom: 28px;
  font-size: 0.95rem;
  color: var(--brand-primary-dark);
  font-weight: 500;
}

.about__mission i {
  color: var(--brand-primary);
  font-size: 1.2rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.about__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #fff;
  background: var(--brand-primary);
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(44, 122, 77, 0.25);
}

.about__btn:hover {
  background: var(--brand-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(44, 122, 77, 0.35);
}

/* 右侧数据卡片 */
.about__right {
  flex: 0 0 340px;
}

.about__stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.about-stat {
  background: #fff;
  border-radius: var(--card-radius);
  padding: 24px 16px;
  text-align: center;
  box-shadow: var(--card-shadow);
  border-top: 3px solid var(--brand-primary);
  transition: all 0.3s ease;
}

.about-stat:hover {
  transform: translateY(-3px);
  box-shadow: var(--card-shadow-hover);
}

.about-stat__icon {
  font-size: 1.4rem;
  color: var(--brand-primary);
  margin-bottom: 8px;
  display: block;
}

.about-stat__num {
  display: block;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--brand-primary-dark);
  margin-bottom: 4px;
}

.about-stat__label {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 500;
}

/* 响应式 */
@media (max-width: 768px) {
  .about__wrapper {
    flex-direction: column;
    gap: 36px;
  }

  .about__right {
    flex: none;
    width: 100%;
  }
}
</style>
