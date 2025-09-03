<script setup>
// 注意: 由于写了 setup 无法直接写props配置选项
// 借助 编译器宏 接收

const props = defineProps({
  car: String,
  money: Number
})

const emit = defineEmits(['changeMoney'])

console.log(props.car);
console.log(props.money);

const buy = () => {
  emit('changeMoney', 5)
}

</script>

<template>
<div class="son">
  我是子组件 - 座驾 {{ car }} - 资产 {{ money }}
  <button @click="buy()">花钱</button>
</div>
</template>

<style scoped>
.son{
  border: 1px solid red;
  padding: 30px;
}
</style>
