<!-- ========== 联系我们（增强版） ========== -->
<template>
  <div class="contact-page">
    <Navbar />
    <PageBanner title="联系我们" subtitle="期待与您的合作，欢迎随时联系我们" icon="fa-solid fa-envelope-open-text"
      gradient-from="#1f5a36" gradient-to="#3d9a6a" />

    <!-- 联系信息 + 表单 -->
    <section class="contact-section section-padding">
      <div class="container">
        <div class="contact__wrapper">
          <div class="contact__info" v-reveal>
            <div class="contact__info-card" v-for="info in contactInfos" :key="info.label">
              <i :class="info.icon"></i>
              <div>
                <h4>{{ info.label }}</h4>
                <p>{{ info.value }}</p>
              </div>
            </div>
            <div class="contact__social">
              <a href="#" v-for="s in socials" :key="s.icon" :title="s.name">
                <i :class="s.icon"></i>
              </a>
            </div>
          </div>
          <div class="contact__form-wrap" v-reveal="200">
            <div class="contact__form-card">
              <h3>在线留言</h3>
              <p class="contact__form-subtitle">如有任何需求或疑问，请填写下方表单，我们会尽快与您联系</p>
              <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
                <div class="contact__form-row">
                  <el-form-item label="姓名" prop="name">
                    <el-input v-model="form.name" placeholder="请输入您的姓名" />
                  </el-form-item>
                  <el-form-item label="邮箱" prop="email">
                    <el-input v-model="form.email" placeholder="请输入您的邮箱" />
                  </el-form-item>
                </div>
                <el-form-item label="电话" prop="phone">
                  <el-input v-model="form.phone" placeholder="请输入您的联系电话" />
                </el-form-item>
                <el-form-item label="留言内容" prop="message">
                  <el-input v-model="form.message" type="textarea" :rows="5" placeholder="请输入您想咨询的内容或需求..." />
                </el-form-item>
                <el-button type="primary" size="large" :loading="submitting" @click="submitForm" class="submit-btn">
                  <i class="fa-solid fa-paper-plane"></i> 提交留言
                </el-button>
              </el-form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 百度动态地图区域 -->
    <section class="map-section section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>公司位置</h2>
        <p class="section-subtitle" v-reveal="200">欢迎莅临参观指导</p>
        <div id="baidu-map" class="baidu-map-box" v-reveal="300"></div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq-section section-padding">
      <div class="container">
        <h2 class="section-title" v-reveal>常见问题</h2>
        <p class="section-subtitle" v-reveal="200">关于合作与服务的常见疑问</p>
        <el-collapse v-model="activeFaq" class="faq-collapse" v-reveal="300">
          <el-collapse-item v-for="(item, i) in faqs" :key="i" :title="item.q" :name="i">
            <p>{{ item.a }}</p>
          </el-collapse-item>
        </el-collapse>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import { store, getNextMessageId, api } from '@/stores/data.js'
import Navbar from '@/components/front/Navbar.vue'
import Footer from '@/components/front/Footer.vue'
import PageBanner from '@/components/front/PageBanner.vue'

