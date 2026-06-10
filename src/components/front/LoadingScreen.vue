<!-- ========== 满屏彩弹爆炸加载动画 ========== -->
<template>
  <transition name="loader-fade">
    <div v-if="visible" class="loading-screen" :style="screenStyle">
      <!-- 底色变化层 -->
      <div class="bg-canvas" :style="canvasStyle"></div>

      <!-- 彩弹爆炸 -->
      <div
        v-for="splash in splashes"
        :key="splash.id"
        class="paint-splash"
        :style="splash.style"
      >
        <!-- 主爆炸圆 -->
        <div class="paint-splash__main" :style="{ background: splash.color, width: splash.size + 'px', height: splash.size + 'px' }"></div>
        <!-- 飞溅小点 -->
        <span
          v-for="d in 8"
          :key="d"
          class="paint-splash__dot"
          :style="dotStyle(splash, d)"
        ></span>
        <!-- 环形波纹 -->
        <div class="paint-splash__ring" :style="{ borderColor: splash.color }"></div>
      </div>

      <!-- 颜料滴落 -->
      <div
        v-for="drip in drips"
        :key="'d'+drip.id"
        class="paint-drip"
        :style="drip.style"
      ></div>

      <!-- 最后的 LOGO 浮现 -->
      <div class="loader-overlay" :class="{ 'loader-overlay--visible': progress >= 100 }">
        <div class="loader-final">
          <div class="loader-final__logo">
            <i :class="store.settings.loadingIcon || 'fa-solid fa-industry'"></i>
          </div>
          <h2>
            <span class="loader-final__cn">{{ store.settings.loadingTitle || '恒源建材' }}</span>
            <span class="loader-final__en">{{ store.settings.loadingSubtitle || 'HENGYUAN' }}</span>
          </h2>
          <p class="loader-final__tagline">{{ store.settings.loadingTagline || '绿色建材 · 品质筑家' }}</p>
        </div>
      </div>

      <!-- 底部进度 -->
      <div class="loader-bottom">
        <span class="loader-bottom__text">{{ loadingText }}</span>
        <div class="loader-bar-wrap">
          <div class="loader-bar" :style="{ width: progress + '%' }"></div>
        </div>
        <span class="loader-percent">{{ Math.floor(progress) }}%</span>
      </div>
    </div>
  </transition>
</template>

<script>
import { store } from '@/stores/data.js'

const COLORS = [
  '#2c7a4d', '#3d9a6a', '#67c23a', '#1f5a36',
  '#4a9e6e', '#80b891', '#a8d5ba', '#14522e',
  '#e6a23c', '#f56c6c', '#409eff', '#8b5cf6'
]

let uid = 0
function nextId() { return ++uid }

