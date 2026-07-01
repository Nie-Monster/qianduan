<template>
  <div class="login">
    <div class="login-logo">
      <van-image
        round
        width="80"
        height="80"
        src="/images/logo.png"
      />
      <h2>微商城</h2>
    </div>

    <van-form @submit="submitForm" @failed="onFailed" ref="ruleFormRef" :model="form">
      <van-cell-group inset>
        <van-field
          v-model="form.username"
          label="账号"
          placeholder="请输入账号"
          clearable
          name="username"
          :rules="usernameRules"
        />
      </van-cell-group>

      <van-cell-group inset>
        <van-field
          v-model="form.password"
          type="password"
          label="密码"
          placeholder="请输入密码"
          name="password"
          clearable
          :rules="passwordRules"
        />
      </van-cell-group>

      <div style="margin: 16px">
        <van-button round block type="primary" native-type="submit" :loading="loading">
          登录
        </van-button>
      </div>
    </van-form>

    <div class="login-tip">
      <p>默认账号：admin</p>
      <p>默认密码：123456</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import useUserStore from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: 'admin',
  password: '123456'
})

const ruleFormRef = ref()
const loading = ref(false)

const usernameRules = ref([
  { required: true, message: '用户名不能为空' },
  { pattern: /^\w{3,16}$/, message: '用户名长度为3-16个字符' }
])

const passwordRules = ref([
  { required: true, message: '密码不能为空' },
  { pattern: /^\w{6,24}$/, message: '密码必须为6-24位英文字母或数字' }
])

const submitForm = async values => {
  loading.value = true
  try {
    await userStore.login(values)
    showToast('登录成功')
    setTimeout(() => {
      router.push('/user')
    }, 1000)
  } catch (error) {
    showToast(error.message || '登录失败')
  } finally {
    loading.value = false
  }
}

const onFailed = errorInfo => {
  console.log('failed', errorInfo)
}
</script>

<style lang="less" scoped>
.login {
  padding-top: 60px;

  &-logo {
    text-align: center;
    margin-bottom: 40px;

    h2 {
      margin-top: 16px;
      color: #333;
    }
  }

  &-tip {
    text-align: center;
    margin-top: 30px;
    color: #999;
    font-size: 12px;

    p {
      margin: 5px 0;
    }
  }
}
</style>
