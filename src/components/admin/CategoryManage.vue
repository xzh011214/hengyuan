<!-- ========== 商品分类管理 ========== -->
<template>
  <div class="category-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-layer-group"></i> 商品分类（共 {{ store.categories.length }} 个）</span>
          <el-button type="primary" @click="openAdd">
            <el-icon><Plus /></el-icon> 新增分类
          </el-button>
        </div>
      </template>
      <el-table :data="sortedCategories" border stripe>
        <el-table-column prop="id" label="ID" width="70" align="center" />
        <el-table-column label="图标" width="80" align="center">
          <template #default="{ row }">
            <i :class="row.icon" style="font-size:1.4rem;color:#2c7a4d;"></i>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="分类名称" width="160" />
        <el-table-column prop="sort" label="排序" width="80" align="center" />
        <el-table-column label="产品数量" width="100" align="center">
          <template #default="{ row }">
            <el-tag type="success" effect="light" round>
              {{ getProductCount(row.id) }} 款
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="openEdit(row)">
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button type="danger" size="small" text @click="deleteCategory(row)">
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="480px" :close-on-click-modal="false" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="分类名称" prop="name">
          <el-input v-model="form.name" placeholder="如：水泥、瓷砖、防水材料" />
        </el-form-item>
        <el-form-item label="图标类名" prop="icon">
          <IconPicker v-model="form.icon" />
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="1" :max="99" style="width:100%" />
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
import IconPicker from '@/components/admin/IconPicker.vue'

export default {
  name: 'CategoryManage',
  components: { IconPicker },
  data() {
    return {
      store,
      dialogVisible: false,
      dialogTitle: '',
      isEdit: false,
      editingId: null,
      form: { name: '', icon: 'fa-solid fa-cubes', sort: 1 },
      rules: {
        name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
        icon: [{ required: true, message: '请输入图标类名', trigger: 'blur' }]
      }
    }
  },
  computed: {
    sortedCategories() {
      return [...store.categories].sort((a, b) => a.sort - b.sort)
    }
  },
  methods: {
    getProductCount(catId) {
      return store.products.filter(p => p.categoryId === catId).length
    },
    resetForm() {
      const maxSort = store.categories.length > 0
        ? Math.max(...store.categories.map(c => c.sort)) + 1
        : 1
      this.form = { name: '', icon: 'fa-solid fa-cubes', sort: maxSort }
    },
    openAdd() {
      this.resetForm()
      this.dialogTitle = '新增分类'
      this.isEdit = false
      this.editingId = null
      this.dialogVisible = true
    },
    openEdit(row) {
      this.form = { name: row.name, icon: row.icon, sort: row.sort }
      this.dialogTitle = '编辑分类 - ' + row.name
      this.isEdit = true
      this.editingId = row.id
      this.dialogVisible = true
    },
    handleSave() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        if (this.isEdit) {
          api.updateCategory({ id: this.editingId, ...this.form })
            .then(() => {
              const cat = store.categories.find(c => c.id === this.editingId)
              if (cat) Object.assign(cat, this.form)
              this.$message({ type: 'success', message: '分类已更新' })
            }).catch(() => {
              const cat = store.categories.find(c => c.id === this.editingId)
              if (cat) Object.assign(cat, this.form)
              this.$message({ type: 'success', message: '分类已更新（离线模式）' })
            })
        } else {
          api.addCategory(this.form)
            .then((res) => {
              store.categories.push({ id: res?.id || Date.now(), ...this.form })
              this.$message({ type: 'success', message: '分类已添加' })
            }).catch(() => {
              const maxId = store.categories.length > 0 ? Math.max(...store.categories.map(c => c.id)) : 0
              store.categories.push({ id: maxId + 1, ...this.form })
              this.$message({ type: 'success', message: '分类已添加（离线模式）' })
            })
        }
        this.dialogVisible = false
      })
    },
    deleteCategory(row) {
      const count = this.getProductCount(row.id)
      if (count > 0) {
        this.$message({ type: 'warning', message: `该分类下有 ${count} 款产品，请先移除产品再删除分类` })
        return
      }
      this.$confirm('确定要删除该分类吗？', '删除确认', {
        confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
      }).then(() => {
        api.deleteCategory(row.id)
          .then(() => {
            const idx = store.categories.findIndex(c => c.id === row.id)
            if (idx !== -1) store.categories.splice(idx, 1)
            this.$message({ type: 'success', message: '分类已删除' })
          }).catch(() => {
            const idx = store.categories.findIndex(c => c.id === row.id)
            if (idx !== -1) store.categories.splice(idx, 1)
            this.$message({ type: 'success', message: '分类已删除（离线模式）' })
          })
      }).catch(() => {})
    }
  }
}
</script>

<style scoped>
.manage-card { border-radius: var(--card-radius); }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.card-header > span { font-size: 1.05rem; font-weight: 600; }
.card-header > span i { color: var(--brand-primary); margin-right: 8px; }
</style>
