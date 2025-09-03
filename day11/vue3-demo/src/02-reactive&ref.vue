<!-- <script setup>
// reactive: 接收一个对象类型的数据, 返回一个响应式的对象
import { reactive } from 'vue'

const state = reactive({
  count: 100
})

const setCount = () => {
  state.count++
}
</script> -->

<script setup>
// ref: 接收简单类型 或 复杂类型, 返回一个响应式对象
// 本质: 是在原有传入数据的基础上, 外层包了一层对象, 包成了复杂类型
// 脚本中访问 .value
// template中 不需要加.value
import { ref } from 'vue'

const count = ref(0)
console.log(count.value);

const setCount = () => {
  count.value++
}

</script>

<template>
<div>
  <div>{{ count }}</div>
  <button @click="setCount()">+1</button>
</div>
</template>

<style>
</style>
