<template>
  <div class="showcase-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-image"></i> 展示项管理（共 {{ total }} 条）</span>
          <el-button type="primary" @click="openAddDialog">
            <el-icon><Plus /></el-icon> 新增展示项
          </el-button>
        </div>
      </template>
      
      <el-table :data="tableData" border stripe v-loading="loading">
        <el-table-column prop="tag" label="标签" width="120"></el-table-column>
        <el-table-column prop="title" label="标题" min-width="200"></el-table-column>
        <el-table-column prop="image" label="图片" width="120">
          <template #default="scope">
            <el-image 
              :src="getImageUrl(scope.row.image)" 
              style="width: 80px; height: 60px" 
              fit="cover"
              preview-teleported
            >
              <template #error>
                <div class="image-error">无图片</div>
              </template>
            </el-image>
          </template>
        </el-table-column>
        <el-table-column prop="linkText" label="链接文字" width="120"></el-table-column>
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
      :title="isAdd ? '新增展示项' : '编辑展示项'" 
      width="700px"
      :close-on-click-modal="false"
    >
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="标签" prop="tag">
          <el-input v-model="form.tag" placeholder="例如：工程案例"></el-input>
        </el-form-item>
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入标题"></el-input>
        </el-form-item>
        <el-form-item label="描述" prop="desc">
          <el-input v-model="form.desc" type="textarea" :rows="3" placeholder="请输入描述"></el-input>
        </el-form-item>
        <el-form-item label="链接文字" prop="linkText">
          <el-input v-model="form.linkText" placeholder="例如：查看更多"></el-input>
        </el-form-item>
        <el-form-item label="图片" prop="image">
          <UploadImage v-model="form.image" />
        </el-form-item>
        <el-form-item label="覆盖层背景色" prop="overlay">
          <div style="display: flex; gap: 10px; align-items: center;">
            <el-color-picker v-model="form.overlayColor" show-alpha @change="updateOverlay" />
            <el-input v-model="form.overlay" placeholder="渐变效果会自动生成" readonly style="flex: 1;" />
          </div>
          <div style="margin-top: 8px; font-size: 12px; color: #909399;">
            提示：选择主色调后，系统会自动生成渐变效果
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
  getShowcaseList, 
  addShowcase, 
  updateShowcase, 
  deleteShowcase, 
  updateShowcaseStatus 
} from '@/api/index.js'
import UploadImage from '@/components/admin/UploadImage.vue'
import { BACKEND_BASE } from '@/api/request.js'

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
  tag: '',
  title: '',
  desc: '',
  linkText: '查看更多',
  image: '',
  overlay: 'linear-gradient(135deg, rgba(44,122,77,.85) 0%, rgba(0,0,0,.3) 100%)',
  overlayColor: 'rgba(44, 122, 77, 0.85)',
  sort: 0,
  status: 1
})

const rules = {
  tag: [{ required: true, message: '请输入标签', trigger: 'blur' }],
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  desc: [{ required: true, message: '请输入描述', trigger: 'blur' }],
  image: [{ required: true, message: '请上传图片', trigger: 'change' }]
}

const getList = async () => {
  loading.value = true
  try {
    const res = await getShowcaseList({ page: page.value, size: size.value })
    // 兼容两种返回格式：分页对象或直接数组
    if (Array.isArray(res)) {
      tableData.value = res
      total.value = res.length
    } else {
      tableData.value = res.records || []
      total.value = res.total || 0
    }
  } catch (error) {
    ElMessage.error('获取展示项列表失败')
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
  // 从 overlay 中提取主色调
  if (row.overlay) {
    const match = row.overlay.match(/rgba?\(([^)]+)\)/)
    if (match) {
      form.overlayColor = `rgba(${match[1]})`
    }
  }
  dialogVisible.value = true
}

const resetForm = () => {
  form.id = null
  form.tag = ''
  form.title = ''
  form.desc = ''
  form.linkText = '查看更多'
  form.image = ''
  form.overlay = 'linear-gradient(135deg, rgba(44,122,77,.85) 0%, rgba(0,0,0,.3) 100%)'
  form.overlayColor = 'rgba(44, 122, 77, 0.85)'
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
        await addShowcase(form)
        ElMessage.success('新增成功')
      } else {
        await updateShowcase(form)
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
    await ElMessageBox.confirm('确定要删除该展示项吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteShowcase(id)
    ElMessage.success('删除成功')
    getList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
      console.error(error)
    }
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

const handleStatusChange = async (row) => {
  try {
    await updateShowcaseStatus({ id: row.id, status: row.status })
    ElMessage.success('状态修改成功')
  } catch (error) {
    row.status = row.status === 1 ? 0 : 1
    ElMessage.error('状态修改失败')
    console.error(error)
  }
}

// 根据选择的颜色生成渐变效果
const updateOverlay = (color) => {
  if (!color) return
  
  // 将颜色转换为 rgba 格式
  let rgba = color
  if (color.startsWith('#')) {
    // 十六进制转 RGB
    const hex = color.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    rgba = `rgba(${r}, ${g}, ${b}, 0.85)`
  }
  
  // 生成渐变效果
  form.overlay = `linear-gradient(135deg, ${rgba} 0%, rgba(0,0,0,.3) 100%)`
}

const getImageUrl = (url) => {
  if (!url) return ''
  if (url.startsWith('http')) return url
  return `${BACKEND_BASE}${url}`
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

.image-error {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 60px;
  background: #f5f7fa;
  color: #909399;
  font-size: 12px;
}
</style>
