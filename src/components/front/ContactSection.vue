<!-- ========== 联系我们区域 ========== -->
<template>
  <section id="contact" class="contact section-padding">
    <div class="container">
      <h2 class="section-title">联系我们</h2>
      <p class="section-subtitle">期待与您的合作，欢迎随时联系我们</p>

      <div class="contact__wrapper">
        <!-- 左侧：联系信息 -->
        <div class="contact__info">
          <div class="contact__info-card">
            <i class="fa-solid fa-location-dot"></i>
            <div>
              <h4>公司地址</h4>
              <p>{{ settings.contactAddress }}</p>
            </div>
          </div>
          <div class="contact__info-card">
            <i class="fa-solid fa-phone"></i>
            <div>
              <h4>联系电话</h4>
              <p>{{ settings.contactPhone }}</p>
            </div>
          </div>
          <div class="contact__info-card">
            <i class="fa-solid fa-envelope"></i>
            <div>
              <h4>电子邮箱</h4>
              <p>{{ settings.contactEmail }}</p>
            </div>
          </div>
          <div class="contact__info-card">
            <i class="fa-solid fa-clock"></i>
            <div>
              <h4>工作时间</h4>
              <p>{{ settings.workingHours }}</p>
            </div>
          </div>

          <!-- 社交图标 -->
          <div class="contact__social">
            <a href="#" title="微信"><i class="fa-brands fa-weixin"></i></a>
            <a href="#" title="微博"><i class="fa-brands fa-weibo"></i></a>
            <a href="#" title="抖音"><i class="fa-brands fa-tiktok"></i></a>
            <a href="#" title="QQ"><i class="fa-brands fa-qq"></i></a>
          </div>
        </div>

        <!-- 右侧：留言表单 -->
        <div class="contact__form-wrap">
          <div class="contact__form-card">
            <h3 class="contact__form-title">在线留言</h3>
            <p class="contact__form-subtitle">如有任何需求或疑问，请填写下方表单，我们会尽快与您联系</p>

            <el-form
              ref="formRef"
              :model="form"
              :rules="rules"
              label-position="top"
              @submit.prevent="submitForm"
            >
              <div class="contact__form-row">
                <el-form-item label="姓名" prop="name">
                  <el-input
                    v-model="form.name"
                    placeholder="请输入您的姓名"
                    prefix-icon="User"
                  />
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                  <el-input
                    v-model="form.email"
                    placeholder="请输入您的邮箱"
                    prefix-icon="Message"
                  />
                </el-form-item>
              </div>
              <el-form-item label="电话" prop="phone">
                <el-input
                  v-model="form.phone"
                  placeholder="请输入您的联系电话"
                  prefix-icon="Phone"
                />
              </el-form-item>
              <el-form-item label="留言内容" prop="message">
                <el-input
                  v-model="form.message"
                  type="textarea"
                  :rows="5"
                  placeholder="请输入您想咨询的内容或需求..."
                />
              </el-form-item>
              <el-button
                type="primary"
                size="large"
                :loading="submitting"
                @click="submitForm"
                class="contact__submit-btn"
              >
                <i class="fa-solid fa-paper-plane"></i> 提交留言
              </el-button>
            </el-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { store, getNextMessageId, api } from '@/stores/data.js'

export default {
  name: 'ContactSection',
  data() {
    return {
      submitting: false,
      form: {
        name: '',
        email: '',
        phone: '',
        message: ''
      },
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
      }
    }
  },
  computed: {
    settings() {
      return store.settings
    }
  },
  methods: {
    submitForm() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        this.submitting = true
        api.submitMessage({
          name: this.form.name, email: this.form.email,
          phone: this.form.phone, message: this.form.message
        }).then(() => {
          this.$message({ type: 'success', message: '留言已成功提交，我们会尽快与您联系！' })
          this.$refs.formRef.resetFields()
        }).catch(() => {
          store.messages.push({
            id: getNextMessageId(),
            name: this.form.name, email: this.form.email,
            phone: this.form.phone, message: this.form.message,
            date: new Date().toLocaleString('zh-CN', { hour12: false }), read: false
          })
          this.$message({ type: 'success', message: '留言已提交（离线模式）' })
          this.$refs.formRef.resetFields()
        }).finally(() => { this.submitting = false })
      })
    }
  }
}
</script>

<style scoped>
.contact {
  background: var(--accent-light-gray);
}

.contact__wrapper {
  display: flex;
  gap: 40px;
  align-items: flex-start;
}

/* 左侧联系信息 */
.contact__info {
  flex: 0 0 360px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.contact__info-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  background: #fff;
  padding: 20px;
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
}

.contact__info-card > i {
  font-size: 1.3rem;
  color: var(--brand-primary);
  margin-top: 3px;
  width: 24px;
  text-align: center;
}

.contact__info-card h4 {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.contact__info-card p {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.contact__social {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.contact__social a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #fff;
  color: var(--brand-primary);
  font-size: 1.2rem;
  box-shadow: var(--card-shadow);
  transition: all 0.3s ease;
}

.contact__social a:hover {
  background: var(--brand-primary);
  color: #fff;
  transform: translateY(-2px);
}

/* 右侧表单 */
.contact__form-wrap {
  flex: 1;
}

.contact__form-card {
  background: #fff;
  border-radius: var(--card-radius);
  padding: 40px;
  box-shadow: var(--card-shadow);
}

.contact__form-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.contact__form-subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 28px;
}

.contact__form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 20px;
}

.contact__submit-btn {
  width: 100%;
  height: 48px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 1px;
  border-radius: 12px;
}

.contact__submit-btn i {
  margin-right: 6px;
}

/* 覆盖 Element Plus 表单样式 */
.contact__form-card :deep(.el-form-item__label) {
  font-weight: 500;
  color: var(--text-primary);
}

.contact__form-card :deep(.el-input .el-input__wrapper) {
  border-radius: 10px;
}

@media (max-width: 768px) {
  .contact__wrapper {
    flex-direction: column;
  }

  .contact__info {
    flex: none;
    width: 100%;
  }

  .contact__form-row {
    grid-template-columns: 1fr;
  }

  .contact__form-card {
    padding: 24px;
  }
}
</style>
