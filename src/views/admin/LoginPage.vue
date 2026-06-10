<!-- ========== 后台登录页 ========== -->
<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <i class="fa-solid fa-industry login-logo"></i>
        <h2>恒源建材 · 管理后台</h2>
        <p>请输入管理员账号登录</p>
      </div>

      <el-form
        ref="formRef"
        :model="loginForm"
        :rules="rules"
        label-position="top"
        size="large"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            show-password
            :prefix-icon="Lock"
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        <el-button
          type="primary"
          size="large"
          :loading="loading"
          @click="handleLogin"
          class="login-btn"
        >
          {{ loading ? '登录中...' : '登 录' }}
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<script>
import { User, Lock } from '@element-plus/icons-vue'

export default {
  name: 'LoginPage',
  data() {
    return {
      User,
      Lock,
      loading: false,
      loginForm: {
        username: '',
        password: ''
      },
      rules: {
        username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
      }
    }
  },
  methods: {
    handleLogin() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return

        this.loading = true
        // 优先调用后端 API 登录
        import('@/api/index.js').then(({ adminLogin }) => {
          adminLogin({ username: this.loginForm.username, password: this.loginForm.password })
            .then((res) => {
              const token = typeof res === 'string' ? res : res?.token
              if (token) sessionStorage.setItem('adminToken', token)
              sessionStorage.setItem('adminLoggedIn', 'true')
              this.$message({ type: 'success', message: '登录成功，欢迎回来！' })
              this.$router.push('/admin/dashboard')
            })
            .catch(() => {
              // API 失败，降级为本地验证
              if (this.loginForm.username === 'admin' && this.loginForm.password === '123456') {
                sessionStorage.setItem('adminLoggedIn', 'true')
                this.$message({ type: 'success', message: '登录成功（离线模式）' })
                this.$router.push('/admin/dashboard')
              } else {
                this.$message({ type: 'error', message: '用户名或密码错误' })
              }
            })
            .finally(() => { this.loading = false })
        })
      })
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 40%, #dcedc8 100%);
  padding: 24px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: var(--card-radius);
  padding: 48px 40px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.login-logo {
  font-size: 2.8rem;
  color: var(--brand-primary);
  margin-bottom: 16px;
}

.login-header h2 {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.login-header p {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.login-btn {
  width: 100%;
  height: 48px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 4px;
  margin-top: 8px;
  border-radius: 12px;
}
</style>
