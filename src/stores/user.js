/**
 * Pinia 用户状态管理
 * 管理用户登录状态、用户信息等
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 状态
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))
  const sidebarCollapsed = ref(false)

  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const userName = computed(() => userInfo.value.name || '用户')
  const userAvatar = computed(() => userInfo.value.avatar || '')

  // 方法
  /**
   * 登录
   */
  function login(loginForm) {
    // Mock 登录逻辑 - 后续替换为真实接口
    if (loginForm.username === 'admin' && loginForm.password === '123456') {
      token.value = 'mock-token-' + Date.now()
      userInfo.value = {
        name: '管理员',
        role: '超级管理员',
        avatar: '',
        department: '信息中心'
      }
      localStorage.setItem('token', token.value)
      localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
      return Promise.resolve({ code: 200, message: '登录成功' })
    }
    return Promise.reject({ code: 401, message: '用户名或密码错误' })
  }

  /**
   * 退出登录
   */
  function logout() {
    token.value = ''
    userInfo.value = {}
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  /**
   * 切换侧边栏状态
   */
  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return {
    token,
    userInfo,
    sidebarCollapsed,
    isLoggedIn,
    userName,
    userAvatar,
    login,
    logout,
    toggleSidebar
  }
})