export default {
  name: 'ContactPage',
  components: { Navbar, Footer, PageBanner },
  data() {
    return {
      baiduMap: null,
      mapScriptLoaded: false,
      mapRetryCount: 0,
      maxRetryTimes: 5,
      // 公司坐标：惠州惠城区江北望新中路175号
      pointLng: 114.418625,
      pointLat: 23.123564,
      mapKey: "NAWv99temP5rWO05n0nNo7XurTD4TNOo",

      activeFaq: [],
      submitting: false,
      form: { name: '', email: '', phone: '', message: '' },
      rules: {
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入联系电话', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
        ],
        message: [{ required: true, message: '请输入留言内容', trigger: 'blur' }]
      },
      socials: [
        { icon: 'fa-brands fa-weixin', name: '微信' },
        { icon: 'fa-brands fa-weibo', name: '微博' },
        { icon: 'fa-brands fa-tiktok', name: '抖音' },
        { icon: 'fa-brands fa-qq', name: 'QQ' }
      ],
      faqs: [
        { q: '如何获取产品报价？', a: '您可以通过本页面在线留言提交询价需求，或直接拨打客服电话025-8888-6666。我们的销售团队将在24小时内为您提供详细的产品报价和方案建议。' },
        { q: '最小起订量是多少？', a: '不同产品的最小起订量有所不同。常规产品通常无最小起订量限制，定制类产品根据具体规格和工艺要求确定起订量。具体可咨询我们的销售顾问。' },
        { q: '是否提供样品服务？', a: '提供。我们免费为客户提供产品样品（不含运费），大宗订单还可安排工厂实地考察。' },
        { q: '售后技术支持如何保障？', a: '我们为所有客户提供终身免费技术支持服务。7x24小时服务热线随时响应您的需求。' },
        { q: '是否承接国际订单？', a: '恒源建材积极拓展海外市场，目前已与东南亚、中东、非洲等地区客户建立了合作关系，可提供出口报关、国际物流等一站式服务。' }
      ]
    }
  },
  computed: {
    contactInfos() {
      return [
        // 公司地址直接使用接口地址
        { icon: 'fa-solid fa-location-dot', label: '公司地址', value: this.companyAddress },
        { icon: 'fa-solid fa-phone', label: '联系电话', value: store.settings.contactPhone },
        { icon: 'fa-solid fa-envelope', label: '电子邮箱', value: store.settings.contactEmail },
        { icon: 'fa-solid fa-clock', label: '工作时间', value: store.settings.workingHours }
      ]
    },
    // 地图及信息展示用的地址，直接取后台接口，无后台则用默认
    companyAddress() {
      return store.settings.contactAddress || '广东省惠州市惠城区江北望新中路175号'
    }
  },
  mounted() {
    const vm = this
    window.initBaiduMap = function () {
      vm.initMap()
    }
    this.loadBaiduMapScript()
  },
  beforeUnmount() {
    delete window.initBaiduMap
    if (this.baiduMap) {
      this.baiduMap.destroy()
    }
  },
  methods: {
    // 动态加载百度地图JSAPI
    loadBaiduMapScript() {
      if (this.mapScriptLoaded) return
      const script = document.createElement('script')
      script.src = `https://api.map.baidu.com/api?v=3.0&ak=${this.mapKey}&callback=initBaiduMap`
      script.onload = () => {
        this.mapScriptLoaded = true
      }
      script.onerror = () => {
        console.error('百度地图JS脚本加载失败，请检查AK白名单配置！')
      }
      document.body.appendChild(script)
    },
    // 初始化百度地图（包含可点击导航的地址）
    initMap() {
      const mapBox = document.getElementById('baidu-map')
      if (!mapBox) {
        console.warn('地图DOM容器未渲染，300ms后重试')
        setTimeout(() => this.initMap(), 300)
        return
      }
      if (!window.BMap) {
        this.mapRetryCount += 1
        if (this.mapRetryCount >= this.maxRetryTimes) {
          console.error(`百度地图API加载失败，已重试${this.maxRetryTimes}次，请检查AK白名单、网络、密钥权限`)
          return
        }
        console.warn(`百度地图API加载延迟，300ms后重试（${this.mapRetryCount}/${this.maxRetryTimes}）`)
        setTimeout(() => this.initMap(), 300)
        return
      }
      this.mapRetryCount = 0
      const BMap = window.BMap
      const centerPoint = new BMap.Point(this.pointLng, this.pointLat)
      this.baiduMap = new BMap.Map("baidu-map")
      this.baiduMap.centerAndZoom(centerPoint, 16)
      this.baiduMap.enableScrollWheelZoom(true)

      const marker = new BMap.Marker(centerPoint)
      this.baiduMap.addOverlay(marker)

      // ========== 导航链接（PC + 移动端） ==========
      const navUrlWeb = `https://api.map.baidu.com/direction?destination=${this.pointLat},${this.pointLng}&coord_type=bd09ll&mode=driving&output=html&src=yourCompanyName`
      const navUrlApp = `baidumap://map/direction?destination=${this.pointLat},${this.pointLng}&coord_type=bd09ll&mode=driving&src=yourCompanyName`

      // 弹窗中的地址直接使用后台接口地址
      const infoWindow = new BMap.InfoWindow(`
        <div style="padding:6px 10px;min-width:240px">
          <h4 style="margin:4px 0 8px 0;color:#000;">恒源建材</h4>
          <p style="margin:2px 0;font-size:13px;color:#555;">
            地址：
            <a id="map-address-link" href="javascript:void(0);"
               onclick="var m=/iPhone|iPod|Android|ios/i.test(navigator.userAgent);if(m){window.location.href='${navUrlApp}';setTimeout(function(){window.location.href='${navUrlWeb}';},800);}else{window.open('${navUrlWeb}','_blank');}return false;"
               style="color:#3d9a6a;text-decoration:underline;cursor:pointer;">
              ${this.companyAddress}
            </a>
          </p>
        </div>
      `)
      this.baiduMap.openInfoWindow(infoWindow, centerPoint)
      marker.addEventListener("click", () => {
        this.baiduMap.openInfoWindow(infoWindow, centerPoint)
      })
    },
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        this.submitting = true
        api.submitMessage({
          name: this.form.name,
          email: this.form.email,
          phone: this.form.phone,
          message: this.form.message
        }).then(() => {
          this.$message({ type: 'success', message: '留言已成功提交，我们会尽快与您联系！' })
          this.$refs.formRef.resetFields()
        }).catch(() => {
          store.messages.push({
            id: getNextMessageId(),
            name: this.form.name,
            email: this.form.email,
            phone: this.form.phone,
            message: this.form.message,
            date: new Date().toLocaleString('zh-CN', { hour12: false }),
            read: false
          })
          this.$message({ type: 'success', message: '留言已提交（离线模式）' })
          this.$refs.formRef.resetFields()
        }).finally(() => {
          this.submitting = false
        })
      })
    }
  }
}
</script>

