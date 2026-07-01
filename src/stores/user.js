import { defineStore } from 'pinia'
import { login as apiLogin, getAdminInfo } from '../api'

const useUserStore = defineStore('user', {
  state: () => ({
    token: '',
    userInfo: {}
  }),
  actions: {
    async login(userInfo) {
      const res = await apiLogin(userInfo)
      if (res.errno === 0) {
        this.token = res.data.token
        // 获取用户信息
        await this.getUserInfo()
        return true
      } else {
        throw new Error(res.errmsg || '登录失败')
      }
    },
    async getUserInfo() {
      try {
        const res = await getAdminInfo()
        if (res.errno === 0) {
          this.userInfo = res.data
        }
      } catch (error) {
        console.error('获取用户信息失败', error)
      }
    },
    logout() {
      this.token = ''
      this.userInfo = {}
    }
  },
  persist: {
    enabled: true,
    strategies: [
      {
        key: 'user',
        storage: localStorage
      }
    ]
  }
})

export default useUserStore
