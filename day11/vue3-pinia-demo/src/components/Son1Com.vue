<script setup>
import { useCounterStore } from '@/store/counter.js'

const conterStore = useCounterStore()
</script>

<template>
  <div>
    我是Son1 - 0 - {{ conterStore.count }} - {{ conterStore.double }}
    <button @click="conterStore.addCount()">+</button>
  </div>
</template>

<style scoped>
</style>
