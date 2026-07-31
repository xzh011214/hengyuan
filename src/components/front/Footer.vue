<!-- ========== 页脚 ========== -->
<template>
  <footer class="footer">
    <div class="footer__inner container">
      <!-- 品牌简介 -->
      <div class="footer__col footer__col--brand">
        <h3 class="footer__brand">
          <i class="fa-solid fa-industry"></i> 恒源建材
        </h3>
        <p class="footer__desc">
          恒源建材是一家集研发、生产、销售于一体的综合性绿色建材高新技术企业，致力于为客户提供优质的建材产品和专业解决方案。
        </p>
        <div class="footer__social">
          <a href="#" class="footer__social-icon" title="微信"><i class="fa-brands fa-weixin"></i></a>
          <a href="#" class="footer__social-icon" title="微博"><i class="fa-brands fa-weibo"></i></a>
          <a href="#" class="footer__social-icon" title="抖音"><i class="fa-brands fa-tiktok"></i></a>
          <a :href="'tel:' + settings.contactPhone" class="footer__social-icon" title="拨打联系电话">
            <i class="fa-solid fa-phone"></i>
          </a>
        </div>
      </div>

      <!-- 快捷链接 -->
      <div class="footer__col">
        <h4 class="footer__col-title">快捷链接</h4>
        <ul class="footer__links">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/products">产品中心</router-link></li>
          <li><router-link to="/advantages">核心优势</router-link></li>
          <li><router-link to="/about">关于我们</router-link></li>
          <li><router-link to="/news">新闻动态</router-link></li>
          <li><router-link to="/contact">联系我们</router-link></li>
        </ul>
      </div>

      <!-- 联系方式 -->
      <div class="footer__col">
        <h4 class="footer__col-title">联系方式</h4>
        <ul class="footer__contact">
          <li><i class="fa-solid fa-location-dot"></i> {{ settings.contactAddress }}</li>
          <li>
            <i class="fa-solid fa-phone"></i>
            <a :href="'tel:' + settings.contactPhone" class="contact-tel">
              {{ settings.contactPhone }}
            </a>
          </li>
          <li><i class="fa-solid fa-envelope"></i> {{ settings.contactEmail }}</li>
          <li><i class="fa-solid fa-clock"></i> {{ settings.workingHours }}</li>
        </ul>
      </div>
    </div>

    <!-- 版权栏 -->
    <div class="footer__bottom">
      <div class="container">
        <p>&copy; {{ currentYear }} 恒源建材有限公司 版权所有 | 粤ICP备XXXXXXXX号</p>
      </div>
    </div>
  </footer>
</template>

<script>
import { store } from '@/stores/data.js'

export default {
  name: 'Footer',
  computed: {
    settings() {
      return store.settings
    },
    currentYear() {
      return new Date().getFullYear()
    }
  },
}
</script>

<style scoped>
.footer {
  background: var(--bg-dark);
  color: #bfcbd9;
  padding-top: 60px;
}

.footer__inner {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 48px;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 24px 40px;
}

.footer__brand {
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 16px;
}

.footer__brand i {
  color: var(--brand-primary-light);
}

.footer__desc {
  font-size: 0.9rem;
  line-height: 1.8;
  margin-bottom: 20px;
  color: #a8b2c1;
}

.footer__social {
  display: flex;
  gap: 14px;
}

.footer__social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #bfcbd9;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.footer__social-icon:hover {
  background: var(--brand-primary);
  color: #fff;
  transform: translateY(-2px);
}

.footer__col-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 20px;
}

.footer__links li {
  margin-bottom: 10px;
}

.footer__links a {
  color: #a8b2c1;
  font-size: 0.9rem;
  transition: color 0.3s ease;
}

.footer__links a:hover {
  color: var(--brand-primary-light);
}

.footer__contact li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 0.88rem;
  color: #a8b2c1;
}

.footer__contact i {
  color: var(--brand-primary-light);
  margin-top: 4px;
  flex-shrink: 0;
}

.footer__bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 20px 0;
  text-align: center;
  font-size: 0.82rem;
  color: #6b7a8d;
}

/* 响应式 */
@media (max-width: 768px) {
  .footer__inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
