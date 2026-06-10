<!-- ========== 关于我们（增强版） ========== -->
<template>
  <div class="about-page">
    <Navbar />
    <!-- 顶部：左右分栏 -->
    <section class="about-hero">
      <div class="container">
        <div class="about-hero__grid">
          <div class="about-hero__left">
            <span class="section-tag">ABOUT US</span>
            <h1>关于恒源</h1>
            <p class="about-hero__mission">{{ store.enterpriseInfo.mission }}</p>
            <p class="about-hero__intro">{{ store.enterpriseInfo.intro.substring(0, 120) }}...</p>
          </div>
         <div class="about-hero__right">

  <div class="about-hero__quote">

    <span class="quote-icon quote-icon-left">❝</span>

    <div class="quote-content">

      <p class="quote-text">
        {{ store.enterpriseInfo.quote }}
      </p>

      <div class="quote-footer">

        <div class="quote-divider"></div>

        <div class="author-name">
          {{ store.enterpriseInfo.chairman.name }}
        </div>

        <div class="author-title">
          {{ store.enterpriseInfo.chairman.title }}
        </div>

      </div>

    </div>

    <span class="quote-icon quote-icon-right">❞</span>

  </div>

</div>
        </div>
      </div>
    </section>

    <!-- 企业简介 -->
    <section class="intro section-padding">
      <div class="container">
        <div class="intro__wrapper">
          <div class="intro__text" v-reveal>
            <h2>企业简介</h2>
            <p>{{ store.enterpriseInfo.intro }}</p>
            <router-link to="/contact" class="intro__btn">
              <i class="fa-solid fa-paper-plane"></i> 与我们取得联系
            </router-link>
          </div>
          <div class="intro__stats">
            <div class="intro-stat" v-for="s in introStats" :key="s.label" v-reveal="300">
              <i :class="s.icon"></i>
              <span class="intro-stat__num">{{ s.value }}</span>
              <span class="intro-stat__label">{{ s.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 发展历程 -->
    <section class="timeline-section section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>发展历程</h2>
        <p class="section-subtitle" v-reveal="200">从2005到2026，砥砺前行二十载</p>
        <el-timeline class="timeline" v-reveal="300">
          <el-timeline-item v-for="m in store.milestones" :key="m.year" :timestamp="m.year" placement="top" color="#2c7a4d" size="large">
            <el-card shadow="hover" class="timeline-card">
              <h3>{{ m.title }}</h3>
              <p>{{ m.desc }}</p>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </div>
    </section>

    <!-- 核心团队 -->
    <section class="team-section section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>核心团队</h2>
        <p class="section-subtitle" v-reveal="200">汇聚行业精英，引领企业发展</p>
        <div class="team__grid">
          <div v-for="(m, i) in activeTeamMembers" :key="m.id" class="team-card card-hover" v-reveal="i * 120">
            <div class="team-card__avatar"><i :class="m.icon"></i></div>
            <h3>{{ m.name }}</h3>
            <span class="team-card__title">{{ m.title }}</span>
            <p>{{ m.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 生产基地 -->
    <section class="factories section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>生产基地</h2>
        <p class="section-subtitle" v-reveal="200">五大生产基地，构建全国产能网络</p>
        <div class="factories__grid">
          <div v-for="(f, i) in factories" :key="f.name" class="factory-card card-hover" v-reveal="i * 150">
            <div class="factory-card__icon"><i class="fa-solid fa-industry"></i></div>
            <h3>{{ f.name }}</h3>
            <span class="factory-card__loc"><i class="fa-solid fa-location-dot"></i> {{ f.location }}</span>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 企业文化 -->
    <section class="culture section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>企业文化</h2>
        <p class="section-subtitle" v-reveal="200">以价值驱动发展，以文化凝聚力量</p>
        <div class="culture__grid">
          <div v-for="(c, i) in cultures" :key="c.title" class="culture-card" v-reveal="i * 200">
            <div class="culture-card__icon"><i :class="c.icon"></i></div>
            <h3>{{ c.title }}</h3>
            <p>{{ c.desc }}</p>
          </div>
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

export default {
  name: 'AboutPage',
  components: { Navbar, Footer },
  data() {
    return {
      store,
      factories: [
        { name: '南京总部基地', location: '江苏南京', desc: '公司总部及最大生产基地，占地20万平方米，涵盖水泥、涂料、保温材料生产线。' },
        { name: '合肥生产基地', location: '安徽合肥', desc: '占地12万平方米，聚焦钢材加工及管材生产，服务华东及华中市场。' },
        { name: '武汉生产基地', location: '湖北武汉', desc: '占地10万平方米，主要生产砖瓦及透水砖产品，满足中部地区城市建设需求。' },
        { name: '重庆生产基地', location: '重庆', desc: '占地8万平方米，专注新型保温材料及特种建材，辐射西南市场。' },
        { name: '成都生产基地', location: '四川成都', desc: '2025年新建投产，占地15万平方米，年产能50万吨，强化西南区域布局。' }
      ],
      cultures: [
        { icon: 'fa-solid fa-eye', title: '企业愿景', desc: '成为中国领先的绿色建材综合服务商，让每一栋建筑都安全、环保、可持续。' },
        { icon: 'fa-solid fa-bullseye', title: '企业使命', desc: '为客户提供优质、环保、安全的建材产品，助力建筑行业可持续发展。' },
        { icon: 'fa-solid fa-gem', title: '核心价值观', desc: '品质为本、创新驱动、诚信经营、合作共赢——这是恒源人始终坚守的行为准则。' }
      ]
    }
  },
  computed: {
    activeTeamMembers() { return store.teamMembers.filter(m => m.status) },
    heroStats() {
      const s = store.enterpriseInfo.stats
      return [
        { value: s.projects.toLocaleString() + '+', label: '合作项目' },
        { value: s.patents + ' 项', label: '技术专利' },
        { value: s.clients.toLocaleString() + '+', label: '服务客户' },
        { value: s.coverageCities + ' 个', label: '覆盖城市' }
      ]
    },
    introStats() {
      const s = store.enterpriseInfo.stats
      return [
        { icon: 'fa-solid fa-building-columns', value: s.projects.toLocaleString() + '+', label: '合作项目' },
        { icon: 'fa-solid fa-lightbulb', value: s.patents + ' 项', label: '技术专利' },
        { icon: 'fa-solid fa-industry', value: s.factories + ' 个', label: '生产基地' },
        { icon: 'fa-solid fa-users', value: s.clients.toLocaleString() + '+', label: '服务客户' }
      ]
    }
  }
}
</script>

<style scoped>
/* 页面版心：更接近三棵树的宽版布局，减少两侧留白 */
.about-page :deep(.container) {
  max-width: 1640px;
  width: min(90%, 1640px);
  padding-left: 16px;
  padding-right: 16px;
}

/* ===== 顶部左右分栏 ===== */
.about-hero {
  padding: 96px 0 72px;
  background: linear-gradient(160deg, #f0f4f8 0%, #e8f5e9 50%, #f5f7fa 100%);
}
.about-hero__grid {
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}
.about-hero__left { width: 48.7%; }
.about-hero__left h1 { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; color: var(--text-primary); margin-bottom: 16px; }
.about-hero__mission {
  font-size: 1.05rem; color: var(--brand-primary-dark); font-weight: 500;
  padding: 14px 0; border-top: 1px solid rgba(44,122,77,.15);
  border-bottom: 1px solid rgba(44,122,77,.15); margin-bottom: 14px;
}
.about-hero__intro { font-size: .92rem; color: var(--text-muted); line-height: 1.8; }
.about-hero__right {
  width: 31.7%;
  margin-right: 1.5rem;
  display: flex;
  justify-content: flex-end;
}

/* 董事长寄语卡片样式（右侧大引用） 
.about-hero__quote {
  width: 100%;
  min-height: 260px;
  background: rgba(255,255,255,.62);
  border: 1px solid rgba(44,122,77,.08);
  border-radius: 16px;
  padding: 32px 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  box-shadow: 0 6px 26px rgba(0,0,0,.04);
}
.quote-mark {
  position: absolute;
  top: 14px;
  right: 18px;
  font-size: 56px;
  color: rgba(0,0,0,.16);
  font-family: serif;
}
.quote-text {
  font-style: italic;
  color: #666;
  font-size: 1.02rem;
  line-height: 1.9;
  letter-spacing: .02em;
  margin: 0 0 18px 0;
  white-space: normal;
}
.quote-footer {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-left: 1.4rem;
}
.quote-line { flex: 0 0 92px; height: 1px; background: rgba(0,0,0,.12); }
.quote-author { color: var(--text-muted); }
.author-name {
  font-style: italic;
  font-weight: 400;
  color: #666;
  font-size: 1rem;
  white-space: nowrap;
}
.author-title {
  font-style: italic;
  font-size: .9rem;
  color: #777;
  white-space: nowrap;
}*/
/* =====================================
   三棵树 ESG 同款董事长寄语
===================================== */

.about-hero__left {
  width: 52%;
}

.about-hero__right {
  width: 38%;

  display: flex;
  justify-content: center;
  align-items: center;
}

.about-hero__quote {
  position: relative;

  width: 100%;
  max-width: 560px;

  padding: 30px 20px;

  background: transparent;

  border: none;

  box-shadow: none;
}

.quote-content {
  position: relative;
}

.quote-icon {
  position: absolute;

  font-size: 56px;

  color: rgba(0, 0, 0, .22);

  line-height: 1;

  font-family: Georgia, serif;
}

.quote-icon-left {
  left: -20px;
  top: -5px;
}

.quote-icon-right {
  right: -15px;
  bottom: 85px;
}

.quote-text {
  margin: 0;

  white-space: pre-line;

  font-size: 40px;

  line-height: 1.8;

  color: #777;

  font-weight: 300;

  letter-spacing: 2px;

  font-family:
    "STKaiti",
    "KaiTi",
    "楷体",
    serif;
}

.quote-footer {
  margin-top: 45px;

  text-align: center;
}

.quote-divider {
  width: 220px;

  height: 1px;

  background: #e5e5e5;

  margin: 0 auto 24px;
}

.author-name {
  font-size: 26px;

  color: #555;

  letter-spacing: 8px;

  margin-bottom: 10px;

  font-family:
    "STKaiti",
    "KaiTi",
    "楷体",
    serif;
}

.author-title {
  font-size: 14px;

  color: #888;

  letter-spacing: 1px;
}

/* 入场动画 */

.about-hero__quote {
  opacity: 0;

  transform: translateY(40px);

  animation: quoteFade 1s ease forwards;
}

@keyframes quoteFade {
  from {
    opacity: 0;
    transform: translateY(40px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.intro { background: #fff; padding-top: 68px; padding-bottom: 68px; }
.intro__wrapper { display: flex; gap: 40px; align-items: flex-start; }
.intro__text { flex: 1; }
.intro__text h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 700; color: var(--text-primary); margin-bottom: 20px; }
.intro__text p { font-size: .98rem; color: var(--text-secondary); line-height: 1.9; margin-bottom: 24px; }
.intro__btn {
  display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px;
  font-size: .95rem; font-weight: 600; color: #fff; background: var(--brand-primary);
  border-radius: 50px; transition: all .3s ease; box-shadow: 0 4px 16px rgba(44,122,77,.25);
}
.intro__btn:hover { background: var(--brand-primary-dark); transform: translateY(-2px); }
.intro__stats { flex: 0 0 340px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.intro-stat {
  background: #fff; border-radius: var(--card-radius); padding: 24px 16px;
  text-align: center; box-shadow: var(--card-shadow); border-top: 3px solid var(--brand-primary);
  transition: all .3s ease;
}
.intro-stat:hover { transform: translateY(-3px); box-shadow: var(--card-shadow-hover); }
.intro-stat i { font-size: 1.4rem; color: var(--brand-primary); margin-bottom: 8px; display: block; }
.intro-stat__num { display: block; font-size: 1.4rem; font-weight: 700; color: var(--brand-primary-dark); margin-bottom: 4px; }
.intro-stat__label { font-size: .82rem; color: var(--text-muted); font-weight: 500; }

.timeline-section { background: var(--accent-light-gray); padding-top: 70px; padding-bottom: 70px; }
.timeline { max-width: 700px; margin: 0 auto; }
.timeline-card { border-radius: 12px; }
.timeline-card h3 { font-size: 1.1rem; font-weight: 600; color: var(--brand-primary); margin-bottom: 8px; }
.timeline-card p { font-size: .9rem; color: var(--text-secondary); line-height: 1.7; }

.team-section { background: #fff; padding-top: 70px; padding-bottom: 70px; }
.team__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.team-card {
  background: #fff; border-radius: var(--card-radius); padding: 36px 24px;
  box-shadow: var(--card-shadow); text-align: center;
}
.team-card__avatar {
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;
}
.team-card__avatar i { font-size: 2rem; color: #fff; }
.team-card h3 { font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
.team-card__title { display: inline-block; font-size: .82rem; color: var(--brand-primary); font-weight: 500; margin-bottom: 12px; }
.team-card p { font-size: .85rem; color: var(--text-muted); line-height: 1.6; }

.factories { background: var(--accent-light-gray); padding-top: 70px; padding-bottom: 70px; }
.factories__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.factory-card {
  background: #fff; border-radius: var(--card-radius); padding: 32px 24px;
  box-shadow: var(--card-shadow); text-align: center;
}
.factory-card__icon {
  width: 64px; height: 64px; border-radius: 16px; background: var(--accent-light-green);
  display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;
}
.factory-card__icon i { font-size: 1.5rem; color: var(--brand-primary); }
.factory-card h3 { font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 6px; }
.factory-card__loc { display: block; font-size: .85rem; color: var(--brand-primary); margin-bottom: 12px; font-weight: 500; }
.factory-card__loc i { margin-right: 4px; }
.factory-card p { font-size: .85rem; color: var(--text-muted); line-height: 1.6; }

.culture { background: #fff; padding-top: 70px; padding-bottom: 70px; }
.culture__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.culture-card {
  background: #fff; border-radius: var(--card-radius); padding: 40px 28px;
  box-shadow: var(--card-shadow); text-align: center;
}
.culture-card:hover { transform: translateY(-4px); box-shadow: var(--card-shadow-hover); transition: all .3s ease; }
.culture-card__icon {
  width: 80px; height: 80px; border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;
}
.culture-card__icon i { font-size: 2rem; color: #fff; }
.culture-card h3 { font-size: 1.2rem; font-weight: 600; color: var(--text-primary); margin-bottom: 12px; }
.culture-card p { font-size: .93rem; color: var(--text-secondary); line-height: 1.8; }

@media (max-width: 1024px) {
  .about-hero__grid { flex-direction: column; gap: 36px; }
  .about-hero__left,
  .about-hero__right { width: 100%; margin-right: 0; }
  .about-hero__right { justify-content: flex-start; }
  .about-page :deep(.container) {
    width: min(94%, 1640px);
    padding-left: 14px;
    padding-right: 14px;
  }
  .team__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .about-page :deep(.container) {
    width: calc(100% - 28px);
    padding-left: 0;
    padding-right: 0;
  }
  .about-hero { padding: 92px 0 46px; }
  .intro { padding-top: 52px; padding-bottom: 52px; }
  .intro__wrapper { flex-direction: column; gap: 28px; }
  .intro__stats { flex: none; width: 100%; }
  .team__grid, .factories__grid, .culture__grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
}
</style>
