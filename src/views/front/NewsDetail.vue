<!-- ========== 新闻详情页 ========== -->
<template>
  <div class="news-detail-page">
    <Navbar />

    <!-- 顶部标题区（去掉返回按钮，只有标题和元信息） -->
    <section class="detail-hero">
      <div class="container">
        <h1 class="detail-hero__title">{{ article.title }}</h1>
        <div class="detail-hero__meta">
          <span><i class="fa-solid fa-calendar"></i> {{ article.date }}</span>
          <span><i class="fa-solid fa-eye"></i> 恒源建材</span>
        </div>
      </div>
    </section>

    <!-- 内容区 -->
    <section class="detail-body section-padding" v-if="article">
      <div class="container">
        <div class="detail-body__layout">
          <article class="detail-body__main">
            <div class="detail-body__content" v-html="article.content"></div>

            <!-- 底部导航：上一条 / 返回列表 / 下一条 -->
            <div class="article-footer">
              <div class="article-nav" @click="prevArticle && goDetail(prevArticle.id)" :class="{ 'article-nav--disabled': !prevArticle }">
                <i class="fa-solid fa-chevron-left"></i>
                <div class="article-nav__text">
                  <span class="article-nav__label">上一条：</span>
                  <span class="article-nav__title">{{ prevArticle ? prevArticle.title : '没有了' }}</span>
                </div>
              </div>

              <router-link to="/news" class="article-back-btn" title="返回列表">
                <span class="article-back-text">返回列表</span>
              </router-link>

              <div class="article-nav article-nav--right" @click="nextArticle && goDetail(nextArticle.id)" :class="{ 'article-nav--disabled': !nextArticle }">
                <div class="article-nav__text">
                  <span class="article-nav__label">下一条：</span>
                  <span class="article-nav__title">{{ nextArticle ? nextArticle.title : '没有了' }}</span>
                </div>
                <i class="fa-solid fa-chevron-right"></i>
              </div>
            </div>
          </article>

          <!-- 侧边栏 
          <aside class="detail-body__sidebar">
            <div class="sidebar-card">
              <h4><i class="fa-solid fa-list"></i> 最新资讯</h4>
              <ul class="sidebar-news">
                <li v-for="item in relatedNews" :key="item.id" @click="goDetail(item.id)">
                  <span class="sidebar-news__date">{{ item.date }}</span>
                  <span class="sidebar-news__title">{{ item.title }}</span>
                </li>
              </ul>
            </div>
            <div class="sidebar-card sidebar-card--cta">
              <h4><i class="fa-solid fa-phone"></i> 联系我们</h4>
              <p>如需了解更多信息，欢迎联系我们</p>
              <el-button type="primary" round @click="$router.push('/contact')">
                立即咨询 <i class="fa-solid fa-arrow-right"></i>
              </el-button>
            </div>
          </aside>-->
        </div>
      </div>
    </section>

    <div v-else class="empty-state section-padding">
      <i class="fa-solid fa-newspaper"></i>
      <p>新闻不存在或已删除</p>
    </div>

    <Footer />
  </div>
</template>

<script>
import { store } from '@/stores/data.js'
import Navbar from '@/components/front/Navbar.vue'
import Footer from '@/components/front/Footer.vue'

export default {
  name: 'NewsDetail',
  components: { Navbar, Footer },
  computed: {
    article() {
      const id = Number(this.$route.params.id)
      return store.news.find(n => n.id === id) || null
    },
    sortedNews() {
      return store.news.filter(n => n.status).sort((a, b) => b.date.localeCompare(a.date))
    },
    currentIndex() {
      return this.sortedNews.findIndex(n => n.id === Number(this.$route.params.id))
    },
    prevArticle() {
      if (this.currentIndex <= 0) return null
      return this.sortedNews[this.currentIndex - 1]
    },
    nextArticle() {
      if (this.currentIndex < 0 || this.currentIndex >= this.sortedNews.length - 1) return null
      return this.sortedNews[this.currentIndex + 1]
    },
    relatedNews() {
      if (!this.article) return []
      return store.news
        .filter(n => n.status && n.id !== this.article.id)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5)
    }
  },
  methods: {
    goDetail(id) {
      this.$router.push('/news/' + id)
    }
  },
  watch: {
    '$route.params.id'() {
      window.scrollTo(0, 0)
    }
  }
}
</script>

