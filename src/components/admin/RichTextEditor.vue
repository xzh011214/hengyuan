<!-- ========== 富文本编辑器 ========== -->
<template>
  <div class="rich-editor" :class="{ 'rich-editor--focus': isFocused }">
    <!-- 工具栏 -->
    <div class="editor-toolbar">
      <div class="toolbar-group">
        <button type="button" class="toolbar-btn" title="加粗" @click="exec('bold')">
          <i class="fa-solid fa-bold"></i>
        </button>
        <button type="button" class="toolbar-btn" title="斜体" @click="exec('italic')">
          <i class="fa-solid fa-italic"></i>
        </button>
        <button type="button" class="toolbar-btn" title="下划线" @click="exec('underline')">
          <i class="fa-solid fa-underline"></i>
        </button>
        <button type="button" class="toolbar-btn" title="删除线" @click="exec('strikeThrough')">
          <i class="fa-solid fa-strikethrough"></i>
        </button>
      </div>
      <div class="toolbar-group">
        <button type="button" class="toolbar-btn" title="标题" @click="exec('formatBlock', '<h3>')">
          <i class="fa-solid fa-heading"></i>
        </button>
        <button type="button" class="toolbar-btn" title="有序列表" @click="exec('insertOrderedList')">
          <i class="fa-solid fa-list-ol"></i>
        </button>
        <button type="button" class="toolbar-btn" title="无序列表" @click="exec('insertUnorderedList')">
          <i class="fa-solid fa-list-ul"></i>
        </button>
        <button type="button" class="toolbar-btn" title="引用" @click="exec('formatBlock', '<blockquote>')">
          <i class="fa-solid fa-quote-right"></i>
        </button>
      </div>
      <div class="toolbar-group">
        <button type="button" class="toolbar-btn" title="对齐" @click="exec('justifyLeft')">
          <i class="fa-solid fa-align-left"></i>
        </button>
        <button type="button" class="toolbar-btn" title="居中" @click="exec('justifyCenter')">
          <i class="fa-solid fa-align-center"></i>
        </button>
        <button type="button" class="toolbar-btn" title="右对齐" @click="exec('justifyRight')">
          <i class="fa-solid fa-align-right"></i>
        </button>
      </div>
      <div class="toolbar-group">
        <button type="button" class="toolbar-btn" title="插入链接" @click="insertLink">
          <i class="fa-solid fa-link"></i>
        </button>
        <button type="button" class="toolbar-btn" title="插入图片" @click="insertImage">
          <i class="fa-solid fa-image"></i>
        </button>
      </div>
      <div class="toolbar-group toolbar-group--right">
        <button type="button" class="toolbar-btn" title="清除格式" @click="exec('removeFormat')">
          <i class="fa-solid fa-eraser"></i>
        </button>
      </div>
    </div>

    <!-- 编辑区 -->
    <div
      ref="editor"
      class="editor-body"
      contenteditable="true"
      @input="onInput"
      @focus="isFocused = true"
      @blur="onBlur"
      @paste="onPaste"
    ></div>

    <!-- 链接弹窗 -->
    <div v-if="showLinkDialog" class="editor-dialog-overlay" @click.self="showLinkDialog = false">
      <div class="editor-dialog">
        <h4>插入链接</h4>
        <el-input v-model="linkUrl" placeholder="请输入链接地址 https://..." size="small" style="margin-bottom:8px" />
        <el-input v-model="linkText" placeholder="链接文字（可选）" size="small" style="margin-bottom:12px" />
        <div class="editor-dialog__actions">
          <el-button size="small" @click="showLinkDialog = false">取消</el-button>
          <el-button size="small" type="primary" @click="confirmLink">确定</el-button>
        </div>
      </div>
    </div>

    <!-- 图片弹窗 -->
    <div v-if="showImageDialog" class="editor-dialog-overlay" @click.self="showImageDialog = false">
      <div class="editor-dialog">
        <h4>插入图片</h4>
        <el-input v-model="imageUrl" placeholder="请输入图片URL" size="small" style="margin-bottom:8px" />
        <el-input v-model="imageAlt" placeholder="图片描述（可选）" size="small" style="margin-bottom:12px" />
        <div class="editor-dialog__actions">
          <el-button size="small" @click="showImageDialog = false">取消</el-button>
          <el-button size="small" type="primary" @click="confirmImage">插入</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RichTextEditor',
  props: {
    modelValue: { type: String, default: '' }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isFocused: false,
      showLinkDialog: false,
      showImageDialog: false,
      linkUrl: '',
      linkText: '',
      imageUrl: '',
      imageAlt: '',
      savedRange: null
    }
  },
  watch: {
    modelValue: {
      immediate: true,
      handler(val) {
        if (this.$refs.editor && this.$refs.editor.innerHTML !== val) {
          this.$refs.editor.innerHTML = val || ''
        }
      }
    }
  },
  methods: {
    exec(command, value) {
      this.$refs.editor.focus()
      document.execCommand(command, false, value || null)
      this.emitContent()
    },
    onInput() {
      this.emitContent()
    },
    onBlur() {
      this.isFocused = false
      this.emitContent()
    },
    onPaste(e) {
      e.preventDefault()
      const text = e.clipboardData.getData('text/plain')
      document.execCommand('insertText', false, text)
    },
    emitContent() {
      const html = this.$refs.editor.innerHTML
      this.$emit('update:modelValue', html)
    },
    // 保存选区
    saveSelection() {
      const sel = window.getSelection()
      if (sel.rangeCount > 0) {
        this.savedRange = sel.getRangeAt(0)
      }
    },
    restoreSelection() {
      if (this.savedRange) {
        const sel = window.getSelection()
        sel.removeAllRanges()
        sel.addRange(this.savedRange)
      }
    },
    insertLink() {
      this.saveSelection()
      this.linkUrl = ''
      this.linkText = ''
      this.showLinkDialog = true
    },
    confirmLink() {
      if (!this.linkUrl) {
        this.showLinkDialog = false
        return
      }
      this.$refs.editor.focus()
      this.restoreSelection()
      const url = this.linkUrl.startsWith('http') ? this.linkUrl : 'https://' + this.linkUrl
      const text = this.linkText || url
      document.execCommand('insertHTML', false, `<a href="${url}" target="_blank">${text}</a>`)
      this.showLinkDialog = false
      this.emitContent()
    },
    insertImage() {
      this.saveSelection()
      this.imageUrl = ''
      this.imageAlt = ''
      this.showImageDialog = true
    },
    confirmImage() {
      if (!this.imageUrl) {
        this.showImageDialog = false
        return
      }
      this.$refs.editor.focus()
      this.restoreSelection()
      const alt = this.imageAlt || '图片'
      document.execCommand('insertHTML', false, `<img src="${this.imageUrl}" alt="${alt}" style="max-width:100%;border-radius:8px;" />`)
      this.showImageDialog = false
      this.emitContent()
    }
  }
}
</script>

