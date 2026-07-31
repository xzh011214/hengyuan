<!-- ========== 产品管理（增强版：图片/规格/特点） ========== -->
<template>
  <div class="product-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-cubes"></i> 产品列表</span>
          <el-button type="primary" @click="openAdd">
            <el-icon><Plus /></el-icon> 新增产品
          </el-button>
        </div>
      </template>
      <el-table :data="store.products" border stripe style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" align="center" />
        <el-table-column label="图片" width="100" align="center">
          <template #default="{ row }">
            <img v-if="row.image" :src="imgBase + row.image" class="product-thumb" />
            <i v-else :class="row.icon" style="font-size:1.5rem;color:#2c7a4d;"></i>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="产品名称" width="130" />
        <el-table-column label="分类" width="110">
          <template #default="{ row }">
            <el-tag type="success" effect="plain" round size="small">{{ getCatName(row.categoryId) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="产品简介" min-width="180" show-overflow-tooltip />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'info'" effect="light" round>
              {{ row.status ? '已上架' : '已下架' }}
            </el-tag>
          </template>
        </el-table-column>
        <!-- 操作列加宽，增加删除按钮 -->
        <el-table-column label="操作" width="280" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="openEdit(row)">
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button :type="row.status ? 'warning' : 'success'" size="small" text @click="toggleStatus(row)">
              <el-icon><component :is="row.status ? 'Bottom' : 'Top'" /></el-icon>
              {{ row.status ? '下架' : '上架' }}
            </el-button>
            <!-- 新增删除按钮 -->
            <el-button type="danger" size="small" text @click="handleDel(row)">
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" :close-on-click-modal="false" >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px" label-position="top">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="产品名称" prop="name">
              <el-input v-model="form.name" placeholder="请输入产品名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属分类" prop="categoryId">
              <el-select v-model="form.categoryId" placeholder="请选择分类" style="width:100%">
                <el-option v-for="c in store.categories" :key="c.id" :label="c.name" :value="c.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="图标类名" prop="icon">
              <IconPicker v-model="form.icon" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="产品图片">
              <UploadImage v-model="form.image" 
               relatedType="product" 
              :relatedId="editingId || null" 
    />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="产品简介" prop="description">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入产品简介" />
        </el-form-item>
        <el-form-item label="产品规格">
          <el-input v-model="form.specs" placeholder="如：强度等级：42.5 | 规格：DN20-DN160" />
        </el-form-item>
        <el-form-item label="产品特点">
          <el-input v-model="form.features" placeholder="如：低碳环保、高强度、抗冻性好" />
        </el-form-item>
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
import { Edit, Plus, Bottom, Top, Delete } from '@element-plus/icons-vue'
// 修正：导入路径改为 @/api/request
import { BACKEND_BASE } from '@/api/request'

export default {
  name: 'ProductManage',
  components: { UploadImage, IconPicker },
  data() {
    return {
      store,
      dialogVisible: false,
      dialogTitle: '',
      isEdit: false,
      editingId: null,
      form: { name: '', icon: '', image: '', description: '', specs: '', features: '', categoryId: null },
      rules: {
        name: [{ required: true, message: '请输入产品名称', trigger: 'blur' }],
        icon: [{ required: true, message: '请选择图标', trigger: 'change' }],
        description: [{ required: true, message: '请输入产品简介', trigger: 'blur' }],
        categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }]
      },
      // 新增图片基础地址
      imgBase: BACKEND_BASE
    }
  },
  methods: {
    resetForm() {
      this.form = { name: '', icon: '', image: '', description: '', specs: '', features: '', categoryId: null }
    },
    openAdd() {
      this.resetForm()
      this.dialogTitle = '新增产品'
      this.isEdit = false
      this.editingId = null
      this.dialogVisible = true
    },
    openEdit(row) {
      this.form = {
        name: row.name, icon: row.icon, image: row.image || '',
        description: row.description, specs: row.specs || '', features: row.features || '',
        categoryId: row.categoryId || null
      }
      this.dialogTitle = '编辑产品 - ' + row.name
      this.isEdit = true
      this.editingId = row.id
      this.dialogVisible = true
    },
   handleSave() {
  this.$refs.formRef.validate((valid) => {
    if (!valid) return
    console.log('提交的表单数据：', this.form)

    if (this.isEdit) {
      // 编辑逻辑不变
      api.updateProduct({ id: this.editingId, ...this.form, status: this.form.status ?? 1 })
        .then(() => {
          const product = store.products.find(p => p.id === this.editingId)
          if (product) Object.assign(product, { ...this.form, status: product.status })
          this.$message({ type: 'success', message: '产品信息已更新' })
        })
        .catch(() => { this.fallbackSave() })
        .finally(() => { this.dialogVisible = false })
    } else {
      // 新增逻辑
      api.addProduct({ ...this.form, status: 1 })
        .then((res) => {
          // 获取新增产品的真实ID（根据实际接口返回格式调整）
          const newId = res?.id || Date.now()
          const newProduct = { id: newId, ...this.form, status: true }
          store.products.push(newProduct)

          // ---- 补关联图片 ----
          if (this.form.image) {
            // 提取相对路径（去除前导 /upload/）
            const relativePath = this.form.image.replace(/^\/upload\//, '')
            this.updateFileRelated(relativePath, 'product', newId)
          }

          this.$message({ type: 'success', message: '产品已添加' })
        })
        .catch(() => { this.fallbackSave() })
        .finally(() => { this.dialogVisible = false })
    }
  })
},

// 新增：更新文件关联方法
async updateFileRelated(filePath, relatedType, relatedId) {
  try {
    await api.updateFileRelated(filePath, relatedType, relatedId)
    console.log('文件关联更新成功')
  } catch (err) {
    console.warn('文件关联更新失败，但产品已保存', err)
    // 不影响主流程，可忽略或提示用户
  }
},
    fallbackSave() {
      if (this.isEdit) {
        const product = store.products.find(p => p.id === this.editingId)
        if (product) Object.assign(product, { ...this.form, status: product.status })
        this.$message({ type: 'success', message: '产品信息已更新（离线模式）' })
      } else {
        const maxId = store.products.length > 0 ? Math.max(...store.products.map(p => p.id)) : 0
        store.products.push({ id: maxId + 1, ...this.form, status: true })
        this.$message({ type: 'success', message: '产品已添加（离线模式）' })
      }
    },
    getCatName(catId) {
      const cat = store.categories.find(c => c.id === catId)
      return cat ? cat.name : '-'
    },
    toggleStatus(row) {
      const newStatus = row.status ? 0 : 1
      api.updateProduct({ id: row.id, status: newStatus })
        .then(() => { row.status = newStatus === 1 })
        .catch(() => { row.status = !row.status })
      this.$message({ type: 'success', message: newStatus === 1 ? '产品已上架' : '产品已下架' })
    },
    // 新增删除产品方法
    handleDel(row) {
      this.$confirm(`确定删除产品【${row.name}】？删除后数据无法恢复`, '删除提示', {
        type: 'warning'
      }).then(async () => {
        // 调用删除接口
        await api.deleteProduct(row.id)
        // 前端列表移除当前行
        const index = this.store.products.findIndex(item => item.id === row.id)
        if (index > -1) this.store.products.splice(index, 1)
        this.$message.success('删除成功')
      }).catch(() => {
        // 取消删除无操作
      })
    }
  }
}
</script>

<style scoped>
.manage-card { border-radius: var(--card-radius); }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.card-header > span { font-size: 1.05rem; font-weight: 600; }
.card-header > span i { color: var(--brand-primary); margin-right: 8px; }
.product-thumb { width: 50px; height: 36px; object-fit: cover; border-radius: 4px; }
</style>