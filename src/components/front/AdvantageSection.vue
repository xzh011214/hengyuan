<!-- ========== 核心优势区域 ========== -->
<template>
  <section id="advantages" class="advantages section-padding">
    <div class="container">
      <h2 class="section-title">核心优势</h2>
      <p class="section-subtitle">四大核心优势，铸就行业领先品牌</p>

      <div class="advantages__grid">
        <div
          v-for="item in advantages"
          :key="item.title"
          class="advantage-card card-hover"
        >
          <div class="advantage-card__icon-wrap">
            <i :class="item.icon"></i>
          </div>
          <h3 class="advantage-card__title">{{ item.title }}</h3>
          <p class="advantage-card__desc">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AdvantageSection',
  data() {
    return {
      advantages: [
        {
          icon: 'fa-solid fa-certificate',
          title: '国际质量认证',
          desc: '通过ISO9001质量管理体系认证、ISO14001环境管理体系认证，产品符合国家及国际标准，质量可靠有保障。'
        },
        {
          icon: 'fa-solid fa-truck-fast',
          title: '智慧供应链',
          desc: '5大生产基地辐射全国，智能仓储物流体系，48小时快速配送，确保工程进度不延误。'
        },
        {
          icon: 'fa-solid fa-flask',
          title: '研发创新力',
          desc: '拥有20多项技术专利，省级研发中心，持续投入新材料研发，为客户提供前沿建材解决方案。'
        },
        {
          icon: 'fa-solid fa-headset',
          title: '全程无忧服务',
          desc: '售前咨询、方案定制、物流配送、技术指导一站式服务，7x24小时响应，终身技术支持。'
        }
      ]
    }
  }
}
</script>

<style scoped>
.advantages {
  background: var(--accent-light-gray);
}

.advantages__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.advantage-card {
  background: #fff;
  border-radius: var(--card-radius);
  padding: 36px 24px;
  box-shadow: var(--card-shadow);
  text-align: center;
}

.advantage-card__icon-wrap {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.advantage-card__icon-wrap i {
  font-size: 1.8rem;
  color: #fff;
}

.advantage-card__title {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.advantage-card__desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.7;
}

/* 响应式 */
@media (max-width: 1024px) {
  .advantages__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .advantages__grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin: 0 auto;
  }
}
</style>
