<!-- ========== 后台主容器（包装 AdminLayout） ========== -->
<template>
  <AdminLayout>
    <router-view />
  </AdminLayout>
</template>

<script>
import AdminLayout from '@/components/admin/AdminLayout.vue'

import { loadAdminData } from '@/stores/data.js'

export default {
  name: 'DashboardPage',
  components: { AdminLayout },
  mounted() {
    loadAdminData()
  }
}
</script>
