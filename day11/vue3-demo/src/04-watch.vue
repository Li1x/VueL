<script setup>
import { ref, watch } from 'vue'

const count = ref(0)
const nickname = ref('张三')

const changeCount = () => {
  count.value++
}

const changeNickName = () => {
  nickname.value = '李四'
}

// 1. 监视单个数据的变化
// watch(ref对象, (newvalue, oldvalue) => {...})
// watch(count, (newvalue, oldvalue) => {
//   console.log(newvalue, oldvalue);
// })

// 2. 监视多个数据的变化
// watch([ref1, ref2], (newArr, oldArr))
// watch([count, nickname], (newArr, oldArr) => {
//   console.log(newArr, oldArr);
// })

watch(count, (newvalue, oldvalue) => {
  console.log(newvalue, oldvalue);
}, {
  immediate: true, // 立即执行
})


// deep: true 深度监视
const userInfo = ref({
  name: '张三',
  age: 18,
  address: {
    province: '河北',
    city: '石家庄'
  }
})

const setUserInfo = () => {
  // userInfo.value.address.city = '邢台'
  // userInfo.value.address.province = '陕西'
  // userInfo.value.address = { province: '陕西', city: '西安' }
  // userInfo.value.name = '李四'
  // userInfo.value.age = 20
}

watch(
  () => userInfo.value.age, (newvalue, oldvalue) => {
    console.log(newvalue, oldvalue);
  }
)
</script>

<template>
<div>
  <div>{{ count }}</div>
  <button @click="changeCount()">改数字</button>
  <div>{{ nickname }}</div>
  <button @click="changeNickName()">改昵称</button>
  <hr>
  <div>{{ userInfo }}}</div>
  <button @click="setUserInfo()">修改个人信息</button>
</div>
</template>

<style>
</style>
