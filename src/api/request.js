// ========== Axios 实例 ==========
import axios from 'axios'

// 后端根地址（图片/静态资源使用，不带 /api）
// export const BACKEND_BASE = 'http://localhost:8080'
export const BACKEND_BASE = 'http://8.148.210.176:8080'
// export const BACKEND_BASE = ''
// 接口地址（带 /api，给请求用）
const API_BASE = BACKEND_BASE + '/api'

const request = axios.create({
  baseURL: API_BASE,
  timeout: 10000
})

// 请求拦截器：携带 admin token
request.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('adminToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截器
request.interceptors.response.use(
  (res) => {
    const data = res.data
    if (data.code === 200) return data.data
    return Promise.reject(new Error(data.message || '请求失败'))
  },
  (err) => {
    console.error('API Error:', err)
    return Promise.reject(err)
  }
)

export default request