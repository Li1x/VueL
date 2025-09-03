<script setup>
import { useCounterStore } from '@/store/counter.js'

const conterStore = useCounterStore()
</script>

<template>
  <div>
    我是Son2 - 0 - {{ conterStore.count }}
    <button @click="conterStore.subCount()">-</button>
  </div>
</template>

<style scoped>
</style>
