<template>
  <div>
    <h1>自定义指令</h1>
    <input ref="inp" v-focus type="text">
  </div>
</template>

<script>
export default {
  // mounted () {
  //   this.$refs.inp.focus()
  // }

  // 2. 局部注册指令
  directives: {
    // 指令名: 指令的配置项
    focus: {
      inserted (el) {
        console.log(el)
        el.focus()
      }
    }
  }
}
</script>

<style>

</style>