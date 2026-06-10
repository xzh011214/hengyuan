<!-- ========== 新闻动态 独立页面 ========== -->
<template>
  <div class="news-page">
    <Navbar />

    <PageBanner
      title="新闻动态"
      subtitle="了解恒源建材最新资讯与行业动态"
      icon="fa-solid fa-newspaper"
      gradient-from="#1a3a5c"
      gradient-to="#2c7a4d"
    />

    <!-- 新闻列表 -->
    <section class="news-list section-padding">
      <div class="container">
        <div v-if="activeNews.length > 0" class="news-list__grid">
          <div
            v-for="(item, i) in activeNews"
            :key="item.id"
            class="news-item card-hover"
            v-reveal="i * 100"
            @click="$router.push('/news/' + item.id)"
          >
            <div class="news-item__date">
              <span class="news-item__day">{{ formatDay(item.date) }}</span>
              <span class="news-item__ym">{{ formatYM(item.date) }}</span>
            </div>
            <div class="news-item__body">
              <h3>{{ item.title }}</h3>
              <p>{{ item.summary }}</p>
              <span class="news-item__more">
                阅读全文 <i class="fa-solid fa-arrow-right"></i>
              </span>
            </div>
          </div>
        </div>

        <div v-else class="empty-state" v-reveal>
          <i class="fa-solid fa-newspaper"></i>
          <p>暂无新闻动态</p>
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
  name: 'NewsPage',
  components: { Navbar, Footer, PageBanner },
  data() {
    return { store }
  },
  computed: {
    activeNews() {
      return store.news.filter(n => n.status).sort((a, b) => b.date.localeCompare(a.date))
    }
  },
  methods: {
    openDetail(item) {
      this.currentNews = item
      this.drawerVisible = true
    },
    formatDay(dateStr) {
      if (!dateStr) return ''
      const parts = dateStr.split(/[\s-]/)
      return parts[2] || ''
    },
    formatYM(dateStr) {
      if (!dateStr) return ''
      const parts = dateStr.split(/[\s-]/)
      return parts[0] + '.' + parts[1]
    }
  }
}
</script>

<style scoped>
/* 新闻列表 */
.news-list__grid { display: flex; flex-direction: column; gap: 16px; }

.news-item {
  display: flex; gap: 0; background: #fff; border-radius: var(--card-radius);
  box-shadow: var(--card-shadow); overflow: hidden; cursor: pointer;
}
.news-item:hover { transform: translateY(-3px); box-shadow: var(--card-shadow-hover); }

.news-item__date {
  flex: 0 0 90px; background: linear-gradient(180deg, var(--brand-primary), var(--brand-primary-dark));
  color: #fff; display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 4px; padding: 20px 12px;
}
.news-item__day { font-size: 1.6rem; font-weight: 800; line-height: 1; }
.news-item__ym { font-size: .78rem; opacity: .85; }

.news-item__body { flex: 1; padding: 24px 28px; }
.news-item__body h3 { font-size: 1.1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; line-height: 1.4; transition: color .3s; }
.news-item:hover .news-item__body h3 { color: var(--brand-primary); }
.news-item__body p { font-size: .9rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 12px; }
.news-item__more {
  font-size: .88rem; font-weight: 600; color: var(--brand-primary);
  display: inline-flex; align-items: center; gap: 6px;
}

.empty-state { text-align: center; padding: 80px 0; color: var(--text-muted); }
.empty-state i { font-size: 3rem; opacity: .3; margin-bottom: 16px; display: block; }

@media (max-width: 768px) {
  .news-item { flex-direction: column; }
  .news-item__date {
    flex: none; flex-direction: row; gap: 8px; padding: 12px 20px; justify-content: center;
  }
  .news-item__day { font-size: 1.2rem; }
  .news-item__body { padding: 20px; }
}
</style>
