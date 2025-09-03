<template>
  <div>
    <MyDialog><div>你确认要退出本系统吗？</div></MyDialog>
    <MyDialog><p>你确认要删除吗？</p></MyDialog>
  </div>
</template>

<script>
import MyDialog from "./components/MyDialog.vue"
export default {
  data() {
    return {}
  },
  components: {
    MyDialog,
  },
}
</script>

<style>
body {
  background-color: #b3b3b3;
}
</style>