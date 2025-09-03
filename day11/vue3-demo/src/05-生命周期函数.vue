<script setup>
import { onMounted } from 'vue'

// beforeCreate 和 created 相关代码
// 一律放在setup里面
const getList = () => {
  setTimeout(() => {
    console.log('发送请求, 获取数据')
  }, 2000)
}

// 一进入页面的请求
getList()

// mounted
onMounted(() => {
  console.log('mounted生命周期函数 - 逻辑1');
})

// 写成函数的调用方式, 可以调用多次 - 按照顺序 - 不冲突
onMounted(() => {
  console.log('mounted生命周期函数 - 逻辑2');
})

</script>

<template>
<div>

</div>
</template>

<style>
</style>