export default {
  name: 'LoadingScreen',
  emits: ['done'],
  data() {
    return {
      store,
      visible: true,
      progress: 0,
      splashes: [],
      drips: [],
      frameId: null,
      lastSplashProgress: -8
    }
  },
  computed: {
    screenStyle() {
      const c1 = store.settings.loadingBgColor2 || '#2c7a4d'
      const c2 = store.settings.loadingBgColor1 || '#0d2818'
      return { '--brand': c1, '--brand-dark': c2 }
    },
    canvasStyle() {
      const r = Math.min(1, (this.progress - 20) / 80)
      return {
        background: `radial-gradient(circle at 50% 50%, ${COLORS[0]}22 ${r * 40}%, ${COLORS[3]}11 ${r * 80}%, #f8f9fa 100%)`,
        opacity: Math.min(1, r * 1.2)
      }
    },
    loadingText() {
      if (this.progress < 20) return '色彩加载中...'
      if (this.progress < 45) return '颜料喷射中...'
      if (this.progress < 70) return '色彩融合中...'
      if (this.progress < 95) return '即将完成...'
      return '准备就绪'
    }
  },
  methods: {
    dotStyle(splash, i) {
      const angle = (i / 8) * 360
      const dist = splash.size * 1.4
      return {
        '--angle': angle + 'deg',
        '--dist': dist + 'px',
        background: splash.color
      }
    },

    spawnSplash() {
      const id = nextId()
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const size = 30 + Math.random() * 80
      const left = 5 + Math.random() * 90
      const top = 8 + Math.random() * 78
      const delay = 0
      const rotation = Math.random() * 40 - 20

      const splash = {
        id, color, size,
        style: {
          left: left + '%',
          top: top + '%',
          '--rotation': rotation + 'deg',
          animationDelay: delay + 's'
        }
      }
      this.splashes.push(splash)

      // 自动清理旧爆炸（保留最新的15个）
      if (this.splashes.length > 15) {
        this.splashes.splice(0, this.splashes.length - 15)
      }
    },

    spawnDrip() {
      const id = nextId()
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const left = 8 + Math.random() * 90
      const duration = 1.2 + Math.random() * 2
      const drip = {
        id,
        style: {
          left: left + '%',
          background: `linear-gradient(180deg, ${color} 0%, ${color}88 100%)`,
          animationDuration: duration + 's',
          width: (4 + Math.random() * 10) + 'px',
          height: (30 + Math.random() * 80) + 'px'
        }
      }
      this.drips.push(drip)
      setTimeout(() => {
        const idx = this.drips.findIndex(d => d.id === id)
        if (idx > -1) this.drips.splice(idx, 1)
      }, duration * 1000)
    },

    startLoading() {
      const duration = 2800
      let start = null

      const animate = (timestamp) => {
        if (!start) start = timestamp
        const elapsed = timestamp - start
        const progress = Math.min((elapsed / duration) * 100, 100)
        this.progress = Math.min(progress, 100)

        // 每7%进度生成一个彩弹爆炸
        if (this.progress < 92 && this.progress - this.lastSplashProgress >= 7) {
          this.spawnSplash()
          this.lastSplashProgress = this.progress
        }

        // 前80%进度随机生成滴落
        if (this.progress < 80 && Math.random() < 0.07) {
          this.spawnDrip()
        }

        if (progress < 100) {
          this.frameId = requestAnimationFrame(animate)
        } else {
          // 100%时来一波密集爆炸
          for (let i = 0; i < 5; i++) {
            setTimeout(() => this.spawnSplash(), i * 80)
          }
          this.onComplete()
        }
      }
      this.frameId = requestAnimationFrame(animate)
    },

    onComplete() {
      setTimeout(() => {
        this.visible = false
        setTimeout(() => this.$emit('done'), 500)
      }, 1000)
    }
  },
  mounted() {
    // 初始就来几发
    setTimeout(() => { this.spawnSplash(); this.lastSplashProgress = 0 }, 200)
    setTimeout(() => this.spawnSplash(), 500)
    this.$nextTick(() => this.startLoading())
  },
  beforeUnmount() {
    if (this.frameId) cancelAnimationFrame(this.frameId)
  }
}
</script>

<style scoped>
.loading-screen {
  position: fixed; inset: 0; z-index: 10000;
  overflow: hidden;
  background: #fafbfc;
}

/* 底色变化 */
.bg-canvas {
  position: absolute; inset: 0; transition: opacity 0.6s ease;
  pointer-events: none; z-index: 1;
}

/* ===== 彩弹爆炸 ===== */
.paint-splash {
  position: absolute; z-index: 3; pointer-events: none;
  transform: translate(-50%, -50%) scale(0) rotate(var(--rotation, 0deg));
  animation: splashBoom 0.7s cubic-bezier(0.18, 0.89, 0.32, 1.15) forwards;
}
.paint-splash__main {
  border-radius: 40% 60% 55% 45% / 45% 55% 45% 55%;
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  box-shadow: 0 4px 20px rgba(0,0,0,0.18), inset 0 -4px 8px rgba(0,0,0,0.12), inset 0 2px 6px rgba(255,255,255,0.3);
}

