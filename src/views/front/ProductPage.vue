<template>
  <div class="product-page">
    <Navbar />

    <PageBanner title="产品中心" subtitle="十二大品类，数百款建材产品一站式采购" icon="fa-solid fa-cubes"
      gradient-from="#1f5a36" gradient-to="#2c7a4d" />

    <!-- 分类筛选 + 产品网格 -->
    <section class="products section-padding">
      <div class="container">
        <div class="products__header" v-reveal>
          <h2 class="section-title">全系列产品</h2>
          <p class="section-subtitle">从基础建材到新型环保材料，一站式采购方案</p>
        </div>

        <div class="products__layout">
          <!-- 左侧分类栏 -->
          <aside class="products__sidebar" v-reveal>
            <h4 class="sidebar-title"><i class="fa-solid fa-layer-group"></i> 产品分类</h4>
            <ul class="category-list">
              <li
                class="category-item"
                :class="{ 'category-item--active': activeCategory === null }"
                @click="activeCategory = null"
              >
                <span class="category-name">全部产品</span>
                <el-tag size="small" round class="category-count">{{ activeProducts.length }}</el-tag>
              </li>
              <li
                v-for="cat in store.categories"
                :key="cat.id"
                class="category-item"
                :class="{ 'category-item--active': activeCategory === cat.id }"
                @click="activeCategory = cat.id"
              >
                <span class="category-name"><i :class="cat.icon"></i> {{ cat.name }}</span>
                <el-tag size="small" round class="category-count">{{ getCatCount(cat.id) }}</el-tag>
              </li>
            </ul>
          </aside>

          <!-- 右侧产品区 -->
          <div class="products__main">
            <!-- 工具栏：新增刷新控件 -->
            <div class="products__toolbar" v-reveal="200">
              <el-radio-group v-model="statusFilter" size="small">
                <el-radio-button label="all">全部状态</el-radio-button>
                <el-radio-button label="active">已上架</el-radio-button>
              </el-radio-group>

              <div class="toolbar-right">
                <span class="products__total">共 {{ filteredProducts.length }} 款产品</span>
                <!-- 刷新区域 -->
                <div class="refresh-control">
                  <el-button
                    :icon="Refresh"
                    :loading="refreshing"
                    size="small"
                    text
                    @click="manualRefresh"
                  >
                    刷新
                  </el-button>
                  <div class="countdown-tip" v-if="refreshCountdown > 0">
                    <i class="fa-regular fa-clock"></i>
                    {{ refreshCountdown }}s自动刷新
                  </div>
                </div>
              </div>
            </div>

            <div class="products__grid">
              <div v-for="(p, i) in filteredProducts" :key="p.id"
                class="product-card card-hover" v-reveal="i * 80">
                <div class="product-card__img" v-if="p.image">
                  <!-- 拼接后端域名 -->
                  <img :src="imgBase + p.image" :alt="p.name" loading="lazy" />
                  <div class="product-card__img-overlay">
                    <el-button type="primary" round @click="openDetail(p)">查看详情</el-button>
                  </div>
                </div>
                <div class="product-card__icon-wrap" v-else>
                  <i :class="p.icon"></i>
                </div>
                <div class="product-card__body">
                  <h3>{{ p.name }}</h3>
                  <p>{{ p.description }}</p>
                  <div class="product-card__tags">
                    <el-tag type="success" effect="light" round size="small" v-if="p.status">已上架</el-tag>
                    <el-tag type="info" effect="light" round size="small" v-else>已下架</el-tag>
                    <el-tag effect="plain" round size="small" class="cat-tag" v-if="getCatName(p.categoryId)">
                      {{ getCatName(p.categoryId) }}
                    </el-tag>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="filteredProducts.length === 0" class="empty-state">
              <i class="fa-solid fa-box-open"></i><p>该分类暂无产品</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 应用场景 -->
    <section class="scenarios section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>应用场景</h2>
        <p class="section-subtitle" v-reveal="200">产品广泛应用于各类建筑工程领域</p>
        <div class="scenarios__grid">
          <div v-for="(s, i) in scenarios" :key="s.title" class="scenario-card" v-reveal="i * 150">
            <div class="scenario-card__icon"><i :class="s.icon"></i></div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>常见问题</h2>
        <p class="section-subtitle" v-reveal="200">关于产品的常见疑问解答</p>
        <el-collapse v-model="activeFaq" class="faq-collapse" v-reveal="300">
          <el-collapse-item v-for="(item, i) in faqs" :key="i" :title="item.q" :name="i">
            <p>{{ item.a }}</p>
          </el-collapse-item>
        </el-collapse>
      </div>
    </section>

    <!-- 产品详情抽屉 -->
    <el-drawer v-model="drawerVisible" :title="drawerTitle" size="520px" direction="rtl">
      <template v-if="currentProduct">
        <!-- 拼接后端域名 -->
        <div class="drawer-img" v-if="currentProduct.image">
          <img :src="imgBase + currentProduct.image" :alt="currentProduct.name" />
        </div>
        <div class="drawer-icon" v-else>
          <i :class="currentProduct.icon"></i>
        </div>
        <el-descriptions :column="1" border class="drawer-desc">
          <el-descriptions-item label="产品名称" label-class-name="desc-label">
            <strong>{{ currentProduct.name }}</strong>
          </el-descriptions-item>
          <el-descriptions-item label="产品状态">
            <el-tag :type="currentProduct.status ? 'success' : 'info'" size="small">
              {{ currentProduct.status ? '已上架' : '已下架' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="产品简介">{{ currentProduct.description }}</el-descriptions-item>
          <el-descriptions-item label="产品规格" v-if="currentProduct.specs">{{ currentProduct.specs }}</el-descriptions-item>
          <el-descriptions-item label="产品特点" v-if="currentProduct.features">{{ currentProduct.features }}</el-descriptions-item>
          <el-descriptions-item label="适用场景">住宅建筑、商业综合体、公共基础设施、工业厂房</el-descriptions-item>
          <el-descriptions-item label="质保期限">10年质量保证，终身技术支持</el-descriptions-item>
        </el-descriptions>
        <div class="drawer-cta">
          <el-button type="primary" size="large" round @click="$router.push('/contact')">
            <i class="fa-solid fa-paper-plane"></i> 在线询价
          </el-button>
        </div>
      </template>
    </el-drawer>

    <Footer />
  </div>
</template>
<script>

import { store } from '@/stores/data.js'
import Navbar from '@/components/front/Navbar.vue'
import Footer from '@/components/front/Footer.vue'
import PageBanner from '@/components/front/PageBanner.vue'
// 导入后端根地址
import { BACKEND_BASE } from '@/api/request'
// 导入ElementPlus刷新图标
import { Refresh } from '@element-plus/icons-vue'

export default {
  name: 'ProductPage',
  components: { Navbar, Footer, PageBanner,Refresh},
  data() {
    return {
      activeCategory: null,
      statusFilter: 'all',
      activeFaq: [],
      drawerVisible: false,
      currentProduct: null,
      store,
      // 图片基础路径
      imgBase: BACKEND_BASE,

      // 自动刷新相关
      refreshTimer: null,
      countdownTimer: null,
      refreshCountdown: 30,
      refreshing: false,

      scenarios: [
        { icon: 'fa-solid fa-building', title: '住宅建筑', desc: '为高层住宅、别墅小区等提供绿色环保建材，提升居住品质与节能效果。' },
        { icon: 'fa-solid fa-shop', title: '商业综合体', desc: '适用于购物中心、写字楼、酒店等大型商业项目，满足高标准的防火与安全要求。' },
        { icon: 'fa-solid fa-bridge', title: '公共基础设施', desc: '桥梁、道路、学校、医院等公共工程，提供高强度、耐久的优质建材。' },
        { icon: 'fa-solid fa-warehouse', title: '工业厂房', desc: '工业建筑专用材料，具有耐腐蚀、耐高温、抗压强度高等优异性能。' }
      ],
      faqs: [
        { q: '产品的质保期是多长时间？', a: '恒源建材所有产品均提供10年质量保证，并承诺终身技术支持。在使用过程中如遇到任何问题，可随时联系我们的技术服务团队。' },
        { q: '是否支持定制化生产？', a: '支持。我们拥有5大生产基地和省级研发中心，可根据客户的特殊需求进行产品定制，包括规格、性能、颜色等方面的个性化定制。' },
        { q: '配送范围和时效是怎样的？', a: '目前配送网络覆盖全国36个主要城市。标准订单48小时内发货，大宗订单根据具体需求协商配送方案。' },
        { q: '如何获取产品报价和样品？', a: '您可以通过"联系我们"页面提交询价需求，或直接拨打客服电话。我们的销售工程师将在24小时内与您联系，提供详细报价并寄送样品。' }
      ]
    }
  },
  computed: {
    activeProducts() {
      return store.products.filter(p => p.status)
    },
    filteredProducts() {
  let list = store.products
  if (this.activeCategory !== null) {
    // 将 catId 改为 this.activeCategory
    list = list.filter(p => p.categoryId === this.activeCategory)
  }
  if (this.statusFilter === 'active') {
    list = list.filter(p => p.status)
  }
  return list
},
    drawerTitle() {
      return this.currentProduct ? '产品详情 - ' + this.currentProduct.name : '产品详情'
    }
  },
  mounted() {
    const catId = this.$route.query.categoryId
    if (catId) this.activeCategory = Number(catId)
    // 页面挂载启动自动刷新
    this.startAutoRefresh()
  },
  beforeUnmount() {
    // 销毁定时器，防止内存泄漏
    this.stopAutoRefresh()
  },
  methods: {
    getCatCount(catId) {
      return store.products.filter(p => p.categoryId === catId && p.status).length
    },
    getCatName(catId) {
      const cat = store.categories.find(c => c.id === catId)
      return cat ? cat.name : ''
    },
    openDetail(product) {
      this.currentProduct = product
      this.drawerVisible = true
    },

    // 手动刷新
    manualRefresh() {
      this.refreshing = true
      // 重置倒计时
      this.refreshCountdown = 30
      // 模拟重新拉取数据（如果有接口请求替换此处）
      setTimeout(() => {
        this.refreshing = false
        this.$message.success('产品列表已刷新')
      }, 600)
    },
    // 开启自动刷新
    startAutoRefresh() {
      // 30秒执行一次刷新
      this.refreshTimer = setInterval(() => {
        this.manualRefresh()
      }, 30000)
      // 每秒倒计时减1
      this.countdownTimer = setInterval(() => {
        if (this.refreshCountdown > 0) {
          this.refreshCountdown--
        } else {
          this.refreshCountdown = 30
        }
      }, 1000)
    },
    // 停止自动刷新
    stopAutoRefresh() {
      if (this.refreshTimer) clearInterval(this.refreshTimer)
      if (this.countdownTimer) clearInterval(this.countdownTimer)
    }
  }
}
</script>
<style scoped>
/* 分类布局 */
.products__layout { display: flex; gap: 30px; align-items: flex-start; }
.products__sidebar { flex: 0 0 220px; position: sticky; top: 110px; }
.sidebar-title { font-size: 1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 16px; }
.sidebar-title i { color: var(--brand-primary); margin-right: 8px; }
.category-list { display: flex; flex-direction: column; gap: 2px; }
.category-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: 11px 14px; border-radius: 10px; cursor: pointer;
  font-size: .9rem; color: var(--text-secondary); transition: all .2s ease;
}
.category-item:hover { background: var(--accent-light-green); color: var(--brand-primary); }
.category-item--active { background: var(--brand-primary); color: #fff; }
.category-item--active:hover { background: var(--brand-primary); color: #fff; }
.category-item--active .category-count { background: rgba(255,255,255,.2); border-color: rgba(255,255,255,.3); color: #fff; }
.category-name { display: flex; align-items: center; gap: 8px; }
.category-name i { font-size: .85rem; width: 18px; text-align: center; }
.category-count { font-size: .72rem; }

.products__main { flex: 1; min-width: 0; }
.products__toolbar {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid #eee;
  flex-wrap: wrap; gap: 12px;
}
/* 工具栏右侧容器 */
.toolbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.products__total { font-size: .88rem; color: var(--text-muted); }

/* 刷新控件样式 */
.refresh-control {
  display: flex;
  align-items: center;
  gap: 8px;
}
.countdown-tip {
  font-size: 0.78rem;
  color: var(--brand-primary);
  background: rgba(44, 122, 77, 0.08);
  padding: 3px 10px;
  border-radius: 14px;
  white-space: nowrap;
}
.countdown-tip i {
  margin-right: 4px;
}

/* 产品网格 */
.products__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.product-card {
  background: #fff; border-radius: var(--card-radius); overflow: hidden;
  box-shadow: var(--card-shadow); display: flex; flex-direction: column;
}
/* 修复图片显示不全核心代码 */
.product-card__img { 
  position: relative; 
  height: auto;
  aspect-ratio: 16 / 12; 
  overflow: hidden; 
  background: #f7f7f7; 
  display: flex;
  align-items: center;
  justify-content: center;
}
.product-card__img img { 
  width: 100%; 
  height: 100%; 
  object-fit: contain; 
  transition: transform .4s ease; 
}
.product-card:hover .product-card__img img { 
  transform: scale(1.04); 
}

.product-card__img-overlay {
  position: absolute; inset: 0; background: rgba(0,0,0,.4);
  display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity .3s ease;
}
.product-card:hover .product-card__img-overlay { opacity: 1; }
.product-card__icon-wrap {
  width: 64px; height: 64px; border-radius: 16px; background: var(--accent-light-green);
  display: flex; align-items: center; justify-content: center; margin: 32px auto 0;
}
.product-card__icon-wrap i { font-size: 1.6rem; color: var(--brand-primary); }
.product-card__body { padding: 20px; flex: 1; display: flex; flex-direction: column; }
.product-card__body h3 { font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; }
.product-card__body p {
  font-size: .85rem; color: var(--text-muted); line-height: 1.6; flex: 1; margin-bottom: 12px;
}
.product-card__tags { display: flex; gap: 8px; flex-wrap: wrap; }
.cat-tag { font-size: .7rem; }

/* 响应式 */
@media (max-width: 1024px) {
  .products__layout { flex-direction: column; }
  .products__sidebar { flex: none; width: 100%; position: static; }
  .category-list { flex-direction: row; flex-wrap: wrap; gap: 6px; }
  .category-item { padding: 8px 14px; font-size: .85rem; }
  .category-count { display: none; }
  .products__grid { grid-template-columns: repeat(2, 1fr); }
  .toolbar-right { gap: 8px; }
  .countdown-tip { display: none; }
}

.empty-state { text-align: center; padding: 60px 0; color: var(--text-muted); }
.empty-state i { font-size: 3rem; opacity: .4; margin-bottom: 16px; display: block; }

/* 应用场景 */
.scenarios { background: var(--accent-light-gray); }
.scenarios__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.scenario-card {
  background: #fff; border-radius: var(--card-radius); padding: 36px 24px;
  box-shadow: var(--card-shadow); text-align: center;
}
.scenario-card__icon {
  width: 72px; height: 72px; border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;
}
.scenario-card__icon i { font-size: 1.8rem; color: #fff; }
.scenario-card h3 { font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 12px; }
.scenario-card p { font-size: .88rem; color: var(--text-muted); line-height: 1.7; }

/* FAQ */
.faq { background: #fff; }
.faq-collapse { max-width: 800px; margin: 0 auto; }
.faq-collapse :deep(.el-collapse-item__header) { font-size: 1rem; font-weight: 500; }
.faq-collapse :deep(.el-collapse-item__content) { font-size: .93rem; color: var(--text-secondary); line-height: 1.8; }

/* 抽屉 */
.drawer-img { border-radius: 12px; overflow: hidden; margin-bottom: 24px; }
.drawer-img img { width: 100%; display: block; }
.drawer-icon {
  width: 80px; height: 80px; border-radius: 20px; background: var(--accent-light-green);
  display: flex; align-items: center; justify-content: center; margin: 0 auto 24px;
}
.drawer-icon i { font-size: 2.2rem; color: var(--brand-primary); }
.drawer-desc :deep(.desc-label) { font-weight: 600; }
.drawer-cta { margin-top: 24px; text-align: center; }
.drawer-cta button { padding: 14px 40px; }

@media (max-width: 1024px) {
  .products__grid { grid-template-columns: repeat(2, 1fr); }
  .scenarios__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .products__grid { grid-template-columns: 1fr; max-width: 100%; margin: 0 auto; }
  .scenarios__grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
  .toolbar-right { flex-wrap: wrap; justify-content: flex-end; }
}
</style> 