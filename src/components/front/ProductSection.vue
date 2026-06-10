<!-- ========== 产品中心展示区 ========== -->
<template>
  <section id="products" class="products section-padding">
    <div class="container">
      <h2 class="section-title">产品中心</h2>
      <p class="section-subtitle">六大核心产品系列，满足各类建筑工程需求</p>

      <div class="products__grid">
        <div
          v-for="product in activeProducts"
          :key="product.id"
          class="product-card card-hover"
        >
          <div class="product-card__icon-wrap">
            <i :class="product.icon" class="product-card__icon"></i>
          </div>
          <h3 class="product-card__name">{{ product.name }}</h3>
          <p class="product-card__desc">{{ product.description }}</p>
          <span class="product-card__tag">已上架</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { store } from '@/stores/data.js'

export default {
  name: 'ProductSection',
  computed: {
    activeProducts() {
      return store.products.filter((p) => p.status)
    }
  }
}
</script>

<style scoped>
.products {
  background: var(--bg-white);
}

.products__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
}

.product-card {
  background: #fff;
  border-radius: var(--card-radius);
  padding: 28px 20px;
  box-shadow: var(--card-shadow);
  text-align: center;
}

.product-card__icon-wrap {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: var(--accent-light-green);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.product-card__icon {
  font-size: 1.6rem;
  color: var(--brand-primary);
}

.product-card__name {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.product-card__desc {
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__tag {
  display: inline-block;
  padding: 3px 14px;
  font-size: 0.75rem;
  color: var(--brand-primary);
  background: var(--accent-light-green);
  border-radius: 50px;
  font-weight: 500;
}

/* 响应式 */
@media (max-width: 1024px) {
  .products__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .products__grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    margin: 0 auto;
  }
}
</style>
