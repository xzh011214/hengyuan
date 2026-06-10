<!-- ========== 企业信息管理页 ========== -->
<template>
  <div class="enterprise-manage">
    <!-- 企业介绍 -->
    <el-card shadow="never" class="manage-card">
      <template #header>
        <span><i class="fa-solid fa-building"></i> 企业介绍</span>
      </template>
      <el-form label-position="top">
        <el-form-item label="公司简介">
          <el-input
            v-model="form.intro"
            type="textarea"
            :rows="5"
            placeholder="请输入公司简介"
          />
        </el-form-item>
        <el-form-item label="企业使命">
          <el-input
            v-model="form.mission"
            type="textarea"
            :rows="2"
            placeholder="请输入企业使命"
          />
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 核心数据 -->
    <el-card shadow="never" class="manage-card" style="margin-top: 20px;">
      <template #header>
        <span><i class="fa-solid fa-chart-bar"></i> 核心数据</span>
      </template>
      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" v-for="item in statFields" :key="item.key">
          <el-form-item :label="item.label" style="margin-bottom: 16px;">
            <el-input-number
              v-model="form.stats[item.key]"
              :min="0"
              :step="item.step"
              style="width: 100%;"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>

    <!-- 操作按钮 -->
    <div class="form-actions">
      <el-button type="primary" size="large" @click="handleSave">
        <el-icon><Check /></el-icon> 保存修改
      </el-button>
      <el-button size="large" @click="resetForm">
        <el-icon><Refresh /></el-icon> 恢复默认
      </el-button>
    </div>
  </div>
</template>

<script>
import { store, api } from '@/stores/data.js'

// 保存初始值用于恢复默认
const defaultEnterpriseInfo = JSON.parse(JSON.stringify(store.enterpriseInfo))

export default {
  name: 'EnterpriseInfo',
  data() {
    return {
      form: JSON.parse(JSON.stringify(store.enterpriseInfo)),
      saving: false,
      statFields: [
        { key: 'projects', label: '合作项目数', step: 10 },
        { key: 'patents', label: '技术专利数', step: 1 },
        { key: 'factories', label: '生产基地数', step: 1 },
        { key: 'clients', label: '服务客户数', step: 100 },
        { key: 'carbonReduction', label: '年减排量（吨）', step: 1000 },
        { key: 'coverageCities', label: '覆盖城市数', step: 1 }
      ]
    }
  },
  methods: {
    handleSave() {
      this.saving = true
      api.updateEnterpriseInfo({
        id: 1,
        intro: this.form.intro,
        mission: this.form.mission,
        projects: this.form.stats.projects,
        patents: this.form.stats.patents,
        factories: this.form.stats.factories,
        clients: this.form.stats.clients,
        carbonReduction: this.form.stats.carbonReduction,
        coverageCities: this.form.stats.coverageCities
      }).then(() => {
        store.enterpriseInfo.intro = this.form.intro
        store.enterpriseInfo.mission = this.form.mission
        Object.assign(store.enterpriseInfo.stats, this.form.stats)
        this.$message({ type: 'success', message: '企业信息已更新' })
      }).catch(() => {
        // 降级本地保存
        store.enterpriseInfo.intro = this.form.intro
        store.enterpriseInfo.mission = this.form.mission
        Object.assign(store.enterpriseInfo.stats, this.form.stats)
        this.$message({ type: 'success', message: '企业信息已更新（离线模式）' })
      }).finally(() => { this.saving = false })
    },
    resetForm() {
      this.form = JSON.parse(JSON.stringify(defaultEnterpriseInfo))
      this.$message({ type: 'info', message: '已恢复默认数据' })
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
