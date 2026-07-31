// ========== API 接口集合 ==========
import request from './request'

// ---- Admin 认证 ----
export const adminLogin = (data) => request.post('/admin/login', data)
export const adminCheck = () => request.get('/admin/check')

// ---- 前台公开接口 ----
export const getFrontProducts = (params) => request.get('/front/products', { params })
export const getFrontCategories = () => request.get('/front/categories')
export const getFrontBanners = () => request.get('/front/banners')
export const getFrontNews = () => request.get('/front/news')
export const getFrontEnterpriseInfo = () => request.get('/front/enterprise-info')
export const getFrontSettings = () => request.get('/front/settings')
export const getFrontTeamMembers = () => request.get('/front/team-members')
export const submitMessage = (data) => request.post('/front/messages', data)

// ---- Admin 分类管理 ----
export const getCategories = () => request.get('/admin/categories')
export const addCategory = (data) => request.post('/admin/categories', data)
export const updateCategory = (data) => request.put('/admin/categories', data)
export const deleteCategory = (id) => request.delete(`/admin/categories/${id}`)

// ---- Admin 产品管理 ----
export const getProducts = (params) => request.get('/admin/products', { params })
export const addProduct = (data) => request.post('/admin/products', data)
export const updateProduct = (data) => request.put('/admin/products', data)
export const deleteProduct = (id) => request.delete(`/admin/products/${id}`)

// ---- Admin 轮播管理 ----
export const getBanners = () => request.get('/admin/banners')
export const updateBanner = (data) => request.put('/admin/banners', data)

// ---- Admin 新闻管理 ----
export const getNews = () => request.get('/admin/news')
export const addNews = (data) => request.post('/admin/news', data)
export const updateNews = (data) => request.put('/admin/news', data)
export const deleteNews = (id) => request.delete(`/admin/news/${id}`)

// ---- Admin 留言管理 ----
export const getMessages = () => request.get('/admin/messages')
export const updateMessage = (data) => request.put('/admin/messages', data)
export const deleteMessage = (id) => request.delete(`/admin/messages/${id}`)

// ---- Admin 团队管理 ----
export const getTeamMembers = () => request.get('/admin/team-members')
export const addTeamMember = (data) => request.post('/admin/team-members', data)
export const updateTeamMember = (data) => request.put('/admin/team-members', data)
export const deleteTeamMember = (id) => request.delete(`/admin/team-members/${id}`)

// ---- Admin 企业信息 ----
export const getEnterpriseInfo = () => request.get('/admin/enterprise-info')
export const updateEnterpriseInfo = (data) => request.put('/admin/enterprise-info', data)

// ---- Admin 系统设置 ----
export const getSettings = () => request.get('/admin/settings')
export const updateSettings = (data) => request.put('/admin/settings', data)

// ---- Admin 文件管理 ----

// 获取文件列表（分页）
export const getFileList = (params) => request.get('/admin/file/list', { params })
// 删除单个文件
export const deleteFile = (id) => request.delete(`/admin/file/delete/${id}`)
// 批量删除文件
export const batchDeleteFiles = (ids) => request.delete('/admin/file/batch-delete', { data: ids })
// 按关联查询文件（可选）
export const getFilesByRelated = (relatedType, relatedId) => 
  request.get('/admin/file/by-related', { params: { relatedType, relatedId } })

// 修改上传文件接口，支持关联参数
export const uploadFile = (file, relatedType = null, relatedId = null) => {
  const formData = new FormData()
  formData.append('file', file)
  if (relatedType) formData.append('relatedType', relatedType)
  if (relatedId) formData.append('relatedId', relatedId)
  return request.post('/admin/file/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

/**
 * 更新文件关联业务信息（用于新增业务后补关联）
 * @param {string} filePath - 文件相对路径
 * @param {string} relatedType - 关联类型
 * @param {number} relatedId - 关联业务ID
 */
export const updateFileRelated = (filePath, relatedType, relatedId) => {
  return request.post('/admin/file/updateRelated', null, {
    params: { filePath, relatedType, relatedId }
  })
}

// ---- 前台首页接口 ----
export const getHomeIndexData = () => request.get('/home/index-data')

// ---- Admin 展示项管理 ----
export const getShowcaseList = (params) => request.get('/admin/showcase/list', { params })
export const addShowcase = (data) => request.post('/admin/showcase/save', data)
export const updateShowcase = (data) => request.put('/admin/showcase/update', data)
export const deleteShowcase = (id) => request.delete(`/admin/showcase/delete/${id}`)
export const updateShowcaseStatus = (data) => request.put('/admin/showcase/status', data)

// ---- Admin 核心优势管理 ----
export const getAdvantageList = (params) => request.get('/admin/advantage/list', { params })
export const addAdvantage = (data) => request.post('/admin/advantage/save', data)
export const updateAdvantage = (data) => request.put('/admin/advantage/update', data)
export const deleteAdvantage = (id) => request.delete(`/admin/advantage/delete/${id}`)
export const updateAdvantageStatus = (data) => request.put('/admin/advantage/status', data)

// ---- Admin 访客统计管理 ----
// 记录前端访问（前端传递当前页面路径）
export const recordVisit = (pagePath = '/') => request.post('/admin/visitor/record', { page: pagePath })
// 获取地域分布
export const getRegionDistribution = (limit = 10) => request.get('/admin/visitor/region-distribution', { params: { limit } })
// 获取流量趋势
export const getTrafficTrend = () => request.get('/admin/visitor/trend')
// 获取今日统计
export const getTodayStats = () => request.get('/admin/visitor/today-stats')
// 获取 IP 列表
export const getIPList = (pageNum = 1, pageSize = 20) => request.get('/admin/visitor/ip-list', { params: { pageNum, pageSize } })

// 删除指定 IP 的所有访问记录
export const deleteIP = (ip) => request.delete(`/admin/visitor/ip/${encodeURIComponent(ip)}`)