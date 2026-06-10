// ========== 滚动揭示指令 v-reveal ==========
// 用法: <div v-reveal>内容</div>
// 可选: v-reveal:delay="200"  延迟毫秒
//       v-reveal:once          只触发一次

const observerMap = new WeakMap()

function getObserver() {
  return new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target
          const delay = el.dataset.revealDelay || 0
          setTimeout(() => {
            el.classList.add('revealed')
          }, Number(delay))
          const once = el.dataset.revealOnce !== 'false'
          if (once) {
            const obs = observerMap.get(el)
            if (obs) {
              obs.unobserve(el)
              observerMap.delete(el)
            }
          }
        } else {
          const once = entry.target.dataset.revealOnce !== 'false'
          if (!once) {
            entry.target.classList.remove('revealed')
          }
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  )
}

let sharedObserver = null

export default {
  mounted(el, binding) {
    if (!sharedObserver) {
      sharedObserver = getObserver()
    }

    // 解析修饰符
    const modifiers = binding.modifiers || {}
    el.dataset.revealOnce = modifiers.once !== undefined ? 'true' : 'true'

    // 解析参数: v-reveal="200" 或 v-reveal:delay="200"
    if (binding.value) {
      el.dataset.revealDelay = String(binding.value)
    } else if (binding.arg === 'delay' && binding.value) {
      el.dataset.revealDelay = String(binding.value)
    }

    el.classList.add('reveal-hidden')
    sharedObserver.observe(el)
    observerMap.set(el, sharedObserver)
  },
  unmounted(el) {
    const obs = observerMap.get(el)
    if (obs) {
      obs.unobserve(el)
      observerMap.delete(el)
    }
  }
}
