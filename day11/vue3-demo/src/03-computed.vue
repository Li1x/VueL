<!-- <script setup>
import { ref, computed } from 'vue'

// 声明数据
const list = ref([1,2,3,4,5,6,7,8])
console.log(list);
console.log(list.value);

// 基于list派生一个计算属性, 从list中过滤出 > 2
const handleArry = computed(() => {
  return list.value.filter(item => item > 2)
})

// 定义一个修改数组的方法
const addFn = (value) => {
  list.value.unshift(value)
}

</script> -->

<script setup>
import { ref, computed } from 'vue'

const count = ref(3)

const plusOne = computed({
  get: () => count.value,
  set: (val) => {
    count.value = val - 1
  }
})
console.log(count.value);
plusOne.value = 1
console.log(count.value);

</script>

<template>
<div>
  <div>{{ count }}</div>
</div>
</template>

<style>
</style>
