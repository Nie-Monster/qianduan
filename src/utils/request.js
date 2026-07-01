import axios from 'axios'
import config from '../config'
import { showToast } from 'vant'
import useUserStore from '../stores/user'

const service = axios.create({
  baseURL: config.baseURL,
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers['jwt'] = userStore.token
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    return res
  },
  error => {
    console.error('请求错误:', error)
    showToast(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default service