<style scoped>
.contact-section { background: #fff; }
.contact__wrapper { display: flex; gap: 40px; align-items: flex-start; }
.contact__info { flex: 0 0 360px; display: flex; flex-direction: column; gap: 16px; }
.contact__info-card {
  display: flex; align-items: flex-start; gap: 16px; background: #fff;
  padding: 20px; border-radius: var(--card-radius); box-shadow: var(--card-shadow);
}
.contact__info-card > i { font-size: 1.3rem; color: var(--brand-primary); margin-top: 3px; width: 24px; text-align: center; }
.contact__info-card h4 { font-size: .9rem; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
.contact__info-card p { font-size: .88rem; color: var(--text-muted); }
.contact__social { display: flex; gap: 12px; margin-top: 8px; }
.contact__social a {
  display: flex; align-items: center; justify-content: center; width: 42px; height: 42px;
  border-radius: 50%; background: #fff; color: var(--brand-primary);
  font-size: 1.2rem; box-shadow: var(--card-shadow); transition: all .3s ease;
}
.contact__social a:hover { background: var(--brand-primary); color: #fff; transform: translateY(-2px); }
.contact__form-wrap { flex: 1; }
.contact__form-card { background: #fff; border-radius: var(--card-radius); padding: 40px; box-shadow: var(--card-shadow); }
.contact__form-card h3 { font-size: 1.3rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; }
.contact__form-subtitle { font-size: .9rem; color: var(--text-muted); margin-bottom: 28px; }
.contact__form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0 20px; }
.submit-btn { width: 100%; height: 48px; font-size: 1rem; font-weight: 600; letter-spacing: 1px; border-radius: 12px; }
.submit-btn i { margin-right: 6px; }
.map-section { background: var(--accent-light-gray); }
.baidu-map-box { width: 100%; height: 420px; border-radius: var(--card-radius); }
.faq-section { background: #fff; }
.faq-collapse { max-width: 800px; margin: 0 auto; }
.faq-collapse :deep(.el-collapse-item__header) { font-size: 1rem; font-weight: 500; }
.faq-collapse :deep(.el-collapse-item__content) { font-size: .93rem; color: var(--text-secondary); line-height: 1.8; }
@media (max-width: 768px) {
  .contact__wrapper { flex-direction: column; }
  .contact__info { flex: none; width: 100%; }
  .contact__form-row { grid-template-columns: 1fr; }
  .contact__form-card { padding: 24px; }
  .baidu-map-box { height: 320px; }
}
</style>