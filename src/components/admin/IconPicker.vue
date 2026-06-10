<!-- ========== 图标选择器 ========== -->
<template>
  <div class="icon-picker">
    <div class="icon-picker__input" @click="dialogVisible = true">
      <i v-if="modelValue" :class="modelValue" class="icon-picker__preview"></i>
      <span v-else class="icon-picker__placeholder">点击选择图标</span>
      <i class="fa-solid fa-chevron-down icon-picker__arrow"></i>
    </div>

    <el-dialog v-model="dialogVisible" title="选择图标" width="680px" :close-on-click-modal="true">
      <!-- 搜索 -->
      <el-input v-model="search" placeholder="搜索图标名称..." clearable class="icon-search" prefix-icon="Search" />
      <!-- 图标网格 -->
      <div class="icon-grid">
        <div
          v-for="icon in filteredIcons"
          :key="icon"
          class="icon-item"
          :class="{ 'icon-item--active': modelValue === icon }"
          @click="selectIcon(icon)"
        >
          <i :class="icon"></i>
          <span class="icon-item__name">{{ icon.replace('fa-solid fa-', '') }}</span>
        </div>
      </div>
      <div v-if="filteredIcons.length === 0" class="icon-empty">无匹配图标</div>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button v-if="modelValue" type="danger" @click="selectIcon('')">清除选择</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
const ICONS = [
  'fa-solid fa-leaf', 'fa-solid fa-cubes', 'fa-solid fa-shield-halved', 'fa-solid fa-grip',
  'fa-solid fa-paint-roller', 'fa-solid fa-border-all', 'fa-solid fa-door-open',
  'fa-solid fa-temperature-low', 'fa-solid fa-faucet-drip', 'fa-solid fa-screwdriver-wrench',
  'fa-solid fa-toolbox', 'fa-solid fa-wrench', 'fa-solid fa-industry', 'fa-solid fa-building',
  'fa-solid fa-truck-fast', 'fa-solid fa-flask', 'fa-solid fa-certificate', 'fa-solid fa-headset',
  'fa-solid fa-medal', 'fa-solid fa-user-tie', 'fa-solid fa-chart-line', 'fa-solid fa-building-columns',
  'fa-solid fa-lightbulb', 'fa-solid fa-users', 'fa-solid fa-map-location-dot', 'fa-solid fa-coins',
  'fa-solid fa-rocket', 'fa-solid fa-seedling', 'fa-solid fa-bolt', 'fa-solid fa-house',
  'fa-solid fa-square', 'fa-solid fa-shield', 'fa-solid fa-scroll', 'fa-solid fa-plug',
  'fa-solid fa-grip-lines', 'fa-solid fa-table-cells', 'fa-solid fa-paintbrush',
  'fa-solid fa-window-maximize', 'fa-solid fa-door-closed', 'fa-solid fa-window-restore',
  'fa-solid fa-ear-listen', 'fa-solid fa-glue', 'fa-solid fa-droplet', 'fa-solid fa-gear',
  'fa-solid fa-shower', 'fa-solid fa-cutter', 'fa-solid fa-broom', 'fa-solid fa-wand-magic-sparkles',
  'fa-solid fa-mountain', 'fa-solid fa-city', 'fa-solid fa-train-subway', 'fa-solid fa-bridge',
  'fa-solid fa-warehouse', 'fa-solid fa-shop', 'fa-solid fa-box-open', 'fa-solid fa-trophy',
  'fa-solid fa-award', 'fa-solid fa-star', 'fa-solid fa-heart', 'fa-solid fa-check-circle',
  'fa-solid fa-phone', 'fa-solid fa-envelope', 'fa-solid fa-location-dot', 'fa-solid fa-clock',
  'fa-solid fa-globe', 'fa-solid fa-image', 'fa-solid fa-video', 'fa-solid fa-file-pdf',
  'fa-solid fa-download', 'fa-solid fa-upload', 'fa-solid fa-cloud-arrow-up',
  'fa-solid fa-comments', 'fa-solid fa-drafting-compass', 'fa-solid fa-ruler-combined',
  'fa-solid fa-hard-hat', 'fa-solid fa-helmet-safety', 'fa-solid fa-hand-sparkles',
  'fa-solid fa-layer-group', 'fa-solid fa-crown', 'fa-solid fa-fire', 'fa-solid fa-gem',
  'fa-solid fa-eye', 'fa-solid fa-bullseye', 'fa-solid fa-thumbs-up', 'fa-solid fa-circle-check',
  'fa-solid fa-circle-info', 'fa-solid fa-circle-question', 'fa-solid fa-share-nodes',
  'fa-solid fa-newspaper', 'fa-solid fa-images', 'fa-solid fa-message', 'fa-solid fa-cog',
  'fa-solid fa-spinner', 'fa-solid fa-envelope-open-text', 'fa-solid fa-valve-open',
  'fa-solid fa-bolt-lightning', 'fa-solid fa-compass', 'fa-solid fa-microchip',
  'fa-solid fa-sitemap', 'fa-solid fa-tag', 'fa-solid fa-tags', 'fa-solid fa-filter',
  'fa-solid fa-magnifying-glass', 'fa-solid fa-qrcode', 'fa-solid fa-barcode',
  'fa-solid fa-percent', 'fa-solid fa-calculator', 'fa-solid fa-chart-pie',
  'fa-solid fa-chart-bar', 'fa-solid fa-scale-balanced', 'fa-solid fa-handshake',
  'fa-solid fa-quote-right', 'fa-solid fa-align-left', 'fa-solid fa-align-center',
  'fa-solid fa-align-right', 'fa-solid fa-list-ol', 'fa-solid fa-list-ul',
  'fa-solid fa-bold', 'fa-solid fa-italic', 'fa-solid fa-underline', 'fa-solid fa-strikethrough',
  'fa-solid fa-eraser', 'fa-solid fa-link', 'fa-solid fa-paper-plane', 'fa-solid fa-arrow-right',
  'fa-solid fa-arrow-left', 'fa-solid fa-chevron-up', 'fa-solid fa-chevron-down',
  'fa-solid fa-chevron-left', 'fa-solid fa-chevron-right', 'fa-solid fa-plus', 'fa-solid fa-minus',
  'fa-solid fa-xmark', 'fa-solid fa-check', 'fa-solid fa-exclamation', 'fa-solid fa-bars',
  'fa-solid fa-ellipsis', 'fa-solid fa-ellipsis-vertical', 'fa-solid fa-sort',
  'fa-solid fa-arrow-up', 'fa-solid fa-arrow-down', 'fa-solid fa-rotate-right',
  'fa-solid fa-rotate-left', 'fa-solid fa-expand', 'fa-solid fa-maximize'
]

