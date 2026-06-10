<!-- ========== 回到顶部浮动按钮 ========== -->
<template>
  <transition name="back-to-top">
    <button v-show="visible" class="back-to-top" @click="scrollTop" title="回到顶部">
      <i class="fa-solid fa-chevron-up"></i>
    </button>
  </transition>
</template>

<script>
export default {
  name: 'BackToTop',
  data() {
    return { visible: false }
  },
  methods: {
    handleScroll() {
      this.visible = window.scrollY > 500
    },
    scrollTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  }
}
</script>

<style scoped>
.back-to-top {
  position: fixed; bottom: 36px; right: 36px; z-index: 999;
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--brand-primary); color: #fff; border: none;
  font-size: 1.1rem; cursor: pointer;
  box-shadow: 0 6px 20px rgba(44,122,77,.35);
  display: flex; align-items: center; justify-content: center;
  transition: transform .3s ease, box-shadow .3s ease;
}
.back-to-top:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 28px rgba(44,122,77,.45);
  background: var(--brand-primary-dark);
}
.back-to-top-enter-active,
.back-to-top-leave-active {
  transition: opacity .3s ease, transform .3s ease;
}
.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
