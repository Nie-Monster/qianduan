<template>
  <div class="cart">
    <van-checkbox-group v-model="checkedGoods">
      <van-card
        v-for="item in cartList"
        :key="item.id"
        :price="item.price"
        :desc="item.spec"
        :title="item.name"
        :thumb="item.picture"
      >
        <template #num>
          <van-stepper v-model="item.num" />
        </template>
        <template #left>
          <van-checkbox :name="item.id" />
        </template>
      </van-card>
    </van-checkbox-group>

    <van-submit-bar
      :price="totalPrice"
      button-text="提交订单"
      @submit="onSubmit"
    >
      <van-checkbox v-model="allChecked">全选</van-checkbox>
    </van-submit-bar>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { showToast } from 'vant'

const cartList = ref([
  { id: 1, name: '加力果', price: '12.8', spec: '约500g', picture: '/uploads/apple.jpg', num: 2 },
  { id: 2, name: '陕西蜜梨', price: '8.5', spec: '约500g', picture: '/uploads/pear.jpg', num: 1 },
  { id: 3, name: '进口香蕉', price: '6.5', spec: '约500g', picture: '/uploads/banana.jpg', num: 3 }
])

const checkedGoods = ref([1, 2, 3])
const allChecked = ref(true)

const totalPrice = computed(() => {
  let total = 0
  cartList.value.forEach(item => {
    if (checkedGoods.value.includes(item.id)) {
      total += parseFloat(item.price) * item.num
    }
  })
  return total * 100
})

watch(allChecked, val => {
  if (val) {
    checkedGoods.value = cartList.value.map(item => item.id)
  } else {
    checkedGoods.value = []
  }
})

watch(checkedGoods, val => {
  allChecked.value = val.length === cartList.value.length
}, { deep: true })

const onSubmit = () => {
  showToast('提交订单')
}
</script>

<style lang="less" scoped>
.cart {
  padding-bottom: 50px;

  :deep(.van-card) {
    margin-bottom: 10px;
  }
}
</style>