export default {
  name: 'IconPicker',
  props: { modelValue: { type: String, default: '' } },
  emits: ['update:modelValue'],
  data() {
    return {
      dialogVisible: false,
      search: ''
    }
  },
  computed: {
    filteredIcons() {
      if (!this.search) return ICONS
      const q = this.search.toLowerCase()
      return ICONS.filter(i => i.toLowerCase().includes(q))
    }
  },
  methods: {
    selectIcon(icon) {
      this.$emit('update:modelValue', icon)
      this.dialogVisible = false
    }
  }
}
</script>

<style scoped>
.icon-picker__input {
  display: flex; align-items: center; gap: 10px; padding: 8px 12px;
  border: 1px solid #dcdfe6; border-radius: 8px; cursor: pointer;
  transition: border-color .3s; min-height: 38px;
}
.icon-picker__input:hover { border-color: var(--brand-primary); }
.icon-picker__preview { font-size: 1.3rem; color: var(--brand-primary); }
.icon-picker__placeholder { color: #c0c4cc; font-size: .9rem; flex: 1; }
.icon-picker__arrow { font-size: .8rem; color: #c0c4cc; margin-left: auto; }

.icon-search { margin-bottom: 16px; }

.icon-grid { display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; max-height: 400px; overflow-y: auto; }
.icon-item {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 12px 6px; border-radius: 10px; cursor: pointer; transition: all .2s;
  border: 1px solid transparent;
}
.icon-item:hover { background: var(--accent-light-green); border-color: var(--brand-primary-light); }
.icon-item--active { background: var(--brand-primary); border-color: var(--brand-primary); }
.icon-item--active i { color: #fff; }
.icon-item--active .icon-item__name { color: rgba(255,255,255,.7); }
.icon-item i { font-size: 1.3rem; color: var(--text-secondary); transition: color .2s; }
.icon-item:hover i { color: var(--brand-primary); }
.icon-item__name { font-size: .62rem; color: var(--text-muted); text-align: center; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 80px; }

.icon-empty { text-align: center; padding: 40px; color: var(--text-muted); }

@media (max-width: 600px) { .icon-grid { grid-template-columns: repeat(5, 1fr); } }
</style>
