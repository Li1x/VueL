<template>
  <div>
    <h1 v-color="red">指令的值1测试</h1>
    <h1 v-color="pink">指令的值2测试</h1>
  </div>
</template>

<script>
export default {
  data () {
    return {
      
    }
  },
  directives:{
    color:{
      // 1. inserted : 提供的是元素被添加到时触发
      inserted(el, binding){
        console.log('插入指令',el,binding)
        el.style.color = binding.expression
      },
      // 2. updated : 提供的是元素被更新时触发
      updated(el, binding){
        console.log('更新指令',el,binding)
        el.style.color = binding.expression
      }
      // 3. destroyed : 提供的是元素被移除时触发
      // destroyed(el, binding){
      //   console.log('移除指令',el,binding)
      // }
    }
  }
}
</script>

<style>

</style>