<style scoped>
.rich-editor {
  border: 1px solid #dcdfe6; border-radius: 10px; overflow: hidden; transition: border-color .3s;
}
.rich-editor--focus { border-color: var(--brand-primary); }

.editor-toolbar {
  display: flex; flex-wrap: wrap; gap: 4px; padding: 8px 10px;
  background: #fafbfc; border-bottom: 1px solid #eee;
}

.toolbar-group {
  display: flex; gap: 2px; padding: 0 6px;
  border-right: 1px solid #eee;
}
.toolbar-group:last-child { border-right: none; }
.toolbar-group--right { margin-left: auto; border-left: 1px solid #eee; border-right: none; padding-left: 8px; }

.toolbar-btn {
  width: 32px; height: 32px; border: none; background: transparent;
  border-radius: 6px; cursor: pointer; font-size: .82rem; color: var(--text-secondary);
  display: inline-flex; align-items: center; justify-content: center; transition: all .2s;
}
.toolbar-btn:hover { background: #e8f5e9; color: var(--brand-primary); }

.editor-body {
  min-height: 220px; max-height: 500px; overflow-y: auto;
  padding: 16px 20px; font-size: .93rem; color: var(--text-primary);
  line-height: 1.8; outline: none; word-break: break-word;
}
.editor-body:empty::before {
  content: '请输入正文内容...'; color: #c0c4cc;
}
.editor-body :deep(h3) { font-size: 1.15rem; font-weight: 600; margin: 12px 0 8px; }
.editor-body :deep(blockquote) {
  border-left: 3px solid var(--brand-primary); padding: 8px 16px;
  margin: 12px 0; background: var(--accent-light-green); border-radius: 0 8px 8px 0;
  color: var(--text-secondary);
}
.editor-body :deep(ul), .editor-body :deep(ol) { padding-left: 24px; margin: 8px 0; }
.editor-body :deep(a) { color: var(--brand-primary); text-decoration: underline; }

/* 弹窗 */
.editor-dialog-overlay {
  position: fixed; inset: 0; z-index: 3000; background: rgba(0,0,0,.35);
  display: flex; align-items: center; justify-content: center;
}
.editor-dialog {
  background: #fff; border-radius: 14px; padding: 24px; width: 420px; max-width: 90vw;
  box-shadow: 0 16px 48px rgba(0,0,0,.15);
}
.editor-dialog h4 { font-size: 1rem; font-weight: 600; margin-bottom: 16px; color: var(--text-primary); }
.editor-dialog__actions { display: flex; gap: 8px; justify-content: flex-end; }
</style>
