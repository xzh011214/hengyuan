import { createApp } from 'vue'
// Element Plus 默认样式（必须放在 variables.css 之前）
import 'element-plus/dist/index.css'
import './styles/variables.css'
import './styles/global.css'

import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import '@fortawesome/fontawesome-free/css/all.css'

import App from './App.vue'
import router from './router'
import scrollReveal from '@/directives/scrollReveal.js'

const app = createApp(App)

// 全局注册 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 注册滚动揭示指令
app.directive('reveal', scrollReveal)

import { loadFromApi } from '@/stores/data.js'

app.use(router)
app.use(ElementPlus, { size: 'default' })
app.mount('#app')

// 启动时从 API 加载数据（失败则使用 mock）
loadFromApi()
