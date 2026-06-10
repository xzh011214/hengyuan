<!-- ========== 恒源建材 首页（沉浸式·高端风格） ========== -->
<template>
  <LoadingScreen v-if="loading" @done="onLoadDone" />
  <div class="home-page" v-show="!loading">
    <Navbar />

    <!-- ===== 1. 全屏轮播 Hero ===== -->
    <section class="hero-carousel">
      <el-carousel
        ref="heroCarousel"
        :interval="6000"
        :autoplay="true"
        arrow="hover"
        height="100vh"
        trigger="click"
        :pause-on-hover="false"
      >
        <el-carousel-item v-for="(banner, idx) in activeBanners" :key="banner.id">
          <div class="hero-slide">
            <div class="hero-slide__bg" :style="{ backgroundImage: `url(${banner.image})` }"></div>
            <div class="hero-slide__overlay" :style="{ background: `linear-gradient(160deg, ${banner.gradientFrom}cc 0%, rgba(0,0,0,.35) 100%)` }"></div>
            <div class="hero-slide__content" :class="{ 'hero-slide__content--active': true }">
              <div class="hero-slide__badge">
                <i :class="banner.icon"></i> {{ idx === 0 ? '中国绿色建材领先品牌' : '恒源建材' }}
              </div>
              <h1 class="hero-slide__title">{{ banner.title }}</h1>
              <p class="hero-slide__sub">{{ banner.subtitle }}</p>
              <div class="hero-slide__actions">
                <router-link to="/products" class="hero-btn hero-btn--fill">
                  探索产品 <i class="fa-solid fa-arrow-right"></i>
                </router-link>
                <router-link to="/contact" class="hero-btn hero-btn--ghost">
                  立即咨询
                </router-link>
              </div>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
      <!-- 轮播指示器已由 el-carousel 提供 -->
      <div class="hero-full__scroll-hint">
        <span>向下探索</span>
        <i class="fa-solid fa-chevron-down"></i>
      </div>
    </section>

    <!-- ===== 2. 数字实力（暗色底） ===== -->
    <section class="stats-band bg-gradient-flow">
      <div class="container">
        <div class="stats-band__grid">
          <div class="stats-band__item" v-for="s in statBand" :key="s.label" v-reveal>
            <span class="stats-band__num">{{ s.value }}</span>
            <span class="stats-band__label">{{ s.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 3. 产品分类卡片（亮底） ===== -->
    <section class="categories-show section-padding">
      <div class="container">
        <div class="section-header" v-reveal>
          <span class="section-tag">Product Categories</span>
          <h2>全品类建材解决方案</h2>
          <p>十二大品类 · 数百款产品 · 一站式配齐</p>
        </div>
        <div class="categories-show__grid">
          <router-link v-for="(cat, i) in store.categories.slice(0, 8)" :key="cat.id"
            :to="'/products?categoryId=' + cat.id" class="cat-tile card-hover" v-reveal="i * 80">
            <div class="cat-tile__icon"><i :class="cat.icon"></i></div>
            <span class="cat-tile__name">{{ cat.name }}</span>
            <span class="cat-tile__count">{{ getCatCount(cat.id) }} 款产品</span>
          </router-link>
        </div>
        <div class="section-more" v-reveal>
          <router-link to="/products" class="more-link">
            浏览全部品类 <i class="fa-solid fa-arrow-right"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ===== 4. 产品大图展示（全宽图+文字叠加） ===== -->
    <section class="showcase">
      <div class="showcase__item" v-for="(item, i) in showcaseItems" :key="i">
        <div class="showcase__bg img-hover-zoom">
          <img :src="item.image" :alt="item.title" loading="lazy" />
        </div>
        <div class="showcase__overlay" :style="{ background: item.overlay }"></div>
        <div class="showcase__text" v-reveal>
          <span class="showcase__tag">{{ item.tag }}</span>
          <h2>{{ item.title }}</h2>
          <p>{{ item.desc }}</p>
          <router-link to="/products" class="showcase__link">
            {{ item.linkText }} <i class="fa-solid fa-arrow-right"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ===== 5. 核心优势（亮底·图标卡片） ===== -->
    <section class="advantages-prime section-padding">
      <div class="container">
        <div class="section-header" v-reveal>
          <span class="section-tag">Why HengYuan</span>
          <h2>六大核心竞争力</h2>
          <p>以品质和创新赢得每一位客户的信赖</p>
        </div>
        <div class="advantages-prime__grid">
          <div v-for="(a, i) in advantages" :key="a.title" class="adv-prime-card card-hover" v-reveal="i * 120">
            <div class="adv-prime-card__icon"><i :class="a.icon"></i></div>
            <h3>{{ a.title }}</h3>
            <p>{{ a.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 6. 新闻动态（灰底·横向卡片） ===== -->
    <section class="news-prime section-padding">
      <div class="container">
        <div class="section-header" v-reveal>
          <span class="section-tag">News & Updates</span>
          <h2>新闻动态</h2>
        </div>
        <div class="news-prime__grid">
          <div v-for="(n, i) in activeNews" :key="n.id" class="news-prime-card card-hover" v-reveal="i * 150">
            <div class="news-prime-card__date">{{ formatDate(n.date) }}</div>
            <h3>{{ n.title }}</h3>
            <p>{{ n.summary }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== 7. CTA 全宽横幅 ===== -->
    <section class="cta-full parallax-bg" :style="{ backgroundImage: `url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1400&h=600&fit=crop)` }">
      <div class="cta-full__overlay"></div>
      <div class="cta-full__content" v-reveal>
        <h2>准备好为您的项目选择最合适的建材了吗？</h2>
        <p>我们的专业团队随时准备为您提供免费咨询和定制方案</p>
        <div class="cta-full__actions">
          <router-link to="/contact" class="hero-btn hero-btn--fill hero-btn--lg">
            <i class="fa-solid fa-paper-plane"></i> 立即咨询
          </router-link>
          <a href="tel:13923630499" class="hero-btn hero-btn--ghost hero-btn--lg">
            <i class="fa-solid fa-phone"></i> 13923630499
          </a>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import { store } from '@/stores/data.js'
import Navbar from '@/components/front/Navbar.vue'
import Footer from '@/components/front/Footer.vue'
import LoadingScreen from '@/components/front/LoadingScreen.vue'

export default {
  name: 'HomePage',
  components: { Navbar, Footer, LoadingScreen },
  data() {
    return {
      store,
      loading: true,
      advantages: [
        { icon: 'fa-solid fa-certificate', title: '国际质量认证', desc: 'ISO 9001 / ISO 14001 / ISO 50001 三大体系认证，中国绿色建材三星标识。' },
        { icon: 'fa-solid fa-truck-fast', title: '智慧供应链', desc: '5大生产基地 + 智能仓储 + 48小时配送覆盖全国36城。' },
        { icon: 'fa-solid fa-flask', title: '研发创新', desc: '20+技术专利 · 省级研发中心 · 产学研深度合作。' },
        { icon: 'fa-solid fa-headset', title: '全程服务', desc: '售前咨询→方案定制→物流配送→技术指导，7×24响应。' },
        { icon: 'fa-solid fa-leaf', title: '绿色环保', desc: '年碳减排12万吨，多款产品获国家绿色建材认证。' },
        { icon: 'fa-solid fa-coins', title: '厂家直供', desc: '源头工厂直供，去中间化，品质不变价格更优。' }
      ],
      showcaseItems: [
        {
          image: 'https://q4.itc.cn/images01/20240905/4c0e38692941457cbcca916c47f7c23c.jpeg',
          overlay: 'linear-gradient(135deg, rgba(44,122,77,.85) 0%, rgba(0,0,0,.3) 100%)',
          tag: '工程案例', title: '商业综合体建材方案',
          desc: '为大型商业项目提供从结构到装饰的全品类建材供应，一站式采购降本增效。',
          linkText: '查看工程产品'
        },
        {
          image: 'https://5b0988e595225.cdn.sohucs.com/images/20181222/681613421a4b41c6a007d03076e04cac.jpeg',
          overlay: 'linear-gradient(135deg, rgba(26,58,92,.85) 0%, rgba(0,0,0,.3) 100%)',
          tag: '海绵城市', title: '生态透水铺装系统',
          desc: '透水砖+透水混凝土+雨水收集模块，助力海绵城市建设，缓解城市内涝。',
          linkText: '了解透水产品'
        },
        {
          image: 'https://img2.baidu.com/it/u=50931019,986553898&fm=253&fmt=auto&app=138&f=JPEG?w=650&h=406',
          overlay: 'linear-gradient(135deg, rgba(44,122,77,.85) 0%, rgba(0,0,0,.3) 100%)',
          tag: '绿色节能', title: '建筑保温隔热系统',
          desc: 'XPS挤塑板+岩棉板+保温涂料，打造A级防火节能建筑外围护体系。',
          linkText: '查看保温产品'
        }
      ]
    }
  },
  computed: {
    activeBanners() { return store.banners.filter(b => b.status) },
    activeNews() { return store.news.filter(n => n.status).slice(0, 3) },
    statBand() {
      const s = store.enterpriseInfo.stats
      return [
        { value: s.projects.toLocaleString() + '+', label: '合作项目' },
        { value: s.patents + ' 项', label: '技术专利' },
        { value: s.factories + ' 个', label: '生产基地' },
        { value: s.clients.toLocaleString() + '+', label: '服务客户' },
        { value: (s.carbonReduction / 10000).toFixed(1) + ' 万吨', label: '年碳减排' },
        { value: s.coverageCities + ' 个', label: '覆盖城市' }
      ]
    }
  },
  methods: {
    onLoadDone() { this.loading = false },
    getCatCount(catId) { return store.products.filter(p => p.categoryId === catId && p.status).length },
    formatDate(d) { const parts = d.split('-'); return parts[1] + '月' + parts[2] + '日, ' + parts[0] }
  }
}
</script>

<style scoped>
/* ===== 1. Hero 全屏轮播 ===== */
.hero-carousel {
  position: relative;
}
.hero-carousel :deep(.el-carousel__container) { height: 100vh !important; }
.hero-carousel :deep(.el-carousel__arrow) {
  width: 52px; height: 52px; border-radius: 50%;
  background: rgba(255,255,255,.15); backdrop-filter: blur(8px);
  color: #fff; font-size: 1.2rem; border: 1px solid rgba(255,255,255,.2);
  transition: all .35s ease;
}
.hero-carousel :deep(.el-carousel__arrow:hover) {
  background: rgba(255,255,255,.28); border-color: rgba(255,255,255,.4);
}
.hero-carousel :deep(.el-carousel__indicators) { bottom: 80px; }
.hero-carousel :deep(.el-carousel__indicator) { padding: 6px 5px; }
.hero-carousel :deep(.el-carousel__indicator .el-carousel__button) {
  width: 10px; height: 10px; border-radius: 50%; opacity: .4;
  background: #fff; border: none; transition: all .35s ease;
}
.hero-carousel :deep(.el-carousel__indicator.is-active .el-carousel__button) {
  opacity: 1; width: 28px; border-radius: 6px; background: #fff;
}

.hero-slide {
  position: relative; height: 100%; display: flex; align-items: center;
  justify-content: center; text-align: center; overflow: hidden;
}
.hero-slide__bg {
  position: absolute; inset: 0; background-size: cover; background-position: center;
  transform: scale(1); animation: slowZoom 20s ease-out forwards;
}
.hero-slide__overlay { position: absolute; inset: 0; }
.hero-slide__content {
  position: relative; z-index: 1; max-width: 800px; padding: 0 24px;
}
.hero-slide__badge {
  display: inline-flex; align-items: center; gap: 8px; margin-bottom: 28px;
  padding: 8px 22px; background: rgba(255,255,255,.18); backdrop-filter: blur(12px);
  color: #fff; border-radius: 50px; font-size: .88rem; font-weight: 500;
  animation: fadeInDown .7s ease-out;
}
.hero-slide__title {
  font-size: clamp(2.4rem, 6vw, 4.5rem); font-weight: 800; color: #fff;
  line-height: 1.15; letter-spacing: -1px; margin-bottom: 16px;
  animation: fadeInUp .7s ease-out .15s both;
}
.hero-slide__sub {
  font-size: 1.1rem; color: rgba(255,255,255,.85); max-width: 600px;
  margin: 0 auto 44px; line-height: 1.8; letter-spacing: 2px;
  animation: fadeInUp .7s ease-out .3s both;
}
.hero-slide__actions {
  display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
  animation: fadeInUp .7s ease-out .45s both;
}

.hero-btn {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 16px 36px; font-size: 1rem; font-weight: 600;
  border-radius: 50px; transition: all .35s ease; letter-spacing: 1px;
}
.hero-btn--lg { padding: 18px 42px; font-size: 1.05rem; }
.hero-btn--fill {
  background: var(--brand-primary); color: #fff; border: none;
  box-shadow: 0 8px 30px rgba(44,122,77,.4);
}
.hero-btn--fill:hover { background: var(--brand-primary-dark); transform: translateY(-3px); box-shadow: 0 14px 40px rgba(44,122,77,.5); }
.hero-btn--ghost {
  background: transparent; color: #fff; border: 2px solid rgba(255,255,255,.6);
}
.hero-btn--ghost:hover { background: rgba(255,255,255,.12); border-color: #fff; transform: translateY(-3px); }

.hero-full__scroll-hint {
  position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%); z-index: 10;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  color: rgba(255,255,255,.7); font-size: .8rem; letter-spacing: 2px;
  animation: float 3s ease-in-out infinite;
}
.hero-full__scroll-hint i { font-size: .9rem; }

/* ===== 2. 数字实力 ===== */
.stats-band { padding: 50px 0; }
.stats-band__grid { display: flex; justify-content: center; gap: 0; }
.stats-band__item {
  flex: 1; max-width: 180px; text-align: center; color: #fff;
  padding: 0 20px; border-right: 1px solid rgba(255,255,255,.15);
}
.stats-band__item:last-child { border-right: none; }
.stats-band__num { display: block; font-size: 2.2rem; font-weight: 800; letter-spacing: -1px; }
.stats-band__label { font-size: .82rem; opacity: .8; font-weight: 500; letter-spacing: 1px; margin-top: 4px; display: block; }

/* ===== 3. 分类卡片 ===== */
.categories-show { background: #fff; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-tag {
  display: inline-block; font-size: .78rem; font-weight: 600; letter-spacing: 3px;
  color: var(--brand-primary); text-transform: uppercase; margin-bottom: 12px;
}
.section-header h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
.section-header p { font-size: 1rem; color: var(--text-muted); }
.categories-show__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.cat-tile {
  background: var(--accent-light-gray); border-radius: var(--card-radius);
  padding: 32px 20px; text-align: center; display: flex; flex-direction: column;
  align-items: center; gap: 10px; transition: all .35s ease;
}
.cat-tile:hover { background: var(--brand-primary); transform: translateY(-6px); }
.cat-tile:hover .cat-tile__icon { background: rgba(255,255,255,.2); }
.cat-tile:hover .cat-tile__icon i { color: #fff; }
.cat-tile:hover .cat-tile__name { color: #fff; }
.cat-tile:hover .cat-tile__count { color: rgba(255,255,255,.7); }
.cat-tile__icon {
  width: 56px; height: 56px; border-radius: 14px; background: var(--accent-light-green);
  display: flex; align-items: center; justify-content: center; transition: background .3s;
}
.cat-tile__icon i { font-size: 1.4rem; color: var(--brand-primary); transition: color .3s; }
.cat-tile__name { font-size: .95rem; font-weight: 600; color: var(--text-primary); transition: color .3s; }
.cat-tile__count { font-size: .78rem; color: var(--text-muted); transition: color .3s; }

.section-more { text-align: center; margin-top: 36px; }
.more-link {
  display: inline-flex; align-items: center; gap: 8px; font-size: 1rem; font-weight: 600;
  color: var(--brand-primary); padding: 12px 28px; border-radius: 50px;
  border: 2px solid var(--brand-primary); transition: all .3s ease;
}
.more-link:hover { background: var(--brand-primary); color: #fff; }

/* ===== 4. 展示大图 ===== */
.showcase { display: flex; flex-direction: column; }
.showcase__item {
  position: relative; height: 420px; overflow: hidden;
  display: flex; align-items: center;
}
.showcase__bg { position: absolute; inset: 0; }
.showcase__bg img { width: 100%; height: 100%; object-fit: cover; }
.showcase__overlay { position: absolute; inset: 0; }
.showcase__text {
  position: relative; z-index: 1; max-width: 500px; padding: 60px; color: #fff;
}
.showcase__item:nth-child(odd) .showcase__text { margin-left: 8%; }
.showcase__item:nth-child(even) .showcase__text { margin-left: auto; margin-right: 8%; text-align: right; }
.showcase__tag {
  display: inline-block; font-size: .78rem; font-weight: 600; letter-spacing: 3px;
  padding: 4px 14px; border: 1px solid rgba(255,255,255,.4); border-radius: 50px;
  margin-bottom: 16px; text-transform: uppercase;
}
.showcase__text h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 700; margin-bottom: 12px; }
.showcase__text p { font-size: .98rem; opacity: .9; line-height: 1.7; margin-bottom: 20px; }
.showcase__link {
  display: inline-flex; align-items: center; gap: 8px; font-weight: 600;
  color: #fff; font-size: .95rem; padding-bottom: 4px;
  border-bottom: 2px solid rgba(255,255,255,.5); transition: border-color .3s;
}
.showcase__link:hover { border-color: #fff; }

/* ===== 5. 核心优势 ===== */
.advantages-prime { background: #fff; }
.advantages-prime__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.adv-prime-card {
  background: #fff; border-radius: var(--card-radius); padding: 40px 28px;
  box-shadow: 0 2px 20px rgba(0,0,0,.06); text-align: center;
  border: 1px solid transparent; transition: all .35s ease;
}
.adv-prime-card:hover { border-color: var(--brand-primary-light); box-shadow: 0 12px 36px rgba(44,122,77,.12); transform: translateY(-6px); }
.adv-prime-card__icon {
  width: 72px; height: 72px; border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;
}
.adv-prime-card__icon i { font-size: 1.8rem; color: #fff; }
.adv-prime-card h3 { font-size: 1.15rem; font-weight: 600; color: var(--text-primary); margin-bottom: 12px; }
.adv-prime-card p { font-size: .9rem; color: var(--text-muted); line-height: 1.7; }

/* ===== 6. 新闻 ===== */
.news-prime { background: var(--accent-light-gray); }
.news-prime__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.news-prime-card {
  background: #fff; border-radius: var(--card-radius); padding: 32px 28px;
  box-shadow: 0 2px 12px rgba(0,0,0,.04); transition: all .35s ease;
}
.news-prime-card:hover { transform: translateY(-4px); box-shadow: 0 8px 28px rgba(0,0,0,.1); }
.news-prime-card__date {
  font-size: .8rem; font-weight: 600; color: var(--brand-primary);
  letter-spacing: 1px; margin-bottom: 14px; display: block;
}
.news-prime-card h3 { font-size: 1.05rem; font-weight: 600; color: var(--text-primary); margin-bottom: 12px; line-height: 1.4; }
.news-prime-card p { font-size: .88rem; color: var(--text-muted); line-height: 1.7; }

/* ===== 7. CTA 全宽 ===== */
.cta-full {
  position: relative; padding: 100px 24px; text-align: center; color: #fff;
  background-size: cover; background-position: center;
}
.cta-full__overlay {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(31,90,54,.88) 0%, rgba(0,0,0,.5) 100%);
}
.cta-full__content { position: relative; z-index: 1; max-width: 700px; margin: 0 auto; }
.cta-full__content h2 { font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 700; margin-bottom: 16px; }
.cta-full__content p { font-size: 1.05rem; opacity: .9; margin-bottom: 36px; }
.cta-full__actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

@media (max-width: 1024px) {
  .categories-show__grid { grid-template-columns: repeat(3, 1fr); }
  .advantages-prime__grid { grid-template-columns: repeat(2, 1fr); }
  .news-prime__grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
  .showcase__item { height: 340px; }
  .showcase__text { max-width: 400px; padding: 40px; }
}
@media (max-width: 768px) {
  .hero-slide__title { font-size: 1.8rem; }
  .hero-slide__sub { font-size: .9rem; letter-spacing: 1px; }
  .hero-carousel :deep(.el-carousel__arrow) { width: 40px; height: 40px; font-size: 1rem; }
  .stats-band__grid { flex-wrap: wrap; gap: 16px; }
  .stats-band__item { flex: 0 0 33%; border-right: none; max-width: none; }
  .stats-band__num { font-size: 1.5rem; }
  .categories-show__grid { grid-template-columns: repeat(2, 1fr); }
  .advantages-prime__grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
  .showcase__item { height: 300px; }
  .showcase__text { max-width: 100%; padding: 30px; margin-left: 0 !important; margin-right: 0 !important; text-align: center !important; }
}
</style>
