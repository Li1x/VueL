<script setup>
import Son1Com from '@/components/Son1Com.vue'
import Son2Com from '@/components/Son2Com.vue'
import { useCounterStore } from '@/store/counter.js'

const counterStore = useCounterStore()
</script>

<template>
  <div>
    <h3>我是App.vue根组件 - {{ counterStore.count }}</h3>
    <Son1Com></Son1Com>
    <Son2Com></Son2Com>
  </div>
</template>

<style scoped>
</style>
