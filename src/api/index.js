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

// ---- Admin 文件上传 ----
export const uploadFile = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return request.post('/admin/file/upload', formData, {
  })
}