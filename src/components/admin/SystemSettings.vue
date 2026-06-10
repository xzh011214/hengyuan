<!-- ========== 系统设置页 ========== -->
<template>
  <div class="settings-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <span><i class="fa-solid fa-cog"></i> 站点信息设置</span>
      </template>
      <el-form label-position="top" label-width="100px">
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12">
            <el-form-item label="网站标题">
              <el-input v-model="form.siteTitle" placeholder="请输入网站标题" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12">
            <el-form-item label="官网标语">
              <el-input v-model="form.slogan" placeholder="请输入官网标语" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="联系地址">
          <el-input v-model="form.contactAddress" placeholder="请输入联系地址" />
        </el-form-item>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12">
            <el-form-item label="联系电话">
              <el-input v-model="form.contactPhone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12">
            <el-form-item label="联系邮箱">
              <el-input v-model="form.contactEmail" placeholder="请输入联系邮箱" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="工作时间">
          <el-input v-model="form.workingHours" placeholder="请输入工作时间" />
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 加载页配置 -->
    <el-card shadow="never" class="manage-card" style="margin-top:20px;">
      <template #header>
        <span><i class="fa-solid fa-spinner"></i> 加载页配置（首页入场动画）</span>
      </template>
      <el-form label-position="top">
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12">
            <el-form-item label="品牌名称">
              <el-input v-model="form.loadingTitle" placeholder="如：恒源建材" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12">
            <el-form-item label="英文副标题">
              <el-input v-model="form.loadingSubtitle" placeholder="如：HENGYUAN BUILDING MATERIALS" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12">
            <el-form-item label="标语">
              <el-input v-model="form.loadingTagline" placeholder="如：绿色建材 · 品质筑家" />
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12">
            <el-form-item label="图标类名">
              <IconPicker v-model="form.loadingIcon" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12">
            <el-form-item label="背景渐变色1">
              <el-color-picker v-model="form.loadingBgColor1" />
              <span style="margin-left:8px;font-size:.85rem;color:#909399;">深色</span>
            </el-form-item>
          </el-col>
          <el-col :xs="24" :sm="12">
            <el-form-item label="背景渐变色2">
              <el-color-picker v-model="form.loadingBgColor2" />
              <span style="margin-left:8px;font-size:.85rem;color:#909399;">亮色</span>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <div class="form-actions">
      <el-button type="primary" size="large" @click="handleSave">
        <el-icon><Check /></el-icon> 保存配置
      </el-button>
      <el-button size="large" @click="resetForm">
        <el-icon><Refresh /></el-icon> 恢复默认
      </el-button>
    </div>
  </div>
</template>

<script>
import { store, api } from '@/stores/data.js'
import IconPicker from '@/components/admin/IconPicker.vue'

const defaultSettings = JSON.parse(JSON.stringify(store.settings))

export default {
  name: 'SystemSettings',
  components: { IconPicker },
  data() {
    return {
      form: JSON.parse(JSON.stringify(store.settings))
    }
  },
  methods: {
    handleSave() {
      api.updateSettings({ id: 1, ...this.form }).then(() => {
        Object.assign(store.settings, this.form)
        this.$message({ type: 'success', message: '系统设置已更新，前台内容将同步生效' })
      }).catch(() => {
        Object.assign(store.settings, this.form)
        this.$message({ type: 'success', message: '系统设置已更新（离线模式）' })
      })
    },
    resetForm() {
      this.form = JSON.parse(JSON.stringify(defaultSettings))
      this.$message({ type: 'info', message: '已恢复默认配置' })
    }
  }
}
</script>

<style scoped>
.manage-card {
  border-radius: var(--card-radius);
}

.manage-card :deep(.el-card__header) {
  font-size: 1.05rem;
  font-weight: 600;
}

.manage-card :deep(.el-card__header) i {
  color: var(--brand-primary);
  margin-right: 8px;
}

.form-actions {
  display: flex;
  gap: 16px;
  margin-top: 24px;
}
</style>
