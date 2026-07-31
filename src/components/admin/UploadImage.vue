<template>
  <div class="upload-image">
    <div
      class="upload-zone"
      :class="{ 'upload-zone--has-file': previewUrl, 'upload-zone--dragover': isDragover, 'is-loading': loading }"
      @click="triggerInput"
      @dragover.prevent="isDragover = true"
      @dragleave.prevent="isDragover = false"
      @drop.prevent="handleDrop"
    >
      <!-- 加载中 -->
      <div v-if="loading" class="loading-mask">
        <el-icon class="loading-icon" :size="28"><Loading /></el-icon>
        <p>上传中...</p>
      </div>

      <template v-else-if="previewUrl">
        <img :src="imgBase + previewUrl" class="upload-preview" />
        <div class="upload-overlay">
          <el-icon :size="20"><Edit /></el-icon>
          <span>点击更换图片</span>
        </div>
      </template>

      <template v-else>
        <i class="fa-solid fa-cloud-arrow-up upload-zone__icon"></i>
        <p class="upload-zone__title">点击或拖拽图片上传</p>
        <p class="upload-zone__hint">仅支持 JPG / PNG 格式，大小不超过 5MB</p>
      </template>
    </div>

    <div class="upload-actions" v-if="previewUrl && !loading">
      <el-button size="small" @click.stop="triggerInput">
        <el-icon><Refresh /></el-icon> 重新选择
      </el-button>
      <el-button size="small" type="danger" @click.stop="clearFile">
        <el-icon><Delete /></el-icon> 移除图片
      </el-button>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/jpeg,image/png"
      style="display:none"
      @change="handleFileChange"
    />

    <p v-if="errorMsg" class="upload-error">{{ errorMsg }}</p>
  </div>
</template>

<script>
import { Loading, Edit, Refresh, Delete } from '@element-plus/icons-vue'
import { uploadFile } from '@/api/index'
import { BACKEND_BASE } from '@/api/request'

export default {
  name: 'UploadImage',
  components: { Loading, Edit, Refresh, Delete },
  props: {
    // 图片路径（双向绑定）
    modelValue: {
      type: String,
      default: ''
    },
    // 【必填】关联业务类型，如 'product', 'banner', 'showcase', 'team', 'advantage'
    relatedType: {
      type: String,
      required: true
    },
    // 【可选】关联业务ID，编辑时传入，新增时可不传或传 null
    relatedId: {
      type: Number,
      default: null
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isDragover: false,
      errorMsg: '',
      previewUrl: '',
      loading: false,
      imgBase: BACKEND_BASE
    }
  },
  watch: {
    modelValue: {
      handler(val) {
        this.previewUrl = val || ''
      },
      immediate: true
    }
  },
  methods: {
    triggerInput() {
      if (this.loading) return
      this.$refs.fileInput.value = ''
      this.$refs.fileInput.click()
    },
    handleFileChange(e) {
      const file = e.target.files[0]
      if (file) this.processFile(file)
    },
    handleDrop(e) {
      this.isDragover = false
      const file = e.dataTransfer.files[0]
      if (file) this.processFile(file)
    },

    async processFile(file) {
      this.errorMsg = ''
      // 格式校验
      const ext = file.name.split('.').pop().toLowerCase()
      if (!['jpg', 'jpeg', 'png'].includes(ext)) {
        this.errorMsg = '仅支持 JPG / PNG 格式的图片'
        return
      }
      // 大小校验 5MB
      if (file.size > 5 * 1024 * 1024) {
        this.errorMsg = '图片大小不能超过 5MB'
        return
      }

      this.loading = true
      try {
        // 上传时传递关联参数
        const imgUrl = await uploadFile(file, this.relatedType, this.relatedId)
        console.log('上传返回图片地址：', imgUrl)
        this.previewUrl = imgUrl
        this.$emit('update:modelValue', imgUrl)
        this.$message.success('图片上传成功')
      } catch (err) {
        console.error('上传异常：', err)
        this.errorMsg = err.message || '图片上传失败'
      } finally {
        this.loading = false
      }
    },

    clearFile() {
      this.previewUrl = ''
      this.errorMsg = ''
      this.$emit('update:modelValue', '')
      this.$refs.fileInput.value = ''
    }
  }
}
</script>

<style scoped>
.upload-image { width: 100%; }

.upload-zone {
  border: 2px dashed #dcdfe6;
  border-radius: 12px;
  padding: 40px 24px;
  text-align: center;
  cursor: pointer;
  transition: all .3s ease;
  position: relative;
  overflow: hidden;
  min-height: 160px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #fafbfc;
}
.upload-zone:hover {
  border-color: var(--brand-primary);
  background: #f0f7f2;
}
.upload-zone--dragover {
  border-color: var(--brand-primary);
  background: #e8f5e9;
}
.upload-zone--has-file {
  padding: 0;
  min-height: 180px;
  border-style: solid;
  border-color: #e0e0e0;
}
.upload-zone.is-loading {
  pointer-events: none;
}

.upload-zone__icon {
  font-size: 2.2rem;
  color: #c0c4cc;
  margin-bottom: 12px;
}
.upload-zone__title {
  font-size: .95rem;
  color: var(--text-secondary);
  margin-bottom: 6px;
  font-weight: 500;
}
.upload-zone__hint {
  font-size: .8rem;
  color: var(--text-muted);
}

.upload-preview {
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
}
.upload-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,.45);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: opacity .3s ease;
  font-size: .9rem;
}
.upload-zone:hover .upload-overlay {
  opacity: 1;
}

.upload-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.upload-error {
  color: #f56c6c;
  font-size: .82rem;
  margin-top: 6px;
}

.loading-mask {
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666;
}
.loading-icon {
  animation: rotate 1s linear infinite;
}
@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>