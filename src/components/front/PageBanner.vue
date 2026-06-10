<template>
  <section class="page-banner" :style="bannerStyle">
    <div class="page-banner__overlay"></div>
    <div class="page-banner__content">
      <div class="page-banner__icon-wrap" v-if="icon">
        <i :class="icon"></i>
      </div>
      <h1 class="page-banner__title">{{ title }}</h1>
      <p class="page-banner__subtitle" v-if="subtitle">{{ subtitle }}</p>
    </div>
    <div class="page-banner__decor">
      <i class="fa-solid fa-cubes page-banner__decor-icon page-banner__decor--1"></i>
      <i class="fa-solid fa-hard-hat page-banner__decor-icon page-banner__decor--2"></i>
    </div>
  </section>
</template>

<script>
export default {
  name: 'PageBanner',
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    icon: { type: String, default: '' },
    gradientFrom: { type: String, default: '#1f5a36' },
    gradientTo: { type: String, default: '#2c7a4d' }
  },
  computed: {
    bannerStyle() {
      return {
        background: `linear-gradient(160deg, ${this.gradientFrom} 0%, ${this.gradientTo} 50%, ${this.gradientFrom} 100%)`
      }
    }
  }
}
</script>

<style scoped>
.page-banner {
  position: relative; padding: 110px 24px 70px; text-align: center; overflow: hidden;
}
.page-banner__overlay {
  position: absolute; inset: 0;
  background: radial-gradient(circle at 30% 40%, rgba(255,255,255,.08) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(255,255,255,.05) 0%, transparent 50%);
  pointer-events: none;
}
.page-banner__content { position: relative; z-index: 1; max-width: 700px; margin: 0 auto; }
.page-banner__icon-wrap {
  width: 72px; height: 72px; border-radius: 50%; background: rgba(255,255,255,.15);
  display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;
  animation: float 4s ease-in-out infinite;
}
.page-banner__icon-wrap i { font-size: 2rem; color: #fff; }
.page-banner__title {
  font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 800; color: #fff;
  letter-spacing: 2px; margin-bottom: 12px;
  animation: fadeInDown .7s ease-out;
}
.page-banner__subtitle {
  font-size: 1.05rem; color: rgba(255,255,255,.85); line-height: 1.8;
  animation: fadeInUp .7s ease-out .15s both;
}
/* 装饰 */
.page-banner__decor-icon { position: absolute; color: rgba(255,255,255,.06); pointer-events: none; }
.page-banner__decor--1 { top: 15%; left: 8%; font-size: 5rem; animation: floatSlow 6s ease-in-out infinite; }
.page-banner__decor--2 { bottom: 20%; right: 6%; font-size: 4rem; animation: floatSlow 5s ease-in-out infinite reverse; }
@media (max-width: 768px) { .page-banner__decor-icon { display: none; } }
</style>
