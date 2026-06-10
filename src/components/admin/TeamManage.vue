<!-- ========== 团队管理页 ========== -->
<template>
  <div class="team-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-users"></i> 团队成员（共 {{ store.teamMembers.length }} 人）</span>
          <el-button type="primary" @click="openAdd">
            <el-icon><Plus /></el-icon> 添加成员
          </el-button>
        </div>
      </template>
      <el-table :data="store.teamMembers" border stripe>
        <el-table-column prop="id" label="ID" width="60" align="center" />
        <el-table-column label="头像" width="80" align="center">
          <template #default="{ row }">
            <div class="member-avatar">
              <i :class="row.icon"></i>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="title" label="职位" width="140" />
        <el-table-column prop="desc" label="简介" min-width="260" show-overflow-tooltip />
        <el-table-column label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'info'" effect="light" round size="small">
              {{ row.status ? '展示中' : '已隐藏' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="220" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="openEdit(row)">
              <el-icon><Edit /></el-icon> 编辑
            </el-button>
            <el-button :type="row.status ? 'warning' : 'success'" size="small" text @click="toggleStatus(row)">
              {{ row.status ? '隐藏' : '展示' }}
            </el-button>
            <el-button type="danger" size="small" text @click="deleteMember(row)">
              <el-icon><Delete /></el-icon>
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="520px" :close-on-click-modal="false" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入成员姓名" />
        </el-form-item>
        <el-form-item label="职位" prop="title">
          <el-input v-model="form.title" placeholder="请输入职位名称" />
        </el-form-item>
        <el-form-item label="简介" prop="desc">
          <el-input v-model="form.desc" type="textarea" :rows="3" placeholder="请输入成员简介" />
        </el-form-item>
        <el-form-item label="头像图标" prop="icon">
          <IconPicker v-model="form.icon" />
        </el-form-item>
        <el-form-item label="展示状态">
          <el-switch v-model="form.status" active-text="展示" inactive-text="隐藏" />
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
  components: { IconPicker },
  name: 'TeamManage',
  data() {
    return {
      store,
      dialogVisible: false,
      dialogTitle: '',
      isEdit: false,
      editingId: null,
      form: { name: '', title: '', desc: '', icon: 'fa-solid fa-user-tie', status: true },
      rules: {
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        title: [{ required: true, message: '请输入职位', trigger: 'blur' }],
        desc: [{ required: true, message: '请输入简介', trigger: 'blur' }],
        icon: [{ required: true, message: '请输入图标类名', trigger: 'blur' }]
      }
    }
  },
  methods: {
    resetForm() {
      this.form = { name: '', title: '', desc: '', icon: 'fa-solid fa-user-tie', status: true }
    },
    openAdd() {
      this.resetForm()
      this.dialogTitle = '添加成员'
      this.isEdit = false
      this.editingId = null
      this.dialogVisible = true
    },
    openEdit(row) {
      this.form = { name: row.name, title: row.title, desc: row.desc, icon: row.icon, status: row.status }
      this.dialogTitle = '编辑成员 - ' + row.name
      this.isEdit = true
      this.editingId = row.id
      this.dialogVisible = true
    },
    handleSave() {
      this.$refs.formRef.validate((valid) => {
        if (!valid) return
        const data = { ...this.form, status: this.form.status ? 1 : 0, description: this.form.desc }
        if (this.isEdit) {
          api.updateTeamMember({ id: this.editingId, ...data }).then(() => {
            const member = store.teamMembers.find(m => m.id === this.editingId)
            if (member) Object.assign(member, { ...this.form, desc: this.form.desc })
          }).catch(() => {
            const member = store.teamMembers.find(m => m.id === this.editingId)
            if (member) Object.assign(member, { ...this.form, desc: this.form.desc })
          }).finally(() => {
            this.dialogVisible = false
            this.$message({ type: 'success', message: '成员信息已更新' })
          })
        } else {
          api.addTeamMember(data).then((res) => {
            store.teamMembers.push({ id: res?.id || Date.now(), ...this.form, desc: this.form.desc })
            this.$message({ type: 'success', message: '成员已添加' })
          }).catch(() => {
            const maxId = store.teamMembers.length > 0 ? Math.max(...store.teamMembers.map(m => m.id)) : 0
            store.teamMembers.push({ id: maxId + 1, ...this.form, desc: this.form.desc })
            this.$message({ type: 'success', message: '成员已添加（离线模式）' })
          }).finally(() => { this.dialogVisible = false })
        }
      })
    },
    toggleStatus(row) {
      const newStatus = row.status ? 0 : 1
      api.updateTeamMember({ id: row.id, status: newStatus }).then(() => {
        row.status = newStatus === 1
      }).catch(() => { row.status = !row.status })
      this.$message({ type: 'success', message: newStatus === 1 ? '成员已显示' : '成员已隐藏' })
    },
    deleteMember(row) {
      this.$confirm('确定要删除该成员吗？', '删除确认', {
        confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
      }).then(() => {
        api.deleteTeamMember(row.id).then(() => {
          const index = store.teamMembers.findIndex(m => m.id === row.id)
          if (index !== -1) store.teamMembers.splice(index, 1)
        }).catch(() => {
          const index = store.teamMembers.findIndex(m => m.id === row.id)
          if (index !== -1) store.teamMembers.splice(index, 1)
        }).finally(() => { this.$message({ type: 'success', message: '成员已删除' }) })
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
.member-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-light));
  display: inline-flex; align-items: center; justify-content: center;
}
.member-avatar i { font-size: 1rem; color: #fff; }
</style>
