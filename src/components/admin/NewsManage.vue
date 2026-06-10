<!-- ========== 新闻管理页 ========== -->
<template>
  <div class="news-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-newspaper"></i> 新闻动态（共 {{ store.news.length }} 条）</span>
          <el-button type="primary" @click="openAdd">
            <el-icon><Plus /></el-icon> 发布新闻
          </el-button>
        </div>
      </template>
      <el-table :data="store.news" border stripe>
        <el-table-column prop="id" label="ID" width="60" align="center" />
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="summary" label="摘要" min-width="280" show-overflow-tooltip />
        <el-table-column prop="date" label="发布日期" width="120" align="center" />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'info'" effect="light" round size="small">
              {{ row.status ? '已发布' : '草稿' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="openEdit(row)">
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button :type="row.status ? 'warning' : 'success'" size="small" text @click="toggleStatus(row)">
              {{ row.status ? '撤回' : '发布' }}
            </el-button>
            <el-button type="danger" size="small" text @click="deleteNews(row)">
              <el-icon><Delete /></el-icon>
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="800px" :close-on-click-modal="false" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入新闻标题" />
        </el-form-item>
        <el-form-item label="摘要" prop="summary">
          <el-input v-model="form.summary" type="textarea" :rows="2" placeholder="请输入新闻摘要" />
        </el-form-item>
        <el-form-item label="正文内容" prop="content" class="editor-form-item">
          <RichTextEditor v-model="form.content" />
        </el-form-item>
        <el-row :gutter="12">
          <el-col :span="12">
            <el-form-item label="发布日期" prop="date">
              <el-date-picker v-model="form.date" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width:100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-switch v-model="form.status" active-text="发布" inactive-text="草稿" />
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
import RichTextEditor from '@/components/admin/RichTextEditor.vue'

export default {
  name: 'NewsManage',
  components: { RichTextEditor },
  data() {
    return {
      store,
      dialogVisible: false,
      dialogTitle: '',
      isEdit: false,
      editingId: null,
      form: { title: '', summary: '', content: '', date: '', status: true },
      rules: {
        title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
        summary: [{ required: true, message: '请输入摘要', trigger: 'blur' }],
        content: [{ required: true, message: '请输入正文内容', trigger: 'blur' }],
        date: [{ required: true, message: '请选择日期', trigger: 'change' }]
      }
    }
  },
  methods: {
    resetForm() {
      const today = new Date().toISOString().slice(0, 10)
      this.form = { title: '', summary: '', content: '', date: today, status: true }
    },
    openAdd() {
      this.resetForm()
      this.dialogTitle = '发布新闻'
      this.isEdit = false
      this.editingId = null
      this.dialogVisible = true
    },
    openEdit(row) {
      this.form = { title: row.title, summary: row.summary, content: row.content, date: row.date, status: row.status }
      this.dialogTitle = '编辑新闻 - ' + row.title
      this.isEdit = true
      this.editingId = row.id
      this.dialogVisible = true
    },
    handleSave() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        const data = { ...this.form, status: this.form.status ? 1 : 0 }
        if (this.isEdit) {
          api.updateNews({ id: this.editingId, ...data }).then(() => {
            const news = store.news.find(n => n.id === this.editingId)
            if (news) Object.assign(news, this.form)
          }).catch(() => {
            const news = store.news.find(n => n.id === this.editingId)
            if (news) Object.assign(news, this.form)
          }).finally(() => {
            this.dialogVisible = false
            this.$message({ type: 'success', message: '新闻已更新' })
          })
        } else {
          api.addNews(data).then((res) => {
            store.news.push({ id: res?.id || Date.now(), ...this.form })
            this.$message({ type: 'success', message: '新闻已发布' })
          }).catch(() => {
            const maxId = store.news.length > 0 ? Math.max(...store.news.map(n => n.id)) : 0
            store.news.push({ id: maxId + 1, ...this.form })
            this.$message({ type: 'success', message: '新闻已发布（离线模式）' })
          }).finally(() => { this.dialogVisible = false })
        }
      })
    },
    toggleStatus(row) {
      const newStatus = row.status ? 0 : 1
      api.updateNews({ id: row.id, status: newStatus }).then(() => {
        row.status = newStatus === 1
      }).catch(() => { row.status = !row.status })
      this.$message({ type: 'success', message: newStatus === 1 ? '新闻已发布' : '新闻已撤回' })
    },
    deleteNews(row) {
      this.$confirm('确定要删除该新闻吗？', '删除确认', {
        confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
      }).then(() => {
        api.deleteNews(row.id).then(() => {
          const index = store.news.findIndex(n => n.id === row.id)
          if (index !== -1) store.news.splice(index, 1)
        }).catch(() => {
          const index = store.news.findIndex(n => n.id === row.id)
          if (index !== -1) store.news.splice(index, 1)
        }).finally(() => {
          this.$message({ type: 'success', message: '新闻已删除' })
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
.editor-form-item :deep(.el-form-item__content) { line-height: 1; }
</style>
