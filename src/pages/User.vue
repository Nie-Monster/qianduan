<template>
  <div class="user">
    <div class="user-header">
      <van-image
        round
        width="60"
        height="60"
        :src="userInfo.avatar || '/images/avatar-default.png'"
      />
      <div class="user-info">
        <div class="username">{{ userInfo.username || '请登录' }}</div>
        <div class="desc" v-if="userInfo.username">欢迎回来</div>
        <van-button size="small" type="primary" v-else @click="goLogin">登录</van-button>
      </div>
    </div>

    <van-cell-group>
      <van-cell title="我的订单" is-link @click="showToast('我的订单')" />
      <van-cell title="我的收藏" is-link @click="showToast('我的收藏')" />
      <van-cell title="我的足迹" is-link @click="showToast('我的足迹')" />
    </van-cell-group>

    <van-cell-group>
      <van-cell title="收货地址" is-link @click="showToast('收货地址')" />
      <van-cell title="账户安全" is-link @click="showToast('账户安全')" />
      <van-cell title="联系客服" is-link @click="showToast('联系客服')" />
      <van-cell title="关于我们" is-link @click="showToast('关于我们')" />
    </van-cell-group>

    <van-button
      v-if="userInfo.username"
      block
      type="danger"
      style="margin: 20px 16px"
      @click="logout"
    >
      退出登录
    </van-button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import useUserStore from '../stores/user'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.userInfo)

const goLogin = () => {
  router.push('/login')
}

const logout = () => {
  userStore.logout()
  showToast('已退出登录')
}
</script>

<style lang="less" scoped>
.user {
  padding-bottom: 50px;

  &-header {
    display: flex;
    align-items: center;
    padding: 20px 16px;
    background: linear-gradient(135deg, #FF8000, #FFA500);
    color: #fff;
  }

  &-info {
    margin-left: 16px;
    flex: 1;
  }

  .username {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 4px;
  }

  .desc {
    font-size: 12px;
    opacity: 0.8;
  }
}
</style>
