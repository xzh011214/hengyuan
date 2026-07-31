<template>
  <div class="advantage-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-star"></i> 核心优势管理（共 {{ total }} 条）</span>
          <el-button type="primary" @click="openAddDialog">
            <el-icon><Plus /></el-icon> 新增核心优势
          </el-button>
        </div>
      </template>
      
      <el-table :data="tableData" border stripe v-loading="loading">
        <el-table-column prop="title" label="标题" min-width="200"></el-table-column>
        <el-table-column prop="desc" label="描述" min-width="250" show-overflow-tooltip></el-table-column>
        <el-table-column prop="icon" label="图标" width="200">
          <template #default="scope">
            <div style="display: flex; align-items: center; gap: 10px;">
              <i :class="scope.row.icon" style="font-size: 20px; color: var(--brand-primary);"></i>
              <span>{{ scope.row.icon }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="sort" label="排序" width="80"></el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-switch 
              v-model="scope.row.status" 
              :active-value="1" 
              :inactive-value="0"
              @change="handleStatusChange(scope.row)"
            ></el-switch>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="openEditDialog(scope.row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(scope.row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <el-pagination
        v-model:current-page="page"
        v-model:page-size="size"
        :total="total"
        :page-sizes="[5, 10, 20]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="margin-top: 20px; justify-content: flex-end;"
      ></el-pagination>
    </el-card>
    
    <el-dialog 
      v-model="dialogVisible" 
      :title="isAdd ? '新增核心优势' : '编辑核心优势'" 
      width="600px"
      :close-on-click-modal="false"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题"></el-input>
        </el-form-item>
        <el-form-item label="描述" prop="desc">
          <el-input v-model="form.desc" type="textarea" :rows="3" placeholder="请输入描述"></el-input>
        </el-form-item>
        <el-form-item label="图标类名" prop="icon">
          <IconPicker v-model="form.icon" />
          <div style="margin-top: 8px; font-size: 12px; color: #909399;">
            提示：点击选择框可从图标库中选择
          </div>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="form.sort" :min="0" :max="999"></el-input-number>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="submitting">确认</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { 
  getAdvantageList, 
  addAdvantage, 
  updateAdvantage, 
  deleteAdvantage, 
  updateAdvantageStatus 
} from '@/api/index.js'
import IconPicker from '@/components/admin/IconPicker.vue'

const tableData = ref([])
const page = ref(1)
const size = ref(10)
const total = ref(0)
const loading = ref(false)

const dialogVisible = ref(false)
const isAdd = ref(true)
const submitting = ref(false)
const formRef = ref(null)

const form = reactive({
  id: null,
  title: '',
  desc: '',
  icon: 'fa-solid fa-star',
  sort: 0,
  status: 1
})

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  desc: [{ required: true, message: '请输入描述', trigger: 'blur' }],
  icon: [{ required: true, message: '请输入图标类名', trigger: 'blur' }]
}

const getList = async () => {
  loading.value = true
  try {
    const res = await getAdvantageList({ page: page.value, size: size.value })
    // 兼容两种返回格式：分页对象或直接数组
    if (Array.isArray(res)) {
      tableData.value = res
      total.value = res.length
    } else {
      tableData.value = res.records || []
      total.value = res.total || 0
    }
  } catch (error) {
    ElMessage.error('获取核心优势列表失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

const openAddDialog = () => {
  isAdd.value = true
  resetForm()
  dialogVisible.value = true
}

const openEditDialog = (row) => {
  isAdd.value = false
  Object.assign(form, row)
  dialogVisible.value = true
}

const resetForm = () => {
  form.id = null
  form.title = ''
  form.desc = ''
  form.icon = 'fa-solid fa-star'
  form.sort = 0
  form.status = 1
  if (formRef.value) {
    formRef.value.clearValidate()
  }
}

const submitForm = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    submitting.value = true
    try {
      if (isAdd.value) {
        await addAdvantage(form)
        ElMessage.success('新增成功')
      } else {
        await updateAdvantage(form)
        ElMessage.success('修改成功')
      }
      dialogVisible.value = false
      getList()
    } catch (error) {
      ElMessage.error(isAdd.value ? '新增失败' : '修改失败')
      console.error(error)
    } finally {
      submitting.value = false
    }
  })
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除该核心优势吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteAdvantage(id)
    ElMessage.success('删除成功')
    getList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
      console.error(error)
    }
  }
}

const handleStatusChange = async (row) => {
  try {
    await updateAdvantageStatus({ id: row.id, status: row.status })
    ElMessage.success('状态修改成功')
  } catch (error) {
    row.status = row.status === 1 ? 0 : 1
    ElMessage.error('状态修改失败')
    console.error(error)
  }
}

const handleSizeChange = (val) => {
  size.value = val
  getList()
}

const handleCurrentChange = (val) => {
  page.value = val
  getList()
}

onMounted(() => {
  getList()
})
</script>

<style scoped>
.manage-card { border-radius: var(--card-radius); }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.card-header > span { font-size: 1.05rem; font-weight: 600; }
.card-header > span i { color: var(--brand-primary); margin-right: 8px; }
</style>