<style scoped>
/* 顶部标题区 */
.detail-hero {
  padding: 120px 0 40px;
  background: linear-gradient(180deg, #e8f5e9 0%, #f5f7fa 100%);
  border-bottom: 1px solid #e8edf2;
}
.detail-hero__title {
  font-size: clamp(1.4rem, 3vw, 2rem); font-weight: 700;
  color: var(--text-primary); line-height: 1.5; margin-bottom: 16px;
}
.detail-hero__meta {
  display: flex; gap: 24px; font-size: .88rem; color: var(--text-muted);
}
.detail-hero__meta i { margin-right: 6px; color: var(--brand-primary-light); }

/* 正文 */
.detail-body__layout { display: flex; gap: 48px; align-items: flex-start; }
.detail-body__main { flex: 1; min-width: 0; }
.detail-body__content {
  font-size: .98rem; color: var(--text-secondary); line-height: 2.2;
}
.detail-body__content :deep(h3) {
  font-size: 1.15rem; font-weight: 600; color: var(--text-primary);
  margin: 28px 0 12px; padding-left: 12px; border-left: 3px solid var(--brand-primary);
}
.detail-body__content :deep(p) { margin-bottom: 14px; text-indent: 2em; }
.detail-body__content :deep(img) { max-width: 100%; border-radius: 12px; margin: 16px 0; }

/* ===== 底部导航 ===== */
.article-footer {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 28px;
  margin-top: 48px;
  padding-top: 30px;
  border-top: 1px solid #eee;
}

.article-nav {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  min-width: 0;
  padding: 0;
  border: none;
  background: transparent;
  transition: color .3s ease, transform .3s ease;
}
.article-nav:hover { color: var(--brand-primary); transform: translateY(-1px); }
.article-nav--right {
  flex-direction: row-reverse;
  text-align: right;
  justify-self: end;
}
.article-nav--disabled { opacity: .4; cursor: default; pointer-events: none; }
.article-nav i { font-size: 1rem; color: var(--brand-primary); flex-shrink: 0; }
.article-nav__text { min-width: 0; }
.article-nav__label { display: inline; font-size: .85rem; color: var(--text-secondary); margin-right: 6px; }
.article-nav__title {
  font-size: .95rem; font-weight: 500; color: var(--text-primary);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%;
}

.article-nav__label { white-space: nowrap; }

/* 返回列表按钮 — 树叶变圆形 */
.article-back-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.article-back-text {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 108px;
  height: 38px;
  padding: 0;
  background-color: #069538;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  border-top-left-radius: 18px;
  border-bottom-right-radius: 18px;
  border-top-right-radius: 4px;
  border-bottom-left-radius: 4px;
  border: 1px solid #069538;
  position: relative;
  overflow: hidden;
  margin: 0 auto;
  transition: all .6s ease;
}
.article-back-btn:hover .article-back-text {
  border-radius: 18px;
  background: #069538;
  border-color: #069538;
  color: #fff;
}

/* 侧边栏 */
.detail-body__sidebar { flex: 0 0 280px; position: sticky; top: 90px; margin-left: auto; }
.sidebar-card {
  background: #fff; border-radius: var(--card-radius); padding: 24px;
  box-shadow: var(--card-shadow); margin-bottom: 20px;
}
.sidebar-card h4 { font-size: 1rem; font-weight: 600; color: var(--text-primary); margin-bottom: 16px; }
.sidebar-card h4 i { color: var(--brand-primary); margin-right: 8px; }
.sidebar-news li {
  padding: 12px 0; border-bottom: 1px solid #f5f5f5; cursor: pointer; transition: color .3s;
}
.sidebar-news li:last-child { border-bottom: none; }
.sidebar-news li:hover { color: var(--brand-primary); }
.sidebar-news__date { display: block; font-size: .78rem; color: var(--text-muted); margin-bottom: 4px; }
.sidebar-news__title { font-size: .88rem; font-weight: 500; color: var(--text-primary); line-height: 1.5; }
.sidebar-card--cta {
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  color: #fff; text-align: center;
}
.sidebar-card--cta h4 { color: #fff; }
.sidebar-card--cta h4 i { color: rgba(255,255,255,.7); }
.sidebar-card--cta p { font-size: .85rem; opacity: .85; margin-bottom: 16px; }
.sidebar-card--cta button { background: #fff; color: var(--brand-primary); border: none; }
.empty-state { text-align: center; padding: 100px 0; color: var(--text-muted); }
.empty-state i { font-size: 3rem; opacity: .3; margin-bottom: 16px; display: block; }

@media (max-width: 768px) {
  .detail-body__layout { flex-direction: column; }
  .detail-body__sidebar { flex: none; width: 100%; position: static; }
  .article-footer {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .article-nav,
  .article-nav--right,
  .article-back-btn {
    justify-self: stretch;
  }
  .article-nav--right {
    flex-direction: row;
    text-align: left;
  }
  .article-back-btn {
    order: -1;
    width: 100%;
    border-radius: 999px;
  }
}
</style>