/* 飞溅小点 */
.paint-splash__dot {
  position: absolute; top: 50%; left: 50%;
  width: 6px; height: 6px; border-radius: 50%;
  animation: dotFly 0.8s cubic-bezier(0, 0.9, 0.3, 1) forwards;
}

@keyframes dotFly {
  0%   { transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0) scale(1); opacity: 1; }
  100% { transform: translate(-50%, -50%) rotate(var(--angle)) translateY(calc(var(--dist) * -1)) scale(0); opacity: 0; }
}

/* 环形波纹 */
.paint-splash__ring {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 0; height: 0; border-radius: 50%;
  border: 2px solid;
  animation: ringExpand 0.9s ease-out forwards;
}
@keyframes ringExpand {
  0%   { width: 0; height: 0; opacity: 0.8; }
  100% { width: 200px; height: 200px; opacity: 0; }
}

/* 爆炸主体动画 */
@keyframes splashBoom {
  0%   { transform: translate(-50%, -50%) scale(0) rotate(var(--rotation, 0deg)); opacity: 0; }
  40%  { transform: translate(-50%, -50%) scale(1.15) rotate(calc(var(--rotation, 0deg) * -1)); opacity: 1; }
  70%  { transform: translate(-50%, -50%) scale(0.95) rotate(0deg); }
  100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
}

/* ===== 颜料滴落 ===== */
.paint-drip {
  position: absolute; top: -100px; z-index: 2; pointer-events: none;
  border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%;
  animation: dripFall linear forwards;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
@keyframes dripFall {
  0%   { transform: translateY(0); opacity: 0.9; }
  85%  { opacity: 0.6; }
  100% { transform: translateY(100vh); opacity: 0; }
}

/* ===== LOGO 浮现 ===== */
.loader-overlay {
  position: absolute; inset: 0; z-index: 20;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,0.45);
  backdrop-filter: blur(6px);
  opacity: 0; transition: opacity 0.7s ease;
  pointer-events: none;
}
.loader-overlay--visible { opacity: 1; }

.loader-final { text-align: center; color: #fff; }
.loader-final__logo {
  width: 96px; height: 96px; border-radius: 50%;
  background: rgba(255,255,255,0.15); border: 2px solid rgba(255,255,255,0.25);
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 22px;
  animation: logoPop 0.8s cubic-bezier(0.18, 0.89, 0.32, 1.2) both;
}
.loader-final__logo i { font-size: 2.4rem; color: #fff; }
@keyframes logoPop {
  from { transform: scale(0); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.loader-final__cn {
  display: block; font-size: 1.9rem; font-weight: 700; letter-spacing: 6px;
  animation: textUp 0.7s ease-out 0.15s both;
}
.loader-final__en {
  display: block; font-size: 0.7rem; letter-spacing: 6px;
  color: rgba(255,255,255,0.65); margin: 6px 0 12px;
  animation: textUp 0.7s ease-out 0.3s both;
}
.loader-final__tagline {
  font-size: 0.92rem; letter-spacing: 5px; color: rgba(255,255,255,0.75);
  animation: textUp 0.7s ease-out 0.45s both;
}
@keyframes textUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ===== 底部进度 ===== */
.loader-bottom {
  position: absolute; bottom: 38px; left: 50%; transform: translateX(-50%);
  z-index: 20; text-align: center;
}
.loader-bottom__text {
  display: block; font-size: 0.82rem; color: #888; letter-spacing: 2px;
  margin-bottom: 10px; font-weight: 500;
}
.loader-bar-wrap {
  width: 200px; height: 3px; background: rgba(0,0,0,0.06);
  border-radius: 3px; margin: 0 auto 8px; overflow: hidden;
}
.loader-bar {
  height: 100%; background: var(--brand, #2c7a4d);
  border-radius: 3px; transition: width 0.12s linear;
}
.loader-percent {
  font-size: 0.72rem; color: #999; letter-spacing: 2px;
}

/* 整体淡出 */
.loader-fade-leave-active { transition: opacity 0.45s ease, transform 0.45s ease; }
.loader-fade-leave-to { opacity: 0; transform: scale(1.04); }
</style>
