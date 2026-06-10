<!-- ========== 核心优势（增强版） ========== -->
<template>
  <div class="advantage-page">
    <Navbar />
    <PageBanner title="核心优势" subtitle="深耕行业近二十年，六大核心优势铸就行业标杆" icon="fa-solid fa-medal"
      gradient-from="#1a3a5c" gradient-to="#2c7a4d" />

    <!-- 优势卡片 -->
    <section class="advantages section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>为什么选择恒源</h2>
        <p class="section-subtitle" v-reveal="200">六大优势，全方位保障您的项目成功</p>
        <div class="advantages__grid">
          <div v-for="(a, i) in advantages" :key="a.title" class="advantage-card card-hover" v-reveal="i * 120">
            <div class="advantage-card__icon"><i :class="a.icon"></i></div>
            <h3>{{ a.title }}</h3>
            <p>{{ a.desc }}</p>
            <ul class="advantage-card__points">
              <li v-for="pt in a.points" :key="pt"><i class="fa-solid fa-check-circle"></i> {{ pt }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 对比表格 -->
    <section class="comparison section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>行业对比</h2>
        <p class="section-subtitle" v-reveal="200">与行业传统供应商的全面对比</p>
        <div class="comparison__table-wrap" v-reveal="300">
          <table class="comparison-table">
            <thead>
              <tr><th>对比维度</th><th class="comparison-table__us">恒源建材</th><th>传统供应商</th></tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row.dim">
                <td class="comparison-table__dim">{{ row.dim }}</td>
                <td class="comparison-table__us"><i class="fa-solid fa-check-circle"></i> {{ row.us }}</td>
                <td class="comparison-table__them"><i class="fa-solid fa-times-circle"></i> {{ row.them }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 资质认证 -->
    <section class="certs section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>资质认证</h2>
        <p class="section-subtitle" v-reveal="200">国际权威认证，品质值得信赖</p>
        <div class="certs__grid">
          <div v-for="(c, i) in store.certifications" :key="c.id" class="cert-card" v-reveal="i * 150">
            <div class="cert-card__icon"><i :class="c.icon"></i></div>
            <h3>{{ c.name }}</h3>
            <span class="cert-card__code">{{ c.code }}</span>
            <p>{{ c.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 数据背书 -->
    <section class="stats-banner">
      <div class="container" v-reveal>
        <div class="stats-banner__grid">
          <div v-for="s in statItems" :key="s.label" class="stats-banner__item">
            <span class="stats-banner__num">{{ s.value }}</span>
            <span class="stats-banner__label">{{ s.label }}</span>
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
import PageBanner from '@/components/front/PageBanner.vue'

export default {
  name: 'AdvantagePage',
  components: { Navbar, Footer, PageBanner },
  data() {
    return {
      store,
      advantages: [
        { icon: 'fa-solid fa-certificate', title: '国际质量认证', desc: '通过ISO 9001、ISO 14001、ISO 50001三大国际管理体系认证，产品严格符合国家标准及国际标准。', points: ['第三方权威检测认证', '全流程质量追溯体系', '出厂合格率99.8%以上'] },
        { icon: 'fa-solid fa-truck-fast', title: '智慧供应链体系', desc: '5大生产基地辐射全国，智能仓储物流管理系统实现48小时快速配送，确保工程进度。', points: ['覆盖全国36个城市', '智能仓储调度系统', '48小时快速响应配送'] },
        { icon: 'fa-solid fa-flask', title: '持续研发创新', desc: '拥有20多项国家技术专利，省级工程技术研究中心，每年研发投入占营收6%以上。', points: ['20+项技术专利', '省级研发中心', '产学研深度合作'] },
        { icon: 'fa-solid fa-headset', title: '全程服务体系', desc: '售前咨询、方案定制、物流配送、技术指导一站式服务，7x24小时响应机制。', points: ['7x24小时在线响应', '免费技术咨询指导', '终身售后技术支持'] },
        { icon: 'fa-solid fa-coins', title: '高性价比方案', desc: '源头厂家直供，消除中间环节，在保证品质的前提下为客户提供最具竞争力的价格。', points: ['厂家直供无中间商', '规模化生产降本', '灵活付款方案支持'] },
        { icon: 'fa-solid fa-leaf', title: '绿色环保承诺', desc: '全面贯彻绿色生产理念，年碳减排12万吨，多款产品获中国绿色建材产品三星级认证。', points: ['年碳减排12万吨', '绿色建材三星认证', '固废资源化利用技术'] }
      ],
      comparisonRows: [
        { dim: '质量认证', us: '三大ISO体系+绿色建材认证', them: '单一质量认证或无认证' },
        { dim: '生产基地', us: '5大基地全国覆盖', them: '单一工厂覆盖范围有限' },
        { dim: '研发能力', us: '省级研发中心+20+专利', them: '无独立研发能力' },
        { dim: '配送时效', us: '48小时快速配送', them: '3-7天甚至更长' },
        { dim: '服务响应', us: '7x24小时+终身服务', them: '仅工作时间响应' },
        { dim: '价格模式', us: '厂家直供·透明定价', them: '中间商加价·不透明' }
      ]
    }
  },
  computed: {
    statItems() {
      const s = store.enterpriseInfo.stats
      return [
        { value: s.projects.toLocaleString() + '+', label: '合作项目' },
        { value: s.patents + ' 项', label: '技术专利' },
        { value: s.factories + ' 个', label: '生产基地' },
        { value: s.clients.toLocaleString() + '+', label: '服务客户' },
        { value: (s.carbonReduction / 10000).toFixed(1) + ' 万吨', label: '年碳减排量' },
        { value: s.coverageCities + ' 个', label: '覆盖城市' }
      ]
    }
  }
}
</script>

<style scoped>
.advantages { background: #fff; }
.advantages__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.advantage-card {
  background: #fff; border-radius: var(--card-radius); padding: 36px 28px;
  box-shadow: var(--card-shadow); text-align: center;
}
.advantage-card__icon {
  width: 72px; height: 72px; border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;
}
.advantage-card__icon i { font-size: 1.8rem; color: #fff; }
.advantage-card h3 { font-size: 1.15rem; font-weight: 600; color: var(--text-primary); margin-bottom: 12px; }
.advantage-card p { font-size: .9rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 16px; }
.advantage-card__points { text-align: left; display: inline-block; }
.advantage-card__points li {
  font-size: .85rem; color: var(--text-secondary); line-height: 2;
  display: flex; align-items: center; gap: 8px;
}
.advantage-card__points li i { color: var(--brand-primary); font-size: .9rem; }

.comparison { background: var(--accent-light-gray); }
.comparison__table-wrap { max-width: 900px; margin: 0 auto; overflow-x: auto; border-radius: var(--card-radius); box-shadow: var(--card-shadow); }
.comparison-table { width: 100%; border-collapse: collapse; background: #fff; }
.comparison-table th, .comparison-table td { padding: 16px 20px; text-align: left; font-size: .93rem; }
.comparison-table thead { background: var(--bg-dark); color: #fff; }
.comparison-table thead th { font-weight: 600; }
.comparison-table__us { background: var(--accent-light-green); }
.comparison-table tbody td { border-bottom: 1px solid #f0f0f0; }
.comparison-table__dim { font-weight: 600; color: var(--text-primary); }
.comparison-table__us i { color: var(--brand-primary); margin-right: 6px; }
.comparison-table__them i { color: #c0c4cc; margin-right: 6px; }
.comparison-table__them { color: var(--text-muted); }

.certs { background: #fff; }
.certs__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.cert-card {
  background: #fff; border-radius: var(--card-radius); padding: 36px 20px;
  box-shadow: var(--card-shadow); text-align: center;
}
.cert-card:hover { transform: translateY(-4px); box-shadow: var(--card-shadow-hover); transition: all .3s ease; }
.cert-card__icon {
  width: 72px; height: 72px; border-radius: 20px; background: var(--accent-light-green);
  display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;
}
.cert-card__icon i { font-size: 1.8rem; color: var(--brand-primary); }
.cert-card h3 { font-size: 1.05rem; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; }
.cert-card__code { display: inline-block; font-size: .8rem; color: var(--brand-primary); background: var(--accent-light-green); padding: 3px 12px; border-radius: 50px; font-weight: 500; margin-bottom: 12px; }
.cert-card p { font-size: .85rem; color: var(--text-muted); line-height: 1.6; }

.stats-banner { background: linear-gradient(135deg, var(--brand-primary-dark), var(--brand-primary)); padding: 56px 0; }
.stats-banner__grid { display: flex; justify-content: center; gap: 48px; flex-wrap: wrap; }
.stats-banner__item { text-align: center; color: #fff; }
.stats-banner__num { display: block; font-size: 2.2rem; font-weight: 800; margin-bottom: 4px; }
.stats-banner__label { font-size: .88rem; opacity: .85; font-weight: 500; }

@media (max-width: 1024px) {
  .advantages__grid { grid-template-columns: repeat(2, 1fr); }
  .certs__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .advantages__grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
  .certs__grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
  .stats-banner__grid { gap: 24px; }
  .stats-banner__num { font-size: 1.6rem; }
}
</style>
