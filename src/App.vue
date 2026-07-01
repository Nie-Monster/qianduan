<template>
  <van-nav-bar
    :title="$route.meta.title"
    v-show="$route.meta.isShowNav"
    left-arrow
    @click-left="onClickLeft"
  ></van-nav-bar>
  <router-view></router-view>
  <tab-bar v-if="isShowTabbar"></tab-bar>
</template>

<script setup>
import TabBar from './components/TabBar.vue'
import { useRoute, useRouter } from 'vue-router'
import { ref, watch } from 'vue'

const route = useRoute()
const router = useRouter()
const isShowTabbar = ref(true)

// 监听路由中的isTab是否为true，如果为true，展示底部TabBar
watch(
  () => route.meta,
  val => {
    isShowTabbar.value = val.isTab
  },
  { immediate: true }
)

const onClickLeft = () => {
  router.back()
}
</script>

<style>
#app {
  color: #2c3e50;
  line-height: 24px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #f5f5f5;
}
</style>
