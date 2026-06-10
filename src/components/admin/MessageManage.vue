<!-- ========== 留言管理页 ========== -->
<template>
  <div class="message-manage">
    <el-card shadow="never" class="manage-card">
      <template #header>
        <div class="card-header">
          <span><i class="fa-solid fa-message"></i> 留言列表（共 {{ store.messages.length }} 条）</span>
        </div>
      </template>

      <el-table :data="sortedMessages" border stripe style="width: 100%">
        <el-table-column prop="id" label="序号" width="60" align="center" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="电话" width="130" />
        <el-table-column prop="email" label="邮箱" min-width="180" show-overflow-tooltip />
        <el-table-column prop="message" label="留言内容" min-width="200" show-overflow-tooltip />
        <el-table-column label="状态" width="90" align="center">
          <template #default="{ row }">
            <el-tag :type="row.read ? 'info' : 'warning'" effect="light" round size="small">
              {{ row.read ? '已读' : '未读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="date" label="提交时间" width="170" />
        <el-table-column label="操作" width="160" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" text @click="viewDetail(row)">
              <el-icon><View /></el-icon> 查看
            </el-button>
            <el-button type="danger" size="small" text @click="deleteMessage(row)">
              <el-icon><Delete /></el-icon> 删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div v-if="store.messages.length === 0" class="empty-state">
        <i class="fa-solid fa-inbox"></i>
        <p>暂无留言数据</p>
      </div>
    </el-card>

    <!-- 留言详情弹窗 -->
    <el-dialog v-model="detailVisible" title="留言详情" width="560px">
      <el-descriptions :column="1" border v-if="currentMessage">
        <el-descriptions-item label="姓名">{{ currentMessage.name }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ currentMessage.email }}</el-descriptions-item>
        <el-descriptions-item label="电话">{{ currentMessage.phone }}</el-descriptions-item>
        <el-descriptions-item label="提交时间">{{ currentMessage.date }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentMessage.read ? 'info' : 'warning'" size="small">
            {{ currentMessage.read ? '已读' : '未读' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="留言内容">
          <div style="white-space: pre-wrap; line-height: 1.8;">{{ currentMessage.message }}</div>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script>
import { store, api } from '@/stores/data.js'

export default {
  name: 'MessageManage',
  data() {
    return {
      store,
      detailVisible: false,
      currentMessage: null
    }
  },
  computed: {
    sortedMessages() {
      return [...store.messages].sort((a, b) => b.id - a.id)
    }
  },
  methods: {
    viewDetail(row) {
      this.currentMessage = row
      if (!row.read) {
        api.updateMessage({ id: row.id, readed: 1 }).catch(() => {})
        row.read = true
      }
      this.detailVisible = true
    },
    deleteMessage(row) {
      this.$confirm('确定要删除该留言吗？', '删除确认', {
        confirmButtonText: '确定', cancelButtonText: '取消', type: 'warning'
      }).then(() => {
        api.deleteMessage(row.id).finally(() => {
          const index = store.messages.findIndex(m => m.id === row.id)
          if (index !== -1) store.messages.splice(index, 1)
          this.$message({ type: 'success', message: '留言已删除' })
        })
      }).catch(() => {})
    }
  }
}
</script>

<style scoped>
.manage-card {
  border-radius: var(--card-radius);
}

.card-header > span {
  font-size: 1.05rem;
  font-weight: 600;
}

.card-header > span i {
  color: var(--brand-primary);
  margin-right: 8px;
}

.empty-state {
  text-align: center;
  padding: 60px 0;
  color: var(--text-muted);
}

.empty-state i {
  font-size: 3rem;
  margin-bottom: 16px;
  opacity: 0.4;
}

.empty-state p {
  font-size: 0.95rem;
}
</style>
