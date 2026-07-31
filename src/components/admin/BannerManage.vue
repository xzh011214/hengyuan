<!-- ========== 轮播图管理（支持图片） ========== -->
<template>
  <div class="banner-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-images"></i> 首页轮播图（共 {{ store.banners.length }} 张）</span>
        </div>
      </template>
      <el-table :data="store.banners" border stripe>
        <el-table-column prop="id" label="ID" width="60" align="center" />
        <el-table-column label="预览" width="160" align="center">
          <template #default="{ row }">
            <div class="banner-preview" v-if="row.image">
              <img :src="row.image" alt="" />
              <div class="banner-preview__overlay" :style="{ background: `linear-gradient(135deg, ${row.gradientFrom}99, ${row.gradientTo}99)` }"></div>
            </div>
            <div class="banner-preview banner-preview--color" v-else :style="{ background: `linear-gradient(135deg, ${row.gradientFrom}, ${row.gradientTo})` }">
              <i :class="row.icon" style="color:#fff;font-size:1.2rem;"></i>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="标题" width="180" show-overflow-tooltip />
        <el-table-column prop="subtitle" label="描述" min-width="200" show-overflow-tooltip />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'info'" effect="light" round size="small">
              {{ row.status ? '启用' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="openEdit(row)">
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button :type="row.status ? 'warning' : 'success'" size="small" text @click="toggleStatus(row)">
              {{ row.status ? '停用' : '启用' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="560px" :close-on-click-modal="false" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入轮播图标题" />
        </el-form-item>
        <el-form-item label="描述" prop="subtitle">
          <el-input v-model="form.subtitle" type="textarea" :rows="2" placeholder="请输入轮播图描述" />
        </el-form-item>
        <el-form-item label="轮播图片" prop="image">
          <!-- 添加关联参数 -->
          <UploadImage 
            v-model="form.image" 
            relatedType="banner" 
            :relatedId="editingId" 
          />
        </el-form-item>
        <el-form-item label="图标类名">
          <IconPicker v-model="form.icon" />
        </el-form-item>
        <el-row :gutter="12">
          <el-col :span="12">
            <el-form-item label="渐变起始色">
              <el-color-picker v-model="form.gradientFrom" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="渐变结束色">
              <el-color-picker v-model="form.gradientTo" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { store, api } from '@/stores/data.js'
import UploadImage from '@/components/admin/UploadImage.vue'
import IconPicker from '@/components/admin/IconPicker.vue'

export default {
  name: 'BannerManage',
  components: { UploadImage, IconPicker },
  data() {
    return {
      store,
      dialogVisible: false,
      dialogTitle: '',
      editingId: null,
      form: { title: '', subtitle: '', image: '', icon: '', gradientFrom: '#2c7a4d', gradientTo: '#3d9a6a' },
      rules: {
        title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
        subtitle: [{ required: true, message: '请输入描述', trigger: 'blur' }]
      }
    }
  },
  methods: {
    openEdit(row) {
      this.editingId = row.id
      this.dialogTitle = '编辑轮播图 - ' + row.title
      this.form = {
        title: row.title, subtitle: row.subtitle, image: row.image || '',
        icon: row.icon, gradientFrom: row.gradientFrom, gradientTo: row.gradientTo
      }
      this.dialogVisible = true
    },
    handleSave() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        const data = { id: this.editingId, ...this.form, status: this.form.status ? 1 : 0 }
        api.updateBanner(data).then(() => {
          const banner = store.banners.find(b => b.id === this.editingId)
          if (banner) Object.assign(banner, this.form)
        }).catch(() => {
          const banner = store.banners.find(b => b.id === this.editingId)
          if (banner) Object.assign(banner, this.form)
        }).finally(() => {
          this.dialogVisible = false
          this.$message({ type: 'success', message: '轮播图已更新' })
        })
      })
    },
    toggleStatus(row) {
      const newStatus = row.status ? 0 : 1
      api.updateBanner({ id: row.id, status: newStatus }).then(() => {
        row.status = newStatus === 1
      }).catch(() => { row.status = !row.status })
      this.$message({ type: 'success', message: newStatus === 1 ? '轮播图已启用' : '轮播图已停用' })
    }
  }
}
</script>

<style scoped>
.manage-card { border-radius: var(--card-radius); }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.card-header > span { font-size: 1.05rem; font-weight: 600; }
.card-header > span i { color: var(--brand-primary); margin-right: 8px; }
.banner-preview {
  width: 130px; height: 60px; border-radius: 8px; overflow: hidden;
  display: flex; align-items: center; justify-content: center; margin: 0 auto; position: relative;
}
.banner-preview img { width: 100%; height: 100%; object-fit: cover; }
.banner-preview__overlay { position: absolute; inset: 0; }
.banner-preview--color { display: flex; align-items: center; justify-content: center; }
.form-tip { font-size: .8rem; color: var(--text-muted); margin-top: 4px; }
</style>