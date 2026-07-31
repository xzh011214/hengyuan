<template>
  <div class="file-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-file"></i> 附件管理</span>
          <div style="display: flex; gap: 10px; align-items: center;">
            <el-input
              v-model="searchKeyword"
              placeholder="按文件名搜索"
              style="width:200px"
              clearable
              @input="handleSearch"
            />
            <el-button type="primary" @click="openUploadDialog">
              <el-icon><Upload /></el-icon> 上传文件
            </el-button>
            <el-button type="primary" @click="refreshList">
              <el-icon><Refresh /></el-icon> 刷新
            </el-button>
          </div>
        </div>
      </template>

      <el-table :data="fileList" border stripe v-loading="loading">
        <el-table-column type="selection" width="55" @selection-change="handleSelectionChange" />
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column label="预览" width="80" align="center">
          <template #default="{ row }">
            <el-image
              v-if="isImage(row.fileType)"
              :src="imgBase + row.filePath"
              style="width:50px;height:36px;border-radius:4px;object-fit:cover"
              :preview-src-list="[imgBase + row.filePath]"
              fit="cover"
            />
            <el-icon v-else size="24" color="#409EFF"><Document /></el-icon>
          </template>
        </el-table-column>
        <el-table-column prop="fileName" label="文件名" min-width="150" show-overflow-tooltip />
        <el-table-column label="文件大小" width="100">
          <template #default="{ row }">
            {{ formatSize(row.fileSize) }}
          </template>
        </el-table-column>
        <el-table-column prop="fileType" label="类型" width="120" />
        <el-table-column prop="uploadTime" label="上传时间" width="170" />
        <el-table-column label="关联业务" width="140">
          <template #default="{ row }">
            <el-tag v-if="row.relatedType" size="small" type="info">
              {{ row.relatedType }} (ID: {{ row.relatedId }})
            </el-tag>
            <span v-else style="color:#999;">未关联</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default="{ row }">
            <el-button type="danger" size="small" text @click="handleDelete(row.id)">
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;">
        <el-button type="danger" plain @click="handleBatchDelete" :disabled="selectedIds.length === 0">
          批量删除
        </el-button>
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="limit"
          :total="total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="refreshList"
          @current-change="refreshList"
        />
      </div>
    </el-card>

    <!-- 上传文件对话框 -->
    <el-dialog v-model="uploadDialogVisible" title="上传文件" width="500px" destroy-on-close>
      <el-form label-width="80px">
        <el-form-item label="关联类型">
          <el-select v-model="uploadRelatedType" placeholder="请选择业务类型（可选）" clearable style="width:100%">
            <el-option label="产品" value="product" />
            <el-option label="轮播" value="banner" />
            <el-option label="展示项" value="showcase" />
            <el-option label="团队" value="team" />
            <el-option label="核心优势" value="advantage" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="关联ID" v-if="uploadRelatedType">
          <el-input v-model.number="uploadRelatedId" placeholder="请输入业务ID（可选）" type="number" />
        </el-form-item>
        <el-form-item label="选择文件">
          <el-upload
            ref="uploadRef"
            drag
            :auto-upload="false"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
            :file-list="uploadFileList"
            multiple
            accept="*"
          >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">
              拖拽文件到此处，或 <em>点击选择</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                支持任意格式文件，单个文件不超过 20MB
              </div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="uploadDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitUpload" :loading="uploading">
          {{ uploading ? '上传中...' : '确认上传' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Delete,
  Document,
  Refresh,
  Upload,
  UploadFilled
} from '@element-plus/icons-vue'
import { BACKEND_BASE } from '@/api/request'
import { getFileList, deleteFile, batchDeleteFiles, uploadFile } from '@/api/index'

export default {
  name: 'FileManage',
  components: { Delete, Document, Refresh, Upload, UploadFilled },
  data() {
    return {
      imgBase: BACKEND_BASE + '/upload/',
      fileList: [],
      total: 0,
      page: 1,
      limit: 10,
      searchKeyword: '',
      loading: false,
      selectedIds: [],

      // 上传对话框
      uploadDialogVisible: false,
      uploadFileList: [], // 已选文件列表
      uploadRelatedType: '', // 关联类型
      uploadRelatedId: null, // 关联ID
      uploading: false
    }
  },
  mounted() {
    this.refreshList()
  },
  methods: {
    // ---------- 列表加载 ----------
    refreshList() {
      this.loading = true
      const params = {
        page: this.page,
        limit: this.limit,
        keyword: this.searchKeyword
      }
      getFileList(params)
        .then((pageData) => {
          // 拦截器已解包，直接拿到 data
          this.fileList = pageData.records || []
          this.total = pageData.total || 0
        })
        .catch((err) => {
          console.error('请求异常：', err)
          ElMessage.error(err?.message || '加载失败')
        })
        .finally(() => {
          this.loading = false
        })
    },

    handleSearch() {
      this.page = 1
      this.refreshList()
    },

    // ---------- 上传文件 ----------
    openUploadDialog() {
      this.uploadDialogVisible = true
      this.uploadFileList = []
      this.uploadRelatedType = ''
      this.uploadRelatedId = null
      this.uploading = false
    },

    handleFileChange(file, fileList) {
      if (file.size > 20 * 1024 * 1024) {
        ElMessage.warning('文件大小不能超过 20MB')
        const index = fileList.findIndex((f) => f.uid === file.uid)
        if (index > -1) fileList.splice(index, 1)
        return
      }
      this.uploadFileList = fileList
    },

    handleFileRemove(file, fileList) {
      this.uploadFileList = fileList
    },

    async submitUpload() {
      if (this.uploadFileList.length === 0) {
        ElMessage.warning('请选择至少一个文件')
        return
      }
      this.uploading = true
      try {
        for (const fileItem of this.uploadFileList) {
          const rawFile = fileItem.raw
          await uploadFile(
            rawFile,
            this.uploadRelatedType || null,
            this.uploadRelatedId || null
          )
        }
        ElMessage.success('全部文件上传成功')
        this.uploadDialogVisible = false
        this.refreshList()
      } catch (err) {
        console.error('上传失败：', err)
        ElMessage.error(err?.message || '上传失败，请检查网络或联系管理员')
      } finally {
        this.uploading = false
      }
    },

    // ---------- 删除操作 ----------
    handleDelete(id) {
      ElMessageBox.confirm(
        '确定删除该文件吗？删除后物理文件也会被移除，不可恢复！',
        '提示',
        { type: 'warning' }
      )
        .then(() => {
          deleteFile(id)
            .then(() => {
              // 成功（拦截器已保证code=200）
              ElMessage.success('删除成功')
              this.refreshList()
            })
            .catch((err) => {
              ElMessage.error(err?.message || '删除失败')
            })
        })
        .catch(() => {}) // 取消确认
    },

    handleSelectionChange(selection) {
      this.selectedIds = selection.map((item) => item.id)
    },

    handleBatchDelete() {
      if (this.selectedIds.length === 0) {
        ElMessage.warning('请选择要删除的文件')
        return
      }
      ElMessageBox.confirm(
        `确定删除选中的 ${this.selectedIds.length} 个文件吗？不可恢复！`,
        '批量删除',
        { type: 'warning' }
      )
        .then(() => {
          batchDeleteFiles(this.selectedIds)
            .then(() => {
              ElMessage.success('批量删除成功')
              this.refreshList()
            })
            .catch((err) => {
              ElMessage.error(err?.message || '批量删除失败')
            })
        })
        .catch(() => {})
    },

    // ---------- 辅助方法 ----------
    isImage(fileType) {
      return fileType && fileType.startsWith('image/')
    },

    formatSize(bytes) {
      if (!bytes) return '-'
      const units = ['B', 'KB', 'MB', 'GB']
      let size = bytes
      let unitIndex = 0
      while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024
        unitIndex++
      }
      return size.toFixed(1) + ' ' + units[unitIndex]
    }
  }
}
</script>

<style scoped>
.manage-card {
  border-radius: var(--card-radius);
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.card-header > span {
  font-size: 1.05rem;
  font-weight: 600;
}
.card-header > span i {
  color: var(--brand-primary);
  margin-right: 8px;
}
</style>