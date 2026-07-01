<template>
  <div class="category">
    <van-sidebar v-model="active">
      <van-sidebar-item v-for="item in categoryList" :key="item.id" :title="item.name" />
    </van-sidebar>
    <div class="category-content">
      <div class="category-title">{{ currentCategory.name }}</div>
      <div class="goods-list">
        <van-card
          v-for="item in goodsList"
          :key="item.id"
          :price="item.price"
          :desc="item.spec"
          :title="item.name"
          :thumb="item.picture"
        >
        </van-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const active = ref(0)

const categoryList = [
  { id: 1, name: '潮流女装' },
  { id: 2, name: '食品' },
  { id: 3, name: '运动户外' }
]

const currentCategory = computed(() => categoryList[active.value])

const goodsList = [
  { id: 1, name: '加力果', price: '12.8', spec: '约500g', picture: '/uploads/apple.jpg' },
  { id: 2, name: '陕西蜜梨', price: '8.5', spec: '约500g', picture: '/uploads/pear.jpg' },
  { id: 3, name: '进口香蕉', price: '6.5', spec: '约500g', picture: '/uploads/banana.jpg' },
  { id: 4, name: '香菇', price: '15.8', spec: '约250g', picture: '/uploads/mushroom.jpg' },
  { id: 5, name: '脐橙', price: '9.9', spec: '约500g', picture: '/uploads/orange.jpg' }
]
</script>

<style lang="less" scoped>
.category {
  display: flex;
  height: calc(100vh - 46px - 50px);

  .van-sidebar {
    width: 80px;
  }

  &-content {
    flex: 1;
    padding: 10px;
    overflow-y: auto;
  }

  &-title {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 10px;
    padding-left: 10px;
  }

  .goods-list {
    :deep(.van-card) {
      margin-bottom: 10px;
    }
  }
}
</style>